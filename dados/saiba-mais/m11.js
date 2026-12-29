/* =========================================================================
   CDIN — Saiba Mais • Módulo M11: Teorema do Impulso na Rotação
   Prof. Dr. Pedro Ivo Brasil • Alinhamento 1:1 com .conceito-slide (t1–t4)
   Exposição gráfica de alta precisão (SVGs gerados matematicamente)
   ========================================================================= */
(function () {
  'use strict';
  window.CFIS_SAIBA_MAIS = window.CFIS_SAIBA_MAIS || {};
  window.CFIS_SAIBA_MAIS.m11 = {
  "codigo": "M11",
  "unidade": "Unidade 3",
  "titulo": "Teorema do Impulso na Rotação",
  "subtitulo": "Impulso angular J<sub>ang</sub> = ∫τ dt = ΔL, integração de gráficos τ–t variáveis, polias duplas escalonadas acopladas a blocos e choque excêntrico em barra com pino liso (Awano Cap. 6.3).",
  "arquivoModulo": "modulos/m11-impulso-rotacao.html",
  "topicos": [
    {
      "id": "t1",
      "kicker": "Tópico 1 de 4 • Teorema",
      "tituloCurto": "Impulso Angular = ΔL",
      "titulo": "Impulso Angular = ΔL",
      "resumoExpandido": "Integrando $\\tau = dL/dt$ no tempo, obtemos o <strong>Teorema do Impulso Angular</strong>: <strong>$I\\omega_1 + \\int_{t_1}^{t_2} \\tau(t)\\,dt = I\\omega_2$</strong>. É a ferramenta mais direta para torques variáveis, partidas e frenagens controladas em máquinas rotativas!",
      "introducao": "<p>Se um problema relaciona <strong>torque, tempo e velocidade angular</strong> ($\\tau, \\Delta t, \\omega$), o Teorema do Impulso Angular dispensa calcular a aceleração $\\alpha(t)$ intermediária — exatamente como fizemos em M4 para forças lineares!</p>\n<figure class=\"sm-figura-inline\">\n  <svg viewBox=\"0 0 720 214\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"Balanço do Teorema do Impulso Angular L_i + ∫τ dt = L_f\" font-family='-apple-system,BlinkMacSystemFont,Segoe UI,Roboto,Helvetica,Arial,sans-serif'><rect x=\"1\" y=\"1\" width=\"718\" height=\"212\" rx=\"12\" fill=\"#FFFFFF\" stroke=\"#FED7AA\" stroke-width=\"1.5\"/>\n<text x=\"360.0\" y=\"21.0\" text-anchor=\"middle\" font-size=\"11.0\" font-weight=\"800\" fill=\"#9A3412\">Teorema do Impulso Angular:   I·ω₁  +  ∫ τ(t) dt  =  I·ω₂</text>\n<rect x=\"24.0\" y=\"44.0\" width=\"186.0\" height=\"132.0\" rx=\"9\" fill=\"#F0F9FF\" stroke=\"#0369A1\" stroke-width=\"1.35\"/>\n<text x=\"117.0\" y=\"62.0\" text-anchor=\"middle\" font-size=\"9.5\" font-weight=\"800\" fill=\"#0369A1\">ESTADO INICIAL</text>\n<text x=\"117.0\" y=\"78.0\" text-anchor=\"middle\" font-size=\"8.4\" font-weight=\"800\" fill=\"#0369A1\" font-family='ui-monospace,SFMono-Regular,Menlo,Consolas,monospace'>L₁ = I · ω₁</text>\n<text x=\"117.0\" y=\"92.5\" text-anchor=\"middle\" font-size=\"8.4\" font-weight=\"600\" fill=\"#1E293B\">Rotação antes do</text>\n<text x=\"117.0\" y=\"107.0\" text-anchor=\"middle\" font-size=\"8.4\" font-weight=\"600\" fill=\"#1E293B\">torque externo atuar</text>\n<text x=\"117.0\" y=\"121.5\" text-anchor=\"middle\" font-size=\"8.4\" font-weight=\"780\" fill=\"#0369A1\" font-family='ui-monospace,SFMono-Regular,Menlo,Consolas,monospace'>Ex.: +20 N·m·s</text>\n<text x=\"230.0\" y=\"118.0\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"800\" fill=\"#9A3412\">+</text>\n<rect x=\"250.0\" y=\"44.0\" width=\"220.0\" height=\"132.0\" rx=\"9\" fill=\"#FFF7ED\" stroke=\"#9A3412\" stroke-width=\"1.35\"/>\n<text x=\"360.0\" y=\"62.0\" text-anchor=\"middle\" font-size=\"9.5\" font-weight=\"800\" fill=\"#9A3412\">IMPULSO ANGULAR</text>\n<text x=\"360.0\" y=\"78.0\" text-anchor=\"middle\" font-size=\"8.4\" font-weight=\"780\" fill=\"#9A3412\" font-family='ui-monospace,SFMono-Regular,Menlo,Consolas,monospace'>J<tspan baseline-shift=\"sub\" font-size=\"72%\">ang</tspan> = ∫ τ(t) dt = τ<tspan baseline-shift=\"sub\" font-size=\"72%\">méd</tspan>·Δt</text>\n<text x=\"360.0\" y=\"92.5\" text-anchor=\"middle\" font-size=\"8.4\" font-weight=\"600\" fill=\"#1E293B\">Área com sinal sob τ–t</text>\n<text x=\"360.0\" y=\"107.0\" text-anchor=\"middle\" font-size=\"8.4\" font-weight=\"600\" fill=\"#1E293B\">Unidade: N·m·s = kg·m²/s</text>\n<text x=\"360.0\" y=\"121.5\" text-anchor=\"middle\" font-size=\"8.4\" font-weight=\"780\" fill=\"#9A3412\" font-family='ui-monospace,SFMono-Regular,Menlo,Consolas,monospace'>Ex.: +40 N·m·s</text>\n<text x=\"490.0\" y=\"118.0\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"800\" fill=\"#15803D\">=</text>\n<rect x=\"510.0\" y=\"44.0\" width=\"186.0\" height=\"132.0\" rx=\"9\" fill=\"#F0FDF4\" stroke=\"#15803D\" stroke-width=\"1.35\"/>\n<text x=\"603.0\" y=\"62.0\" text-anchor=\"middle\" font-size=\"9.5\" font-weight=\"800\" fill=\"#15803D\">ESTADO FINAL</text>\n<text x=\"603.0\" y=\"78.0\" text-anchor=\"middle\" font-size=\"8.4\" font-weight=\"800\" fill=\"#15803D\" font-family='ui-monospace,SFMono-Regular,Menlo,Consolas,monospace'>L₂ = I · ω₂</text>\n<text x=\"603.0\" y=\"92.5\" text-anchor=\"middle\" font-size=\"8.4\" font-weight=\"600\" fill=\"#1E293B\">Rotação após o</text>\n<text x=\"603.0\" y=\"107.0\" text-anchor=\"middle\" font-size=\"8.4\" font-weight=\"600\" fill=\"#1E293B\">intervalo Δt</text>\n<text x=\"603.0\" y=\"121.5\" text-anchor=\"middle\" font-size=\"8.4\" font-weight=\"780\" fill=\"#15803D\" font-family='ui-monospace,SFMono-Regular,Menlo,Consolas,monospace'>Ex.: +60 N·m·s</text>\n<text x=\"360.0\" y=\"200.0\" text-anchor=\"middle\" font-size=\"8.3\" font-weight=\"700\" fill=\"#334155\">Espelho direto de M4: use Impulso Angular sempre que o problema ligar TORQUE, TEMPO e ROTAÇÃO ω!</text></svg>\n  <figcaption><strong>Equação mestra rotacional:</strong> some o impulso angular externo $J_{\\text{ang}} = \\int \\tau\\,dt$ (com sinal CCW/CW!) ao momento angular inicial $L_1$ para obter imediatamente $L_2 = I\\omega_2$.</figcaption>\n</figure>\n<div class=\"sm-tabela-wrap\">\n  <table class=\"sm-tabela\">\n    <thead>\n      <tr><th>Trecho (I = 2 kg·m², ω₀ = 10)</th><th>Torque τ (N·m)</th><th>Δt (s)</th><th>Impulso τ·Δt</th><th>ω final</th></tr>\n    </thead>\n    <tbody>\n      <tr><td class=\"num\">0 → 4 s (motor)</td><td class=\"num\">+20</td><td class=\"num\">4,0</td><td class=\"num\">+80 N·m·s</td><td class=\"num\">50 rad/s</td></tr>\n      <tr><td class=\"num\">4 → 10 s (freio)</td><td class=\"num\">−15</td><td class=\"num\">6,0</td><td class=\"num\">−90 N·m·s</td><td class=\"num\">5 rad/s</td></tr>\n      <tr><td><strong>GLOBAL (0 → 10 s)</strong></td><td>—</td><td class=\"num\">10,0</td><td class=\"num\"><strong>−10 N·m·s</strong></td><td class=\"num\"><strong>5 rad/s</strong></td></tr>\n    </tbody>\n  </table>\n</div>\n<div class=\"sm-discussao\">\n  <strong class=\"sm-disc-tit\">Discussão de Engenharia • Comparando os 3 Métodos da Dinâmica Rotacional</strong>\n  Em qualquer prova ou projeto de máquinas: use <strong>$\\sum\\tau = I\\alpha$</strong> para achar aceleração instantânea; use <strong>Trabalho–Energia</strong> ($\\int\\tau d\\theta = \\Delta K$) quando o enunciado envolve <em>ângulo/voltas</em>; e use <strong>Impulso Angular</strong> ($\\int\\tau dt = \\Delta L$) quando envolve <em>tempo</em>!\n</div>",
      "ponteMatematica": [
        "<strong>Integral da 2ª Lei angular:</strong> $\\tau = \\frac{dL}{dt} \\implies J_{\\text{ang}} = \\int_{t_1}^{t_2}\\tau(t)\\,dt = L_2 - L_1$.",
        "<strong>Com inércia constante:</strong> $I\\omega_1 + J_{\\text{ang}} = I\\omega_2 \\implies \\omega_2 = \\omega_1 + \\frac{J_{\\text{ang}}}{I}$.",
        "<strong>Torque médio equivalente:</strong> $\\tau_{\\text{méd}} = \\frac{J_{\\text{ang}}}{\\Delta t} = \\frac{\\Delta L}{\\Delta t}$.",
        "<strong>Unidades SI:</strong> $1\\,\\text{N}\\cdot\\text{m}\\cdot\\text{s} = 1\\,\\text{kg}\\cdot\\text{m}^2/\\text{s}$."
      ],
      "svg": "<svg viewBox=\"0 0 760 434\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"Aceleração de um rotor por torque constante e frenagem controlada via impulso angular\" font-family='-apple-system,BlinkMacSystemFont,Segoe UI,Roboto,Helvetica,Arial,sans-serif'><rect x=\"1\" y=\"1\" width=\"758\" height=\"432\" rx=\"12\" fill=\"#FFFFFF\" stroke=\"#FED7AA\" stroke-width=\"1.5\"/>\n<text x=\"380.0\" y=\"23.0\" text-anchor=\"middle\" font-size=\"12.6\" font-weight=\"800\" fill=\"#9A3412\">Impulso Angular = ΔL — Partida e Frenagem de Rotor (I = 2,0 kg·m², ω₀ = 10 rad/s)</text>\n<rect x=\"58.0\" y=\"62.0\" width=\"464.0\" height=\"142.0\" fill=\"#FAFBFD\" stroke=\"#E2E8F0\" stroke-width=\"1\"/>\n<line x1=\"58.0\" y1=\"62.0\" x2=\"58.0\" y2=\"204.0\" stroke=\"#E2E8F0\" stroke-width=\"0.9\"/>\n<line x1=\"150.8\" y1=\"62.0\" x2=\"150.8\" y2=\"204.0\" stroke=\"#E2E8F0\" stroke-width=\"0.9\"/>\n<line x1=\"243.6\" y1=\"62.0\" x2=\"243.6\" y2=\"204.0\" stroke=\"#E2E8F0\" stroke-width=\"0.9\"/>\n<line x1=\"336.4\" y1=\"62.0\" x2=\"336.4\" y2=\"204.0\" stroke=\"#E2E8F0\" stroke-width=\"0.9\"/>\n<line x1=\"429.2\" y1=\"62.0\" x2=\"429.2\" y2=\"204.0\" stroke=\"#E2E8F0\" stroke-width=\"0.9\"/>\n<line x1=\"522.0\" y1=\"62.0\" x2=\"522.0\" y2=\"204.0\" stroke=\"#E2E8F0\" stroke-width=\"0.9\"/>\n<line x1=\"58.0\" y1=\"178.2\" x2=\"522.0\" y2=\"178.2\" stroke=\"#E2E8F0\" stroke-width=\"0.9\"/>\n<text x=\"53.0\" y=\"181.2\" text-anchor=\"end\" font-size=\"8.3\" font-weight=\"500\" fill=\"#64748B\" font-family='ui-monospace,SFMono-Regular,Menlo,Consolas,monospace'>−15</text>\n<line x1=\"58.0\" y1=\"139.5\" x2=\"522.0\" y2=\"139.5\" stroke=\"#E2E8F0\" stroke-width=\"0.9\"/>\n<text x=\"53.0\" y=\"142.5\" text-anchor=\"end\" font-size=\"8.3\" font-weight=\"500\" fill=\"#64748B\" font-family='ui-monospace,SFMono-Regular,Menlo,Consolas,monospace'>0</text>\n<line x1=\"58.0\" y1=\"87.8\" x2=\"522.0\" y2=\"87.8\" stroke=\"#E2E8F0\" stroke-width=\"0.9\"/>\n<text x=\"53.0\" y=\"90.8\" text-anchor=\"end\" font-size=\"8.3\" font-weight=\"500\" fill=\"#64748B\" font-family='ui-monospace,SFMono-Regular,Menlo,Consolas,monospace'>20</text>\n<line x1=\"58.0\" y1=\"139.5\" x2=\"522.0\" y2=\"139.5\" stroke=\"#334155\" stroke-width=\"1.35\"/>\n<line x1=\"58.0\" y1=\"62.0\" x2=\"58.0\" y2=\"204.0\" stroke=\"#334155\" stroke-width=\"1.35\"/>\n<text x=\"58.0\" y=\"56.5\" text-anchor=\"start\" font-size=\"9.9\" font-weight=\"800\" fill=\"#9A3412\">(A) Torque Líquido τ(t)  [0–4 s: motor +20 N·m | 4–10 s: freio −15 N·m]</text>\n<text x=\"522.0\" y=\"56.5\" text-anchor=\"end\" font-size=\"8.2\" font-weight=\"600\" fill=\"#64748B\">N·m</text>\n<path d=\"M58.0,139.5 L58.0,87.8 L243.6,87.8 L243.6,139.5 Z\" fill=\"rgba(21,128,61,0.18)\" stroke=\"#15803D\" stroke-width=\"1.1\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<path d=\"M243.6,139.5 L243.6,178.2 L522.0,178.2 L522.0,139.5 Z\" fill=\"rgba(185,28,28,0.18)\" stroke=\"#B91C1C\" stroke-width=\"1.1\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<path d=\"M58.0,87.8 L243.6,87.8 L243.6,178.2 L522.0,178.2\" fill=\"none\" stroke=\"#9A3412\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<text x=\"150.8\" y=\"113.6\" text-anchor=\"middle\" font-size=\"8.1\" font-weight=\"800\" fill=\"#15803D\">J₁ = +80 N·m·s</text>\n<text x=\"382.8\" y=\"158.8\" text-anchor=\"middle\" font-size=\"8.1\" font-weight=\"800\" fill=\"#B91C1C\">J₂ = −90 N·m·s</text>\n<rect x=\"58.0\" y=\"240.0\" width=\"464.0\" height=\"160.0\" fill=\"#FAFBFD\" stroke=\"#E2E8F0\" stroke-width=\"1\"/>\n<line x1=\"58.0\" y1=\"240.0\" x2=\"58.0\" y2=\"400.0\" stroke=\"#E2E8F0\" stroke-width=\"0.9\"/>\n<text x=\"58.0\" y=\"411.5\" text-anchor=\"middle\" font-size=\"8.4\" font-weight=\"500\" fill=\"#64748B\" font-family='ui-monospace,SFMono-Regular,Menlo,Consolas,monospace'>0</text>\n<line x1=\"150.8\" y1=\"240.0\" x2=\"150.8\" y2=\"400.0\" stroke=\"#E2E8F0\" stroke-width=\"0.9\"/>\n<text x=\"150.8\" y=\"411.5\" text-anchor=\"middle\" font-size=\"8.4\" font-weight=\"500\" fill=\"#64748B\" font-family='ui-monospace,SFMono-Regular,Menlo,Consolas,monospace'>2</text>\n<line x1=\"243.6\" y1=\"240.0\" x2=\"243.6\" y2=\"400.0\" stroke=\"#E2E8F0\" stroke-width=\"0.9\"/>\n<text x=\"243.6\" y=\"411.5\" text-anchor=\"middle\" font-size=\"8.4\" font-weight=\"500\" fill=\"#64748B\" font-family='ui-monospace,SFMono-Regular,Menlo,Consolas,monospace'>4</text>\n<line x1=\"336.4\" y1=\"240.0\" x2=\"336.4\" y2=\"400.0\" stroke=\"#E2E8F0\" stroke-width=\"0.9\"/>\n<text x=\"336.4\" y=\"411.5\" text-anchor=\"middle\" font-size=\"8.4\" font-weight=\"500\" fill=\"#64748B\" font-family='ui-monospace,SFMono-Regular,Menlo,Consolas,monospace'>6</text>\n<line x1=\"429.2\" y1=\"240.0\" x2=\"429.2\" y2=\"400.0\" stroke=\"#E2E8F0\" stroke-width=\"0.9\"/>\n<text x=\"429.2\" y=\"411.5\" text-anchor=\"middle\" font-size=\"8.4\" font-weight=\"500\" fill=\"#64748B\" font-family='ui-monospace,SFMono-Regular,Menlo,Consolas,monospace'>8</text>\n<line x1=\"522.0\" y1=\"240.0\" x2=\"522.0\" y2=\"400.0\" stroke=\"#E2E8F0\" stroke-width=\"0.9\"/>\n<text x=\"522.0\" y=\"411.5\" text-anchor=\"middle\" font-size=\"8.4\" font-weight=\"500\" fill=\"#64748B\" font-family='ui-monospace,SFMono-Regular,Menlo,Consolas,monospace'>10</text>\n<line x1=\"58.0\" y1=\"394.7\" x2=\"522.0\" y2=\"394.7\" stroke=\"#E2E8F0\" stroke-width=\"0.9\"/>\n<text x=\"53.0\" y=\"397.7\" text-anchor=\"end\" font-size=\"8.3\" font-weight=\"500\" fill=\"#64748B\" font-family='ui-monospace,SFMono-Regular,Menlo,Consolas,monospace'>0</text>\n<line x1=\"58.0\" y1=\"368.0\" x2=\"522.0\" y2=\"368.0\" stroke=\"#E2E8F0\" stroke-width=\"0.9\"/>\n<text x=\"53.0\" y=\"371.0\" text-anchor=\"end\" font-size=\"8.3\" font-weight=\"500\" fill=\"#64748B\" font-family='ui-monospace,SFMono-Regular,Menlo,Consolas,monospace'>10</text>\n<line x1=\"58.0\" y1=\"314.7\" x2=\"522.0\" y2=\"314.7\" stroke=\"#E2E8F0\" stroke-width=\"0.9\"/>\n<text x=\"53.0\" y=\"317.7\" text-anchor=\"end\" font-size=\"8.3\" font-weight=\"500\" fill=\"#64748B\" font-family='ui-monospace,SFMono-Regular,Menlo,Consolas,monospace'>30</text>\n<line x1=\"58.0\" y1=\"261.3\" x2=\"522.0\" y2=\"261.3\" stroke=\"#E2E8F0\" stroke-width=\"0.9\"/>\n<text x=\"53.0\" y=\"264.3\" text-anchor=\"end\" font-size=\"8.3\" font-weight=\"500\" fill=\"#64748B\" font-family='ui-monospace,SFMono-Regular,Menlo,Consolas,monospace'>50</text>\n<line x1=\"58.0\" y1=\"394.7\" x2=\"522.0\" y2=\"394.7\" stroke=\"#334155\" stroke-width=\"1.35\"/>\n<line x1=\"58.0\" y1=\"240.0\" x2=\"58.0\" y2=\"400.0\" stroke=\"#334155\" stroke-width=\"1.35\"/>\n<text x=\"58.0\" y=\"234.5\" text-anchor=\"start\" font-size=\"9.9\" font-weight=\"800\" fill=\"#B45309\">(B) Velocidade Angular ω(t) = ω₀ + (1/I)∫τ dt  [inclinação = τ/I = α]</text>\n<text x=\"522.0\" y=\"234.5\" text-anchor=\"end\" font-size=\"8.2\" font-weight=\"600\" fill=\"#64748B\">rad/s</text>\n<text x=\"290.0\" y=\"423.0\" text-anchor=\"middle\" font-size=\"9.0\" font-weight=\"700\" fill=\"#334155\">Tempo t (s)</text>\n<path d=\"M58.0,368.0 L243.6,261.3 L522.0,381.3\" fill=\"none\" stroke=\"#D97706\" stroke-width=\"2.8\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<circle cx=\"58.0\" cy=\"368.0\" r=\"3.8\" fill=\"#0369A1\" stroke=\"#FFF\" stroke-width=\"1.2\"/>\n<circle cx=\"243.6\" cy=\"261.3\" r=\"3.8\" fill=\"#15803D\" stroke=\"#FFF\" stroke-width=\"1.2\"/>\n<circle cx=\"522.0\" cy=\"381.3\" r=\"3.8\" fill=\"#B91C1C\" stroke=\"#FFF\" stroke-width=\"1.2\"/>\n<rect x=\"61.4\" y=\"348.2\" width=\"39.6\" height=\"13.0\" rx=\"3\" fill=\"#F0F9FF\" stroke=\"#0369A1\" stroke-width=\"0.8\" opacity=\"0.94\"/>\n<text x=\"81.2\" y=\"358.0\" text-anchor=\"middle\" font-size=\"7.8\" font-weight=\"800\" fill=\"#0369A1\">ω₀ = 10</text>\n<rect x=\"204.2\" y=\"239.5\" width=\"78.9\" height=\"13.0\" rx=\"3\" fill=\"#F0FDF4\" stroke=\"#15803D\" stroke-width=\"0.8\" opacity=\"0.94\"/>\n<text x=\"243.6\" y=\"249.3\" text-anchor=\"middle\" font-size=\"7.8\" font-weight=\"800\" fill=\"#15803D\">ω<tspan baseline-shift=\"sub\" font-size=\"72%\">máx</tspan> = 50 rad/s</text>\n<rect x=\"431.6\" y=\"359.5\" width=\"74.5\" height=\"13.0\" rx=\"3\" fill=\"#FEF2F2\" stroke=\"#B91C1C\" stroke-width=\"0.8\" opacity=\"0.94\"/>\n<text x=\"468.9\" y=\"369.3\" text-anchor=\"middle\" font-size=\"7.8\" font-weight=\"800\" fill=\"#B91C1C\">ω(10) = 5 rad/s</text>\n<text x=\"150.8\" y=\"301.3\" text-anchor=\"middle\" font-size=\"7.8\" font-weight=\"800\" fill=\"#15803D\">Δω = +80/2 = +40</text>\n<text x=\"401.4\" y=\"309.3\" text-anchor=\"middle\" font-size=\"7.8\" font-weight=\"800\" fill=\"#B91C1C\">Δω = −90/2 = −45</text>\n<rect x=\"542.0\" y=\"62.0\" width=\"198.0\" height=\"200.0\" rx=\"9\" fill=\"#F8FAFC\" stroke=\"#FED7AA\" stroke-width=\"1.35\"/>\n<text x=\"641.0\" y=\"80.0\" text-anchor=\"middle\" font-size=\"9.5\" font-weight=\"800\" fill=\"#9A3412\">BALANÇO GLOBAL (0→10 s)</text>\n<text x=\"641.0\" y=\"96.0\" text-anchor=\"middle\" font-size=\"8.4\" font-weight=\"780\" fill=\"#0369A1\" font-family='ui-monospace,SFMono-Regular,Menlo,Consolas,monospace'>L₀ = I·ω₀ = 2×10 = +20</text>\n<text x=\"641.0\" y=\"110.5\" text-anchor=\"middle\" font-size=\"8.4\" font-weight=\"780\" fill=\"#15803D\" font-family='ui-monospace,SFMono-Regular,Menlo,Consolas,monospace'>J<tspan baseline-shift=\"sub\" font-size=\"72%\">1</tspan> = +20×4 = +80</text>\n<text x=\"641.0\" y=\"125.0\" text-anchor=\"middle\" font-size=\"8.4\" font-weight=\"780\" fill=\"#B91C1C\" font-family='ui-monospace,SFMono-Regular,Menlo,Consolas,monospace'>J<tspan baseline-shift=\"sub\" font-size=\"72%\">2</tspan> = −15×6 = −90</text>\n<text x=\"641.0\" y=\"139.5\" text-anchor=\"middle\" font-size=\"8.4\" font-weight=\"780\" fill=\"#9A3412\" font-family='ui-monospace,SFMono-Regular,Menlo,Consolas,monospace'>J<tspan baseline-shift=\"sub\" font-size=\"72%\">liq</tspan> = 80 − 90 = −10</text>\n<text x=\"641.0\" y=\"154.0\" text-anchor=\"middle\" font-size=\"8.4\" font-weight=\"780\" fill=\"#1E293B\" font-family='ui-monospace,SFMono-Regular,Menlo,Consolas,monospace'>L<tspan baseline-shift=\"sub\" font-size=\"72%\">f</tspan> = 20 − 10 = +10</text>\n<text x=\"641.0\" y=\"168.5\" text-anchor=\"middle\" font-size=\"8.4\" font-weight=\"800\" fill=\"#15803D\" font-family='ui-monospace,SFMono-Regular,Menlo,Consolas,monospace'>ω<tspan baseline-shift=\"sub\" font-size=\"72%\">f</tspan> = 10 / 2 = +5 rad/s ✓</text>\n<rect x=\"542.0\" y=\"282.0\" width=\"198.0\" height=\"130.0\" rx=\"9\" fill=\"#F0F9FF\" stroke=\"#0369A1\" stroke-width=\"1.35\"/>\n<text x=\"641.0\" y=\"300.0\" text-anchor=\"middle\" font-size=\"9.5\" font-weight=\"800\" fill=\"#0369A1\">ESCOLHA DO MÉTODO</text>\n<text x=\"641.0\" y=\"316.0\" text-anchor=\"middle\" font-size=\"8.4\" font-weight=\"800\" fill=\"#9A3412\">Torque + TEMPO + ω:</text>\n<text x=\"641.0\" y=\"330.5\" text-anchor=\"middle\" font-size=\"8.4\" font-weight=\"600\" fill=\"#1E293B\">→ Impulso Angular!</text>\n<text x=\"641.0\" y=\"345.0\" text-anchor=\"middle\" font-size=\"8.4\" font-weight=\"800\" fill=\"#0369A1\">Torque + VOLTAS + ω:</text>\n<text x=\"641.0\" y=\"359.5\" text-anchor=\"middle\" font-size=\"8.4\" font-weight=\"600\" fill=\"#1E293B\">→ Trabalho–Energia (M9)!</text>\n<text x=\"641.0\" y=\"374.0\" text-anchor=\"middle\" font-size=\"8.4\" font-weight=\"800\" fill=\"#15803D\">τ<tspan baseline-shift=\"sub\" font-size=\"72%\">ext</tspan> = 0 ⇒ L constante!</text></svg>",
      "legendaSvg": "Perfil em dois estágios τ(t) (+20 N·m por 4 s, depois −15 N·m por 6 s) sobre rotor I = 2 kg·m² partindo de 10 rad/s: pico em 50 rad/s e estado final em 5 rad/s.",
      "deducao": {
        "titulo": "Dedução passo a passo: da 2ª Lei angular ao Impulso Angular",
        "condicao": "Corpo rígido girando em torno de eixo fixo sob torque resultante externo τ(t).",
        "passos": [
          {
            "titulo": "Forma diferencial em termos de L",
            "eq": "$$\\sum \\tau_O(t) = \\frac{dL_O}{dt}$$",
            "explicacao": "A soma de todos os torques externos em torno do eixo $O$ iguala a taxa de variação de $L_O$."
          },
          {
            "titulo": "Integração no intervalo [t₁, t₂]",
            "eq": "$$\\int_{t_1}^{t_2} \\sum \\tau_O(t)\\,dt = L_{O2} - L_{O1}$$",
            "explicacao": "Definimos o impulso angular como a integral temporal do torque líquido."
          },
          {
            "titulo": "Substituição L = I·ω",
            "eq": "$$I_O\\omega_1 + \\int_{t_1}^{t_2} \\tau(t)\\,dt = I_O\\omega_2$$",
            "explicacao": "Se o torque for constante, a integral simplifica-se para $\\tau\\cdot\\Delta t$."
          },
          {
            "titulo": "Definição do torque médio",
            "eq": "$$\\tau_{\\text{méd}} = \\frac{I_O(\\omega_2 - \\omega_1)}{\\Delta t}$$",
            "explicacao": "Útil para dimensionar freios, embreagens e servomotores a partir do tempo de resposta exigido."
          }
        ]
      },
      "exemploResolvido": {
        "enunciado": "<strong>(Freio de Turbina)</strong> Uma turbina de $I = 40\\,\\text{kg}\\cdot\\text{m}^2$ gira a $300\\,\\text{RPM}$ ($31{,}42\\,\\text{rad/s}$). Qual torque constante de frenagem $\\tau_f$ é necessário para pará-la em $20\\,\\text{s}$?",
        "solucao": "<ol style='margin-left:1.2rem;display:flex;flex-direction:column;gap:0.25rem;'><li><strong>Momento angular inicial:</strong> $L_1 = 40 \\times 31{,}42 = +1\\,257\\,\\text{N}\\cdot\\text{m}\\cdot\\text{s}$; $L_2 = 0$.</li><li><strong>Aplicação do impulso:</strong> $1\\,257 + \\tau_f(20) = 0$.</li><li><strong>Torque de frenagem:</strong> $\\tau_f = -\\frac{1\\,257}{20} = \\mathbf{-62{,}8\\,\\text{N}\\cdot\\text{m}}$.</li></ol>",
        "verificacao": "Via MCUV: $\\alpha = -31{,}42/20 = -1{,}571\\,\\text{rad/s}^2 \\implies \\tau = I\\alpha = 40(-1{,}571) = \\mathbf{-62{,}8\\,\\text{N}\\cdot\\text{m}}$ ✓."
      },
      "simbolos": [
        {
          "simbolo": "$J_{\\text{ang}}$",
          "nome": "Impulso angular",
          "detalhe": "N·m·s = kg·m²/s — ∫ τ dt"
        },
        {
          "simbolo": "$\\tau_{\\text{méd}}$",
          "nome": "Torque médio",
          "detalhe": "N·m — ΔL / Δt"
        },
        {
          "simbolo": "$L_1, L_2$",
          "nome": "Momentos angulares",
          "detalhe": "kg·m²/s — inicial e final"
        },
        {
          "simbolo": "$\\Delta t$",
          "nome": "Duração do torque",
          "detalhe": "s — t₂ − t₁"
        }
      ],
      "aplicacoes": [
        {
          "titulo": "Parada de Emergência NR-12",
          "texto": "Normas de segurança industrial determinam o tempo máximo $\\Delta t$ para parar uma máquina rotativa. O impulso angular dimensiona diretamente o torque mínimo do freio eletromagnético.",
          "metrica": "Tempo de frenagem ≤ 10 s em esmeris e serras industriais (ODS 8 e 9)."
        },
        {
          "titulo": "Controle de Servomotores em Automação",
          "texto": "Perfis de partida e parada em tempo fixo usam $J_{\\text{ang}} = \\Delta L$ para calcular a corrente elétrica média necessária no inversor de frequência.",
          "metrica": "Redução de picos térmicos e desgaste de engrenagens."
        }
      ],
      "historia": "A formulação do impulso angular complementa o impulso linear de <strong>Newton</strong> e ganhou importância central na engenharia de turbinas, propulsores navais e controles de voo giroscópicos no século XX.",
      "errosComuns": [
        {
          "titulo": "Esquecer de incluir TODOS os torques externos",
          "armadilha": "No exemplo de frenagem, calcular só o torque do motor ignorando o torque de atrito do mancal.",
          "exemploCorreto": "Use sempre o torque <strong>resultante líquido</strong>: $J_{\\text{liq}} = \\int (\\tau_{\\text{motor}} - \\tau_{\\text{atrito}})\\,dt$.",
          "comoEvitar": "Desenhe o DCL rotacional do eixo antes de integrar."
        },
        {
          "titulo": "Confundir impulso angular (τ·Δt) com trabalho (τ·Δθ)",
          "armadilha": "Multiplicar torque por radianos achando que dá $\\Delta L$.",
          "exemploCorreto": "Impulso multiplica por <strong>tempo</strong> ($\\text{s}$); trabalho multiplica por <strong>ângulo</strong> ($\\text{rad}$).",
          "comoEvitar": "Se o dado está em segundos, use Impulso Angular!"
        },
        {
          "titulo": "Deixar ω em RPM",
          "armadilha": "Calcular $L_1 = 40 \\times 300 = 12\\,000$.",
          "exemploCorreto": "Converta sempre: $300\\,\\text{RPM} = 31{,}42\\,\\text{rad/s} \\implies L_1 = \\mathbf{1\\,257\\,\\text{N}\\cdot\\text{m}\\cdot\\text{s}}$.",
          "comoEvitar": "Use o atalho $\\omega = n\\cdot\\pi/30$ na primeira linha."
        },
        {
          "titulo": "Perder o sinal negativo do torque de frenagem",
          "armadilha": "Somar $+90$ em vez de $-90$ quando o freio atua contra o giro.",
          "exemploCorreto": "Como o freio se opõe a $\\omega > 0$, seu impulso é negativo ($-90\\,\\text{N}\\cdot\\text{m}\\cdot\\text{s}$).",
          "comoEvitar": "Cheque: após frenagem, $|\\omega|$ deve diminuir."
        }
      ]
    },
    {
      "id": "t2",
      "kicker": "Tópico 2 de 4 • Gráfico τ–t",
      "tituloCurto": "Torque Variável e Área sob a Curva",
      "titulo": "Torque Variável e Área sob a Curva",
      "resumoExpandido": "A <strong>área com sinal sob o gráfico $\\tau\\text{–}t$</strong> fornece exatamente o impulso angular $J_{\\text{ang}}$. Em frenagens industriais, o torque resistente negativo reduz $L$ progressivamente até zero — evitando choques mecânicos!",
      "introducao": "<p>Motores reais e freios hidráulicos não ligam instantaneamente em um degrau perfeito: eles sobem em rampa (<em>soft-start</em>), mantêm um patamar e depois aliviam suavemente em trapézio. A leitura geométrica da curva $\\tau\\text{–}t$ entrega o impulso angular exato sem cálculo integral complicado!</p>\n<figure class=\"sm-figura-inline\">\n  <svg viewBox=\"0 0 720 224\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"Três perfis de torque τ-t em frenagens industriais: rampa, degrau e pulso triangular\" font-family='-apple-system,BlinkMacSystemFont,Segoe UI,Roboto,Helvetica,Arial,sans-serif'><rect x=\"1\" y=\"1\" width=\"718\" height=\"222\" rx=\"12\" fill=\"#FFFFFF\" stroke=\"#FED7AA\" stroke-width=\"1.5\"/>\n<text x=\"360.0\" y=\"21.0\" text-anchor=\"middle\" font-size=\"10.8\" font-weight=\"800\" fill=\"#9A3412\">Leitura Geométrica de Gráficos τ–t (Área com Sinal = Impulso Angular J<tspan baseline-shift=\"sub\" font-size=\"72%\">ang</tspan>)</text>\n<rect x=\"24.0\" y=\"42.0\" width=\"212.0\" height=\"160.0\" rx=\"9\" fill=\"#F8FAFC\" stroke=\"#E2E8F0\" stroke-width=\"1.2\"/>\n<text x=\"130.0\" y=\"60.0\" text-anchor=\"middle\" font-size=\"8.8\" font-weight=\"800\" fill=\"#9A3412\">Degrau Constante</text>\n<line x1=\"46.0\" y1=\"138.0\" x2=\"214.0\" y2=\"138.0\" stroke=\"#334155\" stroke-width=\"1.3\"/>\n<rect x=\"68.0\" y=\"82.0\" width=\"124.0\" height=\"56.0\" fill=\"rgba(154,52,18,0.20)\" stroke=\"#9A3412\" stroke-width=\"2.1\"/>\n<text x=\"130.0\" y=\"114.0\" text-anchor=\"middle\" font-size=\"9.0\" font-weight=\"800\" fill=\"#9A3412\" font-family='ui-monospace,SFMono-Regular,Menlo,Consolas,monospace'>J = τ·Δt</text>\n<text x=\"130.0\" y=\"164.0\" text-anchor=\"middle\" font-size=\"8.2\" font-weight=\"700\" fill=\"#1E293B\" font-family='ui-monospace,SFMono-Regular,Menlo,Consolas,monospace'>τ<tspan baseline-shift=\"sub\" font-size=\"72%\">méd</tspan> = τ<tspan baseline-shift=\"sub\" font-size=\"72%\">pico</tspan></text>\n<text x=\"130.0\" y=\"184.0\" text-anchor=\"middle\" font-size=\"7.5\" font-weight=\"600\" fill=\"#64748B\">Ex.: freio mecânico constante</text>\n<rect x=\"254.0\" y=\"42.0\" width=\"212.0\" height=\"160.0\" rx=\"9\" fill=\"#F8FAFC\" stroke=\"#E2E8F0\" stroke-width=\"1.2\"/>\n<text x=\"360.0\" y=\"60.0\" text-anchor=\"middle\" font-size=\"8.8\" font-weight=\"800\" fill=\"#B45309\">Rampa (Soft-Start)</text>\n<line x1=\"276.0\" y1=\"138.0\" x2=\"444.0\" y2=\"138.0\" stroke=\"#334155\" stroke-width=\"1.3\"/>\n<path d=\"M298.0,138.0 L422.0,78.0 L422.0,138.0 Z\" fill=\"rgba(217,119,6,0.22)\" stroke=\"#B45309\" stroke-width=\"2.1\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<text x=\"384.0\" y=\"122.0\" text-anchor=\"middle\" font-size=\"8.4\" font-weight=\"800\" fill=\"#B45309\" font-family='ui-monospace,SFMono-Regular,Menlo,Consolas,monospace'>J = ½τ<tspan baseline-shift=\"sub\" font-size=\"72%\">p</tspan>·Δt</text>\n<text x=\"360.0\" y=\"164.0\" text-anchor=\"middle\" font-size=\"8.2\" font-weight=\"700\" fill=\"#1E293B\" font-family='ui-monospace,SFMono-Regular,Menlo,Consolas,monospace'>τ<tspan baseline-shift=\"sub\" font-size=\"72%\">méd</tspan> = ½ τ<tspan baseline-shift=\"sub\" font-size=\"72%\">pico</tspan></text>\n<text x=\"360.0\" y=\"184.0\" text-anchor=\"middle\" font-size=\"7.5\" font-weight=\"600\" fill=\"#64748B\">Ex.: partida suave de motor</text>\n<rect x=\"484.0\" y=\"42.0\" width=\"212.0\" height=\"160.0\" rx=\"9\" fill=\"#F8FAFC\" stroke=\"#E2E8F0\" stroke-width=\"1.2\"/>\n<text x=\"590.0\" y=\"60.0\" text-anchor=\"middle\" font-size=\"8.8\" font-weight=\"800\" fill=\"#B91C1C\">Trapézio (Frenagem)</text>\n<line x1=\"506.0\" y1=\"86.0\" x2=\"674.0\" y2=\"86.0\" stroke=\"#334155\" stroke-width=\"1.3\"/>\n<path d=\"M528.0,86.0 L558.0,144.0 L624.0,144.0 L654.0,86.0 Z\" fill=\"rgba(185,28,28,0.20)\" stroke=\"#B91C1C\" stroke-width=\"2.1\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<text x=\"590.0\" y=\"120.0\" text-anchor=\"middle\" font-size=\"8.2\" font-weight=\"800\" fill=\"#B91C1C\" font-family='ui-monospace,SFMono-Regular,Menlo,Consolas,monospace'>−½(B+b)·τ<tspan baseline-shift=\"sub\" font-size=\"72%\">p</tspan></text>\n<text x=\"590.0\" y=\"164.0\" text-anchor=\"middle\" font-size=\"8.2\" font-weight=\"800\" fill=\"#B91C1C\" font-family='ui-monospace,SFMono-Regular,Menlo,Consolas,monospace'>J &lt; 0 (reduz L!)</text>\n<text x=\"590.0\" y=\"184.0\" text-anchor=\"middle\" font-size=\"7.5\" font-weight=\"600\" fill=\"#64748B\">Ex.: ciclo de freio industrial</text></svg>\n  <figcaption><strong>Três perfis industriais clássicos:</strong> assim como em $F\\text{–}t$ (M4), separamos qualquer curva $\\tau(t)$ em retângulos, triângulos e trapézios — preservando o sinal!</figcaption>\n</figure>\n<div class=\"sm-tabela-wrap\">\n  <table class=\"sm-tabela\">\n    <thead>\n      <tr><th>Trecho de Frenagem</th><th>Forma Geométrica</th><th>Cálculo da Área</th><th>Impulso (N·m·s)</th><th>L restante</th></tr>\n    </thead>\n    <tbody>\n      <tr><td class=\"num\">0 → 1,0 s</td><td>Triângulo (−)</td><td class=\"num\">½ × 1,0 × (−30)</td><td class=\"num\">−15</td><td class=\"num\">105</td></tr>\n      <tr><td class=\"num\">1,0 → 3,5 s</td><td>Retângulo (−)</td><td class=\"num\">2,5 × (−30)</td><td class=\"num\">−75</td><td class=\"num\">30</td></tr>\n      <tr><td class=\"num\">3,5 → 5,5 s</td><td>Triângulo (−)</td><td class=\"num\">½ × 2,0 × (−30)</td><td class=\"num\">−30</td><td class=\"num\"><strong>0 (parou!)</strong></td></tr>\n    </tbody>\n  </table>\n</div>\n<div class=\"sm-discussao\">\n  <strong class=\"sm-disc-tit\">Discussão de Engenharia • Cuidado com Freios Passivos quando a Área Passa de −L₀</strong>\n  Um freio de atrito seco só consegue remover energia e parar o rotor — ele <strong>nunca</strong> consegue empurrar o eixo para girar no sentido contrário! Se o cálculo indicar área negativa maior que $L_0$, o rotor na realidade já parou antes, exatamente no instante $t^*$ em que a área acumulada iguala $-L_0$.\n</div>",
      "ponteMatematica": [
        "<strong>Área do trapézio em $\\tau\\text{–}t$:</strong> $J_{\\text{ang}} = \\frac{B + b}{2}\\cdot \\tau_{\\text{pico}}$ (com sinal de $\\tau$!).",
        "<strong>Extremo de rotação $\\omega$:</strong> ocorre onde $\\tau(t)$ cruza de $+$ para $-$ (ou vice-versa).",
        "<strong>Instante de parada:</strong> resolva $\\int_0^{t^*} \\tau(t)\\,dt = -L_0$.",
        "<strong>Relação com $\\alpha\\text{–}t$:</strong> dividir $\\tau(t)$ por $I$ transforma o gráfico em $\\alpha\\text{–}t$."
      ],
      "svg": "<svg viewBox=\"0 0 760 434\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"Frenagem progressiva de um rotor via gráfico τ-t trapezoidal até a parada completa\" font-family='-apple-system,BlinkMacSystemFont,Segoe UI,Roboto,Helvetica,Arial,sans-serif'><rect x=\"1\" y=\"1\" width=\"758\" height=\"432\" rx=\"12\" fill=\"#FFFFFF\" stroke=\"#FED7AA\" stroke-width=\"1.5\"/>\n<text x=\"380.0\" y=\"23.0\" text-anchor=\"middle\" font-size=\"12.6\" font-weight=\"800\" fill=\"#9A3412\">Gráfico τ–t de Frenagem — Zerando o Momento Angular L = 120 kg·m²/s</text>\n<rect x=\"62.0\" y=\"62.0\" width=\"462.0\" height=\"232.0\" fill=\"#FAFBFD\" stroke=\"#E2E8F0\" stroke-width=\"1\"/>\n<line x1=\"62.0\" y1=\"62.0\" x2=\"62.0\" y2=\"294.0\" stroke=\"#E2E8F0\" stroke-width=\"0.9\"/>\n<text x=\"62.0\" y=\"305.5\" text-anchor=\"middle\" font-size=\"8.4\" font-weight=\"500\" fill=\"#64748B\" font-family='ui-monospace,SFMono-Regular,Menlo,Consolas,monospace'>0</text>\n<line x1=\"139.0\" y1=\"62.0\" x2=\"139.0\" y2=\"294.0\" stroke=\"#E2E8F0\" stroke-width=\"0.9\"/>\n<text x=\"139.0\" y=\"305.5\" text-anchor=\"middle\" font-size=\"8.4\" font-weight=\"500\" fill=\"#64748B\" font-family='ui-monospace,SFMono-Regular,Menlo,Consolas,monospace'>1</text>\n<line x1=\"216.0\" y1=\"62.0\" x2=\"216.0\" y2=\"294.0\" stroke=\"#E2E8F0\" stroke-width=\"0.9\"/>\n<text x=\"216.0\" y=\"305.5\" text-anchor=\"middle\" font-size=\"8.4\" font-weight=\"500\" fill=\"#64748B\" font-family='ui-monospace,SFMono-Regular,Menlo,Consolas,monospace'>2</text>\n<line x1=\"293.0\" y1=\"62.0\" x2=\"293.0\" y2=\"294.0\" stroke=\"#E2E8F0\" stroke-width=\"0.9\"/>\n<text x=\"293.0\" y=\"305.5\" text-anchor=\"middle\" font-size=\"8.4\" font-weight=\"500\" fill=\"#64748B\" font-family='ui-monospace,SFMono-Regular,Menlo,Consolas,monospace'>3</text>\n<line x1=\"370.0\" y1=\"62.0\" x2=\"370.0\" y2=\"294.0\" stroke=\"#E2E8F0\" stroke-width=\"0.9\"/>\n<text x=\"370.0\" y=\"305.5\" text-anchor=\"middle\" font-size=\"8.4\" font-weight=\"500\" fill=\"#64748B\" font-family='ui-monospace,SFMono-Regular,Menlo,Consolas,monospace'>4</text>\n<line x1=\"447.0\" y1=\"62.0\" x2=\"447.0\" y2=\"294.0\" stroke=\"#E2E8F0\" stroke-width=\"0.9\"/>\n<text x=\"447.0\" y=\"305.5\" text-anchor=\"middle\" font-size=\"8.4\" font-weight=\"500\" fill=\"#64748B\" font-family='ui-monospace,SFMono-Regular,Menlo,Consolas,monospace'>5</text>\n<line x1=\"485.5\" y1=\"62.0\" x2=\"485.5\" y2=\"294.0\" stroke=\"#E2E8F0\" stroke-width=\"0.9\"/>\n<text x=\"485.5\" y=\"305.5\" text-anchor=\"middle\" font-size=\"8.4\" font-weight=\"500\" fill=\"#64748B\" font-family='ui-monospace,SFMono-Regular,Menlo,Consolas,monospace'>5,5</text>\n<line x1=\"524.0\" y1=\"62.0\" x2=\"524.0\" y2=\"294.0\" stroke=\"#E2E8F0\" stroke-width=\"0.9\"/>\n<text x=\"524.0\" y=\"305.5\" text-anchor=\"middle\" font-size=\"8.4\" font-weight=\"500\" fill=\"#64748B\" font-family='ui-monospace,SFMono-Regular,Menlo,Consolas,monospace'>6</text>\n<line x1=\"62.0\" y1=\"262.4\" x2=\"524.0\" y2=\"262.4\" stroke=\"#E2E8F0\" stroke-width=\"0.9\"/>\n<text x=\"57.0\" y=\"265.4\" text-anchor=\"end\" font-size=\"8.3\" font-weight=\"500\" fill=\"#64748B\" font-family='ui-monospace,SFMono-Regular,Menlo,Consolas,monospace'>−30</text>\n<line x1=\"62.0\" y1=\"209.6\" x2=\"524.0\" y2=\"209.6\" stroke=\"#E2E8F0\" stroke-width=\"0.9\"/>\n<text x=\"57.0\" y=\"212.6\" text-anchor=\"end\" font-size=\"8.3\" font-weight=\"500\" fill=\"#64748B\" font-family='ui-monospace,SFMono-Regular,Menlo,Consolas,monospace'>−20</text>\n<line x1=\"62.0\" y1=\"156.9\" x2=\"524.0\" y2=\"156.9\" stroke=\"#E2E8F0\" stroke-width=\"0.9\"/>\n<text x=\"57.0\" y=\"159.9\" text-anchor=\"end\" font-size=\"8.3\" font-weight=\"500\" fill=\"#64748B\" font-family='ui-monospace,SFMono-Regular,Menlo,Consolas,monospace'>−10</text>\n<line x1=\"62.0\" y1=\"104.2\" x2=\"524.0\" y2=\"104.2\" stroke=\"#E2E8F0\" stroke-width=\"0.9\"/>\n<text x=\"57.0\" y=\"107.2\" text-anchor=\"end\" font-size=\"8.3\" font-weight=\"500\" fill=\"#64748B\" font-family='ui-monospace,SFMono-Regular,Menlo,Consolas,monospace'>0</text>\n<line x1=\"62.0\" y1=\"104.2\" x2=\"524.0\" y2=\"104.2\" stroke=\"#334155\" stroke-width=\"1.35\"/>\n<line x1=\"62.0\" y1=\"62.0\" x2=\"62.0\" y2=\"294.0\" stroke=\"#334155\" stroke-width=\"1.35\"/>\n<text x=\"62.0\" y=\"56.5\" text-anchor=\"start\" font-size=\"9.9\" font-weight=\"800\" fill=\"#B91C1C\">Torque Resistente τ(t)  [Área total = −120 N·m·s ⇒ para exatamente em t = 5,5 s!]</text>\n<text x=\"524.0\" y=\"56.5\" text-anchor=\"end\" font-size=\"8.2\" font-weight=\"600\" fill=\"#64748B\">N·m</text>\n<text x=\"293.0\" y=\"317.0\" text-anchor=\"middle\" font-size=\"9.0\" font-weight=\"700\" fill=\"#334155\">Tempo t (s)</text>\n<path d=\"M62.0,104.2 L139.0,262.4 L331.5,262.4 L485.5,104.2 Z\" fill=\"rgba(185,28,28,0.20)\" stroke=\"#B91C1C\" stroke-width=\"1.1\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<path d=\"M62.0,104.2 L139.0,262.4 L331.5,262.4 L485.5,104.2\" fill=\"none\" stroke=\"#B91C1C\" stroke-width=\"2.8\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<circle cx=\"139.0\" cy=\"262.4\" r=\"3.8\" fill=\"#B91C1C\" stroke=\"#FFF\" stroke-width=\"1.2\"/>\n<circle cx=\"331.5\" cy=\"262.4\" r=\"3.8\" fill=\"#B91C1C\" stroke=\"#FFF\" stroke-width=\"1.2\"/>\n<circle cx=\"485.5\" cy=\"104.2\" r=\"3.8\" fill=\"#15803D\" stroke=\"#FFF\" stroke-width=\"1.2\"/>\n<text x=\"246.8\" y=\"183.3\" text-anchor=\"middle\" font-size=\"8.3\" font-weight=\"800\" fill=\"#B91C1C\">Área J = −½(5,5 + 2,5)·30 = −120 N·m·s</text>\n<rect x=\"442.8\" y=\"82.4\" width=\"61.4\" height=\"13.0\" rx=\"3\" fill=\"#F0FDF4\" stroke=\"#15803D\" stroke-width=\"0.8\" opacity=\"0.94\"/>\n<text x=\"473.5\" y=\"92.2\" text-anchor=\"middle\" font-size=\"7.8\" font-weight=\"800\" fill=\"#15803D\">PARADA (ω=0)</text>\n<rect x=\"62.0\" y=\"336.0\" width=\"462.0\" height=\"76.0\" rx=\"9\" fill=\"#FFF7ED\" stroke=\"#FED7AA\" stroke-width=\"1.2\"/>\n<text x=\"293.0\" y=\"358.0\" text-anchor=\"middle\" font-size=\"8.4\" font-weight=\"800\" fill=\"#9A3412\" font-family='ui-monospace,SFMono-Regular,Menlo,Consolas,monospace'>SE O ROTOR TINHA I = 4,0 kg·m² E ω₀ = 30 rad/s  ⇒  L₀ = +120 N·m·s</text>\n<text x=\"293.0\" y=\"378.0\" text-anchor=\"middle\" font-size=\"8.1\" font-weight=\"700\" fill=\"#1E293B\" font-family='ui-monospace,SFMono-Regular,Menlo,Consolas,monospace'>De 0→1 s: ΔL = −15  |  1→3,5 s: ΔL = −75  |  3,5→5,5 s: ΔL = −30</text>\n<text x=\"293.0\" y=\"396.0\" text-anchor=\"middle\" font-size=\"8.0\" font-weight=\"800\" fill=\"#15803D\">L(5,5) = 120 − 15 − 75 − 30 = 0  ⇒  parada exata sem solavanco!</text>\n<rect x=\"544.0\" y=\"62.0\" width=\"196.0\" height=\"200.0\" rx=\"9\" fill=\"#F8FAFC\" stroke=\"#FED7AA\" stroke-width=\"1.35\"/>\n<text x=\"642.0\" y=\"80.0\" text-anchor=\"middle\" font-size=\"9.5\" font-weight=\"800\" fill=\"#9A3412\">PASSOS NO GRÁFICO τ–t</text>\n<text x=\"642.0\" y=\"96.0\" text-anchor=\"middle\" font-size=\"8.4\" font-weight=\"800\" fill=\"#B91C1C\">1. Cheque o sinal de τ:</text>\n<text x=\"642.0\" y=\"110.5\" text-anchor=\"middle\" font-size=\"8.4\" font-weight=\"600\" fill=\"#1E293B\">Abaixo do eixo: subtrai L!</text>\n<text x=\"642.0\" y=\"125.0\" text-anchor=\"middle\" font-size=\"8.4\" font-weight=\"800\" fill=\"#9A3412\">2. Particione em figuras:</text>\n<text x=\"642.0\" y=\"139.5\" text-anchor=\"middle\" font-size=\"8.4\" font-weight=\"600\" fill=\"#1E293B\">Triângulos e trapézios</text>\n<text x=\"642.0\" y=\"154.0\" text-anchor=\"middle\" font-size=\"8.4\" font-weight=\"800\" fill=\"#15803D\" font-family='ui-monospace,SFMono-Regular,Menlo,Consolas,monospace'>3. Aplique L<tspan baseline-shift=\"sub\" font-size=\"72%\">f</tspan> = L₀ + J:</text>\n<text x=\"642.0\" y=\"168.5\" text-anchor=\"middle\" font-size=\"8.4\" font-weight=\"600\" fill=\"#1E293B\">E depois ω<tspan baseline-shift=\"sub\" font-size=\"72%\">f</tspan> = L<tspan baseline-shift=\"sub\" font-size=\"72%\">f</tspan> / I</text>\n<text x=\"642.0\" y=\"183.0\" text-anchor=\"middle\" font-size=\"8.4\" font-weight=\"800\" fill=\"#0369A1\">4. Parada: área = −L₀!</text>\n<rect x=\"544.0\" y=\"282.0\" width=\"196.0\" height=\"130.0\" rx=\"9\" fill=\"#FEF2F2\" stroke=\"#B91C1C\" stroke-width=\"1.35\"/>\n<text x=\"642.0\" y=\"300.0\" text-anchor=\"middle\" font-size=\"9.5\" font-weight=\"800\" fill=\"#B91C1C\">⚠ FREIO PASSIVO PARA EM 0!</text>\n<text x=\"642.0\" y=\"316.0\" text-anchor=\"middle\" font-size=\"8.4\" font-weight=\"600\" fill=\"#1E293B\">Se a área do freio superar</text>\n<text x=\"642.0\" y=\"330.5\" text-anchor=\"middle\" font-size=\"8.4\" font-weight=\"600\" fill=\"#1E293B\">−L₀ (ex.: −150 para L₀=120),</text>\n<text x=\"642.0\" y=\"345.0\" text-anchor=\"middle\" font-size=\"8.4\" font-weight=\"800\" fill=\"#B91C1C\">o freio NÃO faz o eixo</text>\n<text x=\"642.0\" y=\"359.5\" text-anchor=\"middle\" font-size=\"8.4\" font-weight=\"800\" fill=\"#B91C1C\">girar para trás!</text>\n<text x=\"642.0\" y=\"374.0\" text-anchor=\"middle\" font-size=\"8.4\" font-weight=\"800\" fill=\"#15803D\">Ele para quando área = −L₀.</text></svg>",
      "legendaSvg": "Perfil trapezoidal de frenagem (τ<sub>pico</sub> = −30 N·m, 0–5,5 s): área acumulada = −120 N·m·s zerando exatamente L₀ = +120 N·m·s, com alerta sobre freios passivos.",
      "deducao": {
        "titulo": "Dedução passo a passo: integração gráfica de τ–t com parada suave",
        "condicao": "Rotor com I = 4,0 kg·m² e ω₀ = +30 rad/s (L₀ = +120 N·m·s) sob o freio trapezoidal do gráfico.",
        "passos": [
          {
            "titulo": "Momento angular inicial",
            "eq": "$$L_0 = I\\,\\omega_0 = 4{,}0 \\times 30 = +120\\,\\text{N}\\cdot\\text{m}\\cdot\\text{s}$$",
            "explicacao": "Esta é exatamente a área negativa necessária para parar o rotor."
          },
          {
            "titulo": "Cálculo da área trapezoidal completa",
            "eq": "$$J = -\\frac{B + b}{2}\\cdot 30 = -\\frac{5{,}5 + 2{,}5}{2}\\cdot 30 = -120\\,\\text{N}\\cdot\\text{m}\\cdot\\text{s}$$",
            "explicacao": "Base maior $B = 5{,}5\\,\\text{s}$, base menor $b = 3{,}5 - 1{,}0 = 2{,}5\\,\\text{s}$."
          },
          {
            "titulo": "Velocidade angular ao fim da rampa inicial (t = 1 s)",
            "eq": "$$L(1) = 120 - 15 = 105 \\implies \\omega(1) = \\frac{105}{4} = 26{,}25\\,\\text{rad/s}$$",
            "explicacao": "Durante o trecho em rampa, a curva $\\omega(t)$ é uma <em>parábola</em>."
          },
          {
            "titulo": "Parada final e torque médio",
            "eq": "$$\\omega(5{,}5) = \\frac{120 - 120}{4} = 0, \\qquad \\tau_{\\text{méd}} = \\frac{-120}{5{,}5} = -21{,}8\\,\\text{N}\\cdot\\text{m}$$",
            "explicacao": "Note que o torque médio é $72{,}7\\%$ do pico de $-30\\,\\text{N}\\cdot\\text{m}$!"
          }
        ]
      },
      "exemploResolvido": {
        "enunciado": "<strong>(Partida Suave / Soft-Start)</strong> Um motor aplica um torque que sobe linearmente de $0$ até $60\\,\\text{N}\\cdot\\text{m}$ em $4{,}0\\,\\text{s}$ a um disco parado ($I = 8{,}0\\,\\text{kg}\\cdot\\text{m}^2$). Qual a velocidade angular final $\\omega(4)$ e o torque médio?",
        "solucao": "<ol style='margin-left:1.2rem;display:flex;flex-direction:column;gap:0.25rem;'><li><strong>Área triangular:</strong> $J_{\\text{ang}} = \\frac{4{,}0 \\times 60}{2} = \\mathbf{+120\\,\\text{N}\\cdot\\text{m}\\cdot\\text{s}}$.</li><li><strong>Velocidade angular final:</strong> $\\omega(4) = 0 + \\frac{120}{8{,}0} = \\mathbf{15{,}0\\,\\text{rad/s}}$ ($143\\,\\text{RPM}$).</li><li><strong>Torque médio:</strong> $\\tau_{\\text{méd}} = \\frac{120}{4{,}0} = \\mathbf{30{,}0\\,\\text{N}\\cdot\\text{m}}$ (metade do pico!).</li></ol>",
        "verificacao": "Analiticamente: $\\tau(t) = 15t \\implies \\alpha(t) = 1{,}875t \\implies \\omega(4) = \\frac{1{,}875}{2}(4^2) = \\mathbf{15{,}0\\,\\text{rad/s}}$ ✓."
      },
      "simbolos": [
        {
          "simbolo": "$\\int \\tau\\,dt$",
          "nome": "Área com sinal em τ–t",
          "detalhe": "N·m·s — impulso angular líquido"
        },
        {
          "simbolo": "$\\tau_{\\text{pico}}$",
          "nome": "Torque máximo",
          "detalhe": "N·m — dimensiona chaveta e eixo"
        },
        {
          "simbolo": "$\\tau_{\\text{méd}}$",
          "nome": "Torque médio",
          "detalhe": "N·m — J<sub>ang</sub> / Δt"
        },
        {
          "simbolo": "$t^*$",
          "nome": "Instante de parada",
          "detalhe": "s — onde área acumulada = −L₀"
        }
      ],
      "aplicacoes": [
        {
          "titulo": "Soft-Starters e Inversores de Frequência",
          "texto": "Aplicar uma rampa linear $\\tau(t)$ na partida de grandes bombas e ventiladores evita picos de corrente elétrica e golpes hidráulicos (martelo d'água) nas tubulações.",
          "metrica": "Redução de corrente de partida de 6–8× para ~2,5× a nominal (ODS 7 e 9)."
        },
        {
          "titulo": "Ensaios de Dinamômetro de Chassis",
          "texto": "Transdutores de torque (torquímetros rotativos) geram a curva $\\tau(t)$ da transmissão para auditar suavidade de trocas de marcha em câmbios automáticos.",
          "metrica": "Ausência de picos bruscos preserva eixos homocinéticos e conforto."
        }
      ],
      "historia": "O controle eletrônico de curvas de torque $\\tau(t)$ em máquinas rotativas deu um salto gigantesco com os inversores PWM (modulação por largura de pulso) a partir da década de 1970, substituindo partidas bruscas por rampas programáveis.",
      "errosComuns": [
        {
          "titulo": "Ignorar o sinal negativo da área abaixo do eixo t",
          "armadilha": "Somar áreas positivas e negativas como se ambas acelerassem o rotor.",
          "exemploCorreto": "Abaixo de $\\tau = 0$ o torque se opõe ao giro positivo e <strong>subtrai</strong> $L$.",
          "comoEvitar": "Escreva o sinal $+$ ou $-$ dentro de cada região hachurada."
        },
        {
          "titulo": "Fazer o freio inverter o sentido de giro sem motor",
          "armadilha": "Se $L_0 = 100$ e a área do freio for $-150$, responder $\\omega_f = -50/I$.",
          "exemploCorreto": "Um freio passivo encerra seu efeito quando $\\omega = 0$ (no instante em que área $= -100$!).",
          "comoEvitar": "Verifique se o torque vem de um <em>freio</em> (para em 0) ou de um <em>motor reverso</em> (pode inverter!)."
        },
        {
          "titulo": "Usar τ<sub>méd</sub> = ½ τ<sub>pico</sub> em um trapézio",
          "armadilha": "Assumir torque médio $= 15\\,\\text{N}\\cdot\\text{m}$ no trapézio de pico $30\\,\\text{N}\\cdot\\text{m}$.",
          "exemploCorreto": "Use sempre $\\tau_{\\text{méd}} = J_{\\text{total}} / \\Delta t = 120 / 5{,}5 = \\mathbf{21{,}8\\,\\text{N}\\cdot\\text{m}}$.",
          "comoEvitar": "½ só vale para triângulo puro!"
        },
        {
          "titulo": "Esquecer de somar L₀ após dividir área por I",
          "armadilha": "Para $\\omega_0 = 10$ e $\\Delta\\omega = -4$, responder $\\omega_f = -4$.",
          "exemploCorreto": "$\\omega_f = \\omega_0 + \\Delta\\omega = 10 - 4 = \\mathbf{+6\\,\\text{rad/s}}$.",
          "comoEvitar": "Escreva sempre $L_1 + J = L_2$ em uma linha completa."
        }
      ]
    },
    {
      "id": "t3",
      "kicker": "Tópico 3 de 4 • Polias Duplas",
      "tituloCurto": "Aplicação em Polias Duplas & Cabos",
      "titulo": "Aplicação em Polias Duplas & Cabos",
      "resumoExpandido": "Em uma <strong>polia dupla (escalonada)</strong> acoplada a um bloco ou força externa, escreva a equação de impulso angular para o <strong>sistema inteiro em torno do eixo fixo $O$</strong>: a tração interna $T$ se cancela e o bloco entra com <strong>$m\\,r_i^2\\,\\omega$</strong>!",
      "introducao": "<p>Polias compostas com dois tambores de raios diferentes ($r_i$ interno e $r_e$ externo) são muito comuns em guinchos, talhas e problemas de prova do Hibbeler/Awano! O truque mestre é tratar <strong>polia + bloco como um único sistema</strong> em torno do pivô $O$.</p>\n<figure class=\"sm-figura-inline\">\n  <svg viewBox=\"0 0 720 224\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"Polia dupla escalonada com dois raios r_i e r_e acoplada a bloco pendurado\" font-family='-apple-system,BlinkMacSystemFont,Segoe UI,Roboto,Helvetica,Arial,sans-serif'><rect x=\"1\" y=\"1\" width=\"718\" height=\"222\" rx=\"12\" fill=\"#FFFFFF\" stroke=\"#FED7AA\" stroke-width=\"1.5\"/>\n<text x=\"360.0\" y=\"21.0\" text-anchor=\"middle\" font-size=\"10.6\" font-weight=\"800\" fill=\"#9A3412\">Polia Dupla Escalonada:  Uma Equação Global de Impulso Angular em Torno de O!</text>\n<rect x=\"24.0\" y=\"42.0\" width=\"344.0\" height=\"162.0\" rx=\"10\" fill=\"#FAFBFD\" stroke=\"#E2E8F0\" stroke-width=\"1.2\"/>\n<circle cx=\"186.0\" cy=\"114.0\" r=\"56.0\" fill=\"#FFF7ED\" stroke=\"#9A3412\" stroke-width=\"2.4\"/>\n<circle cx=\"186.0\" cy=\"114.0\" r=\"30.0\" fill=\"#F0F9FF\" stroke=\"#0369A1\" stroke-width=\"2.2\"/>\n<circle cx=\"186.0\" cy=\"114.0\" r=\"4.5\" fill=\"#334155\"/>\n<line x1=\"156.0\" y1=\"114.0\" x2=\"156.0\" y2=\"158.0\" stroke=\"#1E293B\" stroke-width=\"2.2\"/>\n<rect x=\"138.0\" y=\"158.0\" width=\"36.0\" height=\"30.0\" rx=\"4\" fill=\"#FFFBEB\" stroke=\"#B45309\" stroke-width=\"2\"/>\n<text x=\"156.0\" y=\"177.0\" text-anchor=\"middle\" font-size=\"8.8\" font-weight=\"800\" fill=\"#B45309\" font-style=\"italic\">m</text>\n<line x1=\"242.0\" y1=\"114.0\" x2=\"242.0\" y2=\"158.0\" stroke=\"#1E293B\" stroke-width=\"2.2\"/>\n<line x1=\"242.0\" y1=\"158.0\" x2=\"242.0\" y2=\"185.6\" stroke=\"#B91C1C\" stroke-width=\"2.6\"/>\n<polygon points=\"242.0,192.0 238.1,184.5 245.9,184.5\" fill=\"#B91C1C\"/>\n<text x=\"251.0\" y=\"184.0\" text-anchor=\"start\" font-size=\"9.2\" font-weight=\"800\" fill=\"#B91C1C\">F</text>\n<text x=\"150.0\" y=\"102.0\" text-anchor=\"end\" font-size=\"8.0\" font-weight=\"800\" fill=\"#0369A1\">r<tspan baseline-shift=\"sub\" font-size=\"72%\">i</tspan></text>\n<text x=\"224.0\" y=\"86.0\" text-anchor=\"start\" font-size=\"8.0\" font-weight=\"800\" fill=\"#9A3412\">r<tspan baseline-shift=\"sub\" font-size=\"72%\">e</tspan></text>\n<text x=\"198.0\" y=\"110.0\" text-anchor=\"start\" font-size=\"8.4\" font-weight=\"800\" fill=\"#334155\">O</text>\n<text x=\"114.0\" y=\"176.0\" text-anchor=\"end\" font-size=\"8.0\" font-weight=\"800\" fill=\"#B45309\">mg</text>\n<rect x=\"388.0\" y=\"42.0\" width=\"308.0\" height=\"162.0\" rx=\"9\" fill=\"#F8FAFC\" stroke=\"#FED7AA\" stroke-width=\"1.35\"/>\n<text x=\"542.0\" y=\"60.0\" text-anchor=\"middle\" font-size=\"9.5\" font-weight=\"800\" fill=\"#9A3412\">SISTEMA POLIA + BLOCO (EM O)</text>\n<text x=\"542.0\" y=\"76.0\" text-anchor=\"middle\" font-size=\"8.4\" font-weight=\"800\" fill=\"#9A3412\">Torque externo líquido (CW = +):</text>\n<text x=\"542.0\" y=\"90.5\" text-anchor=\"middle\" font-size=\"8.4\" font-weight=\"800\" fill=\"#9A3412\" font-family='ui-monospace,SFMono-Regular,Menlo,Consolas,monospace'>Στ<tspan baseline-shift=\"sub\" font-size=\"72%\">ext</tspan> = F·r<tspan baseline-shift=\"sub\" font-size=\"72%\">e</tspan> − m·g·r<tspan baseline-shift=\"sub\" font-size=\"72%\">i</tspan></text>\n<text x=\"542.0\" y=\"105.0\" text-anchor=\"middle\" font-size=\"8.4\" font-weight=\"800\" fill=\"#15803D\">Tração interna T: CANCELA!</text>\n<text x=\"542.0\" y=\"119.5\" text-anchor=\"middle\" font-size=\"8.4\" font-weight=\"800\" fill=\"#0369A1\">Momento angular total (em O):</text>\n<text x=\"542.0\" y=\"134.0\" text-anchor=\"middle\" font-size=\"8.4\" font-weight=\"800\" fill=\"#0369A1\" font-family='ui-monospace,SFMono-Regular,Menlo,Consolas,monospace'>L<tspan baseline-shift=\"sub\" font-size=\"72%\">O</tspan> = I<tspan baseline-shift=\"sub\" font-size=\"72%\">O</tspan>·ω + (m·v)·r<tspan baseline-shift=\"sub\" font-size=\"72%\">i</tspan></text>\n<text x=\"542.0\" y=\"148.5\" text-anchor=\"middle\" font-size=\"8.4\" font-weight=\"750\" fill=\"#B45309\" font-family='ui-monospace,SFMono-Regular,Menlo,Consolas,monospace'>Com v = ω·r<tspan baseline-shift=\"sub\" font-size=\"72%\">i</tspan> ⇒ L<tspan baseline-shift=\"sub\" font-size=\"72%\">O</tspan> = (I<tspan baseline-shift=\"sub\" font-size=\"72%\">O</tspan> + m·r<tspan baseline-shift=\"sub\" font-size=\"72%\">i</tspan>²)·ω!</text></svg>\n  <figcaption><strong>Cancelamento mágico da tração interna:</strong> ao incluir o bloco $m$ dentro do sistema, não precisamos calcular $T$! O torque externo é simplesmente $F\\,r_e - mg\\,r_i$, e a inércia efetiva vira $I_O + m\\,r_i^2$!</figcaption>\n</figure>\n<div class=\"sm-tabela-wrap\">\n  <table class=\"sm-tabela\">\n    <thead>\n      <tr><th>Parcela no Sistema (O)</th><th>Expressão</th><th>Valor no Exemplo</th><th>Papel Físico</th></tr>\n    </thead>\n    <tbody>\n      <tr><td><strong>Torque da força F</strong></td><td class=\"num\">+F · r<sub>e</sub></td><td class=\"num\">+32,0 N·m</td><td>Motor (sentido CW = +)</td></tr>\n      <tr><td><strong>Torque do peso mg</strong></td><td class=\"num\">−m·g · r<sub>i</sub></td><td class=\"num\">−7,85 N·m</td><td>Resistente (subida do bloco)</td></tr>\n      <tr><td><strong>Inércia da polia</strong></td><td class=\"num\">I<sub>O</sub></td><td class=\"num\">1,20 kg·m²</td><td>Resistência rotacional</td></tr>\n      <tr><td><strong>Inércia do bloco em O</strong></td><td class=\"num\">m · r<sub>i</sub>²</td><td class=\"num\">0,16 kg·m²</td><td>L<sub>bloco</sub> = m·v·r<sub>i</sub>!</td></tr>\n    </tbody>\n  </table>\n</div>\n<div class=\"sm-discussao\">\n  <strong class=\"sm-disc-tit\">Discussão de Engenharia • Vantagem Mecânica dos Raios Diferentes</strong>\n  Repare que a força $F$ atua no tambor maior ($r_e = 0{,}4\\,\\text{m}$), enquanto o peso do bloco atua no menor ($r_i = 0{,}2\\,\\text{m}$): isso já cria uma <strong>vantagem mecânica $2:1$</strong>! Se fosse só equilibrar o bloco ($39{,}2\\,\\text{N}$), bastaria $F = 19{,}6\\,\\text{N}$.\n</div>",
      "ponteMatematica": [
        "<strong>Torque externo líquido em $O$:</strong> $\\sum \\tau_O = F\\,r_e - mg\\,r_i$ (atenção ao braço de cada força!).",
        "<strong>Momento angular do bloco em $O$:</strong> $L_{\\text{bloco}} = m\\,v\\,r_i = m(\\omega r_i)r_i = (m r_i^2)\\omega$.",
        "<strong>Equação global:</strong> $(F r_e - mg r_i)\\Delta t = (I_O + m r_i^2)(\\omega_f - \\omega_0)$.",
        "<strong>Vínculo de saída:</strong> velocidade do bloco $v_f = \\omega_f\\cdot r_i$; velocidade do cabo de $F$: $v_F = \\omega_f\\cdot r_e$."
      ],
      "svg": "<svg viewBox=\"0 0 760 434\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"Evolução da velocidade angular ω(t) e da velocidade do bloco v(t) em uma polia dupla\" font-family='-apple-system,BlinkMacSystemFont,Segoe UI,Roboto,Helvetica,Arial,sans-serif'><rect x=\"1\" y=\"1\" width=\"758\" height=\"432\" rx=\"12\" fill=\"#FFFFFF\" stroke=\"#FED7AA\" stroke-width=\"1.5\"/>\n<text x=\"380.0\" y=\"23.0\" text-anchor=\"middle\" font-size=\"12.6\" font-weight=\"800\" fill=\"#9A3412\">Polia Dupla com Cabo — F = 80 N (r<tspan baseline-shift=\"sub\" font-size=\"72%\">e</tspan> = 0,4 m), Bloco m = 4 kg (r<tspan baseline-shift=\"sub\" font-size=\"72%\">i</tspan> = 0,2 m), I<tspan baseline-shift=\"sub\" font-size=\"72%\">O</tspan> = 1,2 kg·m²</text>\n<rect x=\"62.0\" y=\"62.0\" width=\"462.0\" height=\"232.0\" fill=\"#FAFBFD\" stroke=\"#E2E8F0\" stroke-width=\"1\"/>\n<line x1=\"62.0\" y1=\"62.0\" x2=\"62.0\" y2=\"294.0\" stroke=\"#E2E8F0\" stroke-width=\"0.9\"/>\n<text x=\"62.0\" y=\"305.5\" text-anchor=\"middle\" font-size=\"8.4\" font-weight=\"500\" fill=\"#64748B\" font-family='ui-monospace,SFMono-Regular,Menlo,Consolas,monospace'>0</text>\n<line x1=\"139.0\" y1=\"62.0\" x2=\"139.0\" y2=\"294.0\" stroke=\"#E2E8F0\" stroke-width=\"0.9\"/>\n<text x=\"139.0\" y=\"305.5\" text-anchor=\"middle\" font-size=\"8.4\" font-weight=\"500\" fill=\"#64748B\" font-family='ui-monospace,SFMono-Regular,Menlo,Consolas,monospace'>0,5</text>\n<line x1=\"216.0\" y1=\"62.0\" x2=\"216.0\" y2=\"294.0\" stroke=\"#E2E8F0\" stroke-width=\"0.9\"/>\n<text x=\"216.0\" y=\"305.5\" text-anchor=\"middle\" font-size=\"8.4\" font-weight=\"500\" fill=\"#64748B\" font-family='ui-monospace,SFMono-Regular,Menlo,Consolas,monospace'>1</text>\n<line x1=\"293.0\" y1=\"62.0\" x2=\"293.0\" y2=\"294.0\" stroke=\"#E2E8F0\" stroke-width=\"0.9\"/>\n<text x=\"293.0\" y=\"305.5\" text-anchor=\"middle\" font-size=\"8.4\" font-weight=\"500\" fill=\"#64748B\" font-family='ui-monospace,SFMono-Regular,Menlo,Consolas,monospace'>1,5</text>\n<line x1=\"370.0\" y1=\"62.0\" x2=\"370.0\" y2=\"294.0\" stroke=\"#E2E8F0\" stroke-width=\"0.9\"/>\n<text x=\"370.0\" y=\"305.5\" text-anchor=\"middle\" font-size=\"8.4\" font-weight=\"500\" fill=\"#64748B\" font-family='ui-monospace,SFMono-Regular,Menlo,Consolas,monospace'>2</text>\n<line x1=\"447.0\" y1=\"62.0\" x2=\"447.0\" y2=\"294.0\" stroke=\"#E2E8F0\" stroke-width=\"0.9\"/>\n<text x=\"447.0\" y=\"305.5\" text-anchor=\"middle\" font-size=\"8.4\" font-weight=\"500\" fill=\"#64748B\" font-family='ui-monospace,SFMono-Regular,Menlo,Consolas,monospace'>2,5</text>\n<line x1=\"524.0\" y1=\"62.0\" x2=\"524.0\" y2=\"294.0\" stroke=\"#E2E8F0\" stroke-width=\"0.9\"/>\n<text x=\"524.0\" y=\"305.5\" text-anchor=\"middle\" font-size=\"8.4\" font-weight=\"500\" fill=\"#64748B\" font-family='ui-monospace,SFMono-Regular,Menlo,Consolas,monospace'>3</text>\n<line x1=\"62.0\" y1=\"294.0\" x2=\"524.0\" y2=\"294.0\" stroke=\"#E2E8F0\" stroke-width=\"0.9\"/>\n<text x=\"57.0\" y=\"297.0\" text-anchor=\"end\" font-size=\"8.3\" font-weight=\"500\" fill=\"#64748B\" font-family='ui-monospace,SFMono-Regular,Menlo,Consolas,monospace'>0</text>\n<line x1=\"62.0\" y1=\"231.9\" x2=\"524.0\" y2=\"231.9\" stroke=\"#E2E8F0\" stroke-width=\"0.9\"/>\n<text x=\"57.0\" y=\"234.9\" text-anchor=\"end\" font-size=\"8.3\" font-weight=\"500\" fill=\"#64748B\" font-family='ui-monospace,SFMono-Regular,Menlo,Consolas,monospace'>15</text>\n<line x1=\"62.0\" y1=\"169.7\" x2=\"524.0\" y2=\"169.7\" stroke=\"#E2E8F0\" stroke-width=\"0.9\"/>\n<text x=\"57.0\" y=\"172.7\" text-anchor=\"end\" font-size=\"8.3\" font-weight=\"500\" fill=\"#64748B\" font-family='ui-monospace,SFMono-Regular,Menlo,Consolas,monospace'>30</text>\n<line x1=\"62.0\" y1=\"107.6\" x2=\"524.0\" y2=\"107.6\" stroke=\"#E2E8F0\" stroke-width=\"0.9\"/>\n<text x=\"57.0\" y=\"110.6\" text-anchor=\"end\" font-size=\"8.3\" font-weight=\"500\" fill=\"#64748B\" font-family='ui-monospace,SFMono-Regular,Menlo,Consolas,monospace'>45</text>\n<line x1=\"62.0\" y1=\"73.6\" x2=\"524.0\" y2=\"73.6\" stroke=\"#E2E8F0\" stroke-width=\"0.9\"/>\n<text x=\"57.0\" y=\"76.6\" text-anchor=\"end\" font-size=\"8.3\" font-weight=\"500\" fill=\"#64748B\" font-family='ui-monospace,SFMono-Regular,Menlo,Consolas,monospace'>53,2</text>\n<line x1=\"62.0\" y1=\"294.0\" x2=\"524.0\" y2=\"294.0\" stroke=\"#334155\" stroke-width=\"1.35\"/>\n<line x1=\"62.0\" y1=\"62.0\" x2=\"62.0\" y2=\"294.0\" stroke=\"#334155\" stroke-width=\"1.35\"/>\n<text x=\"62.0\" y=\"56.5\" text-anchor=\"start\" font-size=\"9.9\" font-weight=\"800\" fill=\"#9A3412\">Velocidades ω(t) [rad/s] e v<tspan baseline-shift=\"sub\" font-size=\"72%\">bloco</tspan>(t) = ω·r<tspan baseline-shift=\"sub\" font-size=\"72%\">i</tspan> [m/s] partindo do repouso</text>\n<text x=\"524.0\" y=\"56.5\" text-anchor=\"end\" font-size=\"8.2\" font-weight=\"600\" fill=\"#64748B\">rad/s | m/s</text>\n<text x=\"293.0\" y=\"317.0\" text-anchor=\"middle\" font-size=\"9.0\" font-weight=\"700\" fill=\"#334155\">Tempo t (s)</text>\n<line x1=\"62.0\" y1=\"294.0\" x2=\"524.0\" y2=\"73.3\" stroke=\"#9A3412\" stroke-width=\"2.8\"/>\n<line x1=\"62.0\" y1=\"294.0\" x2=\"524.0\" y2=\"249.9\" stroke=\"#0369A1\" stroke-width=\"2.6\" stroke-dasharray=\"5,3\"/>\n<circle cx=\"524.0\" cy=\"73.2\" r=\"3.8\" fill=\"#9A3412\" stroke=\"#FFF\" stroke-width=\"1.2\"/>\n<circle cx=\"524.0\" cy=\"249.8\" r=\"3.8\" fill=\"#0369A1\" stroke=\"#FFF\" stroke-width=\"1.2\"/>\n<rect x=\"354.0\" y=\"95.7\" width=\"83.3\" height=\"13.0\" rx=\"3\" fill=\"#FFF7ED\" stroke=\"#FED7AA\" stroke-width=\"0.8\" opacity=\"0.94\"/>\n<text x=\"395.6\" y=\"105.5\" text-anchor=\"middle\" font-size=\"7.8\" font-weight=\"800\" fill=\"#9A3412\">ω(3) = 53,3 rad/s</text>\n<rect x=\"343.7\" y=\"235.3\" width=\"122.6\" height=\"13.0\" rx=\"3\" fill=\"#F0F9FF\" stroke=\"#0369A1\" stroke-width=\"0.8\" opacity=\"0.94\"/>\n<text x=\"405.0\" y=\"245.1\" text-anchor=\"middle\" font-size=\"7.8\" font-weight=\"800\" fill=\"#0369A1\">v(3) = 10,7 m/s (subindo!)</text>\n<rect x=\"62.0\" y=\"336.0\" width=\"462.0\" height=\"76.0\" rx=\"9\" fill=\"#F0FDF4\" stroke=\"#15803D\" stroke-width=\"1.2\"/>\n<text x=\"293.0\" y=\"358.0\" text-anchor=\"middle\" font-size=\"9.0\" font-weight=\"800\" fill=\"#15803D\">UMA ÚNICA EQUAÇÃO DE IMPULSO ANGULAR:</text>\n<text x=\"293.0\" y=\"378.0\" text-anchor=\"middle\" font-size=\"8.4\" font-weight=\"800\" fill=\"#1E293B\" font-family='ui-monospace,SFMono-Regular,Menlo,Consolas,monospace'>(F·r<tspan baseline-shift=\"sub\" font-size=\"72%\">e</tspan> − mg·r<tspan baseline-shift=\"sub\" font-size=\"72%\">i</tspan>)·Δt  =  (I<tspan baseline-shift=\"sub\" font-size=\"72%\">O</tspan> + m·r<tspan baseline-shift=\"sub\" font-size=\"72%\">i</tspan>²)·(ω<tspan baseline-shift=\"sub\" font-size=\"72%\">f</tspan> − ω₀)</text>\n<text x=\"293.0\" y=\"396.0\" text-anchor=\"middle\" font-size=\"8.0\" font-weight=\"800\" fill=\"#15803D\">Substituindo: (32,0 − 7,85)·3 = (1,20 + 0,16)·ω<tspan baseline-shift=\"sub\" font-size=\"72%\">f</tspan>  ⇒  ω<tspan baseline-shift=\"sub\" font-size=\"72%\">f</tspan> = 53,3 rad/s!</text>\n<rect x=\"544.0\" y=\"62.0\" width=\"196.0\" height=\"200.0\" rx=\"9\" fill=\"#F8FAFC\" stroke=\"#FED7AA\" stroke-width=\"1.35\"/>\n<text x=\"642.0\" y=\"80.0\" text-anchor=\"middle\" font-size=\"9.5\" font-weight=\"800\" fill=\"#9A3412\">DADOS &amp; INTERMEDIÁRIOS</text>\n<text x=\"642.0\" y=\"96.0\" text-anchor=\"middle\" font-size=\"8.4\" font-weight=\"780\" fill=\"#9A3412\" font-family='ui-monospace,SFMono-Regular,Menlo,Consolas,monospace'>F·r<tspan baseline-shift=\"sub\" font-size=\"72%\">e</tspan> = 80×0,4 = +32,0</text>\n<text x=\"642.0\" y=\"110.5\" text-anchor=\"middle\" font-size=\"8.4\" font-weight=\"760\" fill=\"#B45309\" font-family='ui-monospace,SFMono-Regular,Menlo,Consolas,monospace'>mg·r<tspan baseline-shift=\"sub\" font-size=\"72%\">i</tspan> = 39,2×0,2 = −7,85</text>\n<text x=\"642.0\" y=\"125.0\" text-anchor=\"middle\" font-size=\"8.4\" font-weight=\"800\" fill=\"#15803D\" font-family='ui-monospace,SFMono-Regular,Menlo,Consolas,monospace'>τ<tspan baseline-shift=\"sub\" font-size=\"72%\">liq</tspan> = +24,15 N·m</text>\n<text x=\"642.0\" y=\"139.5\" text-anchor=\"middle\" font-size=\"8.4\" font-weight=\"800\" fill=\"#0369A1\" font-family='ui-monospace,SFMono-Regular,Menlo,Consolas,monospace'>I<tspan baseline-shift=\"sub\" font-size=\"72%\">eff</tspan> = I<tspan baseline-shift=\"sub\" font-size=\"72%\">O</tspan> + m·r<tspan baseline-shift=\"sub\" font-size=\"72%\">i</tspan>²</text>\n<text x=\"642.0\" y=\"154.0\" text-anchor=\"middle\" font-size=\"8.4\" font-weight=\"800\" fill=\"#0369A1\" font-family='ui-monospace,SFMono-Regular,Menlo,Consolas,monospace'>= 1,20 + 0,16 = 1,36</text>\n<text x=\"642.0\" y=\"168.5\" text-anchor=\"middle\" font-size=\"8.4\" font-weight=\"760\" fill=\"#334155\" font-family='ui-monospace,SFMono-Regular,Menlo,Consolas,monospace'>α = τ<tspan baseline-shift=\"sub\" font-size=\"72%\">liq</tspan> / I<tspan baseline-shift=\"sub\" font-size=\"72%\">eff</tspan> = 17,76</text>\n<rect x=\"544.0\" y=\"282.0\" width=\"196.0\" height=\"130.0\" rx=\"9\" fill=\"#FEF2F2\" stroke=\"#B91C1C\" stroke-width=\"1.35\"/>\n<text x=\"642.0\" y=\"300.0\" text-anchor=\"middle\" font-size=\"9.5\" font-weight=\"800\" fill=\"#B91C1C\">⚠ ESQUECER m·r<tspan baseline-shift=\"sub\" font-size=\"72%\">i</tspan>²!</text>\n<text x=\"642.0\" y=\"316.0\" text-anchor=\"middle\" font-size=\"8.4\" font-weight=\"600\" fill=\"#1E293B\">O bloco em translação também</text>\n<text x=\"642.0\" y=\"330.5\" text-anchor=\"middle\" font-size=\"8.4\" font-weight=\"600\" fill=\"#1E293B\">possui momento angular em O:</text>\n<text x=\"642.0\" y=\"345.0\" text-anchor=\"middle\" font-size=\"8.4\" font-weight=\"760\" fill=\"#B91C1C\" font-family='ui-monospace,SFMono-Regular,Menlo,Consolas,monospace'>L<tspan baseline-shift=\"sub\" font-size=\"72%\">bloco</tspan> = m·v·r<tspan baseline-shift=\"sub\" font-size=\"72%\">i</tspan> = m·r<tspan baseline-shift=\"sub\" font-size=\"72%\">i</tspan>²·ω!</text>\n<text x=\"642.0\" y=\"359.5\" text-anchor=\"middle\" font-size=\"8.4\" font-weight=\"600\" fill=\"#1E293B\">Sem o termo m·r<tspan baseline-shift=\"sub\" font-size=\"72%\">i</tspan>², a</text>\n<text x=\"642.0\" y=\"374.0\" text-anchor=\"middle\" font-size=\"8.4\" font-weight=\"600\" fill=\"#1E293B\">resposta erra em ~13%!</text></svg>",
      "legendaSvg": "Crescimento linear de ω(t) até 53,3 rad/s e v<sub>bloco</sub>(t) até 10,7 m/s em 3,0 s para polia dupla (F = 80 N em r<sub>e</sub> = 0,4 m; m = 4 kg em r<sub>i</sub> = 0,2 m; I<sub>O</sub> = 1,2 kg·m²).",
      "deducao": {
        "titulo": "Dedução passo a passo: impulso angular global em polia escalonada",
        "condicao": "Polia dupla (inércia I<sub>O</sub>) sem atrito no eixo; bloco m suspenso no tambor interno r<sub>i</sub>; força F no externo r<sub>e</sub>.",
        "passos": [
          {
            "titulo": "Momento angular total do sistema em O",
            "eq": "$$L_O = I_O\\omega + (mv)\\,r_i$$",
            "explicacao": "Sentido horário (CW) positivo: $F$ gira CW ($+$) e o bloco sobe ($+$)."
          },
          {
            "titulo": "Substituição do vínculo cinemático v = ω·r<sub>i</sub>",
            "eq": "$$L_O = I_O\\omega + m(\\omega r_i)r_i = (I_O + m r_i^2)\\omega$$",
            "explicacao": "A inércia efetiva total vista no eixo $O$ é simplesmente $I_{\\text{eff}} = I_O + m r_i^2$!"
          },
          {
            "titulo": "Impulso angular das forças externas em O",
            "eq": "$$J_O = \\int_0^{\\Delta t} (F\\,r_e - mg\\,r_i)\\,dt = (F\\,r_e - mg\\,r_i)\\Delta t$$",
            "explicacao": "As reações no eixo têm braço zero, e a tração $T$ é interna ao sistema — logo ambas desaparecem!"
          },
          {
            "titulo": "Isolando ω<sub>f</sub> após Δt = 3,0 s",
            "eq": "$$\\omega_f = \\frac{(32{,}0 - 7{,}85)\\cdot 3}{1{,}20 + 0{,}16} = \\frac{72{,}46}{1{,}36} = 53{,}3\\,\\text{rad/s}$$",
            "explicacao": "E a velocidade de subida do bloco é $v_f = 53{,}3 \\times 0{,}20 = 10{,}7\\,\\text{m/s}$."
          }
        ]
      },
      "exemploResolvido": {
        "enunciado": "<strong>(Elevação com Polia Dupla)</strong> Na polia dupla ($I_O = 1{,}2\\,\\text{kg}\\cdot\\text{m}^2$, $r_i = 0{,}20\\,\\text{m}$, $r_e = 0{,}40\\,\\text{m}$), um bloco de $m = 4{,}0\\,\\text{kg}$ sobe a partir do repouso puxado por $F = 80\\,\\text{N}$ durante $t = 3{,}0\\,\\text{s}$. Determine $\\omega_f$, $v_f$ e a tração $T$ no cabo do bloco.",
        "solucao": "<ol style='margin-left:1.2rem;display:flex;flex-direction:column;gap:0.25rem;'><li><strong>Torque líquido e inércia efetiva:</strong> $\\tau_{\\text{liq}} = 80(0{,}4) - 4(9{,}81)(0{,}2) = 24{,}15\\,\\text{N}\\cdot\\text{m}$; $I_{\\text{eff}} = 1{,}2 + 4(0{,}2^2) = 1{,}36\\,\\text{kg}\\cdot\\text{m}^2$.</li><li><strong>Velocidades em $t=3\\,\\text{s}$:</strong> $\\omega_f = \\frac{24{,}15 \\times 3}{1{,}36} = \\mathbf{53{,}3\\,\\text{rad/s}}$; $v_f = 53{,}3(0{,}2) = \\mathbf{10{,}7\\,\\text{m/s}}$.</li><li><strong>Tração interna $T$ (DCL do bloco):</strong> $(T - mg)(3) = m v_f \\implies T = 39{,}24 + \\frac{4(10{,}66)}{3} = \\mathbf{53{,}5\\,\\text{N}}$.</li></ol>",
        "verificacao": "No DCL da polia: $(F r_e - T r_i)\\cdot 3 = (32 - 53{,}5\\times 0{,}2)\\cdot 3 = 63{,}9\\,\\text{N}\\cdot\\text{m}\\cdot\\text{s}$. E $I_O\\omega_f = 1{,}2 \\times 53{,}3 = \\mathbf{63{,}9\\,\\text{N}\\cdot\\text{m}\\cdot\\text{s}}$ ✓!"
      },
      "simbolos": [
        {
          "simbolo": "$r_i, r_e$",
          "nome": "Raios interno e externo",
          "detalhe": "m — cada cabo usa seu próprio raio"
        },
        {
          "simbolo": "$I_{\\text{eff}}$",
          "nome": "Inércia efetiva em O",
          "detalhe": "kg·m² — I<sub>O</sub> + m·r<sub>i</sub>²"
        },
        {
          "simbolo": "$m v r_i$",
          "nome": "Momento angular do bloco",
          "detalhe": "kg·m²/s — igual a m·r<sub>i</sub>²·ω"
        },
        {
          "simbolo": "$\\tau_{\\text{liq}}$",
          "nome": "Torque externo líquido",
          "detalhe": "N·m — F·r<sub>e</sub> − mg·r<sub>i</sub>"
        }
      ],
      "aplicacoes": [
        {
          "titulo": "Tambores de Guindaste e Talhas Diferenciais",
          "texto": "Polias escalonadas permitem erguer cargas pesadas com menor força no cabo de comando, multiplicando a vantagem mecânica diretamente na razão $r_e / r_i$.",
          "metrica": "Esforço reduzido e velocidade precisa de posicionamento (ODS 9)."
        },
        {
          "titulo": "Freios de Tambor e Máquinas de Elevação",
          "texto": "Incluir todos os corpos acoplados em uma única equação de impulso angular evita resolver sistemas algébricos grandes com múltiplas trações desconhecidas.",
          "metrica": "Ganho de velocidade de cálculo e menor chance de erro de sinal."
        }
      ],
      "historia": "Polias diferenciais e tambores escalonados remontam à Grécia Antiga (<strong>Arquimedes</strong>) e foram aperfeiçoados no século XIX com o diferencial de <strong>Weston</strong>, ainda hoje usado em oficinas mecânicas para erguer motores.",
      "errosComuns": [
        {
          "titulo": "Esquecer o termo m·r<sub>i</sub>² na inércia efetiva",
          "armadilha": "Escrever apenas $I_O\\omega_f = (F r_e - mg r_i)\\Delta t$ ignorando o momento angular do bloco.",
          "exemploCorreto": "O bloco também gira cinematicamente em torno de $O$: inclua sempre $+m r_i^2$!",
          "comoEvitar": "Escreva <code>L<sub>O</sub> = I<sub>O</sub>·ω + m·v·r<sub>i</sub></code> explicitamente."
        },
        {
          "titulo": "Trocar os raios r<sub>i</sub> e r<sub>e</sub>",
          "armadilha": "Multiplicar o peso $mg$ pelo raio externo $r_e$ ou achar $v_{\\text{bloco}} = \\omega\\cdot r_e$.",
          "exemploCorreto": "Cada grandeza usa o raio do <em>seu próprio tambor</em>: bloco está em $r_i$; força $F$ está em $r_e$.",
          "comoEvitar": "Pinte os dois cabos com cores diferentes no desenho."
        },
        {
          "titulo": "Esquecer o torque do peso mg (ou incluir T no sistema global)",
          "armadilha": "No sistema global, somar $T\\,r_i$ junto com $mg\\,r_i$ duplicando a ação do bloco.",
          "exemploCorreto": "No sistema global, $T$ é <strong>interna</strong> (cancela!); só entra o peso externo $mg\\,r_i$.",
          "comoEvitar": "Trace uma linha tracejada envolvendo polia + bloco: só forze que cruza a linha entra!"
        },
        {
          "titulo": "Usar sinais opostos para F·r<sub>e</sub> e ω<sub>f</sub>",
          "armadilha": "Adotar giro CW positivo para $F$, mas escrever $mg\\,r_i$ também positivo.",
          "exemploCorreto": "$F$ puxa para giro CW ($+$) enquanto o peso puxa CCW ($-$): $\\tau_{\\text{liq}} = F r_e - mg r_i$.",
          "comoEvitar": "Teste cada força sozinha: para qual lado ela giraria a polia?"
        }
      ]
    },
    {
      "id": "t4",
      "kicker": "Tópico 4 de 4 • Impacto Excêntrico",
      "tituloCurto": "Choque Excêntrico em Barra com Pino",
      "titulo": "Choque Excêntrico em Barra com Pino",
      "resumoExpandido": "Quando um projétil atinge uma barra suspensa por um pino liso $O$, o pino exerce uma <strong>reação impulsiva</strong> ($p$ <strong>NÃO</strong> se conserva!). Porém o torque dessa reação em torno de $O$ é <strong>zero</strong> — logo o <strong>momento angular $L_O$ conserva-se perfeitamente</strong>!",
      "introducao": "<p>Este é o problema clássico definitivo da Unidade 3 (Awano Cap. 6.3, Hibbeler Seção 19.3): uma bala ou bola atinge uma barra articulada em $O$ a distância $d$ do pino. Por que não podemos conservar o momento linear $p$? Porque a parede segura o pino com um tranco violento — mas em torno do próprio pino, esse tranco tem <strong>braço zero</strong>!</p>\n<figure class=\"sm-figura-inline\">\n  <svg viewBox=\"0 0 720 224\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"Projétil atingindo excentricamente uma barra suspensa por pino liso O\" font-family='-apple-system,BlinkMacSystemFont,Segoe UI,Roboto,Helvetica,Arial,sans-serif'><rect x=\"1\" y=\"1\" width=\"718\" height=\"222\" rx=\"12\" fill=\"#FFFFFF\" stroke=\"#FED7AA\" stroke-width=\"1.5\"/>\n<text x=\"360.0\" y=\"21.0\" text-anchor=\"middle\" font-size=\"10.6\" font-weight=\"800\" fill=\"#9A3412\">Choque Excêntrico em Barra com Pino:  p NÃO Conserva, mas L<tspan baseline-shift=\"sub\" font-size=\"72%\">O</tspan> CONSERVA!</text>\n<rect x=\"24.0\" y=\"42.0\" width=\"318.0\" height=\"162.0\" rx=\"10\" fill=\"#FAFBFD\" stroke=\"#E2E8F0\" stroke-width=\"1.2\"/>\n<text x=\"183.0\" y=\"61.0\" text-anchor=\"middle\" font-size=\"9.1\" font-weight=\"800\" fill=\"#0369A1\">(A) Imediatamente ANTES</text>\n<circle cx=\"183.0\" cy=\"78.0\" r=\"6.0\" fill=\"#334155\"/>\n<text x=\"197.0\" y=\"81.0\" text-anchor=\"start\" font-size=\"7.8\" font-weight=\"800\" fill=\"#B91C1C\">Pino O</text>\n<rect x=\"175.0\" y=\"78.0\" width=\"16.0\" height=\"102.0\" rx=\"2\" fill=\"#FFF7ED\" stroke=\"#9A3412\" stroke-width=\"2\"/>\n<circle cx=\"96.0\" cy=\"154.0\" r=\"7.0\" fill=\"#0369A1\" stroke=\"#FFF\" stroke-width=\"1.3\"/>\n<line x1=\"105.0\" y1=\"154.0\" x2=\"161.6\" y2=\"154.0\" stroke=\"#0369A1\" stroke-width=\"2.6\"/>\n<polygon points=\"168.0,154.0 160.5,157.9 160.5,150.1\" fill=\"#0369A1\"/>\n<text x=\"134.0\" y=\"144.0\" text-anchor=\"middle\" font-size=\"8.0\" font-weight=\"800\" fill=\"#0369A1\">m, v₀</text>\n<line x1=\"212.0\" y1=\"81.8\" x2=\"212.0\" y2=\"150.2\" stroke=\"#9A3412\" stroke-width=\"1.4\"/>\n<polygon points=\"212.0,154.0 209.2,148.5 214.8,148.5\" fill=\"#9A3412\"/>\n<polygon points=\"212.0,78.0 209.2,83.5 214.8,83.5\" fill=\"#9A3412\"/>\n<text x=\"220.0\" y=\"120.0\" text-anchor=\"start\" font-size=\"8.6\" font-weight=\"800\" fill=\"#9A3412\" font-style=\"italic\">d</text>\n<text x=\"183.0\" y=\"196.0\" text-anchor=\"middle\" font-size=\"8.2\" font-weight=\"800\" fill=\"#0369A1\" font-family='ui-monospace,SFMono-Regular,Menlo,Consolas,monospace'>L<tspan baseline-shift=\"sub\" font-size=\"72%\">antes</tspan> = m · v₀ · d  (em O!)</text>\n<rect x=\"378.0\" y=\"42.0\" width=\"318.0\" height=\"162.0\" rx=\"10\" fill=\"#F0FDF4\" stroke=\"#15803D\" stroke-width=\"1.3\"/>\n<text x=\"537.0\" y=\"61.0\" text-anchor=\"middle\" font-size=\"9.1\" font-weight=\"800\" fill=\"#15803D\">(B) Imediatamente DEPOIS (cravado)</text>\n<circle cx=\"537.0\" cy=\"78.0\" r=\"6.0\" fill=\"#334155\"/>\n<line x1=\"537.0\" y1=\"78.0\" x2=\"494.4\" y2=\"78.0\" stroke=\"#B91C1C\" stroke-width=\"2.4\"/>\n<polygon points=\"488.0,78.0 495.5,74.1 495.5,81.9\" fill=\"#B91C1C\"/>\n<text x=\"484.0\" y=\"72.0\" text-anchor=\"end\" font-size=\"7.5\" font-weight=\"800\" fill=\"#B91C1C\">R<tspan baseline-shift=\"sub\" font-size=\"72%\">x</tspan> (d<tspan baseline-shift=\"sub\" font-size=\"72%\">⊥</tspan>=0!)</text>\n<line x1=\"537.0\" y1=\"78.0\" x2=\"568.5\" y2=\"175.0\" stroke=\"#9A3412\" stroke-width=\"12\"/>\n<circle cx=\"560.5\" cy=\"150.3\" r=\"6.0\" fill=\"#0369A1\" stroke=\"#FFF\" stroke-width=\"1.2\"/>\n<path d=\"M537.0,144.0 L538.6,144.0 L540.3,143.9 L541.9,143.8 L543.5,143.7 L545.1,143.5 L546.8,143.3 L548.4,143.0 L550.0,142.7 L551.6,142.4 L553.2,142.0 L554.7,141.6 L556.3,141.1 L557.9,140.6 L559.4,140.1 L560.9,139.5 L562.4,138.9 L563.9,138.3 L565.4,137.6 L566.9,136.8 L568.3,136.1 L569.8,135.3 L571.2,134.5 L572.5,133.6\" fill=\"none\" stroke=\"#15803D\" stroke-width=\"2.2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<polygon points=\"573.9,132.7 571.0,138.3 567.6,133.2\" fill=\"#15803D\"/>\n<text x=\"586.0\" y=\"134.0\" text-anchor=\"start\" font-size=\"8.8\" font-weight=\"800\" fill=\"#15803D\" font-style=\"italic\">ω<tspan baseline-shift=\"sub\" font-size=\"72%\">f</tspan></text>\n<text x=\"537.0\" y=\"196.0\" text-anchor=\"middle\" font-size=\"8.2\" font-weight=\"800\" fill=\"#15803D\" font-family='ui-monospace,SFMono-Regular,Menlo,Consolas,monospace'>L<tspan baseline-shift=\"sub\" font-size=\"72%\">depois</tspan> = (⅓ML² + md²) · ω<tspan baseline-shift=\"sub\" font-size=\"72%\">f</tspan></text></svg>\n  <figcaption><strong>O poder da escolha do pivô $O$:</strong> a reação impulsiva $R_x$ da parede atua bem em cima do pino $O$ ($d_\\perp = 0$), zerando seu torque e garantindo a conservação exata de $L_O$!</figcaption>\n</figure>\n<div class=\"sm-tabela-wrap\">\n  <table class=\"sm-tabela\">\n    <thead>\n      <tr><th>Grandeza no Impacto (com Pino)</th><th>Conserva?</th><th>Motivo Físico</th></tr>\n    </thead>\n    <tbody>\n      <tr><td><strong>Momento linear p</strong></td><td><span class=\"sm-badge-regime re\">NÃO</span></td><td>Reação impulsiva externa R<sub>x</sub> no pino</td></tr>\n      <tr><td><strong>Energia cinética K</strong></td><td><span class=\"sm-badge-regime re\">NÃO</span></td><td>Perda plástica/calor (e = 0)</td></tr>\n      <tr><td><strong>Momento angular L<sub>O</sub> (no pino!)</strong></td><td><span class=\"sm-badge-regime ac\">SIM ✓</span></td><td>R<sub>x</sub> passa por O ⇒ τ<sub>O</sub> = 0!</td></tr>\n    </tbody>\n  </table>\n</div>\n<div class=\"sm-discussao\">\n  <strong class=\"sm-disc-tit\">Discussão de Engenharia • O Centro de Percussão (Sweet Spot) em d = ⅔L</strong>\n  Quando um projétil atinge a barra em $d = \\frac{2}{3}L$ ($0{,}80\\,\\text{m}$ no exemplo!), a variação do momento linear do projétil coincide exatamente com o momento linear ganho pelo centro de massa da barra — e a <strong>reação impulsiva no pino zera completamente</strong> ($R_x = 0$)! É o mesmo princípio do <em>sweet spot</em> de uma raquete ou martelo!\n</div>",
      "ponteMatematica": [
        "<strong>Conservação no pino $O$ (choque plástico):</strong> $m v_0 d = (I_O + m d^2)\\,\\omega_f$.",
        "<strong>Inércia da barra na ponta:</strong> $I_O = \\frac{1}{3}ML^2$ (nunca $\\frac{1}{12}ML^2$!).",
        "<strong>Reação impulsiva horizontal:</strong> $J_{Ox} = \\Delta p_x = (M\\frac{L}{2} + md)\\omega_f - mv_0$ (zera em $d = \\frac{2}{3}L$!).",
        "<strong>Após o impacto (altura/ângulo máx.):</strong> só <em>depois</em> de achar $\\omega_f$, aplique Conservação da Energia Mecânica: $\\frac{1}{2}I_{\\text{tot}}\\omega_f^2 = (Mg\\frac{L}{2} + mgd)(1 - \\cos\\theta_{\\text{máx}})$!"
      ],
      "svg": "<svg viewBox=\"0 0 760 434\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"Velocidade angular e altura máxima alcançada por um pêndulo balístico após impacto\" font-family='-apple-system,BlinkMacSystemFont,Segoe UI,Roboto,Helvetica,Arial,sans-serif'><rect x=\"1\" y=\"1\" width=\"758\" height=\"432\" rx=\"12\" fill=\"#FFFFFF\" stroke=\"#FED7AA\" stroke-width=\"1.5\"/>\n<text x=\"380.0\" y=\"23.0\" text-anchor=\"middle\" font-size=\"12.6\" font-weight=\"800\" fill=\"#9A3412\">Choque Excêntrico em Barra — Caso Numérico: M = 3 kg, L = 1,2 m, m = 0,2 kg, v₀ = 30 m/s</text>\n<rect x=\"62.0\" y=\"62.0\" width=\"462.0\" height=\"232.0\" fill=\"#FAFBFD\" stroke=\"#E2E8F0\" stroke-width=\"1\"/>\n<line x1=\"62.0\" y1=\"62.0\" x2=\"62.0\" y2=\"294.0\" stroke=\"#E2E8F0\" stroke-width=\"0.9\"/>\n<text x=\"62.0\" y=\"305.5\" text-anchor=\"middle\" font-size=\"8.4\" font-weight=\"500\" fill=\"#64748B\" font-family='ui-monospace,SFMono-Regular,Menlo,Consolas,monospace'>0</text>\n<line x1=\"177.5\" y1=\"62.0\" x2=\"177.5\" y2=\"294.0\" stroke=\"#E2E8F0\" stroke-width=\"0.9\"/>\n<text x=\"177.5\" y=\"305.5\" text-anchor=\"middle\" font-size=\"8.4\" font-weight=\"500\" fill=\"#64748B\" font-family='ui-monospace,SFMono-Regular,Menlo,Consolas,monospace'>0,3</text>\n<line x1=\"293.0\" y1=\"62.0\" x2=\"293.0\" y2=\"294.0\" stroke=\"#E2E8F0\" stroke-width=\"0.9\"/>\n<text x=\"293.0\" y=\"305.5\" text-anchor=\"middle\" font-size=\"8.4\" font-weight=\"500\" fill=\"#64748B\" font-family='ui-monospace,SFMono-Regular,Menlo,Consolas,monospace'>0,6</text>\n<line x1=\"370.0\" y1=\"62.0\" x2=\"370.0\" y2=\"294.0\" stroke=\"#E2E8F0\" stroke-width=\"0.9\"/>\n<text x=\"370.0\" y=\"305.5\" text-anchor=\"middle\" font-size=\"8.4\" font-weight=\"500\" fill=\"#64748B\" font-family='ui-monospace,SFMono-Regular,Menlo,Consolas,monospace'>0,8</text>\n<line x1=\"447.0\" y1=\"62.0\" x2=\"447.0\" y2=\"294.0\" stroke=\"#E2E8F0\" stroke-width=\"0.9\"/>\n<text x=\"447.0\" y=\"305.5\" text-anchor=\"middle\" font-size=\"8.4\" font-weight=\"500\" fill=\"#64748B\" font-family='ui-monospace,SFMono-Regular,Menlo,Consolas,monospace'>1</text>\n<line x1=\"524.0\" y1=\"62.0\" x2=\"524.0\" y2=\"294.0\" stroke=\"#E2E8F0\" stroke-width=\"0.9\"/>\n<text x=\"524.0\" y=\"305.5\" text-anchor=\"middle\" font-size=\"8.4\" font-weight=\"500\" fill=\"#64748B\" font-family='ui-monospace,SFMono-Regular,Menlo,Consolas,monospace'>1,2</text>\n<line x1=\"62.0\" y1=\"294.0\" x2=\"524.0\" y2=\"294.0\" stroke=\"#E2E8F0\" stroke-width=\"0.9\"/>\n<text x=\"57.0\" y=\"297.0\" text-anchor=\"end\" font-size=\"8.3\" font-weight=\"500\" fill=\"#64748B\" font-family='ui-monospace,SFMono-Regular,Menlo,Consolas,monospace'>0</text>\n<line x1=\"62.0\" y1=\"249.4\" x2=\"524.0\" y2=\"249.4\" stroke=\"#E2E8F0\" stroke-width=\"0.9\"/>\n<text x=\"57.0\" y=\"252.4\" text-anchor=\"end\" font-size=\"8.3\" font-weight=\"500\" fill=\"#64748B\" font-family='ui-monospace,SFMono-Regular,Menlo,Consolas,monospace'>1</text>\n<line x1=\"62.0\" y1=\"204.8\" x2=\"524.0\" y2=\"204.8\" stroke=\"#E2E8F0\" stroke-width=\"0.9\"/>\n<text x=\"57.0\" y=\"207.8\" text-anchor=\"end\" font-size=\"8.3\" font-weight=\"500\" fill=\"#64748B\" font-family='ui-monospace,SFMono-Regular,Menlo,Consolas,monospace'>2</text>\n<line x1=\"62.0\" y1=\"160.2\" x2=\"524.0\" y2=\"160.2\" stroke=\"#E2E8F0\" stroke-width=\"0.9\"/>\n<text x=\"57.0\" y=\"163.2\" text-anchor=\"end\" font-size=\"8.3\" font-weight=\"500\" fill=\"#64748B\" font-family='ui-monospace,SFMono-Regular,Menlo,Consolas,monospace'>3</text>\n<line x1=\"62.0\" y1=\"115.5\" x2=\"524.0\" y2=\"115.5\" stroke=\"#E2E8F0\" stroke-width=\"0.9\"/>\n<text x=\"57.0\" y=\"118.5\" text-anchor=\"end\" font-size=\"8.3\" font-weight=\"500\" fill=\"#64748B\" font-family='ui-monospace,SFMono-Regular,Menlo,Consolas,monospace'>4</text>\n<line x1=\"62.0\" y1=\"70.9\" x2=\"524.0\" y2=\"70.9\" stroke=\"#E2E8F0\" stroke-width=\"0.9\"/>\n<text x=\"57.0\" y=\"73.9\" text-anchor=\"end\" font-size=\"8.3\" font-weight=\"500\" fill=\"#64748B\" font-family='ui-monospace,SFMono-Regular,Menlo,Consolas,monospace'>5</text>\n<line x1=\"62.0\" y1=\"294.0\" x2=\"524.0\" y2=\"294.0\" stroke=\"#334155\" stroke-width=\"1.35\"/>\n<line x1=\"62.0\" y1=\"62.0\" x2=\"62.0\" y2=\"294.0\" stroke=\"#334155\" stroke-width=\"1.35\"/>\n<text x=\"62.0\" y=\"56.5\" text-anchor=\"start\" font-size=\"9.9\" font-weight=\"800\" fill=\"#9A3412\">Velocidade Angular Pós-Choque ω<tspan baseline-shift=\"sub\" font-size=\"72%\">f</tspan>(d) = (m·v₀·d) / (I<tspan baseline-shift=\"sub\" font-size=\"72%\">barra</tspan> + m·d²)</text>\n<text x=\"524.0\" y=\"56.5\" text-anchor=\"end\" font-size=\"8.2\" font-weight=\"600\" fill=\"#64748B\">rad/s</text>\n<text x=\"293.0\" y=\"317.0\" text-anchor=\"middle\" font-size=\"9.0\" font-weight=\"700\" fill=\"#334155\">Ponto de impacto d abaixo do pino (m)</text>\n<path d=\"M62.0,294.0 L65.8,292.1 L69.7,290.3 L73.5,288.4 L77.4,286.6 L81.2,284.7 L85.1,282.9 L89.0,281.0 L92.8,279.1 L96.7,277.3 L100.5,275.4 L104.3,273.6 L108.2,271.7 L112.1,269.9 L115.9,268.0 L119.8,266.2 L123.6,264.4 L127.5,262.5 L131.3,260.7 L135.2,258.9 L139.0,257.0 L142.8,255.2 L146.7,253.4 L150.6,251.6 L154.4,249.7 L158.2,247.9 L162.1,246.1 L165.9,244.3 L169.8,242.5 L173.7,240.7 L177.5,238.9 L181.3,237.1 L185.2,235.3 L189.1,233.6 L192.9,231.8 L196.8,230.0 L200.6,228.3 L204.5,226.5 L208.3,224.7 L212.1,223.0 L216.0,221.3 L219.8,219.5 L223.7,217.8 L227.6,216.1 L231.4,214.3 L235.2,212.6 L239.1,210.9 L242.9,209.2 L246.8,207.5 L250.7,205.8 L254.5,204.2 L258.4,202.5 L262.2,200.8 L266.0,199.2 L269.9,197.5 L273.8,195.9 L277.6,194.2 L281.4,192.6 L285.3,191.0 L289.1,189.4 L293.0,187.8 L296.9,186.2 L300.7,184.6 L304.6,183.0 L308.4,181.4 L312.2,179.9 L316.1,178.3 L319.9,176.8 L323.8,175.2 L327.6,173.7 L331.5,172.2 L335.4,170.6 L339.2,169.1 L343.1,167.6 L346.9,166.2 L350.8,164.7 L354.6,163.2 L358.4,161.7 L362.3,160.3 L366.1,158.9 L370.0,157.4 L373.9,156.0 L377.7,154.6 L381.6,153.2 L385.4,151.8 L389.2,150.4 L393.1,149.0 L396.9,147.7 L400.8,146.3 L404.7,144.9 L408.5,143.6 L412.4,142.3 L416.2,141.0 L420.1,139.7 L423.9,138.4 L427.8,137.1 L431.6,135.8 L435.4,134.5 L439.3,133.3 L443.2,132.0 L447.0,130.8 L450.9,129.5 L454.7,128.3 L458.6,127.1 L462.4,125.9 L466.3,124.7 L470.1,123.5 L474.0,122.4 L477.8,121.2 L481.6,120.1 L485.5,118.9 L489.3,117.8 L493.2,116.7 L497.1,115.6 L500.9,114.5 L504.7,113.4 L508.6,112.3 L512.5,111.2 L516.3,110.2 L520.2,109.1 L524.0,108.1\" fill=\"none\" stroke=\"#9A3412\" stroke-width=\"2.8\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<circle cx=\"62.0\" cy=\"294.0\" r=\"3.8\" fill=\"#B91C1C\" stroke=\"#FFF\" stroke-width=\"1.2\"/>\n<rect x=\"76.0\" y=\"274.2\" width=\"43.9\" height=\"13.0\" rx=\"3\" fill=\"#FFF\" stroke=\"#B91C1C\" stroke-width=\"0.8\" opacity=\"0.94\"/>\n<text x=\"98.0\" y=\"284.0\" text-anchor=\"middle\" font-size=\"7.8\" font-weight=\"800\" fill=\"#B91C1C\">d=0: ω=0</text>\n<circle cx=\"293.0\" cy=\"187.8\" r=\"3.8\" fill=\"#0369A1\" stroke=\"#FFF\" stroke-width=\"1.2\"/>\n<rect x=\"251.4\" y=\"166.0\" width=\"83.3\" height=\"13.0\" rx=\"3\" fill=\"#FFF\" stroke=\"#0369A1\" stroke-width=\"0.8\" opacity=\"0.94\"/>\n<text x=\"293.0\" y=\"175.8\" text-anchor=\"middle\" font-size=\"7.8\" font-weight=\"800\" fill=\"#0369A1\">meio (2,38 rad/s)</text>\n<circle cx=\"370.0\" cy=\"157.4\" r=\"3.8\" fill=\"#B45309\" stroke=\"#FFF\" stroke-width=\"1.2\"/>\n<rect x=\"326.2\" y=\"135.6\" width=\"87.6\" height=\"13.0\" rx=\"3\" fill=\"#FFF\" stroke=\"#B45309\" stroke-width=\"0.8\" opacity=\"0.94\"/>\n<text x=\"370.0\" y=\"145.4\" text-anchor=\"middle\" font-size=\"7.8\" font-weight=\"800\" fill=\"#B45309\">sweet spot* (3,06)</text>\n<circle cx=\"524.0\" cy=\"108.1\" r=\"3.8\" fill=\"#15803D\" stroke=\"#FFF\" stroke-width=\"1.2\"/>\n<rect x=\"432.2\" y=\"86.3\" width=\"87.6\" height=\"13.0\" rx=\"3\" fill=\"#FFF\" stroke=\"#15803D\" stroke-width=\"0.8\" opacity=\"0.94\"/>\n<text x=\"476.0\" y=\"96.1\" text-anchor=\"middle\" font-size=\"7.8\" font-weight=\"800\" fill=\"#15803D\">ponta (4,17 rad/s)</text>\n<rect x=\"62.0\" y=\"336.0\" width=\"462.0\" height=\"76.0\" rx=\"9\" fill=\"#FFFBEB\" stroke=\"#D97706\" stroke-width=\"1.2\"/>\n<text x=\"293.0\" y=\"358.0\" text-anchor=\"middle\" font-size=\"8.4\" font-weight=\"800\" fill=\"#B45309\">*CENTRO DE PERCUSSÃO (d = ⅔L = 0,80 m):  REAÇÃO IMPULSIVA NO PINO = 0!</text>\n<text x=\"293.0\" y=\"378.0\" text-anchor=\"middle\" font-size=\"8.0\" font-weight=\"700\" fill=\"#1E293B\">Acima de 0,80 m, o pino puxa p/ esquerda; abaixo, p/ direita; em 0,80 m, R<tspan baseline-shift=\"sub\" font-size=\"72%\">x</tspan> = 0!</text>\n<text x=\"293.0\" y=\"396.0\" text-anchor=\"middle\" font-size=\"8.0\" font-weight=\"800\" fill=\"#15803D\">Depois do choque (ω<tspan baseline-shift=\"sub\" font-size=\"72%\">f</tspan>), use Energia para achar o ângulo máximo θ<tspan baseline-shift=\"sub\" font-size=\"72%\">máx</tspan>!</text>\n<rect x=\"544.0\" y=\"62.0\" width=\"196.0\" height=\"200.0\" rx=\"9\" fill=\"#F8FAFC\" stroke=\"#FED7AA\" stroke-width=\"1.35\"/>\n<text x=\"642.0\" y=\"80.0\" text-anchor=\"middle\" font-size=\"9.5\" font-weight=\"800\" fill=\"#9A3412\">RESULTADO EM d = L = 1,2 m</text>\n<text x=\"642.0\" y=\"96.0\" text-anchor=\"middle\" font-size=\"8.4\" font-weight=\"760\" fill=\"#334155\" font-family='ui-monospace,SFMono-Regular,Menlo,Consolas,monospace'>I<tspan baseline-shift=\"sub\" font-size=\"72%\">barra</tspan> = ⅓(3)(1,2²) = 1,44</text>\n<text x=\"642.0\" y=\"110.5\" text-anchor=\"middle\" font-size=\"8.4\" font-weight=\"760\" fill=\"#0369A1\" font-family='ui-monospace,SFMono-Regular,Menlo,Consolas,monospace'>m·d² = 0,2(1,2²) = 0,288</text>\n<text x=\"642.0\" y=\"125.0\" text-anchor=\"middle\" font-size=\"8.4\" font-weight=\"800\" fill=\"#9A3412\" font-family='ui-monospace,SFMono-Regular,Menlo,Consolas,monospace'>I<tspan baseline-shift=\"sub\" font-size=\"72%\">tot</tspan> = 1,728 kg·m²</text>\n<text x=\"642.0\" y=\"139.5\" text-anchor=\"middle\" font-size=\"8.4\" font-weight=\"780\" fill=\"#15803D\" font-family='ui-monospace,SFMono-Regular,Menlo,Consolas,monospace'>L<tspan baseline-shift=\"sub\" font-size=\"72%\">i</tspan> = 0,2×30×1,2 = 7,2</text>\n<text x=\"642.0\" y=\"154.0\" text-anchor=\"middle\" font-size=\"8.4\" font-weight=\"800\" fill=\"#15803D\" font-family='ui-monospace,SFMono-Regular,Menlo,Consolas,monospace'>ω<tspan baseline-shift=\"sub\" font-size=\"72%\">f</tspan> = 7,2 / 1,728 = 4,17</text>\n<text x=\"642.0\" y=\"168.5\" text-anchor=\"middle\" font-size=\"8.4\" font-weight=\"760\" fill=\"#B91C1C\" font-family='ui-monospace,SFMono-Regular,Menlo,Consolas,monospace'>K: 90 J → 15 J (perde 83%!)</text>\n<rect x=\"544.0\" y=\"282.0\" width=\"196.0\" height=\"130.0\" rx=\"9\" fill=\"#FEF2F2\" stroke=\"#B91C1C\" stroke-width=\"1.35\"/>\n<text x=\"642.0\" y=\"300.0\" text-anchor=\"middle\" font-size=\"9.5\" font-weight=\"800\" fill=\"#B91C1C\">⚠ DUAS ETAPAS SEPARADAS!</text>\n<text x=\"642.0\" y=\"316.0\" text-anchor=\"middle\" font-size=\"8.4\" font-weight=\"600\" fill=\"#1E293B\">1. IMPACTO (instantâneo):</text>\n<text x=\"642.0\" y=\"330.5\" text-anchor=\"middle\" font-size=\"8.4\" font-weight=\"760\" fill=\"#9A3412\" font-family='ui-monospace,SFMono-Regular,Menlo,Consolas,monospace'>Conserva L<tspan baseline-shift=\"sub\" font-size=\"72%\">O</tspan>  (NÃO K, NÃO p!)</text>\n<text x=\"642.0\" y=\"345.0\" text-anchor=\"middle\" font-size=\"8.4\" font-weight=\"600\" fill=\"#1E293B\">2. SUBIDA (pós-choque):</text>\n<text x=\"642.0\" y=\"359.5\" text-anchor=\"middle\" font-size=\"8.4\" font-weight=\"780\" fill=\"#15803D\" font-family='ui-monospace,SFMono-Regular,Menlo,Consolas,monospace'>Conserva E<tspan baseline-shift=\"sub\" font-size=\"72%\">mec</tspan>ânica!</text>\n<text x=\"642.0\" y=\"374.0\" text-anchor=\"middle\" font-size=\"8.4\" font-weight=\"800\" fill=\"#B91C1C\">Nunca misture as duas!</text></svg>",
      "legendaSvg": "Velocidade angular pós-impacto ω<sub>f</sub>(d) para barra de 3 kg e 1,2 m atingida por projétil de 0,2 kg a 30 m/s: destaque para o centro de percussão em d = 0,80 m (R<sub>x</sub> = 0) e perda energética de 83% na ponta.",
      "deducao": {
        "titulo": "Dedução passo a passo: choque excêntrico + subida máxima da barra",
        "condicao": "Projétil de massa m a v₀ crava-se a distância d do pino liso O de uma barra homogênea (M, L).",
        "passos": [
          {
            "titulo": "Etapa 1 — Momento angular antes do choque (no pino O)",
            "eq": "$$L_{O1} = m\\,v_0\\,d$$",
            "explicacao": "O projétil tem momento angular $mvd$ mesmo viajando em linha reta!"
          },
          {
            "titulo": "Etapa 1 — Momento angular depois do choque",
            "eq": "$$L_{O2} = I_O\\omega_f + m(\\omega_f d)d = \\left(\\frac{1}{3}ML^2 + m d^2\\right)\\omega_f$$",
            "explicacao": "Como $\\tau_O = 0$ (peso e reação têm impulso nulo ou braço zero), $L_{O1} = L_{O2}$!"
          },
          {
            "titulo": "Velocidade angular imediatamente após o impacto",
            "eq": "$$\\omega_f = \\frac{m\\,v_0\\,d}{\\tfrac{1}{3}ML^2 + m d^2}$$",
            "explicacao": "No exemplo ($d = L = 1{,}2\\,\\text{m}$): $\\omega_f = \\frac{7{,}2}{1{,}44 + 0{,}288} = 4{,}17\\,\\text{rad/s}$."
          },
          {
            "titulo": "Etapa 2 — Conservação de energia na subida",
            "eq": "$$\\frac{1}{2}\\left(\\tfrac{1}{3}ML^2 + md^2\\right)\\omega_f^2 = \\left(Mg\\frac{L}{2} + mgd\\right)(1 - \\cos\\theta_{\\text{máx}})$$",
            "explicacao": "Substituindo os números: $K_f = 15{,}0\\,\\text{J}$ e $(Mg\\frac{L}{2} + mgd) = 20{,}0\\,\\text{N}\\cdot\\text{m} \\implies \\cos\\theta = 0{,}25 \\implies \\mathbf{\\theta_{\\text{máx}} = 75{,}5^\\circ}$!"
          }
        ]
      },
      "exemploResolvido": {
        "enunciado": "<strong>(Pêndulo Balístico de Barra)</strong> Um projétil ($m = 0{,}2\\,\\text{kg}, v_0 = 30\\,\\text{m/s}$) atinge e crava na ponta ($d = 1{,}2\\,\\text{m}$) de uma barra ($M = 3{,}0\\,\\text{kg}, L = 1{,}2\\,\\text{m}$) suspensa por pino liso. Calcule: (a) $\\omega_f$ pós-choque, (b) a perda de energia no impacto e (c) o ângulo máximo $\\theta_{\\text{máx}}$ de subida.",
        "solucao": "<ol style='margin-left:1.2rem;display:flex;flex-direction:column;gap:0.25rem;'><li><strong>Conservação de $L_O$:</strong> $I_{\\text{tot}} = \\frac{1}{3}(3)(1{,}2^2) + 0{,}2(1{,}2^2) = 1{,}44 + 0{,}288 = 1{,}728\\,\\text{kg}\\cdot\\text{m}^2$; $\\omega_f = \\frac{0{,}2\\times 30\\times 1{,}2}{1{,}728} = \\mathbf{4{,}17\\,\\text{rad/s}}$.</li><li><strong>Energia perdida no choque:</strong> $K_i = \\frac{1}{2}(0{,}2)(900) = 90{,}0\\,\\text{J}$; $K_f = \\frac{1}{2}(1{,}728)(4{,}17^2) = 15{,}0\\,\\text{J} \\implies Q = \\mathbf{75{,}0\\,\\text{J}}$ (83,3% perdidos!).</li><li><strong>Ângulo máximo:</strong> $1 - \\cos\\theta = \\frac{15{,}0}{3(9{,}81)(0{,}6) + 0{,}2(9{,}81)(1{,}2)} = \\frac{15{,}0}{20{,}01} = 0{,}750 \\implies \\theta_{\\text{máx}} = \\arccos(0{,}25) = \\mathbf{75{,}5^\\circ}$.</li></ol>",
        "verificacao": "Impulso horizontal no pino: $p_f - p_i = (3\\times 0{,}6 + 0{,}2\\times 1{,}2)(4{,}167) - 6{,}0 = 8{,}50 - 6{,}0 = \\mathbf{+2{,}50\\,\\text{N}\\cdot\\text{s}}$ (o pino empurra p/ direita, confirmando que $p$ NÃO se conservou!)."
      },
      "simbolos": [
        {
          "simbolo": "$m v_0 d$",
          "nome": "Momento angular inicial",
          "detalhe": "kg·m²/s — projétil em torno de O"
        },
        {
          "simbolo": "$I_O + md^2$",
          "nome": "Inércia total pós-choque",
          "detalhe": "kg·m² — barra + projétil cravado"
        },
        {
          "simbolo": "$\\theta_{\\text{máx}}$",
          "nome": "Ângulo máximo de subida",
          "detalhe": "graus — achado por energia (Etapa 2)"
        },
        {
          "simbolo": "$\\frac{2}{3}L$",
          "nome": "Centro de percussão",
          "detalhe": "m — zera a reação no pino O"
        }
      ],
      "aplicacoes": [
        {
          "titulo": "Pêndulos Balísticos e Ensaio Charpy",
          "texto": "Medindo apenas o ângulo máximo $\\theta_{\\text{máx}}$ de subida da barra, engenheiros determinam com precisão a velocidade de projéteis ou a energia absorvida na fratura de metais.",
          "metrica": "Posicionar o entalhe do corpo de prova no centro de percussão preserva o mancal (ODS 9)."
        },
        {
          "titulo": "Projeto de Martelos, Portas e Robôs de Impacto",
          "texto": "Acertar a peça no ponto doce ($d = I_O / (Md_{\\text{cm}})$) evita transmitir forças de cisalhamento extremas às dobradiças, pinos e articulações humanas.",
          "metrica": "Redução de choque de reação e aumento de vida útil dos mancais."
        }
      ],
      "historia": "A teoria do impacto excêntrico em corpos articulados remonta aos trabalhos de <strong>Christiaan Huygens</strong> e <strong>Jean le Rond d'Alembert</strong> no século XVIII sobre o <em>centro de oscilação e percussão</em> — sendo hoje o encerramento integrador de toda a Dinâmica de Corpos Rígidos!",
      "errosComuns": [
        {
          "titulo": "Conservar energia cinética durante o impacto",
          "armadilha": "Igualar $K_i = 90\\,\\text{J}$ direto à energia potencial de subida ($1 - \\cos\\theta > 1$, impossível!).",
          "exemploCorreto": "No choque plástico $83\\%$ da energia virou calor! Use <strong>$L_O$</strong> no impacto e <strong>Energia</strong> só na subida.",
          "comoEvitar": "Divida sempre o problema em duas etapas: <code>(1) Choque → L<sub>O</sub></code> e <code>(2) Subida → Energia</code>."
        },
        {
          "titulo": "Conservar momento linear p na presença do pino",
          "armadilha": "Escrever $mv_0 = (M + m)v_{\\text{cm}}$ para uma barra presa à parede.",
          "exemploCorreto": "A reação impulsiva do pino muda $p$ (aqui $+2{,}50\\,\\text{N}\\cdot\\text{s}$!). Conserve <strong>momento angular $L_O$</strong>.",
          "comoEvitar": "Sempre cheque se há apoios/pinos fixos antes de conservar $p$."
        },
        {
          "titulo": "Usar I<sub>cm</sub> = ML²/12 em vez de I<sub>O</sub> = ML²/3",
          "armadilha": "Esquecer de transladar a inércia da barra para o pino na extremidade.",
          "exemploCorreto": "A barra gira pela ponta: use $I_O = \\mathbf{\\frac{1}{3}ML^2}$!",
          "comoEvitar": "Sublinhe o eixo de rotação antes de copiar $I$ da tabela."
        },
        {
          "titulo": "Esquecer o termo m·d² do projétil cravado",
          "armadilha": "Dividir $mv_0 d$ apenas por $I_{\\text{barra}}$ quando o projétil fica preso nela.",
          "exemploCorreto": "O projétil gira junto com a barra: $I_{\\text{tot}} = \\frac{1}{3}ML^2 + \\mathbf{m\\,d^2}$.",
          "comoEvitar": "Pergunte: <em>“o projétil parou, rebateu ou ficou cravado?”</em>"
        }
      ]
    }
  ],
  "paraIrAlem": {
    "titulo": "Para ir Além — Impacto Excêntrico & Centro de Percussão (“Sweet Spot”)",
    "subtitulo": "Por que bater uma bola no ponto certo da raquete ou martelo não dói na sua mão — e como proteger mancais de choque!",
    "ondeQuebra": {
      "resumo": "Quando um impulso linear $\\vec{J}$ atinge uma barra presa por um pino em $O$, o pino normalmente reage com uma força violenta $\\vec{R}_O$. Existe, porém, um ponto mágico — o <strong>centro de percussão</strong> $d_p$ — onde a reação no pino <em>zera</em>:",
      "eq": "$$d_p = \\frac{I_O}{m\\,d_{CM}} \\qquad \\text{barra uniforme na ponta: } d_p = \\frac{2}{3}\\,L$$",
      "pontos": [
        "<strong>Raquetes, tacos e martelos:</strong> acertar no <em>sweet spot</em> elimina o tranco seco transferido para a articulação do pulso.",
        "<strong>Dobradiças e batedores de porta:</strong> posicionar o batente ou amortecedor perto de $d_p$ evita arrancar os parafusos da dobradiça com impactos repetidos!",
        "<strong>Conservação seletiva:</strong> durante um choque em pino fixo, $\\vec{R}_O$ impede conservação de momento linear, mas como passa por $O$ não faz torque — logo <strong>$L_O$ se conserva!</strong>"
      ]
    },
    "conexoes": [
      {
        "disciplina": "Dinâmica de Impactos & Mecanismos",
        "texto": "Dimensionamento de pinos de segurança, embreagens, eixos de martelos trituradores e batentes industriais."
      },
      {
        "disciplina": "Engenharia Esportiva & Biomecânica",
        "texto": "Otimização de distribuição de massa em tacos, próteses e equipamentos de proteção."
      },
      {
        "disciplina": "Sismologia & Engenharia Estrutural",
        "texto": "Resposta de pórticos e pêndulos estruturais a impulsos angulares de base."
      }
    ],
    "desafio": {
      "titulo": "Onde instalar o batente para salvar a dobradiça de uma comporta?",
      "enunciado": "Uma comporta uniforme de aço ($L = 1{,}8\\,\\mathrm{m}$, pivô na borda superior) fecha batendo em um batente de borracha. Se o batente estiver na ponta ($1{,}8\\,\\mathrm{m}$), a dobradiça superior sofre um tranco repetido para trás. <strong>A que distância da dobradiça você posicionaria o batente</strong> para anular o impulso reativo — e que compromisso espacial isso gera?",
      "criterios": [
        "Usar $I_O = \\frac{1}{3}mL^2$ e $d_{CM} = L/2$ para encontrar $d_p = \\frac{2}{3}L = 1{,}2\\,\\mathrm{m}$ da dobradiça.",
        "Explicar fisicamente por que acima de $d_p$ o pino empurra para um lado e abaixo empurra para o lado oposto.",
        "Apontar o compromisso real: o batente em $1{,}2\\,\\mathrm{m}$ reduz o vão livre da comporta (talvez exija um batente retrátil ou amortecedor lateral!)."
      ],
      "promptGuru": "Estou no desafio aberto 'Para ir Além' de Impulso na Rotação (M11 - CDIN): posicionar o batente de uma comporta uniforme de 1,8 m articulada no topo para zerar a reação de impacto na dobradiça. Me conduza com perguntas socráticas!"
    },
    "leiturasEProjetos": [
      {
        "tipo": "Leitura",
        "titulo": "Beer & Johnston — Cap. 17 (Impacto Excêntrico)",
        "texto": "Excelente cobertura de impacto em corpos rígidos com pino e cálculo de reações impulsivas."
      },
      {
        "tipo": "Leitura",
        "titulo": "Hibbeler — Cap. 19.4 (Impacto Excêntrico)",
        "texto": "Problemas práticos de barras articuladas, pêndulos balísticos e centro de percussão."
      },
      {
        "tipo": "Projeto",
        "titulo": "Encontrar o sweet spot de uma régua/taco",
        "texto": "Segure levemente perto de uma ponta e bata em pontos diferentes: sinta a inversão do tranco exatamente em torno de $2L/3$!"
      }
    ]
  },
  "referencias": [
    {
      "autor": "AWANO, C. M.",
      "obra": "Dinâmica Aplicada à Engenharia. FHO/CEMAD, 2019.",
      "onde": "Capítulo 6.3 — Teorema do Impulso Angular e Impacto Excêntrico."
    },
    {
      "autor": "HIBBELER, R. C.",
      "obra": "Dinâmica: Mecânica para Engenharia. 14ª ed., Pearson, 2017.",
      "onde": "Seções 19.1–19.4 — Impulso e Momento Angular e Impacto Excêntrico."
    },
    {
      "autor": "BEER, F. P.; JOHNSTON, E. R. et al.",
      "obra": "Mecânica Vetorial para Engenheiros: Dinâmica. 11ª ed., McGraw-Hill, 2019.",
      "onde": "Seções 17.8–17.12 — Princípio do Impulso Angular e Impacto Excêntrico."
    }
  ]
};
})();
