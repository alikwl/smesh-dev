#!/usr/bin/env python3
"""Generate brand-locked Smesh.dev images, posters, and showcase videos."""

from __future__ import annotations

import math
import os
import shutil
import subprocess
from pathlib import Path

from PIL import Image, ImageDraw, ImageFilter, ImageFont

ROOT = Path(__file__).resolve().parents[1]
PUBLIC = ROOT / "public"
BRAND = PUBLIC / "brand"
IMAGES = PUBLIC / "images"
MEDIA = PUBLIC / "media"
FONTS = Path("/tmp/smesh-fonts/files")
SRC_ASSETS = Path("/opt/cursor/artifacts/assets")

CREAM = (243, 231, 220)
NAVY = (11, 18, 32)
CRIMSON = (217, 30, 42)
SLATE = (107, 114, 128)
SLATE_SOFT = (156, 163, 175)
CREAM_DIM = (232, 216, 202)
NAVY_RAISED = (18, 28, 46)
NAVY_LINE = (36, 48, 68)

FONT_JAKARTA_400 = FONTS / "font-7.ttf"
FONT_JAKARTA_500 = FONTS / "font-8.ttf"
FONT_JAKARTA_700 = FONTS / "font-9.ttf"
FONT_JAKARTA_800 = FONTS / "font-10.ttf"
FONT_PLAYFAIR_700 = FONTS / "font-6.ttf"
FONT_PLAYFAIR_ITALIC = FONTS / "font-4.ttf"
FONT_MONO_400 = FONTS / "font-0.ttf"
FONT_MONO_500 = FONTS / "font-1.ttf"
FONT_MONO_700 = FONTS / "font-2.ttf"


def font(path: Path, size: int) -> ImageFont.FreeTypeFont:
    return ImageFont.truetype(str(path), size)


def ensure_dirs() -> None:
    for path in (BRAND, IMAGES, MEDIA, PUBLIC):
        path.mkdir(parents=True, exist_ok=True)


def paper(size: tuple[int, int], glow: bool = True) -> Image.Image:
    img = Image.new("RGB", size, CREAM)
    noise = Image.effect_noise(size, 18).convert("L")
    grain = Image.merge("RGB", (noise, noise, noise))
    img = Image.blend(img, grain, 0.045)
    if glow:
        overlay = Image.new("RGB", size, CREAM)
        draw = ImageDraw.Draw(overlay, "RGBA")
        w, h = size
        draw.ellipse((-w * 0.18, -h * 0.28, w * 0.42, h * 0.48), fill=(*CRIMSON, 28))
        img = Image.blend(img, overlay, 0.55)
    return img


def recolor_offbrand(im: Image.Image) -> Image.Image:
    """Shift yellow/green/gold/orange pixels into the locked palette."""
    rgba = im.convert("RGBA")
    pixels = rgba.load()
    w, h = rgba.size
    for y in range(h):
        for x in range(w):
            r, g, b, a = pixels[x, y]
            if a == 0:
                continue
            mx, mn = max(r, g, b), min(r, g, b)
            if mx - mn < 28:
                continue
            # yellow / gold / orange
            if r > 150 and g > 110 and b < 120 and r >= g - 10:
                pixels[x, y] = (*CRIMSON, a) if r > 190 and g < 170 else (*SLATE_SOFT, a)
            # green traffic lights
            elif g > 120 and g > r + 25 and g > b + 15:
                pixels[x, y] = (*CREAM, a)
    return rgba.convert("RGB")


def save_webp_png(im: Image.Image, stem: Path, quality: int = 86) -> None:
    im.save(stem.with_suffix(".png"), optimize=True)
    im.save(stem.with_suffix(".webp"), quality=quality, method=6)


def copy_processed(src_name: str, dest_stem: Path, size: tuple[int, int] | None = None) -> Image.Image:
    src = SRC_ASSETS / src_name
    im = recolor_offbrand(Image.open(src).convert("RGB"))
    if size:
        im = im.resize(size, Image.Resampling.LANCZOS)
    save_webp_png(im, dest_stem)
    return im


def draw_hex_logo(size: int = 512) -> Image.Image:
    img = Image.new("RGBA", (size, size), (0, 0, 0, 0))
    draw = ImageDraw.Draw(img)
    cx = cy = size / 2
    r = size * 0.46

    def hex_points(radius: float) -> list[tuple[float, float]]:
        pts = []
        for i in range(6):
            angle = math.radians(-90 + i * 60)
            pts.append((cx + radius * math.cos(angle), cy + radius * math.sin(angle)))
        return pts

    draw.polygon(hex_points(r), fill=NAVY)
    # geometric S from three bars + crimson spine
    s = size
    cream = CREAM
    # top bar
    draw.rounded_rectangle((s * 0.30, s * 0.26, s * 0.70, s * 0.36), radius=s * 0.03, fill=cream)
    # mid crimson bar
    draw.rounded_rectangle((s * 0.30, s * 0.45, s * 0.70, s * 0.55), radius=s * 0.03, fill=CRIMSON)
    # bottom bar
    draw.rounded_rectangle((s * 0.30, s * 0.64, s * 0.70, s * 0.74), radius=s * 0.03, fill=cream)
    # left upper connector
    draw.rounded_rectangle((s * 0.30, s * 0.26, s * 0.40, s * 0.55), radius=s * 0.03, fill=cream)
    # right lower connector
    draw.rounded_rectangle((s * 0.60, s * 0.45, s * 0.70, s * 0.74), radius=s * 0.03, fill=cream)
    return img


def write_svg_logo() -> None:
    svg = """<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" role="img" aria-label="Smesh.dev hexagonal S mark">
  <polygon points="32,2.4 58.2,17.2 58.2,46.8 32,61.6 5.8,46.8 5.8,17.2" fill="#0B1220"/>
  <rect x="19.2" y="16.6" width="25.6" height="6.4" rx="1.6" fill="#F3E7DC"/>
  <rect x="19.2" y="28.8" width="25.6" height="6.4" rx="1.6" fill="#D91E2A"/>
  <rect x="19.2" y="41.0" width="25.6" height="6.4" rx="1.6" fill="#F3E7DC"/>
  <rect x="19.2" y="16.6" width="6.4" height="18.6" rx="1.6" fill="#F3E7DC"/>
  <rect x="38.4" y="28.8" width="6.4" height="18.6" rx="1.6" fill="#F3E7DC"/>
</svg>
"""
    (BRAND / "smesh-logo.svg").write_text(svg)
    (PUBLIC / "favicon.svg").write_text(svg)


def make_og(mascot: Image.Image) -> None:
    canvas = paper((1200, 630), glow=True)
    draw = ImageDraw.Draw(canvas)
    logo = draw_hex_logo(92).resize((72, 72), Image.Resampling.LANCZOS)
    canvas.paste(logo, (64, 56), logo)
    draw.text((150, 70), "SMESH.DEV", font=font(FONT_JAKARTA_800, 28), fill=NAVY)
    draw.text((64, 168), "Software that ships.", font=font(FONT_PLAYFAIR_700, 64), fill=NAVY)
    draw.text((64, 248), "Code you own.", font=font(FONT_PLAYFAIR_ITALIC, 64), fill=CRIMSON)
    draw.text(
        (64, 350),
        "Haider Ali  ·  Founder & Product Engineer",
        font=font(FONT_JAKARTA_500, 26),
        fill=NAVY,
    )
    draw.text(
        (64, 396),
        "100% code ownership. You work directly with the engineer.",
        font=font(FONT_JAKARTA_400, 22),
        fill=SLATE,
    )
    draw.rounded_rectangle((64, 470, 340, 534), radius=10, fill=NAVY)
    draw.text((88, 488), "Independent studio", font=font(FONT_JAKARTA_700, 22), fill=CREAM)

    art = mascot.copy()
    art.thumbnail((520, 420), Image.Resampling.LANCZOS)
    canvas.paste(art, (680, 120))
    canvas.save(PUBLIC / "og-image.png", optimize=True)
    canvas.save(IMAGES / "og-image.webp", quality=88, method=6)


def rounded_rect(draw: ImageDraw.ImageDraw, box, radius, fill, outline=None, width=1):
    draw.rounded_rectangle(box, radius=radius, fill=fill, outline=outline, width=width)


def mac_window(base: Image.Image, box, title: str) -> ImageDraw.ImageDraw:
    draw = ImageDraw.Draw(base)
    x0, y0, x1, y1 = box
    rounded_rect(draw, box, 18, NAVY, outline=(28, 38, 56), width=2)
    rounded_rect(draw, (x0, y0, x1, y0 + 46), 18, (16, 24, 40))
    draw.rectangle((x0, y0 + 28, x1, y0 + 46), fill=(16, 24, 40))
    for i, color in enumerate((CRIMSON, SLATE_SOFT, CREAM)):
        cx = x0 + 22 + i * 18
        cy = y0 + 23
        draw.ellipse((cx - 5, cy - 5, cx + 5, cy + 5), fill=color)
    draw.text((x0 + 86, y0 + 14), title, font=font(FONT_MONO_500, 14), fill=SLATE_SOFT)
    return draw


def wrap_text(draw, text, fnt, max_width):
    words = text.split()
    lines, current = [], ""
    for word in words:
        trial = word if not current else current + " " + word
        if draw.textlength(trial, font=fnt) <= max_width:
            current = trial
        else:
            if current:
                lines.append(current)
            current = word
    if current:
        lines.append(current)
    return lines


def render_console_frame(t: float, w=1280, h=720) -> Image.Image:
    img = paper((w, h), glow=True)
    draw = ImageDraw.Draw(img)
    draw.text((56, 36), "SMESH.DEV  ·  ENGINEERING CONSOLE", font=font(FONT_MONO_500, 16), fill=SLATE)
    tabs = ["SaaS Architecture", "AI Pipeline", "Security & RLS", "Ship Log"]
    active = int(t * 4) % 4
    x = 56
    for i, tab in enumerate(tabs):
        tw = draw.textlength(tab, font=font(FONT_JAKARTA_700, 16)) + 28
        fill = NAVY if i == active else CREAM_DIM
        color = CREAM if i == active else NAVY
        rounded_rect(draw, (x, 72, x + tw, 108), 8, fill)
        draw.text((x + 14, 80), tab, font=font(FONT_JAKARTA_700, 16), fill=color)
        x += tw + 10

    mac_window(img, (56, 128, 860, 668), "smesh://console")
    draw = ImageDraw.Draw(img)
    bodies = [
        [
            ("tenant.router", "edge -> api -> rls"),
            ("postgres", "InitPlan tenant_id"),
            ("contracts", "end-to-end TypeScript"),
            ("handoff", "full GitHub ownership"),
        ],
        [
            ("ingest", "docs + source maps"),
            ("retrieve", "grounded vector search"),
            ("eval", "faithfulness gate"),
            ("serve", "cited product answers"),
        ],
        [
            ("policy", "tenant isolation"),
            ("auth", "session + role claims"),
            ("audit", "append-only trail"),
            ("review", "least privilege"),
        ],
        [
            ("day 02", "architecture locked"),
            ("day 07", "core product live"),
            ("day 11", "AI + data wired"),
            ("day 14", "repo handed over"),
        ],
    ]
    y = 196
    for label, value in bodies[active]:
        rounded_rect(draw, (88, y, 828, y + 92), 12, NAVY_RAISED)
        draw.ellipse((112, y + 38, 128, y + 54), fill=CRIMSON)
        draw.text((148, y + 22), label, font=font(FONT_MONO_500, 16), fill=SLATE_SOFT)
        draw.text((148, y + 48), value, font=font(FONT_JAKARTA_700, 24), fill=CREAM)
        y += 108

    # side telemetry
    mac_window(img, (888, 128, 1224, 668), "telemetry")
    draw = ImageDraw.Draw(img)
    metrics = [
        ("p95 latency", f"{118 + int(8 * math.sin(t * 6))} ms"),
        ("rls checks", "pass"),
        ("eval score", f"{0.93 + 0.02 * math.sin(t * 4):.2f}"),
        ("deploy", "green"),
    ]
    y = 200
    for label, value in metrics:
        draw.text((916, y), label.upper(), font=font(FONT_MONO_500, 13), fill=SLATE_SOFT)
        draw.text((916, y + 22), value, font=font(FONT_JAKARTA_800, 28), fill=CREAM if value != "pass" else CRIMSON)
        y += 100
    pulse = 8 + int(3 * (0.5 + 0.5 * math.sin(t * 10)))
    draw.ellipse((1168, 156, 1168 + pulse, 156 + pulse), fill=CRIMSON)
    return img


def render_pipeline_frame(t: float, w=1280, h=720) -> Image.Image:
    img = Image.new("RGB", (w, h), NAVY)
    draw = ImageDraw.Draw(img)
    draw.text((56, 40), "GROUNDED AI PIPELINE", font=font(FONT_JAKARTA_800, 28), fill=CREAM)
    draw.text((56, 82), "retrieval  ·  evaluation  ·  cited answers", font=font(FONT_MONO_400, 16), fill=SLATE_SOFT)
    stages = [
        ("01", "Ingest", "source docs"),
        ("02", "Chunk", "semantic splits"),
        ("03", "Retrieve", "top-k vectors"),
        ("04", "Evaluate", "faithfulness"),
        ("05", "Serve", "product UI"),
    ]
    active = int(t * 5) % 5
    for i, (num, title, sub) in enumerate(stages):
        x = 56 + i * 240
        fill = (22, 34, 54) if i != active else (28, 18, 24)
        outline = CRIMSON if i == active else NAVY_LINE
        rounded_rect(draw, (x, 180, x + 216, 430), 16, fill, outline=outline, width=2)
        draw.text((x + 20, 204), num, font=font(FONT_MONO_700, 18), fill=CRIMSON)
        draw.text((x + 20, 250), title, font=font(FONT_JAKARTA_800, 28), fill=CREAM)
        draw.text((x + 20, 300), sub, font=font(FONT_JAKARTA_500, 16), fill=SLATE_SOFT)
        bar_w = 176
        progress = 1.0 if i < active else (0.35 + 0.65 * ((t * 5) % 1) if i == active else 0.12)
        rounded_rect(draw, (x + 20, 370, x + 20 + bar_w, 386), 6, NAVY_LINE)
        rounded_rect(draw, (x + 20, 370, x + 20 + int(bar_w * progress), 386), 6, CRIMSON)
        if i < 4:
            draw.polygon([(x + 220, 300), (x + 236, 308), (x + 220, 316)], fill=CRIMSON)

    # log window
    mac_window(img, (56, 470, 1224, 680), "eval.log")
    draw = ImageDraw.Draw(img)
    lines = [
        "retrieve  k=6  latency=41ms  sources=handbook,changelog,policy",
        "eval      faithfulness=0.94  citation_coverage=1.00  status=pass",
        "serve     answer grounded  ·  refuse_if_unsupported=true",
    ]
    shown = 1 + int((t * 3) % 3)
    y = 536
    for line in lines[:shown]:
        draw.text((88, y), line, font=font(FONT_MONO_400, 18), fill=CREAM)
        y += 36
    return img


def render_sprint_frame(t: float, w=1280, h=720) -> Image.Image:
    img = paper((w, h), glow=True)
    draw = ImageDraw.Draw(img)
    draw.text((56, 40), "14-DAY MVP SPRINT", font=font(FONT_JAKARTA_800, 30), fill=NAVY)
    draw.text((56, 86), "Scope. Build. Integrate. Hand off the repository.", font=font(FONT_PLAYFAIR_ITALIC, 26), fill=CRIMSON)
    phases = [
        ("Days 1–2", "Scope & Architecture"),
        ("Days 3–7", "Core Build"),
        ("Days 8–11", "Integrations & AI"),
        ("Days 12–14", "Hardening & Handoff"),
    ]
    active = min(3, int(t * 4))
    progress = min(1.0, t)
    draw.rounded_rectangle((56, 160, 1224, 176), radius=8, fill=CREAM_DIM)
    draw.rounded_rectangle((56, 160, 56 + int(1168 * progress), 176), radius=8, fill=CRIMSON)
    for i, (days, title) in enumerate(phases):
        x = 56 + i * 300
        fill = NAVY if i <= active else CREAM_DIM
        title_c = CREAM if i <= active else NAVY
        sub_c = SLATE_SOFT if i <= active else SLATE
        rounded_rect(draw, (x, 220, x + 276, 470), 18, fill)
        draw.text((x + 24, 248), f"0{i+1}", font=font(FONT_MONO_700, 18), fill=CRIMSON)
        draw.text((x + 24, 300), days, font=font(FONT_JAKARTA_700, 18), fill=sub_c)
        for j, line in enumerate(wrap_text(draw, title, font(FONT_JAKARTA_800, 26), 220)):
            draw.text((x + 24, 340 + j * 34), line, font=font(FONT_JAKARTA_800, 26), fill=title_c)
    day = min(14, 1 + int(t * 14))
    mac_window(img, (56, 510, 1224, 680), "sprint.log")
    draw = ImageDraw.Draw(img)
    draw.text((88, 576), f"day {day:02d}  ·  production checklist  ·  owner: haider", font=font(FONT_MONO_500, 20), fill=CREAM)
    draw.text((88, 616), "github repo  ·  typed contracts  ·  rls policies  ·  handoff notes", font=font(FONT_MONO_400, 18), fill=SLATE_SOFT)
    return img


def encode_video(frames: list[Image.Image], dest: Path, fps: int = 12) -> None:
    tmp = dest.parent / f".{dest.stem}-frames"
    if tmp.exists():
        shutil.rmtree(tmp)
    tmp.mkdir(parents=True)
    for i, frame in enumerate(frames):
        frame.save(tmp / f"frame-{i:04d}.png")
    cmd = [
        "ffmpeg",
        "-y",
        "-framerate",
        str(fps),
        "-i",
        str(tmp / "frame-%04d.png"),
        "-c:v",
        "libx264",
        "-pix_fmt",
        "yuv420p",
        "-crf",
        "28",
        "-preset",
        "medium",
        "-movflags",
        "+faststart",
        "-an",
        str(dest),
    ]
    subprocess.run(cmd, check=True, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
    shutil.rmtree(tmp)
    size_mb = dest.stat().st_size / (1024 * 1024)
    print(f"{dest.name}: {size_mb:.2f} MB")
    if size_mb > 2.5:
        raise SystemExit(f"{dest} exceeds 2.5MB")


def make_videos() -> None:
    fps = 12
    seconds = 8
    total = fps * seconds
    sequences = [
        ("studio-reel", render_console_frame),
        ("ai-pipeline", render_pipeline_frame),
        ("sprint-progress", render_sprint_frame),
    ]
    for name, renderer in sequences:
        frames = [renderer(i / (total - 1)) for i in range(total)]
        poster = frames[min(8, len(frames) - 1)]
        poster.save(MEDIA / f"{name}-poster.png", optimize=True)
        poster.save(MEDIA / f"{name}-poster.webp", quality=84, method=6)
        encode_video(frames, MEDIA / f"{name}.mp4", fps=fps)


def make_favicons(logo: Image.Image) -> None:
    for size, name in ((32, "favicon-32.png"), (180, "apple-touch-icon.png"), (512, "icon-512.png")):
        canvas = Image.new("RGBA", (size, size), (*CREAM, 255))
        mark = logo.resize((int(size * 0.86), int(size * 0.86)), Image.Resampling.LANCZOS)
        offset = ((size - mark.size[0]) // 2, (size - mark.size[1]) // 2)
        canvas.paste(mark, offset, mark)
        canvas.save(BRAND / name)


def copy_founder() -> None:
    src = ROOT / "public" / "assets" / "images" / "haider-ali.webp"
    alt = ROOT / "public" / "assets" / "images" / "resources" / "author-haider-ali.webp"
    chosen = src if src.exists() else alt
    if chosen.exists():
        im = Image.open(chosen).convert("RGB")
        im.save(IMAGES / "haider-ali.webp", quality=88, method=6)
        im.save(IMAGES / "haider-ali.png", optimize=True)
        portrait = Image.open(alt).convert("RGB") if alt.exists() else im
        portrait.save(IMAGES / "haider-ali-portrait.webp", quality=88, method=6)


def main() -> None:
    ensure_dirs()
    write_svg_logo()
    logo = draw_hex_logo(512)
    logo.save(BRAND / "smesh-logo.png")
    make_favicons(logo)

    mascot_hero = copy_processed("smesh-mascot-hero.jpg", IMAGES / "mascot-hero")
    copy_processed("smesh-mascot-stand.jpg", IMAGES / "mascot-stand")
    copy_processed("smesh-mascot-console.jpg", IMAGES / "mascot-console")
    copy_processed("smesh-og-art.jpg", IMAGES / "og-art")
    copy_processed("arch-saas.jpg", IMAGES / "arch-saas")
    make_og(Image.open(SRC_ASSETS / "smesh-og-art.jpg").convert("RGB"))
    copy_founder()
    make_videos()
    print("assets ready")


if __name__ == "__main__":
    main()
