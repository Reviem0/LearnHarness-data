import manimgx as m
import numpy as np

S = 3.0  # scene units per data unit


def P(x: float, y: float, z: float) -> np.ndarray:
    return np.array([x * S, y * S, z * S]) - np.array([1.5, 1.5, 1.5])


class TwoNeighbourhoods(m.ThreeDScene):
    def construct(self) -> None:
        self.set_camera_orientation(phi=68 * m.DEGREES, theta=-30 * m.DEGREES)
        a = 0.464
        title = m.Text("Evenly spread data in 3 features", font_size=34).to_edge(m.UP, buff=0.3)
        self.add_fixed_in_frame_mobjects(title)
        ROT = 30 * m.DEGREES

        corners = [(i, j, k) for i in (0, 1) for j in (0, 1) for k in (0, 1)]
        edges = m.VGroup()
        for c1 in corners:
            for c2 in corners:
                if c1 < c2 and sum(abs(p - q) for p, q in zip(c1, c2)) == 1:
                    edges.add(m.Line(P(*c1), P(*c2), color=m.GRAY_B, stroke_width=2))
        ax = m.VGroup(
            m.Arrow3D(P(0, 0, 0), P(1.25, 0, 0), color=m.WHITE),
            m.Arrow3D(P(0, 0, 0), P(0, 1.25, 0), color=m.WHITE),
            m.Arrow3D(P(0, 0, 0), P(0, 0, 1.25), color=m.WHITE),
        )
        labels = m.VGroup()
        for name, pos in [("x_1", P(1.38, 0, 0)), ("x_2", P(0, 1.38, 0)), ("x_3", P(0, 0, 1.38))]:
            t = m.MathTex(name, font_size=36)
            t.rotate(90 * m.DEGREES, axis=m.RIGHT).rotate(ROT, axis=m.OUT)
            t.move_to(pos)
            labels.add(t)
        ticks = m.VGroup()
        tick_specs = [("0", (-0.06, -0.08, -0.08)), ("1", (1.0, -0.1, -0.1)),
                      ("1", (-0.1, 1.0, -0.1)), ("1", (-0.1, -0.1, 1.0))]
        for s, q in tick_specs:
            t = m.MathTex(s, font_size=28)
            t.rotate(90 * m.DEGREES, axis=m.RIGHT).rotate(ROT, axis=m.OUT)
            t.move_to(P(*q))
            ticks.add(t)
        self.play(m.Create(edges), m.FadeIn(ax), m.FadeIn(labels), m.FadeIn(ticks), run_time=2)

        rng = np.random.default_rng(7)
        pts = rng.random((300, 3))
        dots = m.VGroup(*[m.Dot3D(P(*p), radius=0.035, color=m.GRAY) for p in pts])
        self.play(m.FadeIn(dots, lag_ratio=0.01), run_time=1.5)

        oc = m.Cube(side_length=a * S, fill_color=m.ORANGE, fill_opacity=0.3, stroke_width=1, stroke_color=m.ORANGE)
        oc.move_to(P(a / 2, a / 2, a / 2))
        lab1 = m.Text("side 0.464 → volume 0.464³ ≈ 0.1 → 10% of points", font_size=26, color=m.ORANGE)
        lab1.to_edge(m.DOWN, buff=0.9)
        self.add_fixed_in_frame_mobjects(lab1)
        lab1.set_opacity(0)
        inside_o = [d for d, p in zip(dots, pts) if max(p) <= a]
        inside_b = [d for d, p in zip(dots, pts) if min(p) >= 1 - a]
        self.play(m.GrowFromPoint(oc, P(0, 0, 0)), lab1.animate.set_opacity(1), run_time=2)
        self.play(*[d.animate.set_color(m.ORANGE) for d in inside_o], run_time=0.8)
        self.wait(0.7)

        bc = m.Cube(side_length=a * S, fill_color=m.BLUE, fill_opacity=0.3, stroke_width=1, stroke_color=m.BLUE)
        bc.move_to(P(1 - a / 2, 1 - a / 2, 1 - a / 2))
        lab2 = m.Text("another 10% neighbourhood", font_size=26, color=m.BLUE)
        lab2.next_to(lab1, m.DOWN, buff=0.15)
        self.add_fixed_in_frame_mobjects(lab2)
        lab2.set_opacity(0)
        self.play(m.GrowFromPoint(bc, P(1, 1, 1)), lab2.animate.set_opacity(1), run_time=2)
        self.play(*[d.animate.set_color(m.BLUE) for d in inside_b], run_time=0.8)
        self.wait(0.5)

        self.play(m.FadeOut(lab1), m.FadeOut(lab2), run_time=0.5)
        self.move_camera(phi=80 * m.DEGREES, theta=-90 * m.DEGREES, run_time=3.5)

        y0, zb = 0.0, -0.08
        br = m.VGroup(
            m.Line(P(a, y0, zb), P(1 - a, y0, zb), color=m.YELLOW, stroke_width=6),
            m.Line(P(a, y0, zb - 0.05), P(a, y0, zb + 0.05), color=m.YELLOW, stroke_width=6),
            m.Line(P(1 - a, y0, zb - 0.05), P(1 - a, y0, zb + 0.05), color=m.YELLOW, stroke_width=6),
            m.DashedLine(P(a, y0, 0), P(a, y0, a), color=m.ORANGE, stroke_width=3),
            m.DashedLine(P(1 - a, y0, 0), P(1 - a, y0, 1), color=m.BLUE, stroke_width=3),
        )
        gl = m.Text("gap 0.072", font_size=30, color=m.YELLOW)
        gl.rotate(90 * m.DEGREES, axis=m.RIGHT)
        gl.move_to(P(0.5, y0, -0.2))
        self.play(m.Create(br), m.FadeIn(gl), run_time=1)
        cap = m.Text("3D: two 10% neighbourhoods can just about sit apart (0.464 + 0.464 = 0.928 < 1)",
                     font_size=24)
        cap.to_edge(m.DOWN, buff=0.35)
        self.add_fixed_in_frame_mobjects(cap)
        cap.set_opacity(0)
        self.play(cap.animate.set_opacity(1), run_time=0.8)
        self.wait(2.5)

        everything = m.Group(edges, ax, labels, ticks, dots, oc, bc, br, gl)
        self.play(m.FadeOut(everything), m.FadeOut(title), m.FadeOut(cap), run_time=1)
        self.set_camera_orientation(phi=0, theta=-90 * m.DEGREES)

        def X(v: float) -> float:
            return -5.0 + 10.0 * v

        def bar(v0: float, v1: float, y: float, col: str, h: float = 0.22) -> m.Rectangle:
            r = m.Rectangle(width=10.0 * (v1 - v0), height=h, fill_color=col, fill_opacity=0.85, stroke_width=0)
            r.move_to(np.array([(X(v0) + X(v1)) / 2, y, 0.0]))
            return r

        def num(v: float, y: float, col: str, s: str) -> m.MathTex:
            t = m.MathTex(s, font_size=26, color=col)
            t.move_to(np.array([X(v), y, 0.0]))
            return t

        rng_t = m.Text("one feature's range", font_size=28).move_to(np.array([0.0, 3.4, 0.0]))
        seg = m.Line(np.array([X(0), 2.8, 0.0]), np.array([X(1), 2.8, 0.0]), stroke_width=4)
        tk = m.VGroup(
            m.Line(np.array([X(0), 2.65, 0.0]), np.array([X(0), 2.95, 0.0])),
            m.Line(np.array([X(1), 2.65, 0.0]), np.array([X(1), 2.95, 0.0])),
            num(0, 2.4, m.WHITE, "0"), num(1, 2.4, m.WHITE, "1"),
        )
        self.play(m.Create(seg), m.FadeIn(rng_t), m.FadeIn(tk), run_time=1)

        r1 = m.Text("3D: side 0.464", font_size=24).move_to(np.array([-5.0, 1.8, 0.0]), aligned_edge=m.LEFT)
        o1 = bar(0, 0.464, 1.3, m.ORANGE)
        b1 = bar(0.536, 1, 1.3, m.BLUE)
        n1 = m.VGroup(num(0.464, 0.95, m.ORANGE, "0.464"), num(0.536, 1.65, m.BLUE, "0.536"))
        self.play(m.FadeIn(r1), m.GrowFromEdge(o1, m.LEFT), m.GrowFromEdge(b1, m.RIGHT), m.FadeIn(n1), run_time=1.5)
        self.wait(1)

        r2 = m.Text("10D: side 0.794", font_size=24).move_to(np.array([-5.0, 0.3, 0.0]), aligned_edge=m.LEFT)
        o2 = bar(0, 0.794, -0.2, m.ORANGE)
        b2 = bar(0.206, 1, -0.5, m.BLUE)
        n2 = m.VGroup(num(0.794, 0.1, m.ORANGE, "0.794"), num(0.206, -0.85, m.BLUE, "0.206"))
        self.play(m.FadeIn(r2), m.GrowFromEdge(o2, m.LEFT), m.GrowFromEdge(b2, m.RIGHT), m.FadeIn(n2), run_time=1.5)
        ov = m.Rectangle(width=10.0 * 0.588, height=0.6, fill_color=m.PURPLE, fill_opacity=0.6,
                         stroke_color=m.PURPLE_A, stroke_width=2)
        ov.move_to(np.array([(X(0.206) + X(0.794)) / 2, -0.35, 0.0]))
        ovl = m.Text("overlap ≥ 0.588 on EVERY feature", font_size=24, color=m.PURPLE_A)
        ovl.move_to(np.array([0.0, -1.3, 0.0]))
        self.play(m.FadeIn(ov), m.FadeIn(ovl), run_time=1)
        self.wait(1)
        eq = m.Text("0.794 + 0.794 = 1.588 > 1 → they must overlap", font_size=26)
        eq.move_to(np.array([0.0, -2.0, 0.0]))
        self.play(m.Write(eq), run_time=1.2)
        self.wait(1)
        fin = m.Text("10D: any two 10% neighbourhoods always share points.\n'Local' no longer means anything.",
                     font_size=26, color=m.YELLOW, line_spacing=1.0)
        fin.move_to(np.array([0.0, -3.1, 0.0]))
        self.play(m.FadeIn(fin), run_time=1)
        self.wait(2.5)
