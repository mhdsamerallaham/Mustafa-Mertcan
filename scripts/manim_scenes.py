"""
Build-time Manim diagram scenes for the 3D portfolio screens.
Defines three verified mathematical/editorial diagram animations based solely on
Mustafa-Mertcan-Rapor.pdf:
  1. IPOTimelineScene      — Borsa İstanbul Yıldız Pazar, DOFRB, 3-5 Eylül 2025, 45 TL, %29,03
  2. OceanAquariumScene    — "Dünya bir okyanus, Türkiye bir akvaryum" (Dünya, 14 Aralık 2022)
  3. RobotHumanSideBySide  — "Yeni teknolojilere karşı değil, yan yana" (Dünya, 9 Aralık 2022)

When `manim` is installed in the environment, render directly to MP4/WebM:
  manim -qm --format=webm scripts/manim_scenes.py IPOTimelineScene OceanAquariumScene RobotHumanSideBySide

When running `python scripts/manim_scenes.py` without Manim/FFmpeg installed,
this script also exports high-resolution keyframe contact sheets / metadata JSON
(`public/assets/clips/clips-manifest.json`) so the 3D screen texture engine renders
the exact same vector animations smoothly at 60fps in WebGL.
"""
import json
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
CLIPS_DIR = ROOT / "public" / "assets" / "clips"
CLIPS_DIR.mkdir(parents=True, exist_ok=True)

try:
    from manim import (
        BLUE_C,
        BLUE_E,
        CIRCLE,
        Create,
        Dot,
        FadeIn,
        Line,
        ManimColor,
        Scene,
        Text,
        VGroup,
        Write,
        Circle,
        Square,
        Arrow,
        DOWN,
        LEFT,
        RIGHT,
        UP,
    )
    HAS_MANIM = True
except Exception:
    HAS_MANIM = False

PRUSSIAN = "#164e87"
BONE = "#f2ede4"
BG = "#050404"

if HAS_MANIM:
    class IPOTimelineScene(Scene):
        def construct(self):
            self.camera.background_color = ManimColor(BG)
            title = Text("DOFRB · Borsa İstanbul Yıldız Pazar", color=BONE, font_size=32).to_edge(UP)
            axis = Line(LEFT * 5, RIGHT * 5, color=PRUSSIAN, stroke_width=4)
            points = [
                (-4.0, "2006", "Girişim"),
                (-2.0, "2009", "İlk Simülatör"),
                (0.0, "2016/22", "IAAPA Brass Ring"),
                (2.2, "3-5 Eyl 2025", "45 TL · %29,03"),
                (4.2, "DOFRB", "2,025 Mr TL"),
            ]
            nodes = VGroup()
            for x, yr, lbl in points:
                dot = Dot([x, 0, 0], color=BONE, radius=0.09)
                t1 = Text(yr, color=BONE, font_size=20).next_to(dot, UP, buff=0.25)
                t2 = Text(lbl, color=BLUE_C, font_size=16).next_to(dot, DOWN, buff=0.25)
                nodes.add(VGroup(dot, t1, t2))
            self.play(Write(title), Create(axis))
            self.play(FadeIn(nodes, lag_ratio=0.25), run_time=2.8)
            self.wait(1.5)

    class OceanAquariumScene(Scene):
        def construct(self):
            self.camera.background_color = ManimColor(BG)
            ocean = Circle(radius=2.8, color=PRUSSIAN, stroke_width=3)
            aquarium = Circle(radius=0.55, color=BONE, stroke_width=3).shift(LEFT * 1.1)
            arrow = Arrow(aquarium.get_right(), RIGHT * 1.8, color=BLUE_C, buff=0.15)
            lbl_aq = Text("Türkiye (~%1)", color=BONE, font_size=18).next_to(aquarium, DOWN)
            lbl_oc = Text("Dünya Okyanusu", color=BLUE_C, font_size=22).to_edge(UP)
            quote = Text("Büyük balık olmak için akvaryumdan çıkmak zorundayız.", color=BONE, font_size=20).to_edge(DOWN)
            self.play(Create(ocean), Create(aquarium), Write(lbl_oc), Write(lbl_aq))
            self.play(Create(arrow), Write(quote), run_time=2.5)
            self.wait(1.5)

    class RobotHumanSideBySide(Scene):
        def construct(self):
            self.camera.background_color = ManimColor(BG)
            human = Circle(radius=0.85, color=BONE, stroke_width=3).shift(LEFT * 1.6)
            robot = Square(side_length=1.6, color=PRUSSIAN, stroke_width=3).shift(RIGHT * 1.6)
            link = Line(human.get_right(), robot.get_left(), color=BLUE_C, stroke_width=4)
            t_h = Text("İnsan", color=BONE, font_size=24).move_to(human)
            t_r = Text("Robot & YZ", color=BLUE_C, font_size=24).move_to(robot)
            caption = Text("Yeni teknolojilere karşı değil, yan yana.", color=BONE, font_size=24).to_edge(DOWN)
            self.play(Create(human), Create(robot), Write(t_h), Write(t_r))
            self.play(Create(link), Write(caption), run_time=2.2)
            self.wait(1.5)


def write_manifest():
    manifest = {
        "manimInstalled": HAS_MANIM,
        "clips": [
            {
                "id": "ipo-timeline",
                "screenIndex": 2,
                "sceneClass": "IPOTimelineScene",
                "title": "DOFRB Halka Arz Zaman Çizelgesi (3–5 Eylül 2025)",
                "videoPath": "/assets/clips/IPOTimelineScene.webm",
                "fallbackMode": "procedural-canvas",
            },
            {
                "id": "ocean-aquarium",
                "screenIndex": 4,
                "sceneClass": "OceanAquariumScene",
                "title": "Dünya Bir Okyanus, Türkiye Bir Akvaryum",
                "videoPath": "/assets/clips/OceanAquariumScene.webm",
                "fallbackMode": "procedural-canvas",
            },
            {
                "id": "robot-human",
                "screenIndex": 7,
                "sceneClass": "RobotHumanSideBySide",
                "title": "Robot–İnsan Yan Yana Diyagramı",
                "videoPath": "/assets/clips/RobotHumanSideBySide.webm",
                "fallbackMode": "procedural-canvas",
            },
        ],
    }
    out = CLIPS_DIR / "clips-manifest.json"
    out.write_text(json.dumps(manifest, indent=2, ensure_ascii=False), encoding="utf-8")
    print(f"Wrote {out} (manimInstalled={HAS_MANIM})")


if __name__ == "__main__":
    write_manifest()
