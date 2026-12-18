import math
import numpy as np
import manimgx as m


def nll(c: float) -> float:
    return math.log(1.0 + math.exp(-c))


def cstar(lam: float) -> float:
    lo, hi = 0.0, 20.0
    for _ in range(60):
        mid = 0.5 * (lo + hi)
        d = -1.0 / (1.0 + math.exp(mid)) + 2.0 * lam * mid
        if d > 0:
            hi = mid
        else:
            lo = mid
    return 0.5 * (lo + hi)


def xmax_for(f, top: float = 1.4) -> float:
    if f(6.0) <= top:
        return 6.0
    lo, hi = 0.0, 6.0
    for _ in range(40):
        mid = 0.5 * (lo + hi)
        if f(mid) > top:
            hi = mid
        else:
            lo = mid
    return lo


class BowlNoBottom(m.Scene):
    def construct(self) -> None:
        ax = m.Axes(
            x_range=[0, 6, 1],
            y_range=[0, 1.4, 0.2],
            x_length=8,
            y_length=4.4,
            tips=False,
            axis_config={"include_numbers": True, "font_size": 22},
        ).move_to(m.LEFT * 1.6 + m.DOWN * 0.15)
        xlab = m.Text("c (size of weights)", font_size=24).next_to(ax.x_axis, m.DOWN, buff=0.45)
        ylab = m.Text("loss", font_size=24).next_to(ax.y_axis, m.UP, buff=0.15)

        title = m.Text("Unregularised NLL on separable data", font_size=34).to_edge(m.UP, buff=0.3)
        self.play(m.FadeIn(title), m.Create(ax), m.FadeIn(xlab), m.FadeIn(ylab), run_time=1.5)

        nll_curve = ax.plot(nll, x_range=[0, 6], color=m.YELLOW, stroke_width=4)
        def legend(txt: m.Mobject, col, y: float) -> m.VGroup:
            sw = m.Line(m.LEFT * 0.3, m.RIGHT * 0.3, color=col, stroke_width=5)
            g = m.VGroup(sw, txt).arrange(m.RIGHT, buff=0.2)
            g.move_to(m.RIGHT * 4.6 + m.UP * y, aligned_edge=m.LEFT)
            return g

        nll_lab = legend(m.Text("NLL", font_size=26, color=m.YELLOW), m.YELLOW, 0.4)
        self.play(m.Create(nll_curve), m.FadeIn(nll_lab), run_time=1.5)

        zero_line = m.DashedLine(ax.c2p(0, 0), ax.c2p(6, 0), color=m.GREY_B, stroke_width=3)
        zero_lab = m.Text("0 (never reached)", font_size=22, color=m.GREY_B).next_to(ax.c2p(6, 0), m.RIGHT, buff=0.2)
        self.play(m.Create(zero_line), m.FadeIn(zero_lab), run_time=1)

        cap1 = m.Text("always downhill, never flat: a bowl with no bottom", font_size=26).to_edge(m.DOWN, buff=0.25)
        cb = m.ValueTracker(0.0)
        ball = m.Dot(radius=0.11, color=m.WHITE)
        ball.add_updater(lambda d: d.move_to(ax.c2p(cb.get_value(), nll(cb.get_value())) + m.UP * 0.1))
        self.add(ball)
        self.play(m.FadeIn(cap1), cb.animate.set_value(6.0), run_time=3.5, rate_func=lambda t: t * t)
        ball.clear_updaters()
        self.play(ball.animate.move_to(m.RIGHT * 7.6 + ax.c2p(6, nll(6)) * m.UP + m.UP * 0.1), run_time=0.8, rate_func=m.linear)
        self.remove(ball)
        inf_arrow = m.Arrow(ax.c2p(6, 0.3), ax.c2p(6, 0.3) + m.RIGHT * 1.6, color=m.WHITE, buff=0)
        inf_lab = m.MathTex(r"c \to \infty", font_size=34).next_to(inf_arrow, m.UP, buff=0.1)
        self.play(m.GrowArrow(inf_arrow), m.FadeIn(inf_lab), run_time=0.8)
        self.wait(1.2)

        # Step 2
        lam = m.ValueTracker(0.05)
        title2 = m.Text("Add L2 penalty, λ = 0.05", font_size=34).to_edge(m.UP, buff=0.3)

        def pen_f(c: float) -> float:
            return lam.get_value() * c * c

        def tot_f(c: float) -> float:
            return nll(c) + lam.get_value() * c * c

        pen_curve = m.always_redraw(
            lambda: ax.plot(pen_f, x_range=[0, xmax_for(pen_f)], color=m.BLUE, stroke_width=4)
        )
        pen_lab = legend(m.MathTex(r"\lambda c^2", font_size=34, color=m.BLUE), m.BLUE, -0.2)
        cap2 = m.Text("NLL can save at most what's left above 0; penalty grows without limit", font_size=24).to_edge(m.DOWN, buff=0.25)
        self.play(
            m.FadeOut(inf_arrow), m.FadeOut(inf_lab),
            m.Transform(title, title2), m.FadeOut(cap1), run_time=1
        )
        self.play(m.Create(pen_curve), m.FadeIn(pen_lab), m.FadeIn(cap2), run_time=2)
        self.wait(5)

        # Step 3
        tot_curve = m.always_redraw(
            lambda: ax.plot(tot_f, x_range=[0, xmax_for(tot_f)], color=m.GREEN, stroke_width=5)
        )
        tot_lab = legend(m.Text("total", font_size=26, color=m.GREEN), m.GREEN, -0.8)
        self.play(m.Create(tot_curve), m.FadeIn(tot_lab), m.FadeOut(cap2), run_time=2)

        cap3 = m.Text("finite minimiser", font_size=28).to_edge(m.DOWN, buff=0.25)
        ball2 = m.Dot(radius=0.11, color=m.WHITE)
        cb2 = m.ValueTracker(0.0)
        ball2.add_updater(lambda d: d.move_to(ax.c2p(cb2.get_value(), tot_f(cb2.get_value())) + m.UP * 0.1))
        self.add(ball2)
        c0 = cstar(0.05)
        self.play(cb2.animate.set_value(c0 + 0.7), run_time=1.6)
        self.play(cb2.animate.set_value(c0 - 0.3), run_time=0.9)
        self.play(cb2.animate.set_value(c0), run_time=0.7)

        min_dot = m.always_redraw(
            lambda: m.Dot(ax.c2p(cstar(lam.get_value()), tot_f(cstar(lam.get_value()))), radius=0.09, color=m.RED)
        )
        min_vline = m.always_redraw(
            lambda: m.DashedLine(
                ax.c2p(cstar(lam.get_value()), 0),
                ax.c2p(cstar(lam.get_value()), tot_f(cstar(lam.get_value()))),
                color=m.RED, stroke_width=2,
            )
        )
        cs_lab = m.MathTex(r"c^* \approx 1.63", font_size=30, color=m.RED).next_to(ax.c2p(c0, tot_f(c0)), m.UP, buff=0.35)
        ball2.clear_updaters()
        self.play(m.FadeOut(ball2), m.FadeIn(min_dot), m.Create(min_vline), m.FadeIn(cs_lab), m.FadeIn(cap3), run_time=1)
        self.wait(2.8)

        # Step 4
        lam_lab = m.always_redraw(
            lambda: m.MathTex(r"\lambda = %.3f" % lam.get_value(), font_size=34).move_to(m.RIGHT * 4.9 + m.UP * 1.9)
        )
        cs_live = m.always_redraw(
            lambda: m.MathTex(r"c^* = %.2f" % cstar(lam.get_value()), font_size=34, color=m.RED).move_to(m.RIGHT * 4.9 + m.UP * 1.2)
        )
        cap4 = m.Text("smaller λ → larger c*, but still finite", font_size=28).to_edge(m.DOWN, buff=0.25)
        title3 = m.Text("Shrink the penalty: λ from 0.05 to 0.01", font_size=34).to_edge(m.UP, buff=0.3)
        self.play(
            m.FadeOut(cs_lab), m.FadeIn(lam_lab), m.FadeIn(cs_live),
            m.FadeOut(cap3), m.FadeIn(cap4), m.Transform(title, title3), run_time=1
        )
        self.play(lam.animate.set_value(0.01), run_time=6, rate_func=m.smooth)
        self.wait(2.5)

        # Step 5
        self.play(*[m.FadeOut(mo) for mo in self.mobjects], run_time=1)
        final = m.Text("NLL + λ‖w‖² always has a finite minimum (λ > 0)", font_size=34)
        self.play(m.FadeIn(final), run_time=1)
        self.wait(2.5)
