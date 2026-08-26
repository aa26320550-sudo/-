from __future__ import annotations

import json
import re
from pathlib import Path
from urllib.parse import urljoin

from bs4 import BeautifulSoup


HTML_PATH = Path("/home/ubuntu/browser_html/goods_g2b_go_kr_detailSearch.do_1787620276019.html")
OUTPUT_JSON = Path("/home/ubuntu/seojintech-homepage/research/g2b_products.json")
OUTPUT_MD = Path("/home/ubuntu/seojintech-homepage/research/g2b_products_full.md")
BASE_URL = "https://goods.g2b.go.kr:8053/search/"


def clean(value: str) -> str:
    return re.sub(r"\s+", " ", value).strip()


soup = BeautifulSoup(HTML_PATH.read_text(encoding="utf-8"), "html.parser")
rows: list[dict[str, str]] = []

for card in soup.select("div.searchListImgArea.container > ul > li"):
    wrap = card.select_one("div.searchListConWrap")
    if wrap is None:
        continue

    mid_lines = [clean(node.get_text(" ", strip=True)) for node in wrap.select("ul.searchListConMid > li")]
    model_line = next((line for line in mid_lines if "모델명" in line and "제조업체명" in line), "")
    detail_line = next((line for line in mid_lines if "세부품명" in line and "품목명" in line), "")
    registration_line = next((line for line in mid_lines if "품목등록일자" in line), "")

    model_match = re.search(r"모델명\s*:\s*(.*?)\s*/\s*제조업체명\s*:\s*(.*)$", model_line)
    detail_match = re.search(r"세부품명\s*:\s*(.*?)\s*/\s*품목명\s*:\s*(.*)$", detail_line)
    date_match = re.search(r"품목등록일자\s*:\s*([0-9.]+)", registration_line)

    manufacturer = clean(model_match.group(2)) if model_match else ""
    if manufacturer != "유한회사 서진테크":
        continue

    list_no_node = wrap.select_one(".searchLabel_blue .labelNum")
    category_node = wrap.select_one(".searchLabel_purple .labelNum")
    title_node = wrap.select_one(".searchListImgTit a")
    image_node = card.select_one("img[alt='물품이미지']")

    list_no = clean(list_no_node.get_text(" ", strip=True)) if list_no_node else ""
    classification_no, _, identification_no = list_no.partition("-")
    href = urljoin(BASE_URL, title_node.get("href", "")) if title_node else ""

    rows.append(
        {
            "category": clean(category_node.get_text(" ", strip=True)) if category_node else "",
            "model": clean(model_match.group(1)) if model_match else "",
            "specification": clean(title_node.get_text(" ", strip=True)) if title_node else "",
            "detail_name": clean(detail_match.group(1)) if detail_match else "",
            "item_name": clean(detail_match.group(2)) if detail_match else "",
            "manufacturer": manufacturer,
            "classification_no": classification_no,
            "identification_no": identification_no,
            "list_no": list_no,
            "registration_date": date_match.group(1) if date_match else "",
            "image_url": image_node.get("src", "") if image_node else "",
            "detail_url": href,
        }
    )

OUTPUT_JSON.write_text(json.dumps(rows, ensure_ascii=False, indent=2), encoding="utf-8")

lines = [
    "# 나라장터 유한회사 서진테크 전체 품목",
    "",
    f"총 {len(rows)}개 품목",
    "",
    "| 세부품명 | 모델명 | 물품식별번호 | 목록번호 | 등록일 | 품목명 |",
    "|---|---|---:|---|---|---|",
]
for row in rows:
    lines.append(
        f"| {row['detail_name']} | {row['model']} | {row['identification_no']} | "
        f"{row['list_no']} | {row['registration_date']} | {row['item_name'].replace('|', '/')} |"
    )

OUTPUT_MD.write_text("\n".join(lines) + "\n", encoding="utf-8")
print(f"Extracted {len(rows)} products")
for row in rows:
    print(f"{row['detail_name']}\t{row['model']}\t{row['identification_no']}\t{row['image_url']}")
