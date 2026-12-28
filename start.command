#!/bin/zsh
set -eu
cd -- "${0:A:h}"
port="${1:-8766}"
python3 offline-manifest.py
print "拼读小岛 → http://localhost:${port}/"
exec python3 -m http.server "$port" --bind 127.0.0.1
