#!/usr/bin/env python3
"""
High-Fidelity PDF Reconstruction Engine for PDF Studio.
Converts PDF pages into accurate, editable HTML + CSS + inline SVG layers:
- Extracts vector paths (lines, curves, quads, rects) as crisp inline <svg> layers
  so icons, badges, rounded cards, charts, and dividers render accurately.
- Extracts native text with exact coordinates, font sizes, weights, colors, and
  single-line nowrap preservation so text never wraps unexpectedly or disappears.
- Extracts embedded raster images with transparency/alpha.
- Detects visual regions on scanned/flattened pages.
"""

import argparse
import html
import io
import json
import math
import os
import re
import subprocess
from collections import Counter


def rgb_int_to_hex(color_int: int) -> str:
    r = (color_int >> 16) & 0xFF
    g = (color_int >> 8) & 0xFF
    b = color_int & 0xFF
    return f"#{r:02x}{g:02x}{b:02x}"


def rgb_float_to_css(rgb_tuple) -> str:
    r, g, b = [max(0, min(255, int(round(c * 255)))) for c in rgb_tuple[:3]]
    return f"rgb({r},{g},{b})"


def drawing_to_svg_path(items) -> str:
    parts = []
    for item in items:
        kind = item[0]
        if kind == "l":
            p1, p2 = item[1], item[2]
            parts.append(f"M {p1.x:.2f} {p1.y:.2f} L {p2.x:.2f} {p2.y:.2f}")
        elif kind == "re":
            r = item[1]
            parts.append(
                f"M {r.x0:.2f} {r.y0:.2f} L {r.x1:.2f} {r.y0:.2f} "
                f"L {r.x1:.2f} {r.y1:.2f} L {r.x0:.2f} {r.y1:.2f} Z"
            )
        elif kind == "c":
            p1, p2, p3, p4 = item[1], item[2], item[3], item[4]
            parts.append(
                f"M {p1.x:.2f} {p1.y:.2f} C {p2.x:.2f} {p2.y:.2f}, "
                f"{p3.x:.2f} {p3.y:.2f}, {p4.x:.2f} {p4.y:.2f}"
            )
        elif kind == "qu":
            q = item[1]
            parts.append(
                f"M {q.ul.x:.2f} {q.ul.y:.2f} L {q.ur.x:.2f} {q.ur.y:.2f} "
                f"L {q.lr.x:.2f} {q.lr.y:.2f} L {q.ll.x:.2f} {q.ll.y:.2f} Z"
            )
    return " ".join(parts)


def classify_text_layer(tag: str, y_pct: float, max_size: float, body_size: float, text_plain: str) -> str:
    lower = text_plain.lower()
    if max_size >= body_size * 2.2 and len(text_plain) < 40 and any(w in lower for w in ("confidential", "draft", "sample", "watermark")):
        return "Watermark"
    if y_pct < 9.0 and max_size <= body_size * 1.15:
        return "Header"
    if y_pct > 90.0 and max_size <= body_size * 1.15:
        return "Footer"
    if tag in ("h1", "h2"):
        return "Heading"
    return "Paragraph"


def detect_scanned_regions(pix_bytes: bytes):
    try:
        from PIL import Image
    except ImportError:
        return []

    im = Image.open(io.BytesIO(pix_bytes)).convert("L")
    w, h = im.size
    px = im.load()

    row_has_ink = []
    step_x = max(1, w // 120)
    for y in range(h):
        ink = 0
        for x in range(0, w, step_x):
            if px[x, y] < 235:
                ink += 1
        row_has_ink.append(ink >= 2)

    bands = []
    in_band = False
    start_y = 0
    gap_tol = max(4, int(h * 0.015))
    empty_run = 0

    for y, has_ink in enumerate(row_has_ink):
        if has_ink:
            if not in_band:
                in_band = True
                start_y = y
            empty_run = 0
        elif in_band:
            empty_run += 1
            if empty_run >= gap_tol:
                end_y = y - empty_run
                if end_y - start_y > max(8, int(h * 0.015)):
                    bands.append((start_y, end_y))
                in_band = False
                empty_run = 0

    if in_band and h - start_y > max(8, int(h * 0.015)):
        bands.append((start_y, h))

    regions = []
    for idx, (y0, y1) in enumerate(bands[:18]):
        y_pct = round((y0 / h) * 100, 2)
        h_pct = round(((y1 - y0) / h) * 100, 2)
        label = "Header Region" if y_pct < 12 else ("Footer / Signature" if y_pct > 85 else f"Scanned Region {idx + 1}")
        regions.append((y_pct, h_pct, label))
    return regions


def import_with_fitz(pdf_path: str, out_dir: str, title: str):
    try:
        import pymupdf as fitz
    except ImportError:
        import fitz

    assets_dir = os.path.join(out_dir, "assets")
    os.makedirs(assets_dir, exist_ok=True)

    doc = fitz.open(pdf_path)
    if len(doc) == 0:
        raise ValueError("PDF has 0 pages")

    first_rect = doc[0].rect
    pw_pt = first_rect.width
    ph_pt = first_rect.height
    width_mm = round(pw_pt * 25.4 / 72, 1)
    height_mm = round(ph_pt * 25.4 / 72, 1)

    text_flags = fitz.TEXT_PRESERVE_WHITESPACE | fitz.TEXT_PRESERVE_LIGATURES

    size_counts = Counter()
    for page in doc:
        for b in page.get_text("dict", flags=text_flags).get("blocks", []):
            if b.get("type") != 0:
                continue
            for line in b.get("lines", []):
                for span in line.get("spans", []):
                    t = span.get("text", "").strip()
                    if t:
                        size_counts[round(span.get("size", 11), 1)] += len(t)
    body_size = size_counts.most_common(1)[0][0] if size_counts else 11.0

    pages_html = []
    for page_idx, page in enumerate(doc):
        page_rect = page.rect
        pw = page_rect.width or pw_pt
        ph = page_rect.height or ph_pt
        p_w_mm = round(pw * 25.4 / 72, 1)
        p_h_mm = round(ph * 25.4 / 72, 1)
        page_elements = []

        # 1. Extract ALL native vector paths/icons/cards as crisp inline <svg>
        for d in page.get_drawings():
            fill = d.get("fill")
            color = d.get("color")
            rect = d.get("rect")
            items = d.get("items") or []
            if not rect or (not fill and not color) or not items:
                continue

            rw = ((rect.x1 - rect.x0) / pw) * 100
            rh = ((rect.y1 - rect.y0) / ph) * 100
            if rw < 0.25 and rh < 0.25:
                continue

            # Skip pure white full-page backdrop
            if fill and all(c > 0.98 for c in fill[:3]) and rw > 90 and rh > 90 and not color:
                continue

            path_d = drawing_to_svg_path(items)
            if not path_d:
                continue

            pad = max(1.0, float(d.get("width") or 1.0))
            vx0 = rect.x0 - pad
            vy0 = rect.y0 - pad
            vw = max(1.0, (rect.x1 - rect.x0) + pad * 2)
            vh = max(1.0, (rect.y1 - rect.y0) + pad * 2)

            rx = round((vx0 / pw) * 100, 2)
            ry = round((vy0 / ph) * 100, 2)
            rw_pct = round((vw / pw) * 100, 2)
            rh_pct = round((vh / ph) * 100, 2)

            fill_css = rgb_float_to_css(fill) if fill else "none"
            stroke_css = rgb_float_to_css(color) if color else "none"
            stroke_w = round(float(d.get("width") or 1.0), 2) if color else 0
            opacity = d.get("fill_opacity") if fill else d.get("stroke_opacity")
            op_attr = f' opacity="{round(float(opacity), 2)}"' if opacity is not None and opacity < 1 else ""

            is_bg = rw > 70 and rh > 50
            z = 0 if is_bg else 1
            name = "Background" if is_bg else ("Icon / Vector" if (rw < 6 and rh < 6) else ("Divider" if rh < 1.0 else "Vector Shape"))

            page_elements.append(
                f'    <svg class="pdf-shape" data-name="{name}" data-layer-source="native" '
                f'viewBox="{vx0:.2f} {vy0:.2f} {vw:.2f} {vh:.2f}" preserveAspectRatio="none" '
                f'style="position:absolute;left:{rx}%;top:{ry}%;width:{rw_pct}%;height:{rh_pct}%;z-index:{z};overflow:visible;">'
                f'<path d="{path_d}" fill="{fill_css}" stroke="{stroke_css}" stroke-width="{stroke_w}"{op_attr}/></svg>'
            )

        # 2. Extract embedded images & text blocks
        blocks = page.get_text("dict", flags=text_flags).get("blocks", [])
        img_counter = 0
        native_text_chars = 0
        large_img_bytes = None

        for b in blocks:
            btype = b.get("type")
            bbox = b.get("bbox", [0, 0, 100, 30])
            x_pct = round((bbox[0] / pw) * 100, 2)
            y_pct = round((bbox[1] / ph) * 100, 2)
            w_pct = round(((bbox[2] - bbox[0]) / pw) * 100, 2)
            h_pct = round(((bbox[3] - bbox[1]) / ph) * 100, 2)

            if btype == 1:
                img_counter += 1
                ext = b.get("ext", "png")
                img_bytes = b.get("image")
                if img_bytes:
                    fname = f"page{page_idx + 1}_img{img_counter}.{ext}"
                    with open(os.path.join(assets_dir, fname), "wb") as f:
                        f.write(img_bytes)
                    is_bg = w_pct >= 80 and h_pct >= 70
                    if is_bg:
                        large_img_bytes = img_bytes
                    z = 0 if is_bg else 1
                    obj_fit = "cover" if is_bg else "contain"
                    img_name = "Background" if is_bg else (
                        "Company Logo" if (y_pct < 18 and w_pct < 35 and h_pct < 18) else (
                            "Signature" if (y_pct > 75 and w_pct < 40 and h_pct < 18) else f"Image {img_counter}"
                        )
                    )
                    src_kind = "scanned" if is_bg else "native"
                    page_elements.append(
                        f'    <figure class="pdf-image-block" data-name="{img_name}" data-layer-source="{src_kind}" '
                        f'style="position:absolute;left:{x_pct}%;top:{y_pct}%;width:{w_pct}%;height:{h_pct}%;margin:0;z-index:{z};">\n'
                        f'      <img src="assets/{fname}" alt="{img_name}" style="width:100%;height:100%;object-fit:{obj_fit};display:block;" />\n'
                        f'    </figure>'
                    )
                continue

            if btype != 0:
                continue

            lines_html = []
            plain_parts = []
            max_span_size = 0.0
            total_chars = 0
            block_angle = 0.0
            block_wmode = 0

            for line in b.get("lines", []):
                if line.get("wmode", 0):
                    block_wmode = line.get("wmode", 0)
                ldir = line.get("dir")
                if ldir and len(ldir) == 2 and abs(block_angle) < 1:
                    ang = round(math.degrees(math.atan2(ldir[1], ldir[0])), 1)
                    if abs(ang) > 2:
                        block_angle = ang
                merged_runs = []
                for span in line.get("spans", []):
                    raw_text = span.get("text", "")
                    if not raw_text:
                        continue
                    size = round(span.get("size", body_size), 1)
                    flags = span.get("flags", 0)
                    font_l = span.get("font", "").lower()
                    bold = bool(flags & 16) or "bold" in font_l
                    italic = bool(flags & 2) or "italic" in font_l or "oblique" in font_l
                    color_hex = rgb_int_to_hex(span.get("color", 0))

                    max_span_size = max(max_span_size, size)
                    if raw_text.strip():
                        total_chars += len(raw_text.strip())
                        plain_parts.append(raw_text)

                    key = (size, bold, italic, color_hex)
                    if merged_runs and merged_runs[-1][0] == key:
                        merged_runs[-1][1] += raw_text
                    else:
                        merged_runs.append([key, raw_text])

                parts = []
                for (size, bold, italic, color_hex), text_val in merged_runs:
                    inner = html.escape(text_val)
                    if bold:
                        inner = f"<strong>{inner}</strong>"
                    if italic:
                        inner = f"<em>{inner}</em>"
                    parts.append(f'<span style="font-size:{size}pt;color:{color_hex};">{inner}</span>')

                line_str = "".join(parts).strip()
                if line_str:
                    lines_html.append(line_str)

            if not lines_html or total_chars == 0:
                continue

            native_text_chars += total_chars
            joined = "<br/>".join(lines_html)
            plain_text = " ".join(plain_parts).strip()
            tag = "h1" if max_span_size >= body_size * 1.5 else ("h2" if max_span_size >= body_size * 1.25 else "p")
            layer_name = classify_text_layer(tag, y_pct, max_span_size, body_size, plain_text)
            ws_style = "white-space:nowrap;" if len(lines_html) == 1 and len(plain_text) < 70 else f"width:{max(w_pct + 2, 12)}%;"
            rot_style = ""
            if block_wmode == 1:
                rot_style = "writing-mode:vertical-rl;"
            elif abs(block_angle) > 2:
                rot_style = f"transform:rotate({block_angle}deg);transform-origin:left top;"

            page_elements.append(
                f'    <{tag} data-name="{layer_name}: {html.escape(plain_text[:22])}" data-layer-source="native" '
                f'style="position:absolute;left:{x_pct}%;top:{y_pct}%;{ws_style}{rot_style}margin:0;z-index:2;line-height:1.22;">{joined}</{tag}>'
            )

        # 3. Scanned/flattened page region detection
        if native_text_chars < 10 and large_img_bytes:
            for y_pct, h_pct, reg_label in detect_scanned_regions(large_img_bytes):
                page_elements.append(
                    f'    <div class="pdf-shape" data-name="{reg_label}" data-layer-source="reconstructed" '
                    f'style="position:absolute;left:5%;top:{y_pct}%;width:90%;height:{h_pct}%;background:rgba(13,153,255,0.04);border:1px dashed rgba(13,153,255,0.35);z-index:2;"></div>'
                )

        inner_html = "\n".join(page_elements) if page_elements else "    <p></p>"
        pages_html.append(
            f'  <section class="pdf-page" data-page="{page_idx + 1}" data-name="Page {page_idx + 1}" '
            f'data-width-mm="{p_w_mm}" data-height-mm="{p_h_mm}" style="width:{p_w_mm}mm;height:{p_h_mm}mm;">\n'
            f"{inner_html}\n"
            f"  </section>"
        )

    doc_html = (
        f'<div class="document" data-title="{html.escape(title)}">\n'
        + "\n".join(pages_html)
        + "\n</div>\n"
    )

    css = f""":root {{
  --page-width: {width_mm}mm;
  --page-height: {height_mm}mm;
  --page-margin: 0mm;
  --accent: #2563eb;
  --text-color: #1e293b;
  --bg-page: #ffffff;
  --font-sans: "Inter", "Segoe UI", system-ui, -apple-system, sans-serif;
  --base-size: {body_size}pt;
}}

@page {{
  size: {width_mm}mm {height_mm}mm;
  margin: 0;
}}

* {{
  box-sizing: border-box;
}}

body {{
  margin: 0;
  padding: 0;
  font-family: var(--font-sans);
  font-size: var(--base-size);
  line-height: 1.4;
  color: var(--text-color);
  -webkit-print-color-adjust: exact;
  print-color-adjust: exact;
}}

.pdf-page {{
  width: var(--page-width);
  height: var(--page-height);
  padding: var(--page-margin);
  background: var(--bg-page);
  position: relative;
  overflow: hidden;
  page-break-after: always;
  break-after: page;
}}

.pdf-page:last-child {{
  page-break-after: auto;
  break-after: auto;
}}
"""

    meta = {
        "title": title,
        "pageSize": "Custom",
        "widthMm": width_mm,
        "heightMm": height_mm,
        "pages": len(doc),
        "sourcePdf": os.path.basename(pdf_path),
    }
    return doc_html, css, meta


def import_fallback_pdftotext(pdf_path: str, out_dir: str, title: str):
    res = subprocess.run(["pdftotext", "-layout", pdf_path, "-"], capture_output=True, text=True, check=True)
    raw_pages = res.stdout.split("\x0c")
    pages_html = []
    for idx, page_txt in enumerate(raw_pages):
        txt = page_txt.strip()
        if not txt and idx == len(raw_pages) - 1:
            continue
        paras = [p.strip() for p in re.split(r"\n\s*\n", txt) if p.strip()]
        els = [f'    <p data-layer-source="native">{html.escape(p).replace(chr(10), "<br/>")}</p>' for p in paras]
        inner = "\n".join(els) if els else "    <p></p>"
        pages_html.append(f'  <section class="pdf-page" data-page="{idx + 1}" data-name="Page {idx + 1}">\n{inner}\n  </section>')

    doc_html = f'<div class="document" data-title="{html.escape(title)}">\n' + "\n".join(pages_html) + "\n</div>\n"
    css = """:root { --page-width: 210mm; --page-height: 297mm; --page-margin: 18mm; }
@page { size: A4; margin: 0; }
* { box-sizing: border-box; }
body { margin: 0; font-family: "Inter", system-ui, sans-serif; font-size: 11pt; line-height: 1.55; color: #1e293b; }
.pdf-page { width: var(--page-width); min-height: var(--page-height); padding: var(--page-margin); background: #fff; page-break-after: always; }
.pdf-page:last-child { page-break-after: auto; }
p { margin: 0 0 10px 0; }
"""
    meta = {"title": title, "pageSize": "A4", "widthMm": 210, "heightMm": 297, "pages": len(pages_html), "sourcePdf": os.path.basename(pdf_path)}
    return doc_html, css, meta


def main():
    parser = argparse.ArgumentParser(description="Import PDF into PDF Studio HTML/CSS")
    parser.add_argument("pdf_path", help="Path to source PDF")
    parser.add_argument("out_dir", help="Output document directory")
    parser.add_argument("--title", default=None, help="Document title")
    args = parser.parse_args()

    os.makedirs(args.out_dir, exist_ok=True)
    title = args.title or os.path.splitext(os.path.basename(args.pdf_path))[0].replace("_", " ")

    try:
        try:
            import pymupdf as fitz  # noqa: F401
        except ImportError:
            import fitz  # noqa: F401
        doc_html, css, meta = import_with_fitz(args.pdf_path, args.out_dir, title)
    except ImportError:
        doc_html, css, meta = import_fallback_pdftotext(args.pdf_path, args.out_dir, title)

    with open(os.path.join(args.out_dir, "index.html"), "w", encoding="utf-8") as f:
        f.write(doc_html)
    with open(os.path.join(args.out_dir, "styles.css"), "w", encoding="utf-8") as f:
        f.write(css)
    with open(os.path.join(args.out_dir, "meta.json"), "w", encoding="utf-8") as f:
        json.dump(meta, f, indent=2)

    print(json.dumps({"ok": True, "meta": meta}))


if __name__ == "__main__":
    main()
