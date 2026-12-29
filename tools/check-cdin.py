#!/usr/bin/env python3
"""
Validador automatizado da CDIN — Central de Dinâmica.
Verifica:
  1. Sintaxe JavaScript (node --check)
  2. Links/assets locais quebrados, IDs duplicados, img sem alt, target=_blank sem noopener
  3. Alinhamento 1:1 entre slides .conceito-slide e tópicos t1..tN em dados/saiba-mais/
  4. Integridade dos bancos de questões e chamadas de marca d'água nos simuladores
  5. Reutilização obrigatória de cfis-modulo-pratica.js e isolamento de namespace cdin_
  6. Completude do precache offline em sw.js (incluindo foto e fontes .woff2 do KaTeX)
  7. Alinhamento de assetVersion (config-cfis.js) vs CACHE_NAME (sw.js)
  8. Ausência de textos residuais ("Física I") em HTMLs e integridade runtime dos dados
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

        # Open Graph checks
        for og in ('og:title', 'og:description', 'og:image'):
            if f'property="{og}"' not in txt:
                errors.append(f'Missing {og} meta tag in {rel}')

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


def check_sw_precache(root):
    errors = []
    sw_path = os.path.join(root, 'sw.js')
    sw = open(sw_path, encoding='utf-8').read()
    precache = set(re.findall(r'"(\./[^"]+)"', sw))

    required = set()
    for base in ['.', 'modulos', 'assets/js', 'assets/css', 'assets/img', 'assets/vendor/katex/fonts', 'dados', 'dados/saiba-mais']:
        d = os.path.join(root, base)
        if not os.path.isdir(d):
            continue
        for f in os.listdir(d):
            full = os.path.join(d, f)
            if not os.path.isfile(full):
                continue
            rel = './' + os.path.relpath(full, root).replace(os.sep, '/')
            if base == '.':
                if f.endswith(('.html', '.svg', '.json')):
                    required.add(rel)
            elif f.endswith(('.html', '.js', '.css', '.svg', '.png', '.json', '.woff2')):
                required.add(rel)

    for miss in sorted(required - precache):
        errors.append(f'SW precache missing: {miss}')
    for extra in sorted(p for p in precache if p != './' and not os.path.exists(os.path.join(root, p[2:]))):
        errors.append(f'SW precache broken entry: {extra}')

    # Verify assetVersion alignment with CACHE_NAME
    cfg_txt = open(os.path.join(root, 'dados', 'config-cfis.js'), encoding='utf-8').read()
    m_av = re.search(r"assetVersion\s*:\s*'([^']+)'", cfg_txt)
    m_cn = re.search(r"const CACHE_NAME\s*=\s*'cdin-offline-v([^']+)'", sw)
    if m_av and m_cn and m_av.group(1) != m_cn.group(1):
        errors.append(f'Version mismatch: config-cfis.js assetVersion={m_av.group(1)!r} != sw.js CACHE_NAME={m_cn.group(1)!r}')

    return len(precache), errors


def check_namespace_and_residuals(root):
    errors = []
    for fname in ('cfis-progresso-ui.js', 'cfis-simulado.js'):
        path = os.path.join(root, 'assets', 'js', fname)
        if os.path.exists(path):
            txt = open(path, encoding='utf-8').read()
            if "'cdin'" not in txt and '"cdin"' not in txt:
                errors.append(f'Namespace bug in assets/js/{fname}: missing cdin detection')

    # Guard against leftover "Física I" or visible "CFIS" in HTML text/titles
    for hf in sorted(glob.glob(os.path.join(root, '*.html')) + glob.glob(os.path.join(root, 'modulos', '*.html'))):
        rel = os.path.relpath(hf, root)
        txt = open(hf, encoding='utf-8').read()
        if re.search(r'Lista de Exercícios\s*[—–-]\s*Física I\b', txt):
            errors.append(f'Leftover "Física I" title in {rel}')
        if rel.startswith('modulos' + os.sep) and 'conceito-ilustra' in txt and 'ilustra-latex-badge' not in txt:
            errors.append(f'Module {rel} has .conceito-ilustra without any .ilustra-latex-badge')
        # Check visible text for standalone CFIS (outside tags, scripts, styles)
        vis = re.sub(r'<script\b.*?</script>', '', txt, flags=re.S | re.I)
        vis = re.sub(r'<style\b.*?</style>', '', vis, flags=re.S | re.I)
        vis = re.sub(r'<!--.*?-->', '', vis, flags=re.S)
        vis = re.sub(r'<[^>]+>', ' ', vis)
        if re.search(r'\bCFIS2?\b', vis):
            errors.append(f'Leftover visible "CFIS" text in {rel}')

    # Image size budget (prevent multi-MB assets bloating PWA precache)
    img_dir = os.path.join(root, 'assets', 'img')
    if os.path.isdir(img_dir):
        for fn in sorted(os.listdir(img_dir)):
            fp = os.path.join(img_dir, fn)
            if os.path.isfile(fp) and os.path.getsize(fp) > 400 * 1024:
                errors.append(f'Image exceeds 400 KB budget: assets/img/{fn} ({os.path.getsize(fp)//1024} KB)')

    # Check lab-dados-app.js doesn't export with 'cfis-' prefix
    ld_app = os.path.join(root, 'assets', 'js', 'lab-dados-app.js')
    if os.path.exists(ld_app) and "'cfis-'" in open(ld_app, encoding='utf-8').read():
        errors.append('Residual cfis- export prefix in assets/js/lab-dados-app.js')

    return errors


def check_runtime_data(root):
    errors = []
    script = r"""
global.window = {};
require('./dados/cdin-exdes.js');
require('./dados/cdin-bancadas-meta.js');
require('./dados/indice-busca.js');
require('./dados/bancada-atividades.js');
for (let i = 0; i < 12; i++) require('./dados/m' + i + '-questoes.js');

const errs = [];
const ex = window.CDIN_EXDES || {};
for (let i = 0; i < 12; i++) {
  const m = ex['m' + i] || {};
  for (let t = 1; t <= 4; t++) {
    const arr = m['m' + i + '-t' + t] || [];
    if (arr.length !== 5) errs.push('EXDES m' + i + '-t' + t + ' count=' + arr.length + ' (expected 5)');
    arr.forEach((it, idx) => {
      for (const k of ['ex', 'ch', 're']) {
        if (!it || typeof it[k] !== 'string' || !it[k].trim()) {
          errs.push('EXDES m' + i + '-t' + t + '[' + idx + '] missing/empty key "' + k + '"');
        }
      }
    });
  }
}
const ba = window.CFIS_BANCADA_ATIVIDADES || {};
for (let i = 0; i < 12; i++) {
  const d = ba['m' + i];
  if (!d) { errs.push('BANCADA_ATIVIDADES missing m' + i); continue; }
  const aq = Array.isArray(d.aquecimento) ? d.aquecimento : [];
  if (!aq.length) errs.push('BANCADA_ATIVIDADES m' + i + ' empty aquecimento');
  aq.forEach((q, idx) => {
    if (!q.id || !q.enunciado || !Array.isArray(q.opcoes) || q.opcoes.length !== 4 || typeof q.correta !== 'number' || !q.explicacao) {
      errs.push('BANCADA_ATIVIDADES m' + i + ' aquecimento[' + idx + '] invalid');
    }
  });
  const pos = Array.isArray(d.aprofundamento) ? d.aprofundamento : (Array.isArray(d.slides) ? d.slides : []);
  if (!pos.length) errs.push('BANCADA_ATIVIDADES m' + i + ' missing aprofundamento/slides');
  const posIds = new Set();
  pos.forEach((it, idx) => {
    if (!it.id) errs.push('BANCADA_ATIVIDADES m' + i + ' pos[' + idx + '] missing id');
    else if (posIds.has(it.id)) errs.push('BANCADA_ATIVIDADES m' + i + ' duplicate id=' + it.id);
    posIds.add(it.id);
    if (!it.enunciado) errs.push('BANCADA_ATIVIDADES m' + i + ' pos[' + idx + '] missing enunciado');
  });
}
const bm = window.CDIN_BANCADAS_META || {};
let bmTotal = 0;
for (let i = 0; i < 12; i++) {
  const keys = Object.keys(bm['m' + i] || {});
  if (keys.length < 3) errs.push('BANCADAS_META m' + i + ' count=' + keys.length + ' (<3)');
  bmTotal += keys.length;
}
let qTotal = 0;
let bancoTotal = 0;
let mcTotal = 0;
let svgTotal = 0;
const seenIds = new Set();
for (let i = 0; i < 12; i++) {
  const q = window['M' + i + '_QUESTOES'];
  if (!q || !Array.isArray(q.professor) || !Array.isArray(q.aluno) || !Array.isArray(q.situacoesProblema) || !Array.isArray(q.banco)) {
    errs.push('M' + i + '_QUESTOES missing required arrays');
    continue;
  }
  for (const x of [...q.professor, ...q.aluno]) {
    if (!x.id || !x.enunciado || !x.gab || !x.res) errs.push('M' + i + ' prof/alu invalid: ' + (x.id || '?'));
    if (seenIds.has(x.id)) errs.push('Duplicate ID: ' + x.id);
    seenIds.add(x.id);
    if (x.diagrama && /<svg/i.test(x.diagrama)) svgTotal++;
  }
  for (const x of q.situacoesProblema) {
    if (!x.id || !x.titulo || !x.texto || !x.parecer) errs.push('M' + i + ' SP invalid: ' + (x.id || '?'));
    if (seenIds.has(x.id)) errs.push('Duplicate ID: ' + x.id);
    seenIds.add(x.id);
    if (x.diagrama && /<svg/i.test(x.diagrama)) svgTotal++;
  }
  let modMc = 0;
  for (const x of q.banco) {
    if (!x.id || !x.nivel || !x.q || !x.gab || !x.res) errs.push('M' + i + ' banco invalid: ' + (x.id || '?'));
    if (seenIds.has(x.id)) errs.push('Duplicate ID: ' + x.id);
    seenIds.add(x.id);
    if (Array.isArray(x.alternativas)) {
      if (x.alternativas.length !== 4 || new Set(x.alternativas).size !== 4) errs.push('Invalid alternativas: ' + x.id);
      if (!(x.correta >= 0 && x.correta <= 3) || x.alternativas[x.correta] !== x.gab) errs.push('Invalid correta index: ' + x.id);
      modMc++;
    }
    if (x.diagrama && /<svg/i.test(x.diagrama)) svgTotal++;
  }
  if (q.banco.length < 40) errs.push('M' + i + ' banco count=' + q.banco.length + ' (<40)');
  if (modMc / q.banco.length < 0.6) errs.push('M' + i + ' objective ratio=' + (modMc / q.banco.length).toFixed(2) + ' (<0.60)');
  const fsMod = require('fs');
  const modFile = fsMod.readdirSync('modulos').find(f => f.startsWith('m' + i + '-'));
  if (modFile) {
    const htmlMod = fsMod.readFileSync('modulos/' + modFile, 'utf8');
    const cNiv = { basico: 0, intermediario: 0, desafiador: 0 };
    q.banco.forEach(x => { cNiv[x.nivel] = (cNiv[x.nivel] || 0) + 1; });
    const checks = [
      [/Banco por Dificuldade \((\d+)\)/, q.banco.length, 'Banco por Dificuldade'],
      [/data-nivel="todos">Todos \((\d+)\)</, q.banco.length, 'Todos'],
      [/data-nivel="basico">Básico \((\d+)\)</, cNiv.basico, 'Básico'],
      [/data-nivel="intermediario">Intermediário \((\d+)\)</, cNiv.intermediario, 'Intermediário'],
      [/data-nivel="desafiador">Desafiador \((\d+)\)</, cNiv.desafiador, 'Desafiador']
    ];
    for (const [re, exp, lbl] of checks) {
      const mm = htmlMod.match(re);
      if (mm && Number(mm[1]) !== exp) errs.push(modFile + ': ' + lbl + ' (' + mm[1] + ') != actual ' + exp);
    }
  }
  bancoTotal += q.banco.length;
  mcTotal += modMc;
  qTotal += q.professor.length + q.aluno.length + q.situacoesProblema.length + q.banco.length;
}
if ((window.CFIS_BUSCA_TOPICOS || []).length < 48) {
  errs.push('CFIS_BUSCA_TOPICOS too small: ' + (window.CFIS_BUSCA_TOPICOS || []).length);
}
console.log(JSON.stringify({ ok: errs.length === 0, errs, bmTotal, qTotal, bancoTotal, mcTotal, svgTotal }));
"""
    proc = subprocess.run(['node', '-e', script], cwd=root, capture_output=True, text=True)
    if proc.returncode != 0:
        return [f'Runtime data check failed: {proc.stderr.strip()}']
    import json
    info = json.loads(proc.stdout.strip().splitlines()[-1])
    errors.extend(info.get('errs', []))
    return errors, info


def main():
    root = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
    n_js, e_js = check_js_syntax(root)
    n_html, e_html = check_html(root)
    n_mod, e_mod, w_mod = check_modules(root)
    n_sw, e_sw = check_sw_precache(root)
    e_ns = check_namespace_and_residuals(root)
    rt = check_runtime_data(root)
    if isinstance(rt, tuple):
        e_rt, rt_info = rt
    else:
        e_rt, rt_info = rt, {}

    errors = e_js + e_html + e_mod + e_sw + e_ns + e_rt
    print(f'[OK] JS checked: {n_js} | HTML checked: {n_html} | Modules checked: {n_mod} | SW precache: {n_sw}')
    if rt_info:
        bt = rt_info.get("bancoTotal") or 0
        mt = rt_info.get("mcTotal") or 0
        pct = f" ({100*mt/bt:.1f}%)" if bt else ""
        print(f'[OK] Runtime data: bancadas={rt_info.get("bmTotal")} | questoes={rt_info.get("qTotal")} (banco={bt}, objetivas={mt}{pct}) | svgs_q={rt_info.get("svgTotal")}')
    for w in w_mod:
        print(f'[WARN] {w}')
    for e in errors:
        print(f'[FAIL] {e}')
    if errors:
        sys.exit(1)
    print('ALL CHECKS PASSED! ✅')


if __name__ == '__main__':
    main()
