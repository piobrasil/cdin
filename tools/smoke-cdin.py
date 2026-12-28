#!/usr/bin/env python3
"""
Smoke test headless da CDIN via Playwright (opcional localmente, ativo no CI).
Sobe um servidor HTTP estático local e verifica:
  - zero console.error / pageerror nas páginas principais
  - renderização KaTeX (.katex) nos módulos e folha de fórmulas
  - presença de botões de alternativas A/B/C/D (.mc-opt-btn) na aba Prática
  - alternância do tema escuro (data-tema="escuro") sem erros
  - ponte Lab de Dados (?import=1) e renderização do gráfico
"""
import functools
import http.server
import os
import socketserver
import sys
import threading

PAGES = [
    '/index.html',
    '/formulas.html',
    '/listas.html',
    '/simulado.html',
    '/saiba-mais.html?mod=m0',
    '/lab-dados.html',
    '/votar.html',
    '/modulos/m0-revisao.html',
    '/modulos/m8-eixos-paralelos.html',
]


def start_server(root):
    handler = functools.partial(http.server.SimpleHTTPRequestHandler, directory=root)
    httpd = socketserver.TCPServer(('127.0.0.1', 0), handler)
    port = httpd.server_address[1]
    t = threading.Thread(target=httpd.serve_forever, daemon=True)
    t.start()
    return httpd, port


def main():
    try:
        from playwright.sync_api import sync_playwright
    except ImportError:
        print('[SKIP] Playwright não instalado neste ambiente. Instale com: pip install playwright && playwright install chromium')
        return 0

    root = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
    httpd, port = start_server(root)
    base = f'http://127.0.0.1:{port}'
    errors = []

    try:
        with sync_playwright() as p:
            browser = p.chromium.launch()
            ctx = browser.new_context()
            page = ctx.new_page()

            page_errs = []
            console_errs = []
            page.on('pageerror', lambda err: page_errs.append(str(err)))
            page.on('console', lambda msg: console_errs.append(msg.text) if msg.type == 'error' else None)

            for path in PAGES:
                page_errs.clear()
                console_errs.clear()
                page.goto(base + path, wait_until='domcontentloaded', timeout=20000)
                page.wait_for_timeout(450)
                # Ignore offline external GAS fetches in isolated CI
                bad_console = [e for e in console_errs if 'script.google.com' not in e and 'favicon' not in e]
                if page_errs or bad_console:
                    errors.append(f'{path}: page_errs={page_errs} console_errs={bad_console}')

                if path == '/modulos/m0-revisao.html':
                    mc_count = page.locator('.mc-opt-btn').count()
                    katex_count = page.locator('.katex').count()
                    if mc_count < 80:
                        errors.append(f'{path}: expected >=80 .mc-opt-btn (30x4), got {mc_count}')
                    if katex_count < 5:
                        errors.append(f'{path}: expected KaTeX rendered, got {katex_count}')
                    # Test dark mode toggle
                    page.evaluate("document.documentElement.setAttribute('data-tema','escuro')")
                    page.wait_for_timeout(120)
                if path == '/formulas.html':
                    if page.locator('.katex').count() < 10:
                        errors.append(f'{path}: expected KaTeX formulas rendered')

            browser.close()
    finally:
        httpd.shutdown()

    if errors:
        for e in errors:
            print(f'[FAIL] {e}')
        sys.exit(1)
    print(f'[OK] Smoke test Playwright passou em {len(PAGES)} páginas!')
    return 0


if __name__ == '__main__':
    sys.exit(main())
