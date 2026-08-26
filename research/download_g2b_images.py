from __future__ import annotations

import json
import re
from pathlib import Path
from urllib.parse import urlparse

import requests


DATA_PATH = Path("/home/ubuntu/seojintech-homepage/research/g2b_products.json")
OUTPUT_DIR = Path("/home/ubuntu/webdev-static-assets/g2b")


def safe_name(value: str) -> str:
    return re.sub(r"[^A-Za-z0-9_-]+", "-", value).strip("-").lower()


OUTPUT_DIR.mkdir(parents=True, exist_ok=True)
products = json.loads(DATA_PATH.read_text(encoding="utf-8"))

for product in products:
    image_url = product["image_url"]
    source_suffix = Path(urlparse(image_url).path).suffix.lower()
    suffix = source_suffix if source_suffix in {".jpg", ".jpeg", ".png", ".webp"} else ".jpg"
    filename = f"{safe_name(product['model'])}-{product['identification_no']}{suffix}"
    destination = OUTPUT_DIR / filename

    response = requests.get(image_url, timeout=30)
    response.raise_for_status()
    content_type = response.headers.get("content-type", "").lower()
    if not content_type.startswith("image/"):
        raise RuntimeError(f"Unexpected content type for {image_url}: {content_type}")

    destination.write_bytes(response.content)
    product["local_image_path"] = str(destination)
    print(f"{product['model']}\t{product['identification_no']}\t{destination}\t{len(response.content)} bytes")

DATA_PATH.write_text(json.dumps(products, ensure_ascii=False, indent=2), encoding="utf-8")
print(f"Downloaded {len(products)} official product images to {OUTPUT_DIR}")
