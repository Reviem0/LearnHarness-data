import manimgx as m
import numpy as np
from typing import List, Dict, Optional

BASE = m.BLUE_E
NODE_R = 0.45


class RandomForestTwoTrees(m.Scene):
    def construct(self) -> None:
        title = m.Text("Random forest: m = 2 of D = 4 features at every node", font_size=34)
        title.move_to(np.array([0.0, 3.55, 0.0]))
        self.play(m.Write(title), run_time=1.5)

        names = ["X1", "X2", "X3", "X4"]
        descs = ["contains FREE", "# links", "length", "sender known"]
        xs = [-4.8, -1.6, 1.6, 4.8]
        rects: List[m.RoundedRectangle] = []
        texts: List[m.VGroup] = []
        chips = m.VGroup()
        for i in range(4):
            r = m.RoundedRectangle(width=2.9, height=0.95, corner_radius=0.18)
            r.set_fill(BASE, opacity=0.6).set_stroke(m.BLUE, width=3)
            r.move_to(np.array([xs[i], 2.55, 0.0]))
            t1 = m.Text(names[i], font_size=28, weight=m.BOLD)
            t2 = m.Text(descs[i], font_size=20)
            tg = m.VGroup(t1, t2).arrange(m.DOWN, buff=0.08).move_to(r)
            rects.append(r)
            texts.append(tg)
            chips.add(m.VGroup(r, tg))
        self.play(m.LaggedStart(*[m.FadeIn(c, shift=m.DOWN * 0.2) for c in chips], lag_ratio=0.25), run_time=2)

        cap_pos = np.array([0.0, -3.5, 0.0])
        caption = m.Text("D = 4 features. Each node may look at only m = 2, chosen at random.", font_size=26)
        caption.move_to(cap_pos)
        self.play(m.FadeIn(caption), run_time=1)
        self.wait(2)
        cap_holder: List[m.Mobject] = [caption]

        def set_caption(txt: str, color=m.WHITE) -> None:
            new = m.Text(txt, font_size=26, color=color).move_to(cap_pos)
            self.play(m.FadeOut(cap_holder[0]), m.FadeIn(new), run_time=0.6)
            cap_holder[0] = new

        def chip_anims(lit: List[int]) -> List[m.Animation]:
            anims: List[m.Animation] = []
            for i in range(4):
                if i in lit:
                    anims.append(rects[i].animate.set_fill(m.YELLOW, opacity=0.45).set_stroke(m.YELLOW, width=5, opacity=1))
                    anims.append(texts[i].animate.set_opacity(1))
                else:
                    anims.append(rects[i].animate.set_fill(m.GREY, opacity=0.15).set_stroke(m.GREY, width=2, opacity=0.4))
                    anims.append(texts[i].animate.set_opacity(0.3))
            return anims

        def reset_anims() -> List[m.Animation]:
            anims: List[m.Animation] = []
            for i in range(4):
                anims.append(rects[i].animate.set_fill(BASE, opacity=0.6).set_stroke(m.BLUE, width=3, opacity=1))
                anims.append(texts[i].animate.set_opacity(1))
            return anims

        def make_node(pos: np.ndarray) -> m.VGroup:
            c = m.Circle(radius=NODE_R).set_stroke(m.WHITE, width=3).set_fill(m.BLACK, opacity=1)
            c.move_to(pos)
            lbl = m.Text("?", font_size=26).move_to(c)
            return m.VGroup(c, lbl)

        def edge(a: m.VGroup, b: m.VGroup) -> m.Line:
            pa = a[0].get_center()
            pb = b[0].get_center()
            d = (pb - pa) / np.linalg.norm(pb - pa)
            return m.Line(pa + d * NODE_R, pb - d * NODE_R, stroke_width=3, color=m.GREY_B)

        def do_node(nd: m.VGroup, lit: List[int], scores: Dict[int, str], winner: int,
                    cap_before: str, cap_after: str, extra: Optional[m.Mobject] = None) -> None:
            self.play(nd[0].animate.set_stroke(m.YELLOW, width=5), run_time=0.5)
            anims = chip_anims(lit)
            if extra is not None:
                anims.append(m.FadeIn(extra))
            self.play(*anims, run_time=0.9)
            set_caption(cap_before)
            self.wait(0.6)
            sc = m.VGroup()
            sc_map: Dict[int, m.Text] = {}
            for i in lit:
                t = m.Text(f"{names[i]}: {scores[i]}", font_size=28)
                t.next_to(rects[i], m.DOWN, buff=0.22)
                sc.add(t)
                sc_map[i] = t
            self.play(m.FadeIn(sc, shift=m.UP * 0.15), run_time=0.8)
            self.wait(0.8)
            box = m.SurroundingRectangle(sc_map[winner], color=m.GREEN, buff=0.1, stroke_width=4)
            self.play(m.Create(box), sc_map[winner].animate.set_color(m.GREEN), run_time=0.7)
            set_caption(cap_after, color=m.GREEN)
            new_lbl = m.Text(f"{names[winner]}?", font_size=26).move_to(nd[0])
            self.play(m.Transform(nd[1], new_lbl), nd[0].animate.set_stroke(m.GREEN, width=4), run_time=0.8)
            self.wait(1.2)
            out = [m.FadeOut(sc), m.FadeOut(box)] + reset_anims()
            if extra is not None:
                out.append(m.FadeOut(extra))
            self.play(*out, run_time=0.7)

        # ---------------- TREE 1 ----------------
        t1_label = m.Text("Tree 1 (trained on its own bootstrap sample)", font_size=24, color=m.BLUE_B)
        t1_label.move_to(np.array([0.0, 1.05, 0.0]))
        r1 = make_node(np.array([0.0, 0.15, 0.0]))
        self.play(m.FadeIn(t1_label), run_time=0.7)
        self.play(m.GrowFromCenter(r1), run_time=0.7)

        do_node(r1, [0, 2], {0: "0.30", 2: "0.05"}, 0,
                "Root draws {X1, X3}", "best of the two → split on X1")

        l1 = make_node(np.array([-2.3, -1.75, 0.0]))
        rr1 = make_node(np.array([2.3, -1.75, 0.0]))
        e1 = edge(r1, l1)
        e2 = edge(r1, rr1)
        self.play(m.Create(e1), m.Create(e2), run_time=0.7)
        self.play(m.GrowFromCenter(l1), m.GrowFromCenter(rr1), run_time=0.7)

        do_node(l1, [1, 3], {1: "0.10", 3: "0.15"}, 3,
                "Fresh draw at every node: left child draws {X2, X4}",
                "Best of the two → X4 (0.15 > 0.10)")
        do_node(rr1, [0, 1], {0: "0.12", 1: "0.04"}, 0,
                "Right child draws {X1, X2}",
                "X1 can be used again — it's never banned")

        nodes1 = m.VGroup(r1, l1, rr1, e1, e2)
        self.play(nodes1.animate.scale(0.75).move_to(np.array([-4.6, -0.9, 0.0])),
                  m.FadeOut(t1_label), run_time=1.2)
        t1_short = m.Text("Tree 1", font_size=30, color=m.BLUE_B).next_to(r1, m.UP, buff=0.2)
        self.play(m.FadeIn(t1_short), run_time=0.5)
        tree1 = m.VGroup(t1_short, nodes1)

        # ---------------- TREE 2 ----------------
        t2_label = m.Text("Tree 2 (different bootstrap sample)", font_size=24, color=m.BLUE_B)
        cx = 1.2
        t2_label.move_to(np.array([cx, 1.05, 0.0]))
        r2 = make_node(np.array([cx, 0.15, 0.0]))
        set_caption("Tree 2 (different bootstrap sample)")
        self.play(m.FadeIn(t2_label), m.GrowFromCenter(r2), run_time=0.8)

        not_drawn = m.Text("X1 not drawn this time", font_size=22, color=m.GREY_B)
        not_drawn.next_to(rects[0], m.DOWN, buff=0.22)
        do_node(r2, [1, 3], {1: "0.12", 3: "0.08"}, 1,
                "Root draws {X2, X4} — X1 is not among them",
                "The strongest feature wasn't available, so Tree 2 starts differently",
                extra=not_drawn)

        l2 = make_node(np.array([cx - 1.9, -1.75, 0.0]))
        rr2 = make_node(np.array([cx + 1.9, -1.75, 0.0]))
        e3 = edge(r2, l2)
        e4 = edge(r2, rr2)
        self.play(m.Create(e3), m.Create(e4), run_time=0.6)
        self.play(m.GrowFromCenter(l2), m.GrowFromCenter(rr2), run_time=0.6)

        do_node(l2, [0, 2], {0: "0.25", 2: "0.06"}, 0,
                "Left child: fresh draw {X1, X3}",
                "Best of the two → X1")
        do_node(rr2, [2, 3], {2: "0.09", 3: "0.03"}, 2,
                "Right child: fresh draw {X3, X4}",
                "Best of the two → X3")

        # ---------------- COMPARE ----------------
        nodes2 = m.VGroup(r2, l2, rr2, e3, e4)
        self.play(m.FadeOut(chips), m.FadeOut(t2_label),
                  nodes2.animate.scale(0.75).move_to(np.array([0.3, -0.9, 0.0])), run_time=1.0)
        t2_short = m.Text("Tree 2", font_size=30, color=m.BLUE_B).next_to(r2, m.UP, buff=0.2)
        self.play(m.FadeIn(t2_short), run_time=0.5)
        tree2 = m.VGroup(t2_short, nodes2)
        h1 = m.SurroundingRectangle(r1[0], color=m.YELLOW, buff=0.08, stroke_width=4)
        h2 = m.SurroundingRectangle(r2[0], color=m.YELLOW, buff=0.08, stroke_width=4)
        self.play(m.Create(h1), m.Create(h2), run_time=0.8)
        set_caption("Different roots → different trees → lower correlation ρ")
        self.wait(2.5)
        self.play(m.FadeOut(h1), m.FadeOut(h2), run_time=0.5)

        # ---------------- VOTE ----------------
        t3 = m.RoundedRectangle(width=2.6, height=2.2, corner_radius=0.2)
        t3.set_fill(m.BLACK, opacity=0).set_stroke(m.GREY_B, width=2, opacity=0.5)
        t3.move_to(np.array([4.9, -0.9, 0.0]))
        t3_lbl = m.Text("Tree 3 …", font_size=28, color=m.GREY_B).move_to(t3)
        t3_lbl.set_opacity(0.6)
        tree3 = m.VGroup(t3, t3_lbl)
        self.play(m.FadeIn(tree3), run_time=0.6)

        dot = m.Dot(radius=0.14, color=m.ORANGE).move_to(np.array([0.3, 2.55, 0.0]))
        dot_lbl = m.Text("new email", font_size=24, color=m.ORANGE).next_to(dot, m.UP, buff=0.1)
        self.play(m.FadeIn(dot, shift=m.DOWN * 0.6), m.FadeIn(dot_lbl, shift=m.DOWN * 0.6), run_time=0.8)
        targets = [t1_short.get_top(), t2_short.get_top(), t3.get_top()]
        arrows = [m.Arrow(dot.get_center(), tgt + m.UP * 0.05, buff=0.18, color=m.ORANGE, stroke_width=4)
                  for tgt in targets]
        self.play(*[m.GrowArrow(a) for a in arrows], run_time=1.0)

        out_y = -2.55
        o1 = m.Text("spam", font_size=30, color=m.RED).move_to(np.array([tree1.get_center()[0], out_y, 0.0]))
        o2 = m.Text("spam", font_size=30, color=m.RED).move_to(np.array([tree2.get_center()[0], out_y, 0.0]))
        o3 = m.Text("ham", font_size=30, color=m.GREEN).move_to(np.array([4.9, out_y, 0.0]))
        self.play(m.FadeIn(o1, shift=m.DOWN * 0.2), run_time=0.5)
        self.play(m.FadeIn(o2, shift=m.DOWN * 0.2), run_time=0.5)
        self.play(m.FadeIn(o3, shift=m.DOWN * 0.2), run_time=0.5)
        self.wait(0.6)

        tally = m.Text("spam 2 – ham 1  →  predict spam", font_size=30, color=m.YELLOW)
        tally.move_to(np.array([0.0, -3.0, 0.0]))
        new_cap = m.Text("Combine by majority vote", font_size=26).move_to(np.array([0.0, -3.55, 0.0]))
        self.play(m.Write(tally), m.FadeOut(cap_holder[0]), m.FadeIn(new_cap), run_time=1.2)
        self.wait(3)
