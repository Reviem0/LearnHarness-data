import math
import numpy as np
import manimgx as m


def sig(z: float) -> float:
    return 1.0 / (1.0 + math.exp(-z))


def fmt(v: float) -> str:
    # v is the small "gap" quantity; choose decimals so 3 significant figures show
    d = max(3, -math.floor(math.log10(v)) + 2)
    return d


class ScalingWeights(m.Scene):
    def construct(self) -> None:
        OX, OY = -6.0, -2.0
        SX, SY = 7.0 / 6.0, 4.1

        def P(x: float, y: float) -> np.ndarray:
            return np.array([OX + (x + 3.0) * SX, OY + y * SY, 0.0])

        # axes
        x_axis = m.Arrow(P(-3, 0), P(3, 0) + np.array([0.35, 0, 0]), buff=0, stroke_width=3,
                         max_tip_length_to_length_ratio=0.03, color=m.GREY_A)
        y_axis = m.Arrow(P(-3, 0), P(-3, 1.13), buff=0, stroke_width=3,
                         max_tip_length_to_length_ratio=0.06, color=m.GREY_A)
        ticks = m.VGroup()
        for xv in range(-3, 4):
            ticks.add(m.Line(P(xv, 0) + np.array([0, -0.08, 0]), P(xv, 0) + np.array([0, 0.08, 0]),
                             stroke_width=2, color=m.GREY_A))
            ticks.add(m.MathTex(str(xv), font_size=26).next_to(P(xv, 0), m.DOWN, buff=0.18))
        for yv, s in [(0.5, "0.5"), (1.0, "1")]:
            ticks.add(m.Line(P(-3, yv) + np.array([-0.08, 0, 0]), P(-3, yv) + np.array([0.08, 0, 0]),
                             stroke_width=2, color=m.GREY_A))
            ticks.add(m.MathTex(s, font_size=26).next_to(P(-3, yv), m.LEFT, buff=0.15))
        x_lab = m.Text("x", font_size=28).next_to(P(3, 0) + np.array([0.35, 0, 0]), m.RIGHT, buff=0.12)
        y_lab = m.Text("μ = σ(c·x)", font_size=26).next_to(P(-3, 1.13), m.UP, buff=0.12)

        title = m.Text("Model: μ = σ(c·x)", font_size=34).move_to(np.array([-0.8, 3.6, 0]))

        half = m.DashedLine(P(-3, 0.5), P(3, 0.5), color=m.GREY_B, stroke_width=2)
        boundary = m.DashedLine(P(0, 0), P(0, 1.08), color=m.ORANGE, stroke_width=4)
        b_lab = m.Text("boundary x = 0", font_size=22, color=m.ORANGE).next_to(P(0, 1.02), m.LEFT, buff=0.15)

        g_dot = m.Dot(P(1, 1), radius=0.11, color=m.GREEN)
        g_lab = m.Text("spam (y=1)", font_size=22, color=m.GREEN).next_to(g_dot, m.UP, buff=0.12)
        r_dot = m.Dot(P(-1, 0), radius=0.11, color=m.RED)
        r_lab = m.Text("not spam (y=0)", font_size=22, color=m.RED).move_to(P(-1, 0) + np.array([0, -0.72, 0]))

        self.play(m.Create(x_axis), m.Create(y_axis), m.FadeIn(ticks), m.FadeIn(x_lab), m.FadeIn(y_lab),
                  m.Write(title), run_time=1.5)
        self.play(m.Create(half), m.Create(boundary), m.FadeIn(b_lab), run_time=1.0)
        self.play(m.FadeIn(g_dot), m.FadeIn(g_lab), m.FadeIn(r_dot), m.FadeIn(r_lab), run_time=1.0)
        self.wait(0.5)

        c = m.ValueTracker(0.5)

        def make_curve() -> m.VMobject:
            cv = c.get_value()
            xs = np.linspace(-3, 3, 721)
            pts = [P(float(x), sig(cv * float(x))) for x in xs]
            return m.VMobject(color=m.YELLOW, stroke_width=4).set_points_as_corners(pts)

        curve = make_curve()

        def make_markers() -> m.VGroup:
            cv = c.get_value()
            mu_p = sig(cv)
            mu_n = sig(-cv)
            return m.VGroup(
                m.Line(P(1, 0), P(1, mu_p), color=m.GREEN, stroke_width=3),
                m.Dot(P(1, mu_p), radius=0.07, color=m.GREEN),
                m.Line(P(-1, 0), P(-1, mu_n), color=m.RED, stroke_width=3),
                m.Dot(P(-1, mu_n), radius=0.07, color=m.RED),
            )

        def make_c_label() -> m.Text:
            return m.Text(f"c = {c.get_value():.2f}", font_size=34, color=m.YELLOW).move_to(np.array([5.4, 3.6, 0]))

        def make_readout() -> m.VGroup:
            cv = c.get_value()
            gap = sig(-cv)  # = 1 - mu at x=1
            mu = 1.0 - gap
            loss = math.log1p(math.exp(-cv))
            dm = fmt(gap)
            dl = fmt(loss)
            lines = m.VGroup(
                m.Text("spam point (x = 1):", font_size=24, color=m.GREEN),
                m.Text(f"μ = σ(c) = {mu:.{dm}f}", font_size=24),
                m.Text(f"loss = −log μ = {loss:.{dl}f}", font_size=24),
                m.Text("non-spam point (x = −1):", font_size=24, color=m.RED),
                m.Text(f"1 − μ = {mu:.{dm}f}", font_size=24),
                m.Text(f"loss = −log(1 − μ) = {loss:.{dl}f}", font_size=24),
            ).arrange(m.DOWN, aligned_edge=m.LEFT, buff=0.2)
            lines[3].shift(m.DOWN * 0.25)
            lines[4].shift(m.DOWN * 0.25)
            lines[5].shift(m.DOWN * 0.25)
            lines.shift(np.array([1.9, 2.2, 0]) - lines.get_corner(m.UL))
            return lines

        self.play(m.Create(curve), run_time=1.5)
        curve.add_updater(lambda mob: mob.become(make_curve()))
        markers = make_markers()
        c_lab = make_c_label()
        readout = make_readout()
        self.play(m.FadeIn(c_lab), m.Create(markers), run_time=1.0)
        self.play(m.FadeIn(readout), run_time=1.0)
        markers.add_updater(lambda mob: mob.become(make_markers()))
        c_lab.add_updater(lambda mob: mob.become(make_c_label()))
        readout.add_updater(lambda mob: mob.become(make_readout()))
        self.wait(0.5)

        # sweep c with lingering stops
        for target, rt in [(1.0, 1.8), (2.0, 1.8), (5.0, 2.2), (10.0, 2.0)]:
            self.play(c.animate.set_value(target), run_time=rt, rate_func=m.smooth)
            self.wait(1.0)

        cap1 = m.Text("boundary never moves", font_size=28, color=m.ORANGE).move_to(np.array([0, -3.4, 0]))
        self.play(m.FadeIn(cap1), m.Indicate(boundary, color=m.YELLOW, scale_factor=1.05),
                  m.Indicate(b_lab, color=m.YELLOW), run_time=1.5)
        self.wait(0.5)

        cap2 = m.VGroup(
            m.Text("Bigger c → same boundary, more confident → lower loss.", font_size=26),
            m.Text("On separable data nothing stops c from growing.", font_size=26),
        ).arrange(m.DOWN, buff=0.15).move_to(np.array([0, -3.4, 0]))
        self.play(m.FadeOut(cap1), m.FadeIn(cap2), run_time=1.0)
        self.wait(6.0)
