"""Servidor local sin dependencias: python3 scripts/serve.py [puerto]."""
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from functools import partial
from pathlib import Path
import argparse
import threading
import webbrowser

root = Path(__file__).resolve().parents[1]


class PresentationHandler(SimpleHTTPRequestHandler):
    """Cada revisión local debe recibir el HTML, código y recursos actuales."""

    def do_GET(self):
        # Evitar respuestas 304 basadas en la fecha de una revisión anterior.
        for header in ('If-Modified-Since', 'If-None-Match'):
            if header in self.headers:
                del self.headers[header]
        super().do_GET()

    def end_headers(self):
        self.send_header('Cache-Control', 'no-store, max-age=0')
        super().end_headers()


parser = argparse.ArgumentParser(description='Presentación y prototipo Sodimac en local')
parser.add_argument('port', nargs='?', default=4173, type=int)
parser.add_argument('--open', action='store_true', help='Abrir la presentación en el navegador')
args = parser.parse_args()
port = args.port
while True:
    try:
        server = ThreadingHTTPServer(('127.0.0.1', port), partial(PresentationHandler, directory=str(root)))
        break
    except OSError as error:
        if args.open and port < args.port + 10:
            port += 1
        else:
            raise error
print(f'Presentación: http://localhost:{port}/', flush=True)
print(f'Prototipo: http://localhost:{port}/prototipo.html', flush=True)
if args.open:
    threading.Timer(0.4, lambda: webbrowser.open(f'http://localhost:{port}/')).start()
server.serve_forever()
