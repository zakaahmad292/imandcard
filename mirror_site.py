from __future__ import annotations

import re
import sys
import time
from collections import deque
from pathlib import Path
from urllib.parse import urljoin, urlparse, urldefrag, unquote
from urllib.request import Request, urlopen
from urllib.error import HTTPError, URLError

BASE = "https://imandcards.lovable.app/"
BASE_HOST = urlparse(BASE).netloc
OUT = Path.home() / "Downloads" / "imandcards-site"
UA = "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 HermesMirror/1.0"

ATTR_RE = re.compile(r'''(?:src|href|poster)=["']([^"'<>]+)["']''', re.I)
CSS_URL_RE = re.compile(r'''url\((?!['"]?data:)["']?([^"')]+)["']?\)''', re.I)
IMPORT_RE = re.compile(r'''@import\s+(?:url\()?['"]([^'")]+)['"]\)?''', re.I)
JS_SAME_ORIGIN_RE = re.compile(r'''["'`]((?:/assets/|/lovable-uploads/|\.\.?/assets/|\.\.?/lovable-uploads/)[^"'`\s<>?#{}()]+(?:\?[^"'`\s<>#{}()]*)?)['"`]''')
BARE_ASSETS_RE = re.compile(r'''["'`]((?:assets/|lovable-uploads/)[^"'`\s<>?#{}()]+(?:\?[^"'`\s<>#{}()]*)?)['"`]''')
ABS_RE = re.compile(r'''["'`](https://imandcards\.lovable\.app/[^"'`\s<>]+)['"`]''')

seen = set()
q = deque()
errors = []
downloaded = []

# Seed common deploy metadata/static files.
for u in [BASE, urljoin(BASE, "/robots.txt"), urljoin(BASE, "/sitemap.xml"), urljoin(BASE, "/manifest.webmanifest"), urljoin(BASE, "/favicon.ico")]:
    q.append(u)


def local_path(url: str) -> Path:
    parsed = urlparse(url)
    path = unquote(parsed.path)
    if path in ("", "/"):
        rel = "index.html"
    else:
        rel = path.lstrip("/")
        if rel.endswith("/"):
            rel += "index.html"
    # Make paths safe on Windows (some JS strings are not actual URLs, e.g. "*").
    rel = "/".join(re.sub(r'[<>:"\\|?*]+', "_", part) or "_" for part in rel.split("/"))
    # Keep query-distinct files if ever needed.
    if parsed.query:
        safe_q = re.sub(r"[^A-Za-z0-9_.=-]+", "_", parsed.query)[:120]
        p = Path(rel)
        rel = str(p.with_name(p.name + "__q_" + safe_q))
    return OUT / rel


def fetch(url: str):
    req = Request(url, headers={"User-Agent": UA, "Accept": "*/*"})
    with urlopen(req, timeout=30) as r:
        data = r.read()
        ctype = r.headers.get("content-type", "")
        final = r.geturl()
    return final, data, ctype


def enqueue(raw: str, base_url: str):
    if not raw or raw.startswith(("data:", "mailto:", "tel:", "javascript:", "#")):
        return
    if any(ch.isspace() for ch in raw) or "{" in raw or "}" in raw or raw in {"*", "$"}:
        return
    if raw.startswith(("assets/", "lovable-uploads/")):
        abs_url = urljoin(BASE, raw)
    else:
        abs_url = urljoin(base_url, raw)
    abs_url, _frag = urldefrag(abs_url)
    p = urlparse(abs_url)
    if p.scheme not in ("http", "https"):
        return
    if p.netloc != BASE_HOST:
        return
    if p.path.startswith(("/assets/", "/lovable-uploads/")):
        last = p.path.rsplit("/", 1)[-1]
        if "." not in last:
            return
    if abs_url not in seen:
        q.append(abs_url)


def discover(url: str, data: bytes, ctype: str):
    # Try text parsing for html/css/js/json/xml/svg even if server omits content type.
    path = urlparse(url).path.lower()
    is_text = any(x in ctype.lower() for x in ["text", "javascript", "json", "xml", "svg"]) or path.endswith((".html", ".css", ".js", ".json", ".xml", ".svg", ".webmanifest")) or path in ("", "/")
    if not is_text:
        return
    try:
        text = data.decode("utf-8")
    except UnicodeDecodeError:
        text = data.decode("utf-8", "replace")
    for rx in (ATTR_RE, CSS_URL_RE, IMPORT_RE, JS_SAME_ORIGIN_RE, BARE_ASSETS_RE, ABS_RE):
        for m in rx.finditer(text):
            enqueue(m.group(1), url)
    # Vite/source-map hints
    for m in re.finditer(r'''sourceMappingURL=([^\s*]+)''', text):
        enqueue(m.group(1), url)


while q:
    url = q.popleft()
    if url in seen:
        continue
    seen.add(url)
    try:
        final, data, ctype = fetch(url)
    except HTTPError as e:
        if e.code not in (404, 403):
            errors.append((url, f"HTTP {e.code}"))
        continue
    except Exception as e:
        errors.append((url, repr(e)))
        continue
    p = local_path(url)
    p.parent.mkdir(parents=True, exist_ok=True)
    p.write_bytes(data)
    downloaded.append((url, str(p.relative_to(OUT)), len(data), ctype))
    discover(url, data, ctype)
    time.sleep(0.05)

# Create a README for GitHub context.
readme = OUT / "README.md"
readme.write_text(f"""# imandcards.lovable.app static mirror\n\nThis folder is a static mirror of the deployed website at:\n\n{BASE}\n\nImportant note: this is the compiled/deployed website bundle downloaded from the public site, not the original Lovable source project with editable React components, package metadata, or build history. If you own the Lovable project, export/download the source from Lovable for the cleanest GitHub repository.\n\n## Contents\n\n- `index.html` — deployed HTML shell\n- `assets/` — downloaded compiled JavaScript/CSS assets discovered from the site\n- `mirror_site.py` — script used to mirror same-origin public files\n\n## Preview locally\n\nFrom this directory:\n\n```bash\npython -m http.server 8080\n```\n\nThen open: http://localhost:8080\n\n## Mirror summary\n\nDownloaded {len(downloaded)} files.\n\n""", encoding="utf-8")

print(f"OUT={OUT}")
print(f"downloaded={len(downloaded)} errors={len(errors)}")
for url, rel, n, ctype in downloaded:
    print(f"{n:8d}  {rel}  <- {url}  [{ctype}]")
if errors:
    print("ERRORS:")
    for u,e in errors:
        print(f"  {u}: {e}")
