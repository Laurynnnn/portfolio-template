"""Render a fictional healthcare analytics dashboard for the portfolio.

The visual follows the same kind of reporting layout as the source work:
summary cards, charts, a table and cost views. Labels, figures and colours
are synthetic, and the image is an illustration rather than a screenshot.
"""

from PIL import Image, ImageDraw, ImageFont

WIDTH = 1200
HEIGHT = 860
OUT = r"f:\My work\React\portfolio-template\public\healthcare-analytics-mockup.png"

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


def font(size: int, bold: bool = False) -> ImageFont.FreeTypeFont:
    path = r"C:\Windows\Fonts\segoeuib.ttf" if bold else r"C:\Windows\Fonts\segoeui.ttf"
    return ImageFont.truetype(path, size)


def card(draw: ImageDraw.ImageDraw, box, radius: int = 14) -> None:
    draw.rounded_rectangle(box, radius=radius, fill=CARD, outline=LINE, width=1)


def text_width(draw: ImageDraw.ImageDraw, text: str, face: ImageFont.FreeTypeFont) -> float:
    return draw.textlength(text, font=face)


def donut(draw: ImageDraw.ImageDraw, cx: int, cy: int, radius: int, inner: int, slices) -> None:
    total = sum(value for value, _ in slices) or 1
    start = -90.0
    for value, color in slices:
        extent = 360.0 * value / total
        draw.pieslice((cx - radius, cy - radius, cx + radius, cy + radius), start, start + extent, fill=color)
        start += extent
    draw.ellipse((cx - inner, cy - inner, cx + inner, cy + inner), fill=CARD)


def main() -> None:
    image = Image.new("RGB", (WIDTH, HEIGHT), BG)
    draw = ImageDraw.Draw(image)

    draw.text((32, 22), "Healthcare Reporting", font=font(30, True), fill=INK)
    draw.text((32, 60), "Sample overview", font=font(16), fill=MUTED)
    sample = "Sample data"
    draw.text((WIDTH - 32 - text_width(draw, sample, font(15)), 36), sample, font=font(15), fill=FAINT)

    metrics = [
        ("Patient Visits", "86", RUST),
        ("Admissions", "18", SLATE),
        ("Discharges", "16", SAGE),
        ("In Care", "24", GOLD),
    ]
    gap = 14
    card_w = (WIDTH - 64 - gap * 3) // 4
    for index, (label, value, color) in enumerate(metrics):
        x = 32 + index * (card_w + gap)
        card(draw, (x, 96, x + card_w, 206))
        draw.rounded_rectangle((x + 16, 114, x + 28, 188), radius=4, fill=color)
        draw.text((x + 42, 116), label, font=font(16), fill=MUTED)
        draw.text((x + 42, 142), value, font=font(38, True), fill=INK)

    card(draw, (32, 224, 430, 530))
    draw.text((52, 242), "Patient Outcomes", font=font(22, True), fill=INK)
    outcomes = [
        ("Discharged", 68, RUST),
        ("Follow-up", 21, SLATE),
        ("Referred", 11, SAGE),
        ("In Care", 18, GOLD),
    ]
    for index, (label, value, color) in enumerate(outcomes):
        y = 292 + index * 54
        draw.text((52, y), label, font=font(16), fill=INK_SOFT)
        draw.rounded_rectangle((52, y + 24, 360, y + 40), radius=6, fill="#efebe4")
        draw.rounded_rectangle((52, y + 24, 52 + int(308 * value / 68), y + 40), radius=6, fill=color)
        draw.text((372, y + 20), str(value), font=font(15, True), fill=MUTED)

    card(draw, (446, 224, 790, 530))
    draw.text((466, 242), "Department Activity", font=font(22, True), fill=INK)
    donut(draw, 560, 390, 86, 48, [(34, RUST), (22, SLATE), (18, SAGE), (14, GOLD), (12, MOCHA)])
    legend = [
        ("Outpatient", RUST),
        ("Inpatient", SLATE),
        ("Emergency", SAGE),
        ("Laboratory", GOLD),
        ("Pharmacy", MOCHA),
    ]
    for index, (label, color) in enumerate(legend):
        y = 300 + index * 38
        draw.rounded_rectangle((668, y, 684, y + 16), radius=3, fill=color)
        draw.text((694, y - 2), label, font=font(15), fill=INK_SOFT)

    card(draw, (806, 224, 1168, 530))
    draw.text((826, 242), "Turnaround Time", font=font(22, True), fill=INK)
    bars = [
        ("Triage", 18, RUST),
        ("Consult", 32, SLATE),
        ("Lab", 46, SAGE),
        ("Imaging", 28, GOLD),
        ("Pharmacy", 22, MOCHA),
    ]
    base_y = 478
    for index, (label, value, color) in enumerate(bars):
        x = 838 + index * 64
        height = int(150 * value / 46)
        draw.rounded_rectangle((x, base_y - height, x + 40, base_y), radius=6, fill=color)
        value_label = str(value)
        draw.text((x + 20 - text_width(draw, value_label, font(14, True)) / 2, base_y - height - 22), value_label, font=font(14, True), fill=MUTED)
        draw.text((x + 20 - text_width(draw, label, font(13)) / 2, 490), label, font=font(13), fill=FAINT)

    card(draw, (32, 548, 700, 828))
    draw.text((52, 566), "Department Report", font=font(22, True), fill=INK)
    headers = [("Department", 52), ("Visits", 310), ("Admissions", 430), ("Discharges", 560)]
    for label, x in headers:
        draw.text((x, 610), label, font=font(14, True), fill=FAINT)
    draw.line((52, 638, 680, 638), fill=LINE, width=1)
    rows = [
        ("Outpatient", "34", "4", "3"),
        ("Inpatient", "22", "8", "7"),
        ("Emergency", "18", "4", "4"),
        ("Laboratory", "12", "2", "2"),
    ]
    for index, row in enumerate(rows):
        y = 654 + index * 40
        if index % 2 == 0:
            draw.rounded_rectangle((44, y - 6, 688, y + 30), radius=8, fill="#f7f4ef")
        draw.text((52, y), row[0], font=font(16), fill=INK)
        draw.text((310, y), row[1], font=font(16), fill=INK_SOFT)
        draw.text((430, y), row[2], font=font(16), fill=INK_SOFT)
        draw.text((560, y), row[3], font=font(16), fill=INK_SOFT)

    card(draw, (716, 548, 960, 828))
    draw.text((736, 566), "Daily Revenue", font=font(22, True), fill=INK)
    draw.text((736, 604), "Sample total", font=font(14), fill=MUTED)
    draw.text((736, 626), "$1,240", font=font(34, True), fill=INK)
    revenue = [("Consults", "$620"), ("Labs", "$310"), ("Pharmacy", "$310")]
    for index, (label, amount) in enumerate(revenue):
        y = 686 + index * 42
        draw.rounded_rectangle((736, y, 940, y + 34), radius=8, fill="#f7f4ef")
        draw.text((748, y + 7), label, font=font(15), fill=INK_SOFT)
        draw.text((928 - text_width(draw, amount, font(15, True)), y + 7), amount, font=font(15, True), fill=INK)

    card(draw, (976, 548, 1168, 828))
    draw.text((996, 566), "Cost Mix", font=font(22, True), fill=INK)
    donut(draw, 1072, 680, 62, 34, [(42, RUST), (28, SLATE), (18, SAGE), (12, GOLD)])
    cost_legend = [("Consults", RUST), ("Labs", SLATE), ("Pharmacy", SAGE), ("Imaging", GOLD)]
    for index, (label, color) in enumerate(cost_legend):
        y = 756 + index * 16
        draw.rounded_rectangle((996, y, 1008, y + 12), radius=2, fill=color)
        draw.text((1016, y - 3), label, font=font(13), fill=INK_SOFT)

    image.save(OUT, "PNG", optimize=True)
    print(OUT)


if __name__ == "__main__":
    main()
