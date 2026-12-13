import manimgx as m
import numpy as np

AX_Y = -0.8
H = 2.2
FMIN, FMAX = -14.0, 18.0


class SpectrumCopy(m.Scene):
    def construct(self) -> None:
        axis = m.NumberLine(x_range=[-14, 18, 1], length=13, include_tip=False, tick_size=0.07)
        axis.move_to(m.UP * AX_Y)

        def P(f: float, h: float = 0.0) -> np.ndarray:
            return axis.n2p(f) + m.UP * h * H

        def tri(c: float) -> list:
            def hh(f: float) -> float:
                return max(0.0, 1.0 - abs(f - c) / 5.0)
            s = max(c - 5.0, FMIN)
            e = min(c + 5.0, FMAX)
            pts = [P(s, 0.0)]
            if hh(s) > 1e-6:
                pts.append(P(s, hh(s)))
            if s < c < e:
                pts.append(P(c, 1.0))
            if hh(e) > 1e-6:
                pts.append(P(e, hh(e)))
            pts.append(P(e, 0.0))
            return pts

        def copy_poly(c: float) -> m.Polygon:
            return m.Polygon(*tri(c), color=m.BLUE_B, stroke_width=3, fill_color=m.BLUE_B, fill_opacity=0.35)

        # numbers
        nums = m.VGroup()
        for v in range(-14, 19, 2):
            t = m.Text(str(v), font_size=20)
            t.move_to(P(v) + m.DOWN * 0.32)
            nums.add(t)

        def oddnum(v: int) -> m.Text:
            t = m.Text(str(v), font_size=20, color=m.YELLOW)
            t.move_to(P(v) + m.DOWN * 0.32)
            return t

        axlabel = m.Text("frequency (cycles per unit)", font_size=26)
        axlabel.move_to(m.DOWN * 3.5)

        orig = m.Polygon(*tri(0.0), color=m.BLUE, stroke_width=4, fill_color=m.BLUE, fill_opacity=0.8)
        orig_lab = m.Text("original spectrum", font_size=26, color=m.BLUE)
        orig_lab.next_to(P(0, 1.0), m.UP, buff=0.2)
        eL = m.Text("-5", font_size=26, color=m.BLUE).move_to(P(-5) + m.DOWN * 0.85)
        eR = m.Text("+5", font_size=26, color=m.BLUE).move_to(P(5) + m.DOWN * 0.85)

        self.play(m.Create(axis), m.FadeIn(nums), m.FadeIn(axlabel), run_time=1.5)
        self.play(m.FadeIn(orig), m.FadeIn(orig_lab), m.FadeIn(eL), m.FadeIn(eR), run_time=1.5)
        self.wait(1)

        # Step 1
        top = m.Text("Sample at fₛ = 8: every frequency f gets a twin at f + 8", font_size=30)
        top.move_to(m.UP * 3.4)
        self.play(m.Write(top), run_time=1)
        self.wait(1)

        # Step 2
        static_copy = copy_poly(0.0)
        self.play(m.FadeIn(static_copy), run_time=1)
        s = m.ValueTracker(0.0)
        cR = m.always_redraw(lambda: copy_poly(s.get_value()))
        self.remove(static_copy)
        self.add(cR)

        def shift_lab() -> m.Mobject:
            v = s.get_value()
            return m.Text(f"shift {v:+.1f}", font_size=24, color=m.WHITE).move_to(P(v, 1.0) + m.UP * 0.95)

        def shift_arrow() -> m.Mobject:
            v = s.get_value()
            if v < 0.3:
                return m.VGroup()
            return m.Arrow(P(-5, 0.12), P(-5 + v, 0.12), buff=0, color=m.YELLOW, stroke_width=4,
                           max_tip_length_to_length_ratio=0.15)

        sl = m.always_redraw(shift_lab)
        sa = m.always_redraw(shift_arrow)
        self.add(sl, sa)
        self.play(s.animate.set_value(8.0), run_time=3, rate_func=m.smooth)
        sl.clear_updaters()
        sa.clear_updaters()
        copy_lab = m.Text("copy at fₛ = 8", font_size=26, color=m.BLUE_B)
        copy_lab.next_to(P(8, 1.0), m.UP, buff=0.2)
        self.play(m.FadeOut(sl), m.FadeOut(sa), m.FadeIn(copy_lab), run_time=1)
        n3 = oddnum(3)
        lab3 = m.Text("-5 + 8 = 3", font_size=24, color=m.BLUE_B).move_to(P(3) + m.DOWN * 1.4)
        lab13 = m.Text("5 + 8 = 13", font_size=24, color=m.BLUE_B).move_to(P(13) + m.DOWN * 1.4)
        self.play(m.FadeIn(n3), m.FadeIn(lab3), m.FadeIn(lab13), run_time=1)
        dot = m.Dot(P(-5), color=m.YELLOW, radius=0.1)
        self.add(dot)
        self.play(dot.animate.move_to(P(3)), run_time=1.5, path_arc=-1.2)
        dot_lab = m.Text("twin of −5 lands at 3", font_size=24, color=m.YELLOW)
        dot_lab.move_to(P(3) + m.DOWN * 1.95)
        self.play(m.FadeIn(dot_lab), run_time=0.5)

        # Step 3
        redR = m.Polygon(P(3, 0), P(4, 0.2), P(5, 0), color=m.RED, stroke_width=2, fill_color=m.RED, fill_opacity=0.75)
        coll_lab = m.Text("collision 3 to 5 → aliasing", font_size=26, color=m.RED)
        coll_lab.move_to(m.UP * 2.45 + m.RIGHT * P(4)[0])
        coll_arr = m.Arrow(coll_lab.get_bottom(), P(4, 0.25), buff=0.1, color=m.RED, stroke_width=3)
        n5 = oddnum(5)
        self.play(m.FadeIn(redR), m.FadeIn(n5), run_time=1)
        self.play(m.FadeIn(coll_lab), m.GrowArrow(coll_arr), run_time=1)
        top2 = m.Text("Copy's left edge fₛ − 5 = 3 is below original's right edge 5", font_size=28)
        top2.move_to(top)
        self.play(m.Transform(top, top2), run_time=1.5)
        self.wait(1.5)

        # Step 4
        static_L = copy_poly(-8.0)
        redL = m.Polygon(P(-5, 0), P(-4, 0.2), P(-3, 0), color=m.RED, stroke_width=2, fill_color=m.RED, fill_opacity=0.75)
        self.play(m.FadeIn(static_L), m.FadeIn(redL), run_time=1.5)
        self.wait(0.5)
        s2 = m.ValueTracker(-8.0)
        cL = m.always_redraw(lambda: copy_poly(s2.get_value()))
        self.remove(static_L)
        self.add(cL)
        self.bring_to_front(redL)

        # Step 5
        top3 = m.Text("Now try fₛ = 12", font_size=30).move_to(top)
        self.play(m.Transform(top, top3),
                  m.FadeOut(redR), m.FadeOut(redL), m.FadeOut(coll_lab), m.FadeOut(coll_arr),
                  m.FadeOut(dot), m.FadeOut(dot_lab), m.FadeOut(lab3), m.FadeOut(lab13),
                  m.FadeOut(n3), m.FadeOut(n5), m.FadeOut(copy_lab), run_time=1)
        self.play(s.animate.set_value(12.0), s2.animate.set_value(-12.0), run_time=3, rate_func=m.smooth)
        copy_lab2 = m.Text("copy at fₛ = 12", font_size=26, color=m.BLUE_B)
        copy_lab2.next_to(P(12, 1.0), m.UP, buff=0.2)
        lab7 = m.Text("-5 + 12 = 7", font_size=24, color=m.BLUE_B).move_to(P(7) + m.DOWN * 1.4)
        lab17 = m.Text("5 + 12 = 17", font_size=24, color=m.BLUE_B).move_to(P(15.5) + m.DOWN * 1.4)
        n7 = oddnum(7)
        nm7 = oddnum(-7)
        nm5 = oddnum(-5)
        n5b = oddnum(5)
        gR = m.Polygon(P(5, 0), P(7, 0), P(7, 0.55), P(5, 0.55), stroke_width=0, fill_color=m.GREEN, fill_opacity=0.6)
        gL = m.Polygon(P(-7, 0), P(-5, 0), P(-5, 0.55), P(-7, 0.55), stroke_width=0, fill_color=m.GREEN, fill_opacity=0.6)
        gap_lab = m.Text("gap: no collision", font_size=26, color=m.GREEN)
        gap_lab.move_to(m.UP * 2.45 + m.RIGHT * P(0)[0])
        gap_lab.move_to(m.UP * 2.6 + m.RIGHT * P(0)[0])
        gaR = m.Arrow(gap_lab.get_right() + m.RIGHT * 0.1, P(6.3, 0.6), buff=0.1, color=m.GREEN, stroke_width=3)
        gaL = m.Arrow(gap_lab.get_left() + m.LEFT * 0.1, P(-6.3, 0.6), buff=0.1, color=m.GREEN, stroke_width=3)
        self.play(m.FadeIn(copy_lab2), m.FadeIn(lab7), m.FadeIn(lab17), m.FadeIn(n7), m.FadeIn(nm7),
                  m.FadeIn(nm5), m.FadeIn(n5b), run_time=1)
        self.play(m.FadeIn(gR), m.FadeIn(gL), m.FadeIn(gap_lab), m.GrowArrow(gaR), m.GrowArrow(gaL), run_time=1.5)
        top4 = m.Text("No overlap when fₛ − 5 > 5, i.e. fₛ > 2·fₘₐₓ = 10", font_size=30).move_to(top)
        self.play(m.Transform(top, top4), run_time=1.5)
        self.wait(2.5)
