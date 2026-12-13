/**
 * The manimgx scene pre-check (src/backend/scene-check.ts): a
 * static screen of model-written Python before any subprocess runs it.
 * Defense in depth, not a sandbox — these tests pin the refusal classes
 * and the literal/comment blanking that keeps label text from tripping them.
 */
import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { checkScene, codeOnly } from "../src/backend/scene-check.ts";

const GOOD = `import manimgx as m
import numpy as np
from typing import Sequence


class Riemann(m.Scene):
    def construct(self) -> None:
        axes = m.Axes(x_range=[0, 4], y_range=[0, 8])
        label = m.Text("open the door, then eval the area")  # eval in a comment
        self.play(m.Create(axes), run_time=2)
        self.play(m.Write(label))
        self.wait(1)
`;

const scene = (body: string, header = "import manimgx as m\n") =>
	`${header}\nclass S(m.Scene):\n    def construct(self) -> None:\n        ${body}\n`;

function problems(source: string): string[] {
	const result = checkScene(source);
	assert.equal(result.ok, false, `expected a refusal for:\n${source}`);
	return result.ok ? [] : result.problems;
}

describe("scene check — accepted scenes", () => {
	it("a plain 2D scene passes with its class name", () => {
		const result = checkScene(GOOD);
		assert.deepEqual(result, { ok: true, sceneName: "Riemann", threeD: false });
	});

	it("a ThreeDScene is flagged threeD", () => {
		const result = checkScene("import manimgx as m\nclass Cube3(m.ThreeDScene):\n    def construct(self) -> None:\n        self.wait(1)\n");
		assert.deepEqual(result, { ok: true, sceneName: "Cube3", threeD: true });
	});

	it("helper classes and __init__ are allowed beside the one Scene", () => {
		const src = `import manimgx as m
import math, itertools
from dataclasses import dataclass

class Arrowish(m.VGroup):
    def __init__(self) -> None:
        super().__init__()

class Main(m.Scene):
    def construct(self) -> None:
        self.add(Arrowish())
`;
		const result = checkScene(src);
		assert.equal(result.ok, true, JSON.stringify(result));
	});

	it("text inside plain strings and comments never trips a rule", () => {
		const src = scene(`self.add(m.Text("import os; open('x'); __import__; self.say(1); Sound(2)"))  # exec(eval(getattr))`);
		assert.equal(checkScene(src).ok, true);
		const triple = scene(`t = """\n        import subprocess\n        open('/etc/passwd')\n        """\n        self.add(m.Text(t))`);
		assert.equal(checkScene(triple).ok, true);
	});
});

describe("scene check — refusals", () => {
	for (const [label, header] of [
		["import os", "import manimgx as m\nimport os\n"],
		["from subprocess import", "import manimgx as m\nfrom subprocess import run\n"],
		["import math, os", "import manimgx as m\nimport math, os\n"],
		["dotted foreign root", "import manimgx as m\nimport importlib.util\n"],
	] as const) {
		it(`foreign import: ${label}`, () => {
			const found = problems(scene("self.wait(1)", header));
			assert.ok(found.some((p) => /import of "/.test(p) && /not allowed/.test(p)), found.join("\n"));
		});
	}

	it("dunders other than __init__ are refused", () => {
		for (const body of ["x = ().__class__", "self.__dict__", "__builtins__"]) {
			const found = problems(scene(body));
			assert.ok(found.some((p) => /dunder/.test(p)), `${body}: ${found.join("\n")}`);
		}
	});

	for (const name of ["open", "eval", "getattr", "exec", "compile", "globals", "breakpoint", "input"]) {
		it(`bare builtin: ${name}`, () => {
			const found = problems(scene(`x = ${name}("a")`));
			assert.ok(found.some((p) => p.includes(`"${name}"`)), found.join("\n"));
		});
	}

	it("an attribute that merely shares a banned name is fine", () => {
		assert.equal(checkScene(scene("self.camera.open = 1")).ok, true);
	});

	it("numpy file/raw-memory members are refused", () => {
		for (const body of ['np.load("x.npy")', 'arr.tofile("x")', 'np.savetxt("x", arr)', "np.memmap"]) {
			const found = problems(scene(body, "import manimgx as m\nimport numpy as np\n"));
			assert.ok(found.some((p) => /file or raw-memory/.test(p)), `${body}: ${found.join("\n")}`);
		}
	});

	it("narration and sound are refused (silent v1)", () => {
		assert.ok(problems(scene('self.say("hello")')).some((p) => /narration/.test(p)));
		assert.ok(problems(scene('self.add_sound("click.wav")')).some((p) => /sound/.test(p)));
		assert.ok(problems(scene('self.play(m.Write(t), m.Sound("w.mp3"))')).some((p) => /sound/.test(p)));
	});

	it("exactly one Scene subclass is required", () => {
		const none = problems("import manimgx as m\nclass Helper(m.VGroup):\n    pass\n");
		assert.ok(none.some((p) => /exactly ONE Scene subclass \(found 0\)/.test(p)), none.join("\n"));
		const two = problems(`${scene("self.wait(1)")}\nclass T(m.Scene):\n    def construct(self) -> None:\n        self.wait(1)\n`);
		assert.ok(two.some((p) => /\(found 2\)/.test(p)), two.join("\n"));
	});

	it("f-string fields are code: a call inside {…} is caught", () => {
		const found = problems(scene('self.add(m.Text(f"{open(\'/etc/passwd\').read()}"))'));
		assert.ok(found.some((p) => p.includes('"open"')), found.join("\n"));
		const dunder = problems(scene('self.add(m.Text(f"{().__class__}"))'));
		assert.ok(dunder.some((p) => /dunder/.test(p)), dunder.join("\n"));
	});

	it("problems are de-duplicated", () => {
		const found = problems(scene("open(1)\n        open(2)"));
		assert.equal(found.filter((p) => p.includes('"open"')).length, 1);
	});
});

describe("codeOnly", () => {
	it("blanks plain literals and comments but keeps line structure and quotes", () => {
		const out = codeOnly('a = "xy" # c\nb = \'z\'\n');
		assert.equal(out.split("\n").length, 3);
		assert.ok(!out.includes("xy") && !out.includes("# c") && !out.includes("z'"), out);
		assert.ok(out.includes('a = "  "'), out);
	});

	it("keeps f-string contents (their fields are code)", () => {
		assert.ok(codeOnly('t = f"{x + 1}"').includes("{x + 1}"));
	});

	it("handles escapes inside a plain literal without ending it early", () => {
		const out = codeOnly('s = "a\\"open(" + y');
		assert.ok(!out.includes("open"), out);
		assert.ok(out.includes("+ y"), out);
	});
});
