"""Render fictional EMR module illustrations for the portfolio.

These images represent emergency and immunisation workflows. They use
synthetic labels and figures, and they are not screenshots of the product.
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


def field(draw: ImageDraw.ImageDraw, box, label: str, value: str) -> None:
    x1, y1, x2, y2 = box
    draw.text((x1, y1), label, font=font(14), fill=MUTED)
    draw.rounded_rectangle((x1, y1 + 22, x2, y2), radius=8, fill=SOFT, outline=LINE, width=1)
    draw.text((x1 + 12, y1 + 34), value, font=font(16), fill=INK)


def save(image: Image.Image, name: str) -> None:
    path = f"{OUT_DIR}\\{name}"
    image.save(path, "PNG", optimize=True)
    print(path)


def render_emergency_queue() -> None:
    image, draw = new_canvas()
    header(draw, "Emergency Queue", "Sample emergency overview")

    metrics = [
        ("Waiting", "8", RUST),
        ("In Triage", "3", GOLD),
        ("In Care", "5", SLATE),
        ("Discharged", "4", SAGE),
    ]
    gap = 14
    card_w = (WIDTH - 64 - gap * 3) // 4
    for index, (label, value, color) in enumerate(metrics):
        x = 32 + index * (card_w + gap)
        card(draw, (x, 104, x + card_w, 206))
        draw.rounded_rectangle((x + 16, 122, x + 28, 188), radius=4, fill=color)
        draw.text((x + 42, 122), label, font=font(16), fill=MUTED)
        draw.text((x + 42, 148), value, font=font(36, True), fill=INK)

    card(draw, (32, 226, 1168, 828))
    draw.text((52, 246), "Current queue", font=font(22, True), fill=INK)
    headers = [("Patient", 52), ("Arrival", 280), ("Priority", 460), ("Status", 640), ("Complaint", 860)]
    for label, x in headers:
        draw.text((x, 292), label, font=font(14, True), fill=FAINT)
    draw.line((52, 322, 1148, 322), fill=LINE, width=1)

    rows = [
        ("Sample A", "09:10", "High", "In triage", "Chest pain"),
        ("Sample B", "09:24", "Medium", "Waiting", "Fever"),
        ("Sample C", "09:41", "Low", "Waiting", "Minor cut"),
        ("Sample D", "10:02", "High", "In care", "Breathing difficulty"),
        ("Sample E", "10:18", "Medium", "Waiting", "Abdominal pain"),
    ]
    for index, row in enumerate(rows):
        y = 344 + index * 88
        if index % 2 == 0:
            draw.rounded_rectangle((44, y - 16, 1156, y + 56), radius=10, fill=SOFT)
        draw.text((52, y), row[0], font=font(18), fill=INK)
        draw.text((280, y), row[1], font=font(18), fill=INK_SOFT)
        color = RUST if row[2] == "High" else GOLD if row[2] == "Medium" else SAGE
        draw.rounded_rectangle((460, y - 4, 560, y + 28), radius=12, fill=color)
        draw.text((478, y), row[2], font=font(15, True), fill=CARD)
        draw.text((640, y), row[3], font=font(18), fill=INK_SOFT)
        draw.text((860, y), row[4], font=font(18), fill=INK_SOFT)

    save(image, "emr-emergency-queue.png")


def render_emergency_triage() -> None:
    image, draw = new_canvas()
    header(draw, "Emergency Triage", "Sample arrival and injury form")

    card(draw, (32, 104, 1168, 828))
    draw.text((52, 124), "Arrival details", font=font(22, True), fill=INK)

    fields = [
        ((52, 176, 400, 250), "Arrival mode", "Walk-in"),
        ((424, 176, 772, 250), "Arrival time", "10:15"),
        ((796, 176, 1148, 250), "Emergency type", "Injury"),
        ((52, 274, 400, 348), "Time of injury", "09:40"),
        ((424, 274, 772, 348), "Ambulatory status", "Ambulatory"),
        ((796, 274, 1148, 348), "Priority", "Medium"),
    ]
    for box, label, value in fields:
        field(draw, box, label, value)

    draw.text((52, 378), "Details of injury", font=font(14), fill=MUTED)
    draw.rounded_rectangle((52, 400, 1148, 500), radius=8, fill=SOFT, outline=LINE, width=1)
    draw.text((68, 424), "Sample note: minor burn on the left forearm.", font=font(16), fill=INK)

    draw.text((52, 524), "Chief complaint", font=font(14), fill=MUTED)
    draw.rounded_rectangle((52, 546, 1148, 646), radius=8, fill=SOFT, outline=LINE, width=1)
    draw.text((68, 570), "Sample note: pain and redness after contact with a hot surface.", font=font(16), fill=INK)

    draw.rounded_rectangle((52, 690, 250, 746), radius=8, fill=RUST)
    draw.text((92, 706), "Save triage", font=font(16, True), fill=CARD)
    draw.rounded_rectangle((266, 690, 430, 746), radius=8, outline=LINE, width=1)
    draw.text((304, 706), "Cancel", font=font(16), fill=INK_SOFT)

    save(image, "emr-emergency-triage.png")


def render_emergency_observation() -> None:
    image, draw = new_canvas()
    header(draw, "Emergency Observation", "Sample vitals and triage grade")

    card(draw, (32, 104, 760, 828))
    draw.text((52, 124), "Observations", font=font(22, True), fill=INK)
    headers = [("Observation", 52), ("Value", 340), ("Range", 500)]
    for label, x in headers:
        draw.text((x, 176), label, font=font(14, True), fill=FAINT)
    draw.line((52, 206, 740, 206), fill=LINE, width=1)
    rows = [
        ("Temperature", "37.2 C", "36.0 - 37.7"),
        ("Pulse", "84", "51 - 100"),
        ("Oxygen", "98%", "> 94"),
        ("Systolic BP", "122", "101 - 159"),
        ("Diastolic BP", "78", "0 - 90"),
        ("Height", "1.7 m", "-"),
    ]
    for index, row in enumerate(rows):
        y = 228 + index * 88
        if index % 2 == 0:
            draw.rounded_rectangle((44, y - 16, 748, y + 52), radius=10, fill=SOFT)
        draw.text((52, y), row[0], font=font(18), fill=INK)
        draw.text((340, y), row[1], font=font(18, True), fill=INK)
        draw.text((500, y), row[2], font=font(18), fill=MUTED)

    card(draw, (780, 104, 1168, 828))
    draw.text((800, 124), "Triage grade", font=font(22, True), fill=INK)
    draw.text((800, 176), "Responsiveness", font=font(15), fill=MUTED)
    draw.text((800, 202), "Alert", font=font(20, True), fill=INK)

    draw.text((800, 258), "Pain score", font=font(15), fill=MUTED)
    draw.text((800, 284), "4 / 10", font=font(28, True), fill=INK)
    draw.rounded_rectangle((800, 336, 1148, 352), radius=8, fill="#efebe4")
    draw.rounded_rectangle((800, 336, 940, 352), radius=8, fill=GOLD)
    draw.ellipse((928, 328, 952, 360), fill=RUST)

    grades = [("Low", SAGE), ("Medium", GOLD), ("High", RUST), ("Critical", INK)]
    for index, (label, color) in enumerate(grades):
        y = 400 + index * 78
        selected = label == "Medium"
        draw.rounded_rectangle((800, y, 1148, y + 62), radius=10, fill=SOFT if selected else CARD, outline=color, width=2)
        draw.ellipse((820, y + 20, 842, y + 42), fill=color)
        draw.text((858, y + 18), label, font=font(18, True), fill=INK)

    save(image, "emr-emergency-observation.png")


def render_emergency_burns() -> None:
    image, draw = new_canvas()
    header(draw, "Burns Assessment", "Sample affected-area estimate")

    card(draw, (32, 104, 620, 828))
    draw.text((52, 124), "Body map", font=font(22, True), fill=INK)

    def body(cx: int, label: str) -> None:
        draw.text((cx - 28, 176), label, font=font(15), fill=MUTED)
        draw.ellipse((cx - 28, 210, cx + 28, 266), outline=INK_SOFT, width=3)
        draw.rounded_rectangle((cx - 36, 274, cx + 36, 430), radius=18, outline=INK_SOFT, width=3)
        draw.line((cx - 36, 292, cx - 78, 318), fill=INK_SOFT, width=8)
        draw.line((cx - 78, 318, cx - 92, 400), fill=INK_SOFT, width=8)
        draw.line((cx + 36, 292, cx + 78, 318), fill=INK_SOFT, width=8)
        draw.line((cx + 78, 318, cx + 92, 400), fill=INK_SOFT, width=8)
        draw.line((cx - 16, 430, cx - 24, 560), fill=INK_SOFT, width=8)
        draw.line((cx + 16, 430, cx + 24, 560), fill=INK_SOFT, width=8)
        draw.rounded_rectangle((cx - 108, 348, cx - 72, 404), radius=8, fill=RUST)

    body(200, "Front")
    body(450, "Back")
    draw.text((52, 600), "Highlighted area: left forearm", font=font(16), fill=INK_SOFT)
    draw.text((52, 636), "Sample estimate only", font=font(15), fill=MUTED)

    card(draw, (640, 104, 1168, 828))
    draw.text((660, 124), "Affected areas", font=font(22, True), fill=INK)
    headers = [("Area", 660), ("Share", 980)]
    for label, x in headers:
        draw.text((x, 176), label, font=font(14, True), fill=FAINT)
    draw.line((660, 206, 1148, 206), fill=LINE, width=1)
    rows = [("Head", "0%"), ("Chest", "0%"), ("Left arm", "4%"), ("Right arm", "0%"), ("Legs", "0%")]
    for index, (area, share) in enumerate(rows):
        y = 230 + index * 78
        if index % 2 == 0:
            draw.rounded_rectangle((652, y - 16, 1156, y + 46), radius=10, fill=SOFT)
        draw.text((660, y), area, font=font(18), fill=INK)
        draw.text((980, y), share, font=font(18, True), fill=INK)

    draw.text((660, 650), "Total affected", font=font(16), fill=MUTED)
    draw.text((660, 680), "4%", font=font(36, True), fill=RUST)

    save(image, "emr-emergency-burns.png")


def render_immunisation_care() -> None:
    image, draw = new_canvas()
    header(draw, "Immunisation Care", "Sample special-attention checklist")

    card(draw, (32, 104, 1168, 828))
    draw.text((52, 124), "Reasons for extra care", font=font(22, True), fill=INK)
    reasons = [
        "Low birth weight",
        "Other illness",
        "Born more than two years after last birth",
        "Multiple birth",
        "Severe jaundice",
        "Needs close follow-up",
    ]
    for index, reason in enumerate(reasons):
        col = index % 2
        row = index // 2
        x = 52 + col * 560
        y = 190 + row * 120
        draw.rounded_rectangle((x, y, x + 520, y + 92), radius=12, fill=SOFT, outline=LINE, width=1)
        checked = index in (0, 4)
        draw.rounded_rectangle((x + 20, y + 30, x + 52, y + 62), radius=6, fill=RUST if checked else CARD, outline=RUST, width=2)
        if checked:
            draw.line((x + 28, y + 46, x + 36, y + 54), fill=CARD, width=3)
            draw.line((x + 36, y + 54, x + 46, y + 38), fill=CARD, width=3)
        draw.text((x + 72, y + 32), reason, font=font(18), fill=INK)

    draw.text((52, 580), "Notes", font=font(14), fill=MUTED)
    draw.rounded_rectangle((52, 604, 1148, 760), radius=8, fill=SOFT, outline=LINE, width=1)
    draw.text((68, 628), "Sample note: follow-up visit recommended.", font=font(16), fill=INK)

    save(image, "emr-immunisation-care.png")


def render_immunisation_schedule() -> None:
    image, draw = new_canvas()
    header(draw, "Immunisation Schedule", "Sample vaccine record")

    card(draw, (32, 104, 1168, 828))
    draw.text((52, 124), "At birth / first contact", font=font(22, True), fill=INK)
    headers = [("Vaccine", 52), ("Dose", 280), ("Site", 430), ("Date", 620), ("Status", 820), ("Timing", 1000)]
    for label, x in headers:
        draw.text((x, 176), label, font=font(14, True), fill=FAINT)
    draw.line((52, 206, 1148, 206), fill=LINE, width=1)
    rows = [
        ("Sample vaccine A", "1", "Arm", "12/01/2026", "Given", "On time"),
        ("Sample vaccine B", "1", "Thigh", "12/01/2026", "Given", "On time"),
        ("Sample vaccine C", "2 drops", "Oral", "12/01/2026", "Given", "On time"),
        ("Sample vaccine D", "1", "Arm", "Due", "Pending", "Upcoming"),
    ]
    for index, row in enumerate(rows):
        y = 232 + index * 100
        if index % 2 == 0:
            draw.rounded_rectangle((44, y - 18, 1156, y + 62), radius=10, fill=SOFT)
        draw.text((52, y), row[0], font=font(18), fill=INK)
        draw.text((280, y), row[1], font=font(18), fill=INK_SOFT)
        draw.text((430, y), row[2], font=font(18), fill=INK_SOFT)
        draw.text((620, y), row[3], font=font(18), fill=INK_SOFT)
        color = SAGE if row[4] == "Given" else GOLD
        draw.rounded_rectangle((820, y - 4, 930, y + 28), radius=12, fill=color)
        draw.text((838, y), row[4], font=font(15, True), fill=CARD)
        draw.text((1000, y), row[5], font=font(18), fill=INK_SOFT)

    draw.text((52, 680), "Next visit", font=font(15), fill=MUTED)
    draw.rounded_rectangle((52, 708, 420, 780), radius=8, fill=SOFT, outline=LINE, width=1)
    draw.text((68, 730), "6-week review", font=font(18), fill=INK)

    save(image, "emr-immunisation-schedule.png")


def render_immunisation_intake() -> None:
    image, draw = new_canvas()
    header(draw, "Infant Intake", "Sample feeding and screening form")

    card(draw, (32, 104, 1168, 828))
    draw.text((52, 124), "Birth and feeding", font=font(22, True), fill=INK)

    fields = [
        ((52, 176, 400, 250), "Birth weight", "3.2 kg"),
        ((424, 176, 772, 250), "Birth order", "2"),
        ((796, 176, 1148, 250), "Place of birth", "Health facility"),
        ((52, 274, 400, 348), "Feeding at birth", "Breastfeeding"),
        ((424, 274, 772, 348), "Current feeding", "Breastfeeding"),
        ((796, 274, 1148, 348), "Mother tested", "Yes"),
    ]
    for box, label, value in fields:
        field(draw, box, label, value)

    draw.text((52, 384), "Feeding by age", font=font(18, True), fill=INK)
    ages = [("Birth", "EBF"), ("6w", "EBF"), ("10w", "EBF"), ("14w", "EBF"), ("6m", "CF"), ("9m", "CF")]
    for index, (age, code) in enumerate(ages):
        x = 52 + index * 186
        draw.rounded_rectangle((x, 428, x + 170, 530), radius=10, fill=SOFT, outline=LINE, width=1)
        draw.text((x + 16, 446), age, font=font(14), fill=MUTED)
        draw.text((x + 16, 474), code, font=font(22, True), fill=INK)

    draw.text((52, 564), "Screening", font=font(18, True), fill=INK)
    checks = [("Mother breastfeeding", "Yes"), ("Infant screened", "Yes"), ("Follow-up needed", "No")]
    for index, (label, value) in enumerate(checks):
        x = 52 + index * 370
        draw.rounded_rectangle((x, 608, x + 350, 760), radius=12, fill=SOFT, outline=LINE, width=1)
        draw.text((x + 20, 632), label, font=font(16), fill=MUTED)
        draw.text((x + 20, 676), value, font=font(28, True), fill=INK)

    save(image, "emr-immunisation-intake.png")


def main() -> None:
    render_emergency_queue()
    render_emergency_triage()
    render_emergency_observation()
    render_emergency_burns()
    render_immunisation_care()
    render_immunisation_schedule()
    render_immunisation_intake()


if __name__ == "__main__":
    main()
