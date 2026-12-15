"""Bundle already-built postcards for offline use and optional static hosting."""

import argparse
import hashlib
import re
from pathlib import Path
from tempfile import TemporaryDirectory
from zipfile import ZIP_DEFLATED, ZipFile, ZipInfo

ROOT = Path(__file__).resolve().parent.parent
GALLERY = "MotionPostcards-Vol2.html"
ARCHIVE = ROOT / "motion-postcards-offline.zip"
START = """Motion Postcards · 动效明信片  /  Vol. 02

解压后，用 Chrome 或 Edge 打开 MotionPostcards-Vol2.html。
轻点唱片落针，再按「试听音乐」打开声音。左右方向键切换场景。
只想送出一张？postcards 里的每一个 HTML 文件都可以独立打开。

Extract this archive and open MotionPostcards-Vol2.html in a modern browser.
Tap the record to drop the needle. Tap 试听音乐 to listen. Use ←/→ for more.
Each HTML file in postcards works on its own. No install or network required.

Code: MIT (LICENSE). See licenses/ for the two font licenses.
The five generated WebP backgrounds may be reused, modified and redistributed
only to the extent the contributor has rights to grant. No exclusive rights
in generated imagery are claimed.

https://github.com/mihai-corder/motion-postcards
"""


def bundle(site):
    gallery = (ROOT / GALLERY).read_bytes()
    cards = {}
    for path in sorted((ROOT / "postcards").glob("*.html")):
        card = path.read_bytes()
        marker = f"/* MP-START:{path.stem} */".encode()
        if marker not in gallery or marker not in card:
            raise ValueError(f"Unrecognized or obsolete postcard: {path.name}")
        cards[f"postcards/{path.name}"] = card
    if not cards or len(re.findall(rb"/\* MP-START:[a-zA-Z0-9_-]+ \*/", gallery)) != len(cards):
        raise ValueError("Gallery and standalone cards disagree. Run node scripts/build.cjs.")

    files = {GALLERY: gallery, **cards, "START.txt": START.encode("utf-8"),
             "LICENSE": (ROOT / "LICENSE").read_bytes()}
    for name in ("OFL-Cormorant.txt", "OFL-Caveat.txt"):
        files[f"licenses/{name}"] = (ROOT / "assets" / name).read_bytes()

    # Stable order, dates and permissions; no machine paths or working-tree metadata.
    with TemporaryDirectory(dir=ROOT) as tmp:
        output = Path(tmp) / ARCHIVE.name
        with ZipFile(output, "w") as z:
            for name, data in sorted(files.items()):
                info = ZipInfo(name, date_time=(1980, 1, 1, 0, 0, 0))
                info.create_system = 3
                info.external_attr = 0o100644 << 16
                z.writestr(info, data, compress_type=ZIP_DEFLATED, compresslevel=9)
        with ZipFile(output) as z:
            if z.namelist() != sorted(files) or any(z.read(k) != v for k, v in files.items()):
                raise ValueError("The offline archive failed its round-trip check.")
        output.replace(ARCHIVE)
    print(hashlib.sha256(ARCHIVE.read_bytes()).hexdigest(), ARCHIVE.name)

    if site is not None:
        # Require a fresh target. Never erase an existing directory or publish extra files.
        site.mkdir(parents=True, exist_ok=False)
        (site / "postcards").mkdir()
        (site / "index.html").write_bytes(gallery)
        for name, data in cards.items():
            (site / name).write_bytes(data)
        print(f"Staged gallery + {len(cards)} cards in {site}")


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--site", type=Path, help="Also write the site to a NEW directory.")
    bundle(parser.parse_args().site)
