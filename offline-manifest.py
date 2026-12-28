"""Generate the offline resource list for the static site."""
import hashlib
import json
from pathlib import Path

root = Path(__file__).resolve().parent
paths = sorted([
    *root.glob("*.js"), root / "index.html", root / "style.css",
    *(root / "pictures").glob("*.jpg"), *(root / "audio").rglob("*.mp3"),
])
digest = hashlib.sha256()
files = {}
for path in paths:
    name = path.relative_to(root).as_posix()
    data = path.read_bytes()
    digest.update(name.encode() + b"\0" + hashlib.sha256(data).digest())
    files[name] = len(data)
(root / "offline-manifest.json").write_text(
    json.dumps({"version": digest.hexdigest()[:16], "files": files}), encoding="utf-8"
)
