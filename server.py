#!/usr/bin/env python3
"""Servidor local da Trilha Backend.

Serve o site em http://localhost:8000 e guarda o progresso de estudo no arquivo
progress.json (nesta pasta). Usa so a biblioteca padrao do Python 3.

Uso:  python server.py [porta] [--no-open]
"""
import json
import os
import sys
import threading
import webbrowser
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from urllib.parse import urlparse

BASE = os.path.dirname(os.path.abspath(__file__))
DATA = os.path.join(BASE, "progress.json")
LOCK = threading.Lock()
MAX_BODY = 1_000_000
HIDDEN = {"server.py", "progress.json", "progress.json.tmp", "iniciar.bat", "iniciar.sh"}


def load():
    try:
        with open(DATA, encoding="utf-8") as f:
            d = json.load(f)
        return d if isinstance(d, dict) else {}
    except (FileNotFoundError, ValueError):
        return {}


def save(d):
    tmp = DATA + ".tmp"
    with open(tmp, "w", encoding="utf-8") as f:
        json.dump(d, f, ensure_ascii=False, indent=1)
    os.replace(tmp, DATA)


class Handler(SimpleHTTPRequestHandler):
    def __init__(self, *a, **k):
        super().__init__(*a, directory=BASE, **k)

    # So responde para localhost (protege contra DNS rebinding).
    def host_ok(self):
        h = (self.headers.get("Host") or "").rsplit(":", 1)[0].strip("[]").lower()
        return h in ("localhost", "127.0.0.1", "::1")

    def blocked(self):
        parts = [p for p in urlparse(self.path).path.split("/") if p]
        return any(p.startswith(".") or p in HIDDEN for p in parts)

    def end_headers(self):
        self.send_header("Cache-Control", "no-cache")
        super().end_headers()

    def reply(self, code, body=b"", ctype="application/json"):
        self.send_response(code)
        self.send_header("Content-Type", ctype)
        self.send_header("Content-Length", str(len(body)))
        self.end_headers()
        if body:
            self.wfile.write(body)

    def do_GET(self):
        if not self.host_ok():
            return self.reply(403)
        if urlparse(self.path).path == "/api/progress":
            with LOCK:
                data = json.dumps(load(), ensure_ascii=False).encode("utf-8")
            return self.reply(200, data)
        if self.blocked():
            return self.reply(404)
        super().do_GET()

    def do_HEAD(self):
        if not self.host_ok():
            return self.reply(403)
        if self.blocked():
            return self.reply(404)
        super().do_HEAD()

    def do_POST(self):
        if not self.host_ok() or urlparse(self.path).path != "/api/progress":
            return self.reply(403)
        origin = self.headers.get("Origin")
        if origin and urlparse(origin).netloc != self.headers.get("Host"):
            return self.reply(403)
        try:
            n = int(self.headers.get("Content-Length") or 0)
            if n <= 0 or n > MAX_BODY:
                return self.reply(413)
            changes = json.loads(self.rfile.read(n).decode("utf-8"))
            if not isinstance(changes, dict):
                raise ValueError
        except ValueError:
            return self.reply(400)
        with LOCK:
            d = load()
            d.update(changes)
            save(d)
        self.reply(204)

    def log_message(self, fmt, *args):
        if "/api/" not in self.path:
            super().log_message(fmt, *args)


def main():
    args = [a for a in sys.argv[1:] if not a.startswith("--")]
    port = int(args[0]) if args else 8000
    server = None
    for p in range(port, port + 20):
        try:
            server = ThreadingHTTPServer(("127.0.0.1", p), Handler)
            port = p
            break
        except OSError:
            continue
    if server is None:
        sys.exit("Nao achei uma porta livre perto de %d." % port)
    url = "http://localhost:%d/" % port
    print("Trilha Backend rodando em %s" % url)
    print("Progresso salvo em: %s" % DATA)
    print("Para parar: Ctrl+C")
    if "--no-open" not in sys.argv:
        threading.Timer(0.6, lambda: webbrowser.open(url)).start()
    try:
        server.serve_forever()
    except KeyboardInterrupt:
        print("\nEncerrado.")


if __name__ == "__main__":
    main()
