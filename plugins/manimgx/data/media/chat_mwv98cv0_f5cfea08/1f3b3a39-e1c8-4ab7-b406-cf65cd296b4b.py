import math
from typing import Callable, List, Tuple
import manimgx as m

T_END = 4 * math.pi


def p(t: float) -> float:
    return 2 * math.sin(t) + 1 * math.sin(3 * t) + 0.5 * math.sin(6 * t)


def wave(a: float, f: float) -> Callable[[float], float]:
    def g(t: float) -> float:
        return a * math.sin(f * t)
    return g


class FourierUnmix(m.Scene):
    def construct(self) -> None:
        # ---------- Step 1: the signal ----------
        title = m.Text("A signal", font_size=40).move_to([0, 3.5, 0])
        big = m.Axes(x_range=[0, T_END, math.pi], y_range=[-3.6, 3.6, 1],
                     x_length=10, y_length=5, tips=False).move_to([0, -0.2, 0])
        big_xl = m.Text("time t", font_size=26).next_to(big.x_axis.get_end(), m.RIGHT, buff=0.15)
        big_yl = m.Text("value", font_size=26).next_to(big.y_axis.get_end(), m.UP, buff=0.15)
        big_curve = big.plot(p, x_range=[0, T_END, 0.02], color=m.WHITE, stroke_width=6)
        caption = m.Text("This is all we start with.", font_size=28).move_to([0, -3.45, 0])

        self.play(m.Write(title), run_time=1)
        self.play(m.Create(big), m.FadeIn(big_xl), m.FadeIn(big_yl), run_time=1)
        self.play(m.Create(big_curve), run_time=2)
        self.play(m.FadeIn(caption), run_time=0.5)
        self.wait(1)

        # ---------- Step 2: three hidden waves ----------
        formula = m.MathTex(r"p(t) = 2\sin t + 1\sin 3t + 0.5\sin 6t", font_size=40).move_to([0, 3.3, 0])
        cap2 = m.Text("Hidden inside: three waves added together.", font_size=28).move_to([0, -3.45, 0])
        self.play(m.ReplacementTransform(title, formula), m.ReplacementTransform(caption, cap2), run_time=1)

        comps: List[Tuple[float, float, str, str, str, float, float]] = [
            (2.0, 1.0, m.BLUE, "frequency 1, strength 2", "2", 2.5 * math.pi, 1.5),
            (1.0, 3.0, m.ORANGE, "frequency 3, strength 1", "1", 3.5 * math.pi, -0.45),
            (0.5, 6.0, m.GREEN, "frequency 6, strength 0.5", "0.5", 3.75 * math.pi, -2.15),
        ]
        scale = 0.4
        row_axes: List[m.Axes] = []
        row_waves: List[m.VMobject] = []
        row_labels: List[m.Text] = []
        arrows: List[m.DoubleArrow] = []
        s_labels: List[m.MathTex] = []
        for a, f, col, lab, sl, tp, yc in comps:
            ax = m.Axes(x_range=[0, T_END, math.pi], y_range=[-2, 2, 1],
                        x_length=4.6, y_length=4 * scale, tips=False).move_to([-4.3, yc, 0])
            ax.x_axis.set_color(m.GREY)
            row_axes.append(ax)
            row_waves.append(ax.plot(wave(a, f), x_range=[0, T_END, 0.01], color=col, stroke_width=4))
            lbl = m.Text(lab, font_size=24, color=col)
            lbl.move_to([0, yc + a * scale + 0.27, 0]).align_to(ax, m.LEFT)
            row_labels.append(lbl)
            x0 = ax.c2p(T_END, 0)
            x1 = ax.c2p(T_END, a)
            arr = m.DoubleArrow([x0[0] + 0.3, x0[1], 0], [x1[0] + 0.3, x1[1], 0], buff=0, stroke_width=3,
                                max_tip_length_to_length_ratio=0.3, color=m.WHITE)
            arrows.append(arr)
            s_labels.append(m.MathTex(sl, font_size=30, color=col).next_to(arr, m.RIGHT, buff=0.1))

        copies = [big_curve.copy() for _ in range(3)]
        self.add(*copies)
        self.play(m.FadeOut(big_curve), m.FadeOut(big), m.FadeOut(big_xl), m.FadeOut(big_yl),
                  *[m.Create(ax.x_axis) for ax in row_axes], run_time=1)
        self.play(m.LaggedStart(*[m.Transform(c, w) for c, w in zip(copies, row_waves)], lag_ratio=0.3),
                  run_time=3)
        self.play(*[m.FadeIn(l) for l in row_labels], run_time=1)
        self.play(*[m.GrowFromCenter(ar) for ar in arrows], *[m.FadeIn(s) for s in s_labels], run_time=1.5)
        self.wait(1.5)

        # ---------- Step 3: the spectrum ----------
        cap3 = m.Text("Fourier transform: write down how strong each wave is, at its frequency.",
                      font_size=26).move_to([0, -3.45, 0])
        spec = m.Axes(x_range=[0, 8, 1], y_range=[0, 2.5, 0.5], x_length=4.7, y_length=3.2,
                      tips=False).move_to([4.15, -0.2, 0])
        xnums = m.VGroup(*[m.MathTex(str(k), font_size=24).next_to(spec.c2p(k, 0), m.DOWN, buff=0.15)
                           for k in range(9)])
        ynums = m.VGroup(*[m.MathTex(f"{v:g}", font_size=22).next_to(spec.c2p(0, v), m.LEFT, buff=0.28)
                           for v in [0.5, 1.0, 1.5, 2.0, 2.5]])
        sx = m.Text("frequency ω", font_size=24).next_to(xnums, m.DOWN, buff=0.45)
        sy = m.Text("strength", font_size=24).next_to(spec.y_axis.get_end(), m.UP, buff=0.3)
        self.play(m.ReplacementTransform(cap2, cap3), run_time=1)
        self.play(m.Create(spec), m.FadeIn(xnums), m.FadeIn(ynums), m.FadeIn(sx), m.FadeIn(sy), run_time=1.5)

        bars: List[m.Rectangle] = []
        guides: List[m.DashedLine] = []
        for (a, f, col, _, _, _, _), w, arr in zip(comps, copies, arrows):
            base = spec.c2p(f, 0)
            top = spec.c2p(f, a)
            bar = m.Rectangle(width=0.3, height=top[1] - base[1], color=col,
                              fill_color=col, fill_opacity=1, stroke_width=0)
            bar.move_to([base[0], (base[1] + top[1]) / 2, 0])
            bars.append(bar)
            sl_obj = s_labels[len(guides)]
            g = m.DashedLine([sl_obj.get_right()[0] + 0.08, arr.get_top()[1], 0], top,
                             color=col, stroke_width=2.5, dash_length=0.08)
            guides.append(g)
            self.play(m.Create(g), run_time=0.8)
            self.play(m.ReplacementTransform(w.copy(), bar), run_time=1.2)
            self.wait(0.4)

        zeros = m.VGroup(*[m.MathTex("0", font_size=22, color=m.GREY_B)
                           .next_to(xnums[k], m.DOWN, buff=0.1) for k in [0, 2, 4, 5, 7, 8]])
        self.play(m.FadeIn(zeros), run_time=1)
        self.wait(1.2)

        # ---------- Step 4: two descriptions ----------
        fade_list = [formula, cap3, *copies, *row_labels, *arrows, *s_labels, *guides,
                     *[ax.x_axis for ax in row_axes]]
        self.play(*[m.FadeOut(x) for x in fade_list], run_time=1)
        left = m.Axes(x_range=[0, T_END, math.pi], y_range=[-3.6, 3.6, 1], x_length=4.7, y_length=3.2,
                      tips=False).move_to([-3.95, -0.2, 0])
        lx = m.Text("time t", font_size=24).next_to(left, m.DOWN, buff=0.15)
        ly = m.Text("value", font_size=24).next_to(left.y_axis.get_end(), m.UP, buff=0.12)
        lcurve = left.plot(p, x_range=[0, T_END, 0.01], color=m.WHITE, stroke_width=5)
        ltitle = m.Text("time domain: p(t)", font_size=28).move_to([-3.95, 2.45, 0])
        rtitle = m.Text("frequency domain:\nthe Fourier transform", font_size=26,
                        line_spacing=0.8).move_to([4.15, 2.9, 0])
        self.play(m.Create(left), m.FadeIn(lx), m.FadeIn(ly), m.Create(lcurve), run_time=1.5)
        self.play(m.FadeIn(ltitle), m.FadeIn(rtitle), run_time=1)
        darrow = m.DoubleArrow([-1.25, -0.2, 0], [1.25, -0.2, 0], buff=0, color=m.YELLOW, stroke_width=4)
        dlabel = m.Text("same information,\ntwo descriptions", font_size=22, color=m.YELLOW,
                        line_spacing=0.8).next_to(darrow, m.UP, buff=0.15)
        self.play(m.GrowFromCenter(darrow), m.FadeIn(dlabel), run_time=1)
        self.wait(1.5)

        # ---------- Step 5: inverse ----------
        cap5 = m.Text("Inverse transform: turn each bar back into its wave and add them.",
                      font_size=26).move_to([0, -3.45, 0])
        self.play(m.FadeIn(cap5), m.FadeOut(lcurve), m.FadeOut(left), m.FadeOut(lx), m.FadeOut(ly),
                  m.FadeOut(ltitle), run_time=1)
        new_waves = [ax.plot(wave(a, f), x_range=[0, T_END, 0.01], color=col, stroke_width=4)
                     for ax, (a, f, col, _, _, _, _) in zip(row_axes, comps)]
        self.play(*[m.ReplacementTransform(b.copy(), w) for b, w in zip(bars, new_waves)], run_time=2)
        self.wait(0.5)
        on_left = [left.plot(wave(a, f), x_range=[0, T_END, 0.01], color=col, stroke_width=4)
                   for (a, f, col, _, _, _, _) in comps]
        self.play(m.FadeIn(left), m.FadeIn(lx), m.FadeIn(ly),
                  *[m.Transform(w, t) for w, t in zip(new_waves, on_left)], run_time=1.5)
        self.wait(0.5)
        final_curve = left.plot(p, x_range=[0, T_END, 0.01], color=m.WHITE, stroke_width=5)
        self.play(m.ReplacementTransform(m.VGroup(*new_waves), final_curve), m.FadeIn(ltitle), run_time=1.5)
        self.wait(2.5)
