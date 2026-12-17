import math
from typing import Callable
import numpy as np
import manimgx as m

DEG = math.pi / 180


def bowl(a: float, b: float) -> float:
    return 0.5 * a * a + 0.25 * a * b + 0.4 * b * b


def saddle(a: float, b: float) -> float:
    return 0.5 * a * a - 0.5 * b * b


class ConvexSlices(m.ThreeDScene):
    def construct(self) -> None:
        self.set_camera_orientation(phi=65 * DEG, theta=-70 * DEG, zoom=0.9)
        axes = m.ThreeDAxes(
            x_range=[-2.5, 2.5, 1], y_range=[-2.5, 2.5, 1], z_range=[-2.5, 5, 1],
            x_length=5, y_length=5, z_length=4.5,
        )
        labels = axes.get_axis_labels(
            x_label=m.MathTex("w_1"), y_label=m.MathTex("w_2"), z_label=m.MathTex("L")
        )

        def surf(f: Callable[[float, float], float], col: m.ManimColor) -> m.Surface:
            s = m.Surface(
                lambda u, v: axes.c2p(u, v, f(u, v)),
                u_range=[-2, 2], v_range=[-2, 2], resolution=(20, 20),
                fill_opacity=0.45, checkerboard_colors=[col, col],
                stroke_width=0.3, stroke_color=m.WHITE,
            )
            return s

        def tmax(c: float, s: float) -> float:
            return 2.0 / max(abs(c), abs(s))

        def curve(f: Callable[[float, float], float], th: float, col: m.ManimColor) -> m.ParametricFunction:
            c, s = math.cos(th), math.sin(th)
            T = tmax(c, s)
            return m.ParametricFunction(
                lambda t: axes.c2p(t * c, t * s, f(t * c, t * s)),
                t_range=[-T, T], color=col, stroke_width=7,
            )

        def plane(th: float, zlo: float, zhi: float) -> m.Polygon:
            c, s = math.cos(th), math.sin(th)
            T = tmax(c, s)
            return m.Polygon(
                axes.c2p(-T * c, -T * s, zlo), axes.c2p(T * c, T * s, zlo),
                axes.c2p(T * c, T * s, zhi), axes.c2p(-T * c, -T * s, zhi),
                fill_color=m.GREY_B, fill_opacity=0.2, stroke_color=m.GREY_B, stroke_width=1,
            )

        def arrow(th: float) -> m.Arrow3D:
            return m.Arrow3D(
                start=axes.c2p(0, 0, 0),
                end=axes.c2p(1.6 * math.cos(th), 1.6 * math.sin(th), 0),
                color=m.GREEN,
            )

        def fixed(mob: m.Mobject) -> m.Mobject:
            self.add_fixed_in_frame_mobjects(mob)
            self.remove(mob)
            return mob

        # ---------- Part 1: bowl ----------
        title = fixed(m.MathTex(r"\text{Convex: } H \succeq 0", font_size=44).to_edge(m.UP, buff=0.3))
        s1 = surf(bowl, m.BLUE)
        self.play(m.Create(axes), m.FadeIn(labels), m.Write(title), run_time=2)
        self.play(m.FadeIn(s1), run_time=1.5)
        P = m.Dot3D(axes.c2p(0, 0, 0), color=m.WHITE, radius=0.08)
        Plab = m.MathTex("P", font_size=36).rotate(math.pi / 2, m.RIGHT).rotate(40 * DEG, m.OUT)
        Plab.move_to(axes.c2p(0.35, -0.35, 0.45))
        self.play(m.FadeIn(P), m.FadeIn(Plab), run_time=0.8)

        dirs = [((1, 0), "(1,0)"), ((0, 1), "(0,1)"), ((1, 1), "(1,1)"), ((1, -1), "(1,-1)")]
        Hb = np.array([[1.0, 0.25], [0.25, 0.8]])
        cur_arrow = None
        cur_plane = None
        cur_curve = None
        cur_lab = None
        for (vx, vy), name in dirs:
            th = math.atan2(vy, vx)
            q = float(np.array([vx, vy]) @ Hb @ np.array([vx, vy]))
            a = arrow(th)
            pl = plane(th, 0, 4.8)
            cv = curve(bowl, th, m.YELLOW)
            lab = fixed(m.MathTex(
                r"v=" + name + r"\\ v^\top H v = " + f"{q:.1f}" + r" > 0", font_size=34,
            ).to_corner(m.UR, buff=0.5).shift(m.DOWN * 0.8))
            lab.set_color_by_tex(">", m.YELLOW)
            if cur_arrow is None:
                self.play(m.FadeIn(a), m.FadeIn(pl), run_time=0.8)
                self.play(m.Create(cv), m.FadeIn(lab), run_time=1.0)
            else:
                self.play(
                    m.ReplacementTransform(cur_arrow, a), m.ReplacementTransform(cur_plane, pl),
                    m.FadeOut(cur_curve), m.FadeOut(cur_lab), run_time=0.8,
                )
                self.play(m.Create(cv), m.FadeIn(lab), run_time=1.0)
            self.wait(0.7)
            cur_arrow, cur_plane, cur_curve, cur_lab = a, pl, cv, lab

        # continuous rotation
        theta = m.ValueTracker(-math.pi / 4)
        live_a = m.always_redraw(lambda: arrow(theta.get_value()))
        live_p = m.always_redraw(lambda: plane(theta.get_value(), 0, 4.8))
        live_c = m.always_redraw(lambda: curve(bowl, theta.get_value(), m.YELLOW))
        genlab = fixed(m.MathTex(r"\text{any } v:\ v^\top H v > 0", font_size=34)
                       .to_corner(m.UR, buff=0.5).shift(m.DOWN * 0.8))
        self.remove(cur_arrow, cur_plane, cur_curve)
        self.add(live_a, live_p, live_c)
        self.play(m.FadeOut(cur_lab), m.FadeIn(genlab), run_time=0.5)
        self.play(theta.animate.set_value(-math.pi / 4 + math.pi), run_time=6, rate_func=m.linear)
        cap1 = fixed(m.Text(
            "every direction bends up \u2192 one bowl, any flat point is the global minimum",
            font_size=24,
        ).to_edge(m.DOWN, buff=0.35))
        self.play(m.FadeIn(cap1), run_time=0.8)
        self.wait(2)

        # ---------- Part 2: saddle ----------
        for mob in (live_a, live_p, live_c):
            mob.clear_updaters()
        title2 = fixed(m.MathTex(r"\text{Not convex: some direction bends down}", font_size=44)
                       .to_edge(m.UP, buff=0.3))
        s2 = surf(saddle, m.RED)
        self.play(
            m.FadeOut(live_a), m.FadeOut(live_p), m.FadeOut(live_c), m.FadeOut(genlab),
            m.FadeOut(cap1), run_time=0.8,
        )
        self.play(m.Transform(s1, s2), m.Transform(title, title2), run_time=2)
        self.wait(0.5)

        a1 = arrow(0.0)
        p1 = plane(0.0, -2.2, 2.2)
        c1 = curve(saddle, 0.0, m.YELLOW)
        l1 = fixed(m.MathTex(r"v=(1,0):\ v^\top H v = 1 > 0", font_size=34, color=m.YELLOW)
                   .to_corner(m.UR, buff=0.5).shift(m.DOWN * 0.8))
        self.play(m.FadeIn(a1), m.FadeIn(p1), run_time=0.7)
        self.play(m.Create(c1), m.FadeIn(l1), run_time=1.0)
        self.wait(1)

        a2 = arrow(math.pi / 2)
        p2 = plane(math.pi / 2, -2.2, 2.2)
        c2 = curve(saddle, math.pi / 2, m.RED)
        l2 = fixed(m.MathTex(r"v=(0,1):\ v^\top H v = -1 < 0\ \times", font_size=34, color=m.RED)
                   .next_to(l1, m.DOWN, buff=0.3).align_to(l1, m.RIGHT))
        self.play(m.ReplacementTransform(a1, a2), m.ReplacementTransform(p1, p2), run_time=0.8)
        self.play(m.Create(c2), m.FadeIn(l2), run_time=1.0)
        self.wait(0.8)
        cap2 = fixed(m.Text("one downward direction is enough to break convexity", font_size=26)
                     .to_edge(m.DOWN, buff=0.35))
        self.play(m.FadeIn(cap2), run_time=0.8)
        self.wait(2)

        # ---------- Part 3 ----------
        final = fixed(m.MathTex(r"\text{Convex} \iff v^\top H v \ge 0 \ \text{ for every direction } v",
                                font_size=48))
        everything = [mo for mo in self.mobjects]
        self.play(*[m.FadeOut(mo) for mo in everything], run_time=1)
        self.play(m.Write(final), run_time=1.5)
        self.wait(3)
