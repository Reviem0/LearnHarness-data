import manimgx as m


class RotateThenAdd(m.Scene):
    def construct(self) -> None:
        plane = m.NumberPlane(
            x_range=[-5, 5, 1], y_range=[-1, 4, 1], x_length=10, y_length=5
        )
        plane.shift(m.DOWN * 1.0)
        self.add(plane)

        def p(x: float, y: float):
            return plane.c2p(x, y)

        def arrow(a, b, color):
            return m.Arrow(start=p(*a), end=p(*b), buff=0, color=color,
                           stroke_width=6, max_tip_length_to_length_ratio=0.25)

        # 1. A
        dot_a = m.Dot(p(0, 0), color=m.WHITE, radius=0.09)
        lab_a = m.Text("A", font_size=28, color=m.WHITE).next_to(dot_a, m.DOWN + m.LEFT, buff=0.1)
        self.play(m.FadeIn(dot_a), m.Write(lab_a), run_time=1.5)
        self.wait(0.5)

        # 2. B with its axes
        dot_b = m.Dot(p(3, 1), color=m.ORANGE, radius=0.09)
        lab_b = m.Text("B", font_size=28, color=m.ORANGE).next_to(dot_b, m.DOWN + m.RIGHT, buff=0.1)
        xb = arrow((3, 1), (3, 2), m.ORANGE)
        yb = arrow((3, 1), (2, 1), m.ORANGE)
        lab_xb = m.Text("x_B", font_size=24, color=m.ORANGE).next_to(xb.get_end(), m.RIGHT, buff=0.15)
        lab_yb = m.Text("y_B", font_size=24, color=m.ORANGE).next_to(yb, m.UP, buff=0.12)
        self.play(m.FadeIn(dot_b), m.Write(lab_b), run_time=0.7)
        self.play(m.GrowArrow(xb), m.GrowArrow(yb), m.FadeIn(lab_xb), m.FadeIn(lab_yb), run_time=1.0)
        self.wait(0.3)

        # 3. green
        cap_pos = m.UP * 3.0
        green = arrow((0, 0), (3, 1), m.GREEN)
        cap1 = m.Text("1. A to B's origin: (3,1)", font_size=30, color=m.GREEN).move_to(cap_pos)
        self.play(m.GrowArrow(green), m.Write(cap1), run_time=1.5)
        self.wait(0.5)

        # 4. red arrows
        red1 = arrow((3, 1), (3, 3), m.RED)
        cap2 = m.Text("2. two steps along x_B", font_size=30, color=m.RED).move_to(cap_pos)
        self.play(m.GrowArrow(red1), m.FadeOut(cap1), m.FadeIn(cap2), run_time=1.2)
        self.wait(0.3)
        red2 = arrow((3, 3), (2, 3), m.RED)
        cap3 = m.Text("one step along y_B", font_size=30, color=m.RED).move_to(cap_pos)
        dot_p = m.Dot(p(2, 3), color=m.YELLOW, radius=0.09)
        lab_p = m.Text("P", font_size=28, color=m.YELLOW).next_to(dot_p, m.UP + m.LEFT, buff=0.1)
        self.play(m.GrowArrow(red2), m.FadeOut(cap2), m.FadeIn(cap3), run_time=1.0)
        self.play(m.FadeIn(dot_p), m.Write(lab_p), run_time=0.5)

        # 5. blue
        blue = arrow((0, 0), (2, 3), m.BLUE)
        cap4 = m.Text("green + red = blue, so P = (3,1) + (-1,2) = (2,3)",
                      font_size=28, color=m.BLUE).move_to(cap_pos)
        self.play(m.GrowArrow(blue), m.FadeOut(cap3), m.FadeIn(cap4), run_time=1.5)
        self.wait(1.5)

        # 6. wrong point
        dot_w = m.Dot(p(-4, 1), color=m.GREY, radius=0.1)
        c = p(-4, 1)
        d = 0.2
        x1 = m.Line(c + m.UL * d, c + m.DR * d, color=m.RED, stroke_width=5)
        x2 = m.Line(c + m.UR * d, c + m.DL * d, color=m.RED, stroke_width=5)
        lab_w = m.Text("subtracting gives (-4,1): not P", font_size=24, color=m.GREY_A)
        lab_w.next_to(dot_w, m.UP, buff=0.25).shift(m.RIGHT * 0.6)
        self.play(m.FadeIn(dot_w), run_time=0.5)
        self.play(m.Create(x1), m.Create(x2), m.FadeIn(lab_w), run_time=1.0)
        self.wait(2.5)
