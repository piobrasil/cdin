#!/usr/bin/env python3
"""
Validador automatizado da CDIN — Central de Dinâmica.
Verifica:
  1. Sintaxe JavaScript (node --check)
  2. Links/assets locais quebrados, IDs duplicados, img sem alt, target=_blank sem noopener
  3. Alinhamento 1:1 entre slides .conceito-slide e tópicos t1..tN em dados/saiba-mais/
  4. Integridade dos bancos de questões e chamadas de marca d'água nos simuladores
  5. Reutilização obrigatória de cfis-modulo-pratica.js e isolamento de namespace cdin_
"""
import glob
import os
import re
import subprocess
import sys


def check_js_syntax(root):
    errors = []
    js_files = sorted(
        glob.glob(os.path.join(root, 'assets', 'js', '*.js'))
        + glob.glob(os.path.join(root, 'dados', '*.js'))
        + glob.glob(os.path.join(root, 'dados', 'saiba-mais', '*.js'))
        + [os.path.join(root, 'sw.js')]
    )
    for f in js_files:
        proc = subprocess.run(['node', '--check', f], capture_output=True, text=True)
        if proc.returncode != 0:
            errors.append(f'JS syntax error in {os.path.relpath(f, root)}: {proc.stderr.strip()}')
    return len(js_files), errors


def check_html(root):
    errors = []
    html_files = sorted(
        glob.glob(os.path.join(root, '*.html'))
        + glob.glob(os.path.join(root, 'modulos', '*.html'))
    )
    for hf in html_files:
        rel = os.path.relpath(hf, root)
        base = os.path.dirname(hf)
        txt = open(hf, encoding='utf-8').read()

        for m in re.finditer(r'(?:src|href)=["\']([^"\'#]+)["\']', txt):
            url = m.group(1).strip()
            if not url or url.startswith(('mailto:', 'tel:', 'javascript:', 'data:', 'http://', 'https://', '//')):
                continue
            clean = url.split('?')[0]
            if '${' in clean or "'+" in clean or '"+' in clean:
                continue
            target = os.path.normpath(os.path.join(base, clean))
            if not os.path.exists(target):
                errors.append(f'Missing ref in {rel}: {url}')

        no_script = re.sub(r'<script\b[^>]*>.*?</script>', '', txt, flags=re.S | re.I)
        ids = re.findall(r'\bid=["\']([^"\']+)["\']', no_script)
        seen = {}
        for i in ids:
            seen[i] = seen.get(i, 0) + 1
        for k, v in seen.items():
            if v > 1:
                errors.append(f'Duplicate ID "{k}" in {rel} ({v}x)')

        for m in re.finditer(r'<img\b[^>]*>', no_script, flags=re.I):
            if 'alt=' not in m.group(0).lower():
                errors.append(f'Image missing alt in {rel}: {m.group(0)[:60]}')

        for m in re.finditer(r'<a\b[^>]*target=["\']_blank["\'][^>]*>', no_script, flags=re.I):
            if 'noopener' not in m.group(0).lower():
                errors.append(f'target=_blank without noopener in {rel}: {m.group(0)[:60]}')

    return len(html_files), errors


def check_modules(root):
    errors = []
    warnings = []
    mod_files = sorted(glob.glob(os.path.join(root, 'modulos', 'm*.html')))
    for mf in mod_files:
        name = os.path.basename(mf)
        m = re.match(r'^(m\d+)-', name)
        if not m:
            continue
        mid = m.group(1)
        txt = open(mf, encoding='utf-8').read()

        panel = re.search(r'<section[^>]*data-panel=["\']conceito["\'][^>]*>(.*?)</section>', txt, re.S)
        n_slides = len(re.findall(r'class=["\'][^"\']*\bconceito-slide\b', panel.group(1))) if panel else 0

        sm_file = os.path.join(root, 'dados', 'saiba-mais', f'{mid}.js')
        if os.path.exists(sm_file):
            sm_txt = open(sm_file, encoding='utf-8').read()
            sm_ids = re.findall(r'["\']?id["\']?\s*:\s*["\'](t\d+)["\']', sm_txt)
            expected = [f't{k}' for k in range(1, n_slides + 1)]
            if sm_ids != expected:
                errors.append(f'{mid.upper()} Saiba Mais mismatch: expected {expected}, found {sm_ids}')
            if '<svg' not in sm_txt:
                warnings.append(f'{mid.upper()} Saiba Mais has no inline SVG illustrations')
        else:
            errors.append(f'{mid.upper()} missing dados/saiba-mais/{mid}.js')

        q_file = os.path.join(root, 'dados', f'{mid}-questoes.js')
        if not os.path.exists(q_file):
            errors.append(f'{mid.upper()} missing dados/{mid}-questoes.js')

        lab_file = os.path.join(root, 'assets', 'js', f'{mid}-labs.js')
        if os.path.exists(lab_file):
            ltxt = open(lab_file, encoding='utf-8').read()
            uses_engine = 'CDIN_LAB' in ltxt and 'cdin-lab-engine.js' in txt
            if 'desenharMarcaDagua' not in ltxt and not (uses_engine and 'L.wm(' in ltxt):
                errors.append(f'{mid.upper()} lab missing desenharMarcaDagua / L.wm call')
            if 'temaCanvas' not in ltxt and not uses_engine:
                warnings.append(f'{mid.upper()} lab missing temaCanvas call')
        else:
            errors.append(f'{mid.upper()} missing assets/js/{mid}-labs.js')

        if 'cfis-modulo-pratica.js' not in txt:
            errors.append(f'{mid.upper()} ({name}) does not reuse cfis-modulo-pratica.js')

        if f"'cdin_{mid}_banco_v1'" not in txt:
            warnings.append(f'{mid.upper()} does not use isolated cdin_ storageKey')

    return len(mod_files), errors, warnings


def main():
    root = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
    n_js, e_js = check_js_syntax(root)
    n_html, e_html = check_html(root)
    n_mod, e_mod, w_mod = check_modules(root)

    errors = e_js + e_html + e_mod
    print(f'[OK] JS checked: {n_js} | HTML checked: {n_html} | Modules checked: {n_mod}')
    for w in w_mod:
        print(f'[WARN] {w}')
    for e in errors:
        print(f'[FAIL] {e}')
    if errors:
        sys.exit(1)
    print('ALL CHECKS PASSED! ✅')


if __name__ == '__main__':
    main()
