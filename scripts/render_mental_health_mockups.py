"""Render fictional mental health analytics illustrations for the portfolio.

The slides pick the views that best show mental health reporting:
patient profile and diagnoses, then screenings and assessments.
Labels and figures are synthetic. These are illustrations, not screenshots.
"""

from PIL import Image, ImageDraw, ImageFont

WIDTH = 1200
HEIGHT = 860
OUT_DIR = r"f:\My work\React\portfolio-template\public"

BG = "#f3f1ec"
CARD = "#ffffff"
INK = "#1f1c1a"
MUTED = "#6b6560"
FAINT = "#9a938c"
LINE = "#e6e1d8"
RUST = "#a65d45"
SLATE = "#4d6270"
SAGE = "#5f7d6a"
MOCHA = "#8d6b52"
GOLD = "#b0893e"
INK_SOFT = "#3f3a36"
SOFT = "#f7f4ef"


def font(size: int, bold: bool = False) -> ImageFont.FreeTypeFont:
    path = r"C:\Windows\Fonts\segoeuib.ttf" if bold else r"C:\Windows\Fonts\segoeui.ttf"
    return ImageFont.truetype(path, size)


def text_width(draw: ImageDraw.ImageDraw, text: str, face: ImageFont.FreeTypeFont) -> float:
    return draw.textlength(text, font=face)


def new_canvas() -> tuple[Image.Image, ImageDraw.ImageDraw]:
    image = Image.new("RGB", (WIDTH, HEIGHT), BG)
    return image, ImageDraw.Draw(image)


def card(draw: ImageDraw.ImageDraw, box, radius: int = 14) -> None:
    draw.rounded_rectangle(box, radius=radius, fill=CARD, outline=LINE, width=1)


def header(draw: ImageDraw.ImageDraw, title: str, subtitle: str) -> None:
    draw.text((32, 24), title, font=font(30, True), fill=INK)
    draw.text((32, 64), subtitle, font=font(16), fill=MUTED)
    sample = "Sample data"
    draw.text((WIDTH - 32 - text_width(draw, sample, font(15)), 38), sample, font=font(15), fill=FAINT)


def metric_row(draw: ImageDraw.ImageDraw, metrics) -> None:
    gap = 14
    card_w = (WIDTH - 64 - gap * (len(metrics) - 1)) // len(metrics)
    for index, (label, value, color) in enumerate(metrics):
        x = 32 + index * (card_w + gap)
        card(draw, (x, 104, x + card_w, 214))
        draw.rounded_rectangle((x + 16, 122, x + 28, 196), radius=4, fill=color)
        draw.text((x + 42, 124), label, font=font(16), fill=MUTED)
        draw.text((x + 42, 150), value, font=font(38, True), fill=INK)


def donut(draw: ImageDraw.ImageDraw, cx: int, cy: int, radius: int, inner: int, slices) -> None:
    total = sum(value for value, _ in slices) or 1
    start = -90.0
    for value, color in slices:
        extent = 360.0 * value / total
        draw.pieslice((cx - radius, cy - radius, cx + radius, cy + radius), start, start + extent, fill=color)
        start += extent
    draw.ellipse((cx - inner, cy - inner, cx + inner, cy + inner), fill=CARD)


def legend(draw: ImageDraw.ImageDraw, origin, rows, columns: int = 1, col_width: int = 150) -> None:
    x, y = origin
    for index, (label, value, color) in enumerate(rows):
        col = index % columns
        row = index // columns
        left = x + col * col_width
        top = y + row * 32
        draw.rounded_rectangle((left, top + 4, left + 14, top + 18), radius=3, fill=color)
        draw.text((left + 22, top), f"{label}  {value}", font=font(15), fill=INK_SOFT)


def ranked_bars(draw: ImageDraw.ImageDraw, box, rows, max_value: int) -> None:
    x1, y1, x2, y2 = box
    count = len(rows)
    slot = (y2 - y1) / count
    bar_width = x2 - x1 - 46
    for index, (label, value, color) in enumerate(rows):
        top = y1 + index * slot
        draw.text((x1, top), label, font=font(16), fill=INK_SOFT)
        bar_top = top + 26
        draw.rounded_rectangle((x1, bar_top, x1 + bar_width, bar_top + 18), radius=7, fill=SOFT)
        fill_w = max(10, int(bar_width * value / max_value))
        draw.rounded_rectangle((x1, bar_top, x1 + fill_w, bar_top + 18), radius=7, fill=color)
        draw.text((x1 + bar_width + 10, bar_top - 2), str(value), font=font(15, True), fill=MUTED)


def save(image: Image.Image, name: str) -> None:
    path = f"{OUT_DIR}\\{name}"
    image.save(path, "PNG", optimize=True)
    print(path)


def render_profile() -> None:
    image, draw = new_canvas()
    header(draw, "Mental Health Analytics", "Patient profile and diagnoses")
    metric_row(
        draw,
        [
            ("Patients Diagnosed", "74", RUST),
            ("First Visits", "31", SLATE),
            ("Follow-up Visits", "43", SAGE),
        ],
    )

    genders = [("Female", 41, RUST), ("Male", 29, SLATE), ("Unknown", 4, SAGE)]
    card(draw, (32, 232, 430, 828))
    draw.text((52, 252), "Distribution by Gender", font=font(22, True), fill=INK)
    donut(draw, 231, 490, 136, 76, [(value, color) for _, value, color in genders])
    draw.text((231 - text_width(draw, "74", font(28, True)) / 2, 468), "74", font=font(28, True), fill=INK)
    draw.text((231 - text_width(draw, "patients", font(14)) / 2, 502), "patients", font=font(14), fill=MUTED)
    legend(draw, (156, 668), genders, columns=1, col_width=180)

    ages = [
        ("<18", 8, RUST),
        ("18-24", 16, SLATE),
        ("25-34", 22, SAGE),
        ("35-49", 18, GOLD),
        ("50+", 10, MOCHA),
    ]
    card(draw, (446, 232, 790, 828))
    draw.text((466, 252), "Distribution by Age", font=font(22, True), fill=INK)
    donut(draw, 618, 470, 112, 62, [(value, color) for _, value, color in ages])
    draw.text((618 - text_width(draw, "74", font(26, True)) / 2, 450), "74", font=font(26, True), fill=INK)
    draw.text((618 - text_width(draw, "patients", font(13)) / 2, 482), "patients", font=font(13), fill=MUTED)
    legend(draw, (478, 620), ages, columns=2, col_width=150)

    diagnoses = [
        ("Anxiety", 24, RUST),
        ("Depression", 19, SLATE),
        ("Stress-related", 12, SAGE),
        ("Sleep disorder", 10, GOLD),
        ("Substance use", 9, MOCHA),
    ]
    card(draw, (806, 232, 1168, 828))
    draw.text((826, 252), "Top Diagnoses", font=font(22, True), fill=INK)
    ranked_bars(draw, (826, 310, 1136, 800), diagnoses, 24)

    save(image, "mental-health-profile.png")


def render_screenings() -> None:
    image, draw = new_canvas()
    header(draw, "Mental Health Analytics", "Screenings and assessments")
    metric_row(
        draw,
        [
            ("Patients Screened", "61", RUST),
            ("Anxiety Screens", "61", SLATE),
            ("Alcohol Screens", "58", SAGE),
            ("Symptom Records", "54", GOLD),
        ],
    )

    anxiety = [
        ("None", 14, SAGE),
        ("Mild", 22, SLATE),
        ("Moderate", 16, GOLD),
        ("Severe", 9, RUST),
    ]
    card(draw, (32, 232, 590, 560))
    draw.text((52, 252), "Anxiety Screening Score", font=font(22, True), fill=INK)
    donut(draw, 200, 400, 108, 60, [(value, color) for _, value, color in anxiety])
    draw.text((200 - text_width(draw, "61", font(26, True)) / 2, 380), "61", font=font(26, True), fill=INK)
    draw.text((200 - text_width(draw, "screened", font(13)) / 2, 412), "screened", font=font(13), fill=MUTED)
    legend(draw, (340, 330), anxiety, columns=1, col_width=220)

    alcohol = [
        ("Low risk", 36, SAGE),
        ("Hazardous", 13, GOLD),
        ("Harmful", 6, MOCHA),
        ("Dependent", 3, RUST),
    ]
    card(draw, (610, 232, 1168, 560))
    draw.text((630, 252), "Alcohol Screening Score", font=font(22, True), fill=INK)
    donut(draw, 778, 400, 108, 60, [(value, color) for _, value, color in alcohol])
    draw.text((778 - text_width(draw, "58", font(26, True)) / 2, 380), "58", font=font(26, True), fill=INK)
    draw.text((778 - text_width(draw, "screened", font(13)) / 2, 412), "screened", font=font(13), fill=MUTED)
    legend(draw, (918, 330), alcohol, columns=1, col_width=220)

    symptoms = [
        ("Anxiety", 28, RUST),
        ("Low mood", 24, SLATE),
        ("Sleep", 19, SAGE),
        ("Fatigue", 16, GOLD),
        ("Irritability", 12, MOCHA),
        ("Appetite", 9, "#7a6a5c"),
    ]
    card(draw, (32, 578, 1168, 828))
    draw.text((52, 596), "Patients Presenting Symptoms by Type", font=font(22, True), fill=INK)
    max_value = 28
    slot = 180
    base_y = 790
    for index, (label, value, color) in enumerate(symptoms):
        left = 70 + index * slot
        height = max(12, int(130 * value / max_value))
        draw.rounded_rectangle((left, base_y - height, left + 72, base_y), radius=8, fill=color)
        value_label = str(value)
        draw.text(
            (left + 36 - text_width(draw, value_label, font(15, True)) / 2, base_y - height - 24),
            value_label,
            font=font(15, True),
            fill=MUTED,
        )
        draw.text(
            (left + 36 - text_width(draw, label, font(14)) / 2, base_y + 10),
            label,
            font=font(14),
            fill=FAINT,
        )

    save(image, "mental-health-screenings.png")


def main() -> None:
    render_profile()
    render_screenings()


if __name__ == "__main__":
    main()
