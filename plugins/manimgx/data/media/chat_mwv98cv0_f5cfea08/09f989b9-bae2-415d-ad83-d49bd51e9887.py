import math
import manimgx as m

PI = math.pi


def partial_sum(n_terms: int):
    def f(t: float) -> float:
        s = 0.0
        for k in range(n_terms):
            h = 2 * k + 1
            s += math.sin(h * t) / h
        return 4.0 / PI * s
    return f


class SquareWaveFourier(m.Scene):
    def construct(self) -> None:
        axes = m.Axes(
            x_range=[0, 4 * PI, PI / 2],
            y_range=[-1.5, 1.5, 0.5],
            x_length=11.5,
            y_length=4.4,
            tips=False,
            axis_config={"color": m.GREY_B, "stroke_width": 2},
        ).move_to(m.DOWN * 0.35)
        t_lab = m.MathTex("t", font_size=34).next_to(axes.x_axis.get_right(), m.RIGHT, buff=0.15)
        ticks = m.VGroup()
        for val, tex in [(PI, r"\pi"), (2 * PI, r"2\pi"), (3 * PI, r"3\pi"), (4 * PI, r"4\pi")]:
            ticks.add(m.MathTex(tex, font_size=42, color=m.GREY_B).next_to(axes.c2p(val, -1.5), m.DOWN, buff=0.15))
        for val in [1, -1]:
            ticks.add(m.MathTex(str(val), font_size=26, color=m.GREY_B).next_to(axes.c2p(0, val), m.LEFT, buff=0.15))

        pts = [(0, 1), (PI, 1), (PI, -1), (2 * PI, -1), (2 * PI, 1), (3 * PI, 1), (3 * PI, -1), (4 * PI, -1)]
        target = m.VGroup()
        for a, b in zip(pts[:-1], pts[1:]):
            target.add(m.DashedLine(axes.c2p(*a), axes.c2p(*b), color=m.GREY, stroke_width=2.5, dash_length=0.1))
        target_label = m.Text("target: square wave", font_size=24, color=m.GREY).move_to([4.6, 2.35, 0])

        formula = m.MathTex(
            r"\text{sum} = \frac{4}{\pi}\left[\sin t + \frac{\sin 3t}{3} + \frac{\sin 5t}{5} + \cdots\right]",
            font_size=40,
        ).move_to([0, 3.3, 0])

        step = 0.004

        def sum_curve(n: int) -> m.VMobject:
            return axes.plot(partial_sum(n), x_range=[0, 4 * PI, step], color=m.BLUE, stroke_width=5)

        def term_curve(h: int) -> m.VMobject:
            return axes.plot(lambda t: 4.0 / (PI * h) * math.sin(h * t), x_range=[0, 4 * PI, step],
                             color=m.ORANGE, stroke_width=3)

        def count_label(n: int) -> m.Text:
            word = "wave" if n == 1 else "waves"
            return m.Text(f"{n} {word}", font_size=30, color=m.BLUE).move_to([-5.3, 2.35, 0])

        self.add(axes, t_lab, ticks, target, target_label, formula)

        # 1. first term (0-4 s)
        curve = sum_curve(1)
        label = count_label(1)
        self.play(m.Create(curve), run_time=2.5)
        self.play(m.FadeIn(label), run_time=0.5)
        self.wait(1.0)

        # 2-4. add 3t, 5t, 7t
        for n in [2, 3, 4]:
            h = 2 * n - 1
            term = term_curve(h)
            term_tex = m.MathTex(
                r"+\,\frac{4}{%d\pi}\sin %dt" % (h, h), font_size=32, color=m.ORANGE
            ).move_to([-2.4, 2.35, 0])
            self.play(m.Create(term), m.FadeIn(term_tex), run_time=1.5)
            self.wait(0.5)
            self.play(
                m.Transform(curve, sum_curve(n)),
                m.Transform(label, count_label(n)),
                m.FadeOut(term),
                m.FadeOut(term_tex),
                run_time=2.0,
            )
            self.wait(1.0)

        # 5. jump to 10 then 25 waves
        self.play(m.Transform(curve, sum_curve(10)), m.Transform(label, count_label(10)), run_time=1.5)
        self.wait(1.5)
        self.play(m.Transform(curve, sum_curve(25)), m.Transform(label, count_label(25)), run_time=2.0)
        up_to = m.MathTex(r"(\text{up to } \sin 49t)", font_size=28, color=m.BLUE).next_to(label, m.RIGHT, buff=0.25)
        self.play(m.FadeIn(up_to), run_time=0.5)
        self.wait(1.5)

        # 6. caption
        caption = m.Text(
            "Slow waves give the overall shape; fast (high-frequency) waves sharpen the edges.",
            font_size=24,
        ).move_to([0, -3.4, 0])
        self.play(m.FadeIn(caption), run_time=1.0)
        self.wait(3.0)
