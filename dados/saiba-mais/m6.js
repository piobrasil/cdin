/* =========================================================================
   CDIN — Saiba Mais • Módulo M6: Rotação de Corpos Rígidos & Transmissões
   Prof. Dr. Pedro Ivo Brasil • Alinhamento 1:1 com .conceito-slide (t1–t4)
   Exposição gráfica de alta precisão (SVGs gerados matematicamente)
   ========================================================================= */
(function () {
  'use strict';
  window.CFIS_SAIBA_MAIS = window.CFIS_SAIBA_MAIS || {};
  window.CFIS_SAIBA_MAIS.m6 = {
  "codigo": "M6",
  "unidade": "Unidade 2",
  "titulo": "Rotação de Corpos Rígidos & Transmissões",
  "subtitulo": "Equações do MCUV (α constante), transmissão por correias e correntes, engrenagens externas/internas e trens compostos com eixos coaxiais (Awano Cap. 4.1.7).",
  "arquivoModulo": "modulos/m6-rotacao-corpos.html",
  "topicos": [
    {
      "id": "t1",
      "kicker": "Tópico 1 de 4 • Corpo Rígido",
      "tituloCurto": "Equações do MCUV (α constante)",
      "titulo": "Equações do MCUV (α constante)",
      "resumoExpandido": "Em um <strong>corpo rígido</strong> girando em torno de eixo fixo, todos os pontos compartilham os mesmos <strong>$\\theta, \\omega, \\alpha$</strong>. Quando $\\alpha$ é constante, valem as 4 equações do <strong>MCUV</strong> — espelho exato do MRUV!",
      "introducao": "<p>Motores acelerando com torque constante, volantes desacelerando sob atrito uniforme de mancal ou freios a disco produzem $\\alpha$ aproximadamente constante. Assim como em M0, basta identificar a variável ausente para escolher a equação mais curta do MCUV.</p>\n<figure class=\"sm-figura-inline\">\n  <svg viewBox=\"0 0 720 214\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"Corpo rígido em rotação mostrando que todos os pontos têm o mesmo θ, ω e α\" font-family='-apple-system,BlinkMacSystemFont,Segoe UI,Roboto,Helvetica,Arial,sans-serif'><rect x=\"1\" y=\"1\" width=\"718\" height=\"212\" rx=\"12\" fill=\"#FFFFFF\" stroke=\"#FED7AA\" stroke-width=\"1.5\"/>\n<text x=\"360.0\" y=\"21.0\" text-anchor=\"middle\" font-size=\"11.0\" font-weight=\"800\" fill=\"#9A3412\">Corpo Rígido em Eixo Fixo:  θ, ω e α são IGUAIS em Todos os Pontos!</text>\n<rect x=\"24.0\" y=\"38.0\" width=\"224.0\" height=\"160.0\" rx=\"9\" fill=\"#FAFBFD\" stroke=\"#E2E8F0\" stroke-width=\"1.1\"/>\n<circle cx=\"136.0\" cy=\"118.0\" r=\"62.0\" fill=\"#FFF7ED\" stroke=\"#9A3412\" stroke-width=\"2.3\"/>\n<circle cx=\"136.0\" cy=\"118.0\" r=\"5.0\" fill=\"#334155\"/>\n<circle cx=\"164.0\" cy=\"118.0\" r=\"4.5\" fill=\"#0369A1\" stroke=\"#FFF\" stroke-width=\"1.2\"/>\n<text x=\"164.0\" y=\"134.0\" text-anchor=\"middle\" font-size=\"8.0\" font-weight=\"800\" fill=\"#0369A1\">A</text>\n<circle cx=\"190.0\" cy=\"118.0\" r=\"4.5\" fill=\"#15803D\" stroke=\"#FFF\" stroke-width=\"1.2\"/>\n<text x=\"190.0\" y=\"134.0\" text-anchor=\"middle\" font-size=\"8.0\" font-weight=\"800\" fill=\"#15803D\">B</text>\n<path d=\"M174.6,107.6 L174.1,106.0 L173.6,104.3 L173.0,102.7 L172.3,101.1 L171.5,99.5 L170.6,98.0 L169.7,96.5 L168.8,95.1 L167.7,93.6 L166.6,92.3 L165.5,91.0 L164.3,89.7 L163.0,88.5 L161.7,87.4 L160.4,86.3 L158.9,85.2 L157.5,84.3 L156.0,83.4 L154.5,82.5 L152.9,81.7 L151.3,81.0 L149.7,80.4 L148.0,79.9\" fill=\"none\" stroke=\"#9A3412\" stroke-width=\"2.0\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<polygon points=\"146.4,79.4 152.5,78.0 150.8,83.8\" fill=\"#9A3412\"/>\n<text x=\"148.0\" y=\"74.0\" text-anchor=\"start\" font-size=\"8.2\" font-weight=\"800\" fill=\"#9A3412\">ω, α</text>\n<text x=\"136.0\" y=\"190.0\" text-anchor=\"middle\" font-size=\"8.2\" font-weight=\"800\" fill=\"#1E293B\" font-family='ui-monospace,SFMono-Regular,Menlo,Consolas,monospace'>ω<tspan baseline-shift=\"sub\" font-size=\"72%\">A</tspan> = ω<tspan baseline-shift=\"sub\" font-size=\"72%\">B</tspan>  |  v<tspan baseline-shift=\"sub\" font-size=\"72%\">B</tspan> &gt; v<tspan baseline-shift=\"sub\" font-size=\"72%\">A</tspan></text>\n<rect x=\"268.0\" y=\"38.0\" width=\"428.0\" height=\"160.0\" rx=\"9\" fill=\"#F8FAFC\" stroke=\"#FED7AA\" stroke-width=\"1.35\"/>\n<text x=\"482.0\" y=\"56.0\" text-anchor=\"middle\" font-size=\"9.5\" font-weight=\"800\" fill=\"#9A3412\">QUADRO ESPELHADO MRUV ↔ MCUV (α = CONSTANTE)</text>\n<text x=\"482.0\" y=\"72.0\" text-anchor=\"middle\" font-size=\"8.4\" font-weight=\"800\" fill=\"#9A3412\" font-family='ui-monospace,SFMono-Regular,Menlo,Consolas,monospace'>ω = ω₀ + α·t                 (↔ v = v₀ + a·t)</text>\n<text x=\"482.0\" y=\"86.5\" text-anchor=\"middle\" font-size=\"8.4\" font-weight=\"800\" fill=\"#B45309\" font-family='ui-monospace,SFMono-Regular,Menlo,Consolas,monospace'>θ = θ₀ + ω₀t + ½αt²          (↔ s = s₀ + v₀t + ½at²)</text>\n<text x=\"482.0\" y=\"101.0\" text-anchor=\"middle\" font-size=\"8.4\" font-weight=\"800\" fill=\"#15803D\" font-family='ui-monospace,SFMono-Regular,Menlo,Consolas,monospace'>ω² = ω₀² + 2α·Δθ             (↔ v² = v₀² + 2a·Δs)</text>\n<text x=\"482.0\" y=\"115.5\" text-anchor=\"middle\" font-size=\"8.4\" font-weight=\"800\" fill=\"#0369A1\" font-family='ui-monospace,SFMono-Regular,Menlo,Consolas,monospace'>Δθ = ½(ω₀ + ω)·t             (↔ Δs = ½(v₀ + v)·t)</text>\n<text x=\"482.0\" y=\"130.0\" text-anchor=\"middle\" font-size=\"8.4\" font-weight=\"800\" fill=\"#334155\" font-family='ui-monospace,SFMono-Regular,Menlo,Consolas,monospace'>Nº de voltas:  N = Δθ / (2π)</text></svg>\n  <figcaption><strong>Unidade cinemática do corpo rígido:</strong> os pontos $A$ e $B$ têm o mesmo $\\theta$, $\\omega$ e $\\alpha$ — o que muda com o raio são apenas as grandezas lineares ($s, v, a_t, a_c$).</figcaption>\n</figure>\n<div class=\"sm-tabela-wrap\">\n  <table class=\"sm-tabela\">\n    <thead>\n      <tr><th>Equação MCUV</th><th>Expressão (α = cte)</th><th>Variável Ausente</th><th>Uso Típico</th></tr>\n    </thead>\n    <tbody>\n      <tr><td><strong>Velocidade angular</strong></td><td class=\"num\">ω = ω₀ + α·t</td><td>Δθ</td><td>Tempo de arranque ou parada</td></tr>\n      <tr><td><strong>Posição angular</strong></td><td class=\"num\">θ = θ₀ + ω₀t + ½αt²</td><td>ω (final)</td><td>Nº de voltas no tempo t</td></tr>\n      <tr><td><strong>Torricelli angular</strong></td><td class=\"num\">ω² = ω₀² + 2α·Δθ</td><td>t</td><td>Parada por nº de voltas</td></tr>\n      <tr><td><strong>Média angular</strong></td><td class=\"num\">Δθ = ½(ω₀ + ω)·t</td><td>α</td><td>Achar voltas direto de ω₀, ω, t</td></tr>\n    </tbody>\n  </table>\n</div>\n<div class=\"sm-discussao\">\n  <strong class=\"sm-disc-tit\">Discussão de Engenharia • Parando um Rotor por Nº de Voltas (Torricelli Angular)</strong>\n  Em catálogos de freios industriais, costuma-se especificar a parada em um número máximo de revoluções $N$. Converta $N$ para radianos ($\\Delta\\theta = 2\\pi N$) e use $\\omega^2 = \\omega_0^2 + 2\\alpha\\Delta\\theta$ para achar diretamente a desaceleração angular $\\alpha$ (e daí o torque de frenagem $\\tau = I\\alpha$, M9!).\n</div>",
      "ponteMatematica": [
        "<strong>Conversão de voltas:</strong> $\\Delta\\theta(\\text{rad}) = 2\\pi\\cdot N_{\\text{voltas}}$.",
        "<strong>Atalho de voltas no MCUV:</strong> $N = \\frac{1}{2}(n_0 + n_f)\\cdot t_{\\text{min}}$ (ótimo para prova real!).",
        "<strong>Unidades consistentes:</strong> use sempre $\\text{rad}$, $\\text{rad/s}$, $\\text{rad/s}^2$ e $\\text{s}$.",
        "<strong>Frenagem angular:</strong> se $\\omega_0 > 0$ e o rotor freia, obrigatoriamente $\\alpha < 0$."
      ],
      "svg": "<svg viewBox=\"0 0 760 434\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"Gráficos θ-t, ω-t e α-t de um motor arrancando em MCUV até 1200 RPM\" font-family='-apple-system,BlinkMacSystemFont,Segoe UI,Roboto,Helvetica,Arial,sans-serif'><rect x=\"1\" y=\"1\" width=\"758\" height=\"432\" rx=\"12\" fill=\"#FFFFFF\" stroke=\"#FED7AA\" stroke-width=\"1.5\"/>\n<text x=\"380.0\" y=\"23.0\" text-anchor=\"middle\" font-size=\"12.6\" font-weight=\"800\" fill=\"#9A3412\">MCUV em Ação — Partida de Motor: 0 → 1200 RPM (125,7 rad/s) em 4,0 s</text>\n<rect x=\"58.0\" y=\"60.0\" width=\"464.0\" height=\"108.0\" fill=\"#FAFBFD\" stroke=\"#E2E8F0\" stroke-width=\"1\"/>\n<line x1=\"58.0\" y1=\"60.0\" x2=\"58.0\" y2=\"168.0\" stroke=\"#E2E8F0\" stroke-width=\"0.9\"/>\n<line x1=\"174.0\" y1=\"60.0\" x2=\"174.0\" y2=\"168.0\" stroke=\"#E2E8F0\" stroke-width=\"0.9\"/>\n<line x1=\"290.0\" y1=\"60.0\" x2=\"290.0\" y2=\"168.0\" stroke=\"#E2E8F0\" stroke-width=\"0.9\"/>\n<line x1=\"406.0\" y1=\"60.0\" x2=\"406.0\" y2=\"168.0\" stroke=\"#E2E8F0\" stroke-width=\"0.9\"/>\n<line x1=\"522.0\" y1=\"60.0\" x2=\"522.0\" y2=\"168.0\" stroke=\"#E2E8F0\" stroke-width=\"0.9\"/>\n<line x1=\"58.0\" y1=\"168.0\" x2=\"522.0\" y2=\"168.0\" stroke=\"#E2E8F0\" stroke-width=\"0.9\"/>\n<text x=\"53.0\" y=\"171.0\" text-anchor=\"end\" font-size=\"8.3\" font-weight=\"500\" fill=\"#64748B\" font-family='ui-monospace,SFMono-Regular,Menlo,Consolas,monospace'>0</text>\n<line x1=\"58.0\" y1=\"128.0\" x2=\"522.0\" y2=\"128.0\" stroke=\"#E2E8F0\" stroke-width=\"0.9\"/>\n<text x=\"53.0\" y=\"131.0\" text-anchor=\"end\" font-size=\"8.3\" font-weight=\"500\" fill=\"#64748B\" font-family='ui-monospace,SFMono-Regular,Menlo,Consolas,monospace'>100</text>\n<line x1=\"58.0\" y1=\"88.0\" x2=\"522.0\" y2=\"88.0\" stroke=\"#E2E8F0\" stroke-width=\"0.9\"/>\n<text x=\"53.0\" y=\"91.0\" text-anchor=\"end\" font-size=\"8.3\" font-weight=\"500\" fill=\"#64748B\" font-family='ui-monospace,SFMono-Regular,Menlo,Consolas,monospace'>200</text>\n<line x1=\"58.0\" y1=\"67.6\" x2=\"522.0\" y2=\"67.6\" stroke=\"#E2E8F0\" stroke-width=\"0.9\"/>\n<text x=\"53.0\" y=\"70.6\" text-anchor=\"end\" font-size=\"8.3\" font-weight=\"500\" fill=\"#64748B\" font-family='ui-monospace,SFMono-Regular,Menlo,Consolas,monospace'>251</text>\n<line x1=\"58.0\" y1=\"168.0\" x2=\"522.0\" y2=\"168.0\" stroke=\"#334155\" stroke-width=\"1.35\"/>\n<line x1=\"58.0\" y1=\"60.0\" x2=\"58.0\" y2=\"168.0\" stroke=\"#334155\" stroke-width=\"1.35\"/>\n<text x=\"58.0\" y=\"54.5\" text-anchor=\"start\" font-size=\"9.9\" font-weight=\"800\" fill=\"#9A3412\">θ(t) = ½αt² = 15,71·t²  [parábola: 40 voltas no total!]</text>\n<text x=\"522.0\" y=\"54.5\" text-anchor=\"end\" font-size=\"8.2\" font-weight=\"600\" fill=\"#64748B\">rad</text>\n<path d=\"M58.0,168.0 L61.9,168.0 L65.7,168.0 L69.6,167.9 L73.5,167.9 L77.3,167.8 L81.2,167.7 L85.1,167.7 L88.9,167.6 L92.8,167.4 L96.7,167.3 L100.5,167.2 L104.4,167.0 L108.3,166.8 L112.1,166.6 L116.0,166.4 L119.9,166.2 L123.7,166.0 L127.6,165.7 L131.5,165.5 L135.3,165.2 L139.2,164.9 L143.1,164.6 L146.9,164.3 L150.8,164.0 L154.7,163.6 L158.5,163.3 L162.4,162.9 L166.3,162.5 L170.1,162.1 L174.0,161.7 L177.9,161.3 L181.7,160.9 L185.6,160.4 L189.5,159.9 L193.3,159.4 L197.2,159.0 L201.1,158.4 L204.9,157.9 L208.8,157.4 L212.7,156.8 L216.5,156.3 L220.4,155.7 L224.3,155.1 L228.1,154.5 L232.0,153.9 L235.9,153.2 L239.7,152.6 L243.6,151.9 L247.5,151.2 L251.3,150.5 L255.2,149.8 L259.1,149.1 L262.9,148.4 L266.8,147.6 L270.7,146.9 L274.5,146.1 L278.4,145.3 L282.3,144.5 L286.1,143.7 L290.0,142.9 L293.9,142.0 L297.7,141.2 L301.6,140.3 L305.5,139.4 L309.3,138.5 L313.2,137.6 L317.1,136.7 L320.9,135.7 L324.8,134.8 L328.7,133.8 L332.5,132.8 L336.4,131.8 L340.3,130.8 L344.1,129.8 L348.0,128.7 L351.9,127.7 L355.7,126.6 L359.6,125.5 L363.5,124.4 L367.3,123.3 L371.2,122.2 L375.1,121.1 L378.9,119.9 L382.8,118.7 L386.7,117.6 L390.5,116.4 L394.4,115.2 L398.3,113.9 L402.1,112.7 L406.0,111.5 L409.9,110.2 L413.7,108.9 L417.6,107.6 L421.5,106.3 L425.3,105.0 L429.2,103.7 L433.1,102.3 L436.9,101.0 L440.8,99.6 L444.7,98.2 L448.5,96.8 L452.4,95.4 L456.3,93.9 L460.1,92.5 L464.0,91.0 L467.9,89.6 L471.7,88.1 L475.6,86.6 L479.5,85.1 L483.3,83.5 L487.2,82.0 L491.1,80.4 L494.9,78.9 L498.8,77.3 L502.7,75.7 L506.5,74.1 L510.4,72.4 L514.3,70.8 L518.1,69.1 L522.0,67.5\" fill=\"none\" stroke=\"#9A3412\" stroke-width=\"2.7\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<circle cx=\"522.0\" cy=\"67.5\" r=\"3.8\" fill=\"#15803D\" stroke=\"#FFF\" stroke-width=\"1.2\"/>\n<rect x=\"367.9\" y=\"47.7\" width=\"105.1\" height=\"13.0\" rx=\"3\" fill=\"#F0FDF4\" stroke=\"#15803D\" stroke-width=\"0.8\" opacity=\"0.94\"/>\n<text x=\"420.4\" y=\"57.5\" text-anchor=\"middle\" font-size=\"7.8\" font-weight=\"800\" fill=\"#15803D\">251,3 rad = 40 voltas!</text>\n<rect x=\"58.0\" y=\"192.0\" width=\"464.0\" height=\"104.0\" fill=\"#FAFBFD\" stroke=\"#E2E8F0\" stroke-width=\"1\"/>\n<line x1=\"58.0\" y1=\"192.0\" x2=\"58.0\" y2=\"296.0\" stroke=\"#E2E8F0\" stroke-width=\"0.9\"/>\n<line x1=\"174.0\" y1=\"192.0\" x2=\"174.0\" y2=\"296.0\" stroke=\"#E2E8F0\" stroke-width=\"0.9\"/>\n<line x1=\"290.0\" y1=\"192.0\" x2=\"290.0\" y2=\"296.0\" stroke=\"#E2E8F0\" stroke-width=\"0.9\"/>\n<line x1=\"406.0\" y1=\"192.0\" x2=\"406.0\" y2=\"296.0\" stroke=\"#E2E8F0\" stroke-width=\"0.9\"/>\n<line x1=\"522.0\" y1=\"192.0\" x2=\"522.0\" y2=\"296.0\" stroke=\"#E2E8F0\" stroke-width=\"0.9\"/>\n<line x1=\"58.0\" y1=\"296.0\" x2=\"522.0\" y2=\"296.0\" stroke=\"#E2E8F0\" stroke-width=\"0.9\"/>\n<text x=\"53.0\" y=\"299.0\" text-anchor=\"end\" font-size=\"8.3\" font-weight=\"500\" fill=\"#64748B\" font-family='ui-monospace,SFMono-Regular,Menlo,Consolas,monospace'>0</text>\n<line x1=\"58.0\" y1=\"249.3\" x2=\"522.0\" y2=\"249.3\" stroke=\"#E2E8F0\" stroke-width=\"0.9\"/>\n<text x=\"53.0\" y=\"252.3\" text-anchor=\"end\" font-size=\"8.3\" font-weight=\"500\" fill=\"#64748B\" font-family='ui-monospace,SFMono-Regular,Menlo,Consolas,monospace'>62,8</text>\n<line x1=\"58.0\" y1=\"202.6\" x2=\"522.0\" y2=\"202.6\" stroke=\"#E2E8F0\" stroke-width=\"0.9\"/>\n<text x=\"53.0\" y=\"205.6\" text-anchor=\"end\" font-size=\"8.3\" font-weight=\"500\" fill=\"#64748B\" font-family='ui-monospace,SFMono-Regular,Menlo,Consolas,monospace'>125,7</text>\n<line x1=\"58.0\" y1=\"296.0\" x2=\"522.0\" y2=\"296.0\" stroke=\"#334155\" stroke-width=\"1.35\"/>\n<line x1=\"58.0\" y1=\"192.0\" x2=\"58.0\" y2=\"296.0\" stroke=\"#334155\" stroke-width=\"1.35\"/>\n<text x=\"58.0\" y=\"186.5\" text-anchor=\"start\" font-size=\"9.9\" font-weight=\"800\" fill=\"#B45309\">ω(t) = αt = 31,42·t  [reta com inclinação α]</text>\n<text x=\"522.0\" y=\"186.5\" text-anchor=\"end\" font-size=\"8.2\" font-weight=\"600\" fill=\"#64748B\">rad/s</text>\n<path d=\"M58.0,296.0 L522.0,202.6 L522.0,296.0 Z\" fill=\"rgba(217,119,6,0.16)\"/>\n<line x1=\"58.0\" y1=\"296.0\" x2=\"522.0\" y2=\"202.6\" stroke=\"#D97706\" stroke-width=\"2.7\"/>\n<circle cx=\"522.0\" cy=\"202.6\" r=\"3.8\" fill=\"#15803D\" stroke=\"#FFF\" stroke-width=\"1.2\"/>\n<text x=\"359.6\" y=\"269.3\" text-anchor=\"middle\" font-size=\"8.4\" font-weight=\"800\" fill=\"#B45309\">Área = 251,3 rad (40 voltas)</text>\n<rect x=\"58.0\" y=\"320.0\" width=\"464.0\" height=\"90.0\" fill=\"#FAFBFD\" stroke=\"#E2E8F0\" stroke-width=\"1\"/>\n<line x1=\"58.0\" y1=\"320.0\" x2=\"58.0\" y2=\"410.0\" stroke=\"#E2E8F0\" stroke-width=\"0.9\"/>\n<text x=\"58.0\" y=\"421.5\" text-anchor=\"middle\" font-size=\"8.4\" font-weight=\"500\" fill=\"#64748B\" font-family='ui-monospace,SFMono-Regular,Menlo,Consolas,monospace'>0</text>\n<line x1=\"174.0\" y1=\"320.0\" x2=\"174.0\" y2=\"410.0\" stroke=\"#E2E8F0\" stroke-width=\"0.9\"/>\n<text x=\"174.0\" y=\"421.5\" text-anchor=\"middle\" font-size=\"8.4\" font-weight=\"500\" fill=\"#64748B\" font-family='ui-monospace,SFMono-Regular,Menlo,Consolas,monospace'>1</text>\n<line x1=\"290.0\" y1=\"320.0\" x2=\"290.0\" y2=\"410.0\" stroke=\"#E2E8F0\" stroke-width=\"0.9\"/>\n<text x=\"290.0\" y=\"421.5\" text-anchor=\"middle\" font-size=\"8.4\" font-weight=\"500\" fill=\"#64748B\" font-family='ui-monospace,SFMono-Regular,Menlo,Consolas,monospace'>2</text>\n<line x1=\"406.0\" y1=\"320.0\" x2=\"406.0\" y2=\"410.0\" stroke=\"#E2E8F0\" stroke-width=\"0.9\"/>\n<text x=\"406.0\" y=\"421.5\" text-anchor=\"middle\" font-size=\"8.4\" font-weight=\"500\" fill=\"#64748B\" font-family='ui-monospace,SFMono-Regular,Menlo,Consolas,monospace'>3</text>\n<line x1=\"522.0\" y1=\"320.0\" x2=\"522.0\" y2=\"410.0\" stroke=\"#E2E8F0\" stroke-width=\"0.9\"/>\n<text x=\"522.0\" y=\"421.5\" text-anchor=\"middle\" font-size=\"8.4\" font-weight=\"500\" fill=\"#64748B\" font-family='ui-monospace,SFMono-Regular,Menlo,Consolas,monospace'>4</text>\n<line x1=\"58.0\" y1=\"410.0\" x2=\"522.0\" y2=\"410.0\" stroke=\"#E2E8F0\" stroke-width=\"0.9\"/>\n<text x=\"53.0\" y=\"413.0\" text-anchor=\"end\" font-size=\"8.3\" font-weight=\"500\" fill=\"#64748B\" font-family='ui-monospace,SFMono-Regular,Menlo,Consolas,monospace'>0</text>\n<line x1=\"58.0\" y1=\"374.7\" x2=\"522.0\" y2=\"374.7\" stroke=\"#E2E8F0\" stroke-width=\"0.9\"/>\n<text x=\"53.0\" y=\"377.7\" text-anchor=\"end\" font-size=\"8.3\" font-weight=\"500\" fill=\"#64748B\" font-family='ui-monospace,SFMono-Regular,Menlo,Consolas,monospace'>15,7</text>\n<line x1=\"58.0\" y1=\"339.4\" x2=\"522.0\" y2=\"339.4\" stroke=\"#E2E8F0\" stroke-width=\"0.9\"/>\n<text x=\"53.0\" y=\"342.4\" text-anchor=\"end\" font-size=\"8.3\" font-weight=\"500\" fill=\"#64748B\" font-family='ui-monospace,SFMono-Regular,Menlo,Consolas,monospace'>31,4</text>\n<line x1=\"58.0\" y1=\"410.0\" x2=\"522.0\" y2=\"410.0\" stroke=\"#334155\" stroke-width=\"1.35\"/>\n<line x1=\"58.0\" y1=\"320.0\" x2=\"58.0\" y2=\"410.0\" stroke=\"#334155\" stroke-width=\"1.35\"/>\n<text x=\"58.0\" y=\"314.5\" text-anchor=\"start\" font-size=\"9.9\" font-weight=\"800\" fill=\"#15803D\">α(t) = 31,42 rad/s²  [constante!]</text>\n<text x=\"522.0\" y=\"314.5\" text-anchor=\"end\" font-size=\"8.2\" font-weight=\"600\" fill=\"#64748B\">rad/s²</text>\n<text x=\"290.0\" y=\"433.0\" text-anchor=\"middle\" font-size=\"9.0\" font-weight=\"700\" fill=\"#334155\">Tempo t (s)</text>\n<path d=\"M58.0,410.0 L58.0,339.3 L522.0,339.3 L522.0,410.0 Z\" fill=\"rgba(21,128,61,0.16)\"/>\n<line x1=\"58.0\" y1=\"339.3\" x2=\"522.0\" y2=\"339.3\" stroke=\"#15803D\" stroke-width=\"2.7\"/>\n<text x=\"290.0\" y=\"374.0\" text-anchor=\"middle\" font-size=\"8.3\" font-weight=\"800\" fill=\"#15803D\">Área = Δω = 125,7 rad/s</text>\n<rect x=\"542.0\" y=\"60.0\" width=\"198.0\" height=\"218.0\" rx=\"9\" fill=\"#F8FAFC\" stroke=\"#FED7AA\" stroke-width=\"1.35\"/>\n<text x=\"641.0\" y=\"78.0\" text-anchor=\"middle\" font-size=\"9.5\" font-weight=\"800\" fill=\"#9A3412\">CÁLCULO DO EXEMPLO</text>\n<text x=\"641.0\" y=\"94.0\" text-anchor=\"middle\" font-size=\"8.4\" font-weight=\"780\" fill=\"#9A3412\" font-family='ui-monospace,SFMono-Regular,Menlo,Consolas,monospace'>ω<tspan baseline-shift=\"sub\" font-size=\"72%\">f</tspan> = 1200·π/30 = 125,7</text>\n<text x=\"641.0\" y=\"108.5\" text-anchor=\"middle\" font-size=\"8.4\" font-weight=\"800\" fill=\"#B45309\" font-family='ui-monospace,SFMono-Regular,Menlo,Consolas,monospace'>α = (125,7 − 0) / 4</text>\n<text x=\"641.0\" y=\"123.0\" text-anchor=\"middle\" font-size=\"8.4\" font-weight=\"800\" fill=\"#B45309\" font-family='ui-monospace,SFMono-Regular,Menlo,Consolas,monospace'>= 31,42 rad/s²</text>\n<text x=\"641.0\" y=\"137.5\" text-anchor=\"middle\" font-size=\"8.4\" font-weight=\"800\" fill=\"#15803D\" font-family='ui-monospace,SFMono-Regular,Menlo,Consolas,monospace'>Δθ = ½(0 + 125,7)·4</text>\n<text x=\"641.0\" y=\"152.0\" text-anchor=\"middle\" font-size=\"8.4\" font-weight=\"800\" fill=\"#15803D\" font-family='ui-monospace,SFMono-Regular,Menlo,Consolas,monospace'>= 251,3 rad</text>\n<text x=\"641.0\" y=\"166.5\" text-anchor=\"middle\" font-size=\"8.4\" font-weight=\"800\" fill=\"#0369A1\" font-family='ui-monospace,SFMono-Regular,Menlo,Consolas,monospace'>Voltas = 251,3 / (2π)</text>\n<text x=\"641.0\" y=\"181.0\" text-anchor=\"middle\" font-size=\"8.4\" font-weight=\"800\" fill=\"#0369A1\" font-family='ui-monospace,SFMono-Regular,Menlo,Consolas,monospace'>= 40,0 voltas exatas!</text>\n<rect x=\"542.0\" y=\"296.0\" width=\"198.0\" height=\"114.0\" rx=\"9\" fill=\"#F0FDF4\" stroke=\"#15803D\" stroke-width=\"1.35\"/>\n<text x=\"641.0\" y=\"314.0\" text-anchor=\"middle\" font-size=\"9.5\" font-weight=\"800\" fill=\"#15803D\">ATALHO DE VOLTAS!</text>\n<text x=\"641.0\" y=\"330.0\" text-anchor=\"middle\" font-size=\"8.4\" font-weight=\"600\" fill=\"#1E293B\">Como Δθ = ½(ω₀+ω)·t,</text>\n<text x=\"641.0\" y=\"344.5\" text-anchor=\"middle\" font-size=\"8.4\" font-weight=\"600\" fill=\"#1E293B\">em RPM você pode achar N:</text>\n<text x=\"641.0\" y=\"359.0\" text-anchor=\"middle\" font-size=\"8.4\" font-weight=\"800\" fill=\"#15803D\" font-family='ui-monospace,SFMono-Regular,Menlo,Consolas,monospace'>N = ½(n₀ + n)·t(min)</text>\n<text x=\"641.0\" y=\"373.5\" text-anchor=\"middle\" font-size=\"8.4\" font-weight=\"800\" fill=\"#15803D\" font-family='ui-monospace,SFMono-Regular,Menlo,Consolas,monospace'>½(1200)·(4/60) = 40 ✓</text></svg>",
      "legendaSvg": "Gráficos sincronizados θ(t), ω(t) e α(t) de um motor arrancando de 0 a 1200 RPM (125,7 rad/s) em 4,0 s: α = 31,42 rad/s² e exatamente 40,0 voltas.",
      "deducao": {
        "titulo": "Dedução passo a passo: equações do MCUV a partir de α constante",
        "condicao": "Corpo rígido girando em torno de eixo fixo com α = cte.",
        "passos": [
          {
            "titulo": "1ª integração: velocidade angular",
            "eq": "$$\\int_{\\omega_0}^{\\omega} d\\omega = \\int_0^t \\alpha\\,dt \\implies \\omega(t) = \\omega_0 + \\alpha t$$",
            "explicacao": "A velocidade angular varia linearmente no tempo com inclinação $\\alpha$."
          },
          {
            "titulo": "2ª integração: deslocamento angular",
            "eq": "$$\\theta(t) = \\theta_0 + \\int_0^t (\\omega_0 + \\alpha t)\\,dt = \\theta_0 + \\omega_0 t + \\tfrac{1}{2}\\alpha t^2$$",
            "explicacao": "Área do trapézio sob a reta $\\omega\\text{–}t$."
          },
          {
            "titulo": "Torricelli angular (eliminando t)",
            "eq": "$$\\int_{\\omega_0}^{\\omega} \\omega\\,d\\omega = \\int_{\\theta_0}^{\\theta} \\alpha\\,d\\theta \\implies \\omega^2 = \\omega_0^2 + 2\\alpha\\Delta\\theta$$",
            "explicacao": "Ideal para frenagem em um dado número de voltas."
          },
          {
            "titulo": "Número de voltas no exemplo de 4,0 s",
            "eq": "$$N = \\frac{\\Delta\\theta}{2\\pi} = \\frac{0{,}5(125{,}7)(4)}{2\\pi} = \\frac{251{,}33}{6{,}283} = 40{,}0\\,\\text{voltas}$$",
            "explicacao": "Confere exatamente com o atalho $\\frac{1}{2}(1200)\\times \\frac{4}{60} = 40\\,\\text{voltas}$!"
          }
        ]
      },
      "exemploResolvido": {
        "enunciado": "<strong>(Parada de Serra Circular)</strong> Uma serra gira a $1800\\,\\text{RPM}$ ($188{,}5\\,\\text{rad/s}$) e para em exatamente $60\\,\\text{voltas}$ após desligar. Calcule $\\alpha$ e o tempo de parada $t$.",
        "solucao": "<ol style='margin-left:1.2rem;display:flex;flex-direction:column;gap:0.25rem;'><li><strong>Deslocamento em rad:</strong> $\\Delta\\theta = 60 \\times 2\\pi = 377{,}0\\,\\text{rad}$.</li><li><strong>Desaceleração angular:</strong> $0 = 188{,}5^2 + 2\\alpha(377{,}0) \\implies \\alpha = -\\frac{35\\,530}{754{,}0} = \\mathbf{-47{,}1\\,\\text{rad/s}^2}$.</li><li><strong>Tempo de parada:</strong> $t = \\frac{0 - 188{,}5}{-47{,}1} = \\mathbf{4{,}0\\,\\text{s}}$.</li></ol>",
        "verificacao": "Atalho em voltas: $N = \\frac{1}{2}(1800)\\times \\frac{4}{60} = \\mathbf{60{,}0\\,\\text{voltas}}$ ✓."
      },
      "simbolos": [
        {
          "simbolo": "$\\omega_0, \\omega$",
          "nome": "Velocidades angulares",
          "detalhe": "rad/s — inicial e final"
        },
        {
          "simbolo": "$\\alpha$",
          "nome": "Aceleração angular cte.",
          "detalhe": "rad/s² — sinal oposto a ω freia"
        },
        {
          "simbolo": "$\\Delta\\theta$",
          "nome": "Deslocamento angular",
          "detalhe": "rad — igual a 2π·N"
        },
        {
          "simbolo": "$N$",
          "nome": "Número de revoluções",
          "detalhe": "voltas — adimensional"
        }
      ],
      "aplicacoes": [
        {
          "titulo": "Sistemas de Frenagem de Máquinas-Ferramenta",
          "texto": "Normas de segurança (NR-12) exigem tempos máximos de parada de serras, tornos e prensas após acionar o botão de emergência — dimensionados via MCUV.",
          "metrica": "Tempo de parada de emergência e torque de frenagem mínimo necessário (ODS 8 e 9)."
        },
        {
          "titulo": "Volantes de Inércia e Armazenamento KERS",
          "texto": "Monitorar a desaceleração angular $\\alpha$ permite estimar as perdas por atrito nos mancais a vácuo durante longos períodos de armazenamento de energia.",
          "metrica": "Tempo de coast-down de horas indica eficiência mecânica > 95% (ODS 7)."
        }
      ],
      "historia": "O estudo sistemático da rotação de corpos rígidos foi inaugurado por <strong>Leonhard Euler</strong> (1750–1765), que separou o movimento geral em translação do centro de massa mais rotação pura descrita por $\\theta, \\omega, \\alpha$.",
      "errosComuns": [
        {
          "titulo": "Misturar RPM, voltas e radianos na mesma equação",
          "armadilha": "Usar $\\omega_0 = 1800$ e $\\Delta\\theta = 60$ em $\\omega^2 = \\omega_0^2 + 2\\alpha\\Delta\\theta$.",
          "exemploCorreto": "Converta ambos: $\\omega_0 = 188{,}5\\,\\text{rad/s}$ e $\\Delta\\theta = 377{,}0\\,\\text{rad}$, dando $\\alpha = \\mathbf{-47{,}1\\,\\text{rad/s}^2}$.",
          "comoEvitar": "Escreva a tabela SI $(\\omega_0, \\omega, \\alpha, \\Delta\\theta, t)$ antes de calcular."
        },
        {
          "titulo": "Achar que pontos internos do disco têm ω menor",
          "armadilha": "Dizer que o cubo da serra tem metade da RPM da borda.",
          "exemploCorreto": "No corpo rígido, $\\omega$ é <strong>igual em todo o disco</strong>; só $v = \\omega r$ cai pela metade!",
          "comoEvitar": "Separe sempre grandezas <em>angulares</em> (iguais no corpo) de <em>lineares</em> (crescem com $r$)."
        },
        {
          "titulo": "Perder o sinal negativo de α na frenagem",
          "armadilha": "Reportar $\\alpha = +47{,}1\\,\\text{rad/s}^2$ quando o eixo está parando.",
          "exemploCorreto": "Como $\\omega_0 > 0$ e cai para zero, $\\alpha = \\mathbf{-47{,}1\\,\\text{rad/s}^2}$.",
          "comoEvitar": "Cheque: $\\omega$ final $<$ $\\omega$ inicial $\\implies \\alpha < 0$."
        },
        {
          "titulo": "Esquecer o fator 2π ao passar de θ para voltas",
          "armadilha": "Responder 251 voltas para $\\Delta\\theta = 251{,}3\\,\\text{rad}$.",
          "exemploCorreto": "Divida por $2\\pi$: $251{,}3 / 6{,}283 = \\mathbf{40{,}0\\,\\text{voltas}}$.",
          "comoEvitar": "Sempre cheque com a unidade: <code>rad ÷ (rad/volta) = voltas</code>."
        }
      ]
    },
    {
      "id": "t2",
      "kicker": "Tópico 2 de 4 • Correias & Correntes",
      "tituloCurto": "Transmissão por Correia ou Corrente",
      "titulo": "Transmissão por Correia ou Corrente",
      "resumoExpandido": "Sem escorregamento, todos os pontos da correia (e das bordas das duas polias) compartilham a <strong>mesma velocidade tangencial $v$</strong> e aceleração tangencial $a_t$: logo <strong>$\\omega_1 r_1 = \\omega_2 r_2$</strong> e <strong>$\\alpha_1 r_1 = \\alpha_2 r_2$</strong> (mesmo sentido em correia aberta!).",
      "introducao": "<p>Correias em V, correias sincronizadoras (dentadas) e correntes de rolos transmitem potência entre eixos paralelos distantes. Como o elemento flexível é inextensível e não patina, a velocidade de qualquer ponto da correia obriga as bordas das duas polias a se moverem juntas.</p>\n<figure class=\"sm-figura-inline\">\n  <svg viewBox=\"0 0 720 224\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"Duas polias conectadas por correia plana sem escorregamento\" font-family='-apple-system,BlinkMacSystemFont,Segoe UI,Roboto,Helvetica,Arial,sans-serif'><rect x=\"1\" y=\"1\" width=\"718\" height=\"222\" rx=\"12\" fill=\"#FFFFFF\" stroke=\"#FED7AA\" stroke-width=\"1.5\"/>\n<text x=\"360.0\" y=\"21.0\" text-anchor=\"middle\" font-size=\"11.0\" font-weight=\"800\" fill=\"#9A3412\">Transmissão por Correia/Corrente:  v₁ = v₂  (Mesmo Sentido de Rotação!)</text>\n<line x1=\"152.0\" y1=\"84.0\" x2=\"434.0\" y2=\"52.0\" stroke=\"#1E293B\" stroke-width=\"4.0\"/>\n<line x1=\"152.0\" y1=\"152.0\" x2=\"434.0\" y2=\"184.0\" stroke=\"#1E293B\" stroke-width=\"4.0\"/>\n<circle cx=\"152.0\" cy=\"118.0\" r=\"34.0\" fill=\"#FFF7ED\" stroke=\"#9A3412\" stroke-width=\"2.6\"/>\n<circle cx=\"152.0\" cy=\"118.0\" r=\"5.0\" fill=\"#334155\"/>\n<circle cx=\"434.0\" cy=\"118.0\" r=\"66.0\" fill=\"#F0F9FF\" stroke=\"#0369A1\" stroke-width=\"2.6\"/>\n<circle cx=\"434.0\" cy=\"118.0\" r=\"5.0\" fill=\"#334155\"/>\n<path d=\"M131.3,110.5 L132.2,108.4 L133.3,106.5 L134.5,104.6 L136.0,102.9 L137.6,101.4 L139.4,100.0 L141.3,98.8 L143.3,97.8 L145.4,97.0 L147.6,96.5 L149.8,96.1 L152.0,96.0 L154.2,96.1 L156.4,96.5 L158.6,97.0 L160.7,97.8 L162.7,98.8 L164.6,100.0 L166.4,101.4 L168.0,102.9 L169.5,104.6 L170.7,106.5 L171.8,108.4\" fill=\"none\" stroke=\"#9A3412\" stroke-width=\"2.0\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<polygon points=\"172.7,110.5 167.7,106.6 173.3,104.2\" fill=\"#9A3412\"/>\n<path d=\"M386.9,96.0 L389.2,91.7 L391.8,87.6 L394.9,83.7 L398.3,80.2 L402.0,77.0 L406.1,74.1 L410.3,71.7 L414.8,69.7 L419.4,68.1 L424.2,66.9 L429.1,66.2 L434.0,66.0 L438.9,66.2 L443.8,66.9 L448.6,68.1 L453.2,69.7 L457.7,71.7 L461.9,74.1 L466.0,77.0 L469.7,80.2 L473.1,83.7 L476.2,87.6 L478.8,91.7\" fill=\"none\" stroke=\"#0369A1\" stroke-width=\"2.0\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<polygon points=\"481.1,96.0 475.9,92.6 481.2,89.7\" fill=\"#0369A1\"/>\n<text x=\"152.0\" y=\"136.0\" text-anchor=\"middle\" font-size=\"8.4\" font-weight=\"800\" fill=\"#9A3412\">ω₁, r₁</text>\n<text x=\"434.0\" y=\"140.0\" text-anchor=\"middle\" font-size=\"8.4\" font-weight=\"800\" fill=\"#0369A1\">ω₂, r₂ = 2·r₁</text>\n<line x1=\"248.0\" y1=\"70.0\" x2=\"319.6\" y2=\"70.0\" stroke=\"#15803D\" stroke-width=\"2.5\"/>\n<polygon points=\"326.0,70.0 318.5,73.9 318.5,66.1\" fill=\"#15803D\"/>\n<rect x=\"231.0\" y=\"47.2\" width=\"112.0\" height=\"13.0\" rx=\"3\" fill=\"#F0FDF4\" stroke=\"#15803D\" stroke-width=\"0.8\" opacity=\"0.94\"/>\n<text x=\"287.0\" y=\"57.0\" text-anchor=\"middle\" font-size=\"8.0\" font-weight=\"800\" fill=\"#15803D\">v<tspan baseline-shift=\"sub\" font-size=\"72%\">correia</tspan> = ω₁r₁ = ω₂r₂</text>\n<text x=\"293.0\" y=\"198.0\" text-anchor=\"middle\" font-size=\"8.3\" font-weight=\"800\" fill=\"#9A3412\">Polia maior gira 2× MAIS DEVAGAR (ω₂ = ½ω₁)  —  Redutor de Velocidade / Multiplicador de Torque!</text>\n<rect x=\"536.0\" y=\"48.0\" width=\"162.0\" height=\"132.0\" rx=\"9\" fill=\"#F8FAFC\" stroke=\"#FED7AA\" stroke-width=\"1.35\"/>\n<text x=\"617.0\" y=\"66.0\" text-anchor=\"middle\" font-size=\"9.5\" font-weight=\"800\" fill=\"#9A3412\">RELAÇÃO GERAL</text>\n<text x=\"617.0\" y=\"82.0\" text-anchor=\"middle\" font-size=\"8.4\" font-weight=\"800\" fill=\"#9A3412\" font-family='ui-monospace,SFMono-Regular,Menlo,Consolas,monospace'>ω₁ · r₁ = ω₂ · r₂</text>\n<text x=\"617.0\" y=\"96.5\" text-anchor=\"middle\" font-size=\"8.4\" font-weight=\"800\" fill=\"#B45309\" font-family='ui-monospace,SFMono-Regular,Menlo,Consolas,monospace'>α₁ · r₁ = α₂ · r₂</text>\n<text x=\"617.0\" y=\"111.0\" text-anchor=\"middle\" font-size=\"8.4\" font-weight=\"800\" fill=\"#15803D\" font-family='ui-monospace,SFMono-Regular,Menlo,Consolas,monospace'>n₁ · D₁ = n₂ · D₂</text>\n<text x=\"617.0\" y=\"125.5\" text-anchor=\"middle\" font-size=\"8.4\" font-weight=\"800\" fill=\"#0369A1\">Sentido: IGUAL</text></svg>\n  <figcaption><strong>Vínculo da correia:</strong> a polia menor (motora) precisa dar 2 voltas para cada 1 volta da polia maior ($r_2 = 2r_1$), operando como <em>redutor de velocidade</em> e <em>multiplicador de torque</em>.</figcaption>\n</figure>\n<div class=\"sm-tabela-wrap\">\n  <table class=\"sm-tabela\">\n    <thead>\n      <tr><th>Tipo de Transmissão</th><th>Escorregamento?</th><th>Eficiência η</th><th>Uso Típico</th></tr>\n    </thead>\n    <tbody>\n      <tr><td><strong>Correia plana / em V</strong></td><td><span class=\"sm-badge-regime mru\">Leve (1–2%)</span></td><td class=\"num\">93–98%</td><td>Compressores, ventiladores, motores</td></tr>\n      <tr><td><strong>Correia dentada (sincrona)</strong></td><td><span class=\"sm-badge-regime ac\">Não</span></td><td class=\"num\">97–99%</td><td>Comando de válvulas, impressoras 3D</td></tr>\n      <tr><td><strong>Corrente de rolos</strong></td><td><span class=\"sm-badge-regime ac\">Não</span></td><td class=\"num\">96–98%</td><td>Bicicletas, motos, esteiras pesadas</td></tr>\n    </tbody>\n  </table>\n</div>\n<div class=\"sm-discussao\">\n  <strong class=\"sm-disc-tit\">Discussão de Engenharia • Redução de Velocidade = Multiplicação de Torque</strong>\n  Numa transmissão ideal sem perdas, a potência $P = \\tau\\cdot\\omega$ é conservada: $\\tau_1 \\omega_1 = \\tau_2 \\omega_2$. Logo, se a polia movida gira 4× mais devagar ($i = 4:1$), seu torque útil é <strong>4× maior</strong>! É assim que bicicletas sobem ladeiras e motores pequenos levantam cargas pesadas.\n</div>",
      "ponteMatematica": [
        "<strong>Igualdade na borda:</strong> $v_1 = v_2 \\implies \\omega_1 r_1 = \\omega_2 r_2$ (vale também com $D$ ou RPM: $n_1 D_1 = n_2 D_2$!).",
        "<strong>Acelerações tangenciais:</strong> $a_{t1} = a_{t2} \\implies \\alpha_1 r_1 = \\alpha_2 r_2$.",
        "<strong>Acelerações centrípetas NÃO são iguais:</strong> como $a_c = v^2/r$, a polia <em>menor</em> tem $a_c$ <strong>maior</strong>!",
        "<strong>Razão de transmissão:</strong> $i = \\frac{\\omega_1}{\\omega_2} = \\frac{r_2}{r_1} = \\frac{D_2}{D_1}$."
      ],
      "svg": "<svg viewBox=\"0 0 760 434\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"Relação inversa entre velocidade angular e raio em uma transmissão por correia\" font-family='-apple-system,BlinkMacSystemFont,Segoe UI,Roboto,Helvetica,Arial,sans-serif'><rect x=\"1\" y=\"1\" width=\"758\" height=\"432\" rx=\"12\" fill=\"#FFFFFF\" stroke=\"#FED7AA\" stroke-width=\"1.5\"/>\n<text x=\"380.0\" y=\"23.0\" text-anchor=\"middle\" font-size=\"12.6\" font-weight=\"800\" fill=\"#9A3412\">Razão de Transmissão em Correias — r₁ = 0,10 m, ω₁ = 120 rad/s (v = 12 m/s)</text>\n<rect x=\"62.0\" y=\"62.0\" width=\"462.0\" height=\"232.0\" fill=\"#FAFBFD\" stroke=\"#E2E8F0\" stroke-width=\"1\"/>\n<line x1=\"62.0\" y1=\"62.0\" x2=\"62.0\" y2=\"294.0\" stroke=\"#E2E8F0\" stroke-width=\"0.9\"/>\n<text x=\"62.0\" y=\"305.5\" text-anchor=\"middle\" font-size=\"8.4\" font-weight=\"500\" fill=\"#64748B\" font-family='ui-monospace,SFMono-Regular,Menlo,Consolas,monospace'>0,1</text>\n<line x1=\"119.8\" y1=\"62.0\" x2=\"119.8\" y2=\"294.0\" stroke=\"#E2E8F0\" stroke-width=\"0.9\"/>\n<text x=\"119.8\" y=\"305.5\" text-anchor=\"middle\" font-size=\"8.4\" font-weight=\"500\" fill=\"#64748B\" font-family='ui-monospace,SFMono-Regular,Menlo,Consolas,monospace'>0,1</text>\n<line x1=\"235.3\" y1=\"62.0\" x2=\"235.3\" y2=\"294.0\" stroke=\"#E2E8F0\" stroke-width=\"0.9\"/>\n<text x=\"235.3\" y=\"305.5\" text-anchor=\"middle\" font-size=\"8.4\" font-weight=\"500\" fill=\"#64748B\" font-family='ui-monospace,SFMono-Regular,Menlo,Consolas,monospace'>0,2</text>\n<line x1=\"350.8\" y1=\"62.0\" x2=\"350.8\" y2=\"294.0\" stroke=\"#E2E8F0\" stroke-width=\"0.9\"/>\n<text x=\"350.8\" y=\"305.5\" text-anchor=\"middle\" font-size=\"8.4\" font-weight=\"500\" fill=\"#64748B\" font-family='ui-monospace,SFMono-Regular,Menlo,Consolas,monospace'>0,3</text>\n<line x1=\"466.2\" y1=\"62.0\" x2=\"466.2\" y2=\"294.0\" stroke=\"#E2E8F0\" stroke-width=\"0.9\"/>\n<text x=\"466.2\" y=\"305.5\" text-anchor=\"middle\" font-size=\"8.4\" font-weight=\"500\" fill=\"#64748B\" font-family='ui-monospace,SFMono-Regular,Menlo,Consolas,monospace'>0,4</text>\n<line x1=\"62.0\" y1=\"294.0\" x2=\"524.0\" y2=\"294.0\" stroke=\"#E2E8F0\" stroke-width=\"0.9\"/>\n<text x=\"57.0\" y=\"297.0\" text-anchor=\"end\" font-size=\"8.3\" font-weight=\"500\" fill=\"#64748B\" font-family='ui-monospace,SFMono-Regular,Menlo,Consolas,monospace'>0</text>\n<line x1=\"62.0\" y1=\"240.5\" x2=\"524.0\" y2=\"240.5\" stroke=\"#E2E8F0\" stroke-width=\"0.9\"/>\n<text x=\"57.0\" y=\"243.5\" text-anchor=\"end\" font-size=\"8.3\" font-weight=\"500\" fill=\"#64748B\" font-family='ui-monospace,SFMono-Regular,Menlo,Consolas,monospace'>60</text>\n<line x1=\"62.0\" y1=\"186.9\" x2=\"524.0\" y2=\"186.9\" stroke=\"#E2E8F0\" stroke-width=\"0.9\"/>\n<text x=\"57.0\" y=\"189.9\" text-anchor=\"end\" font-size=\"8.3\" font-weight=\"500\" fill=\"#64748B\" font-family='ui-monospace,SFMono-Regular,Menlo,Consolas,monospace'>120</text>\n<line x1=\"62.0\" y1=\"133.4\" x2=\"524.0\" y2=\"133.4\" stroke=\"#E2E8F0\" stroke-width=\"0.9\"/>\n<text x=\"57.0\" y=\"136.4\" text-anchor=\"end\" font-size=\"8.3\" font-weight=\"500\" fill=\"#64748B\" font-family='ui-monospace,SFMono-Regular,Menlo,Consolas,monospace'>180</text>\n<line x1=\"62.0\" y1=\"79.8\" x2=\"524.0\" y2=\"79.8\" stroke=\"#E2E8F0\" stroke-width=\"0.9\"/>\n<text x=\"57.0\" y=\"82.8\" text-anchor=\"end\" font-size=\"8.3\" font-weight=\"500\" fill=\"#64748B\" font-family='ui-monospace,SFMono-Regular,Menlo,Consolas,monospace'>240</text>\n<line x1=\"62.0\" y1=\"294.0\" x2=\"524.0\" y2=\"294.0\" stroke=\"#334155\" stroke-width=\"1.35\"/>\n<line x1=\"62.0\" y1=\"62.0\" x2=\"62.0\" y2=\"294.0\" stroke=\"#334155\" stroke-width=\"1.35\"/>\n<text x=\"62.0\" y=\"56.5\" text-anchor=\"start\" font-size=\"9.9\" font-weight=\"800\" fill=\"#9A3412\">Velocidade da polia movida ω₂ = v / r₂ = 12 / r₂</text>\n<text x=\"524.0\" y=\"56.5\" text-anchor=\"end\" font-size=\"8.2\" font-weight=\"600\" fill=\"#64748B\">rad/s</text>\n<text x=\"293.0\" y=\"317.0\" text-anchor=\"middle\" font-size=\"9.0\" font-weight=\"700\" fill=\"#334155\">Raio da polia movida r₂ (m)</text>\n<path d=\"M62.0,79.8 L65.8,93.2 L69.7,105.0 L73.5,115.5 L77.4,124.9 L81.2,133.4 L85.1,141.0 L88.9,148.0 L92.8,154.3 L96.7,160.2 L100.5,165.5 L104.3,170.4 L108.2,175.0 L112.1,179.3 L115.9,183.2 L119.8,186.9 L123.6,190.4 L127.5,193.6 L131.3,196.7 L135.1,199.5 L139.0,202.2 L142.9,204.8 L146.7,207.2 L150.6,209.5 L154.4,211.6 L158.2,213.7 L162.1,215.7 L165.9,217.5 L169.8,219.3 L173.6,221.0 L177.5,222.6 L181.3,224.2 L185.2,225.7 L189.1,227.1 L192.9,228.4 L196.8,229.8 L200.6,231.0 L204.5,232.2 L208.3,233.4 L212.2,234.5 L216.0,235.6 L219.9,236.6 L223.7,237.6 L227.6,238.6 L231.4,239.6 L235.3,240.5 L239.1,241.3 L242.9,242.2 L246.8,243.0 L250.7,243.8 L254.5,244.6 L258.4,245.3 L262.2,246.1 L266.1,246.8 L269.9,247.4 L273.8,248.1 L277.6,248.8 L281.4,249.4 L285.3,250.0 L289.2,250.6 L293.0,251.2 L296.9,251.7 L300.7,252.3 L304.6,252.8 L308.4,253.3 L312.2,253.8 L316.1,254.3 L319.9,254.8 L323.8,255.3 L327.7,255.8 L331.5,256.2 L335.4,256.6 L339.2,257.1 L343.0,257.5 L346.9,257.9 L350.8,258.3 L354.6,258.7 L358.4,259.1 L362.3,259.5 L366.1,259.8 L370.0,260.2 L373.8,260.5 L377.7,260.9 L381.6,261.2 L385.4,261.6 L389.2,261.9 L393.1,262.2 L397.0,262.5 L400.8,262.8 L404.7,263.1 L408.5,263.4 L412.3,263.7 L416.2,264.0 L420.0,264.3 L423.9,264.5 L427.8,264.8 L431.6,265.1 L435.4,265.3 L439.3,265.6 L443.1,265.8 L447.0,266.1 L450.9,266.3 L454.7,266.5 L458.6,266.8 L462.4,267.0 L466.2,267.2 L470.1,267.5 L474.0,267.7 L477.8,267.9 L481.6,268.1 L485.5,268.3 L489.4,268.5 L493.2,268.7 L497.1,268.9 L500.9,269.1 L504.8,269.3 L508.6,269.5 L512.5,269.7 L516.3,269.8 L520.1,270.0 L524.0,270.2\" fill=\"none\" stroke=\"#9A3412\" stroke-width=\"2.8\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<circle cx=\"62.0\" cy=\"79.8\" r=\"3.8\" fill=\"#B91C1C\" stroke=\"#FFF\" stroke-width=\"1.2\"/>\n<rect x=\"51.5\" y=\"56.0\" width=\"105.1\" height=\"13.0\" rx=\"3\" fill=\"#FFF\" stroke=\"#B91C1C\" stroke-width=\"0.8\" opacity=\"0.94\"/>\n<text x=\"104.0\" y=\"65.8\" text-anchor=\"middle\" font-size=\"7.8\" font-weight=\"800\" fill=\"#B91C1C\">2× mais rápida (i=0,5)</text>\n<circle cx=\"119.8\" cy=\"186.9\" r=\"3.8\" fill=\"#334155\" stroke=\"#FFF\" stroke-width=\"1.2\"/>\n<rect x=\"124.5\" y=\"163.1\" width=\"74.5\" height=\"13.0\" rx=\"3\" fill=\"#FFF\" stroke=\"#334155\" stroke-width=\"0.8\" opacity=\"0.94\"/>\n<text x=\"161.8\" y=\"172.9\" text-anchor=\"middle\" font-size=\"7.8\" font-weight=\"800\" fill=\"#334155\">1:1 (120 rad/s)</text>\n<circle cx=\"235.3\" cy=\"240.5\" r=\"3.8\" fill=\"#0369A1\" stroke=\"#FFF\" stroke-width=\"1.2\"/>\n<rect x=\"182.7\" y=\"216.7\" width=\"105.1\" height=\"13.0\" rx=\"3\" fill=\"#FFF\" stroke=\"#0369A1\" stroke-width=\"0.8\" opacity=\"0.94\"/>\n<text x=\"235.3\" y=\"226.5\" text-anchor=\"middle\" font-size=\"7.8\" font-weight=\"800\" fill=\"#0369A1\">Redutor 2:1 (60 rad/s)</text>\n<circle cx=\"466.2\" cy=\"267.2\" r=\"3.8\" fill=\"#15803D\" stroke=\"#FFF\" stroke-width=\"1.2\"/>\n<rect x=\"413.7\" y=\"243.4\" width=\"105.1\" height=\"13.0\" rx=\"3\" fill=\"#FFF\" stroke=\"#15803D\" stroke-width=\"0.8\" opacity=\"0.94\"/>\n<text x=\"466.2\" y=\"253.2\" text-anchor=\"middle\" font-size=\"7.8\" font-weight=\"800\" fill=\"#15803D\">Redutor 4:1 (30 rad/s)</text>\n<rect x=\"62.0\" y=\"336.0\" width=\"462.0\" height=\"76.0\" rx=\"9\" fill=\"#F0F9FF\" stroke=\"#0369A1\" stroke-width=\"1.2\"/>\n<text x=\"293.0\" y=\"358.0\" text-anchor=\"middle\" font-size=\"8.8\" font-weight=\"800\" fill=\"#0369A1\" font-family='ui-monospace,SFMono-Regular,Menlo,Consolas,monospace'>CONSERVAÇÃO DE POTÊNCIA IDEAL (η = 100%):  P = τ₁·ω₁ = τ₂·ω₂</text>\n<text x=\"293.0\" y=\"378.0\" text-anchor=\"middle\" font-size=\"8.2\" font-weight=\"700\" fill=\"#1E293B\">Redutor 4:1: divide a velocidade por 4, mas MULTIPLICA o torque útil por 4!</text>\n<text x=\"293.0\" y=\"396.0\" text-anchor=\"middle\" font-size=\"7.8\" font-weight=\"600\" fill=\"#64748B\">Em correias em V reais, há pequeno escorregamento (η ≈ 93–98%, ODS 12).</text>\n<rect x=\"544.0\" y=\"62.0\" width=\"196.0\" height=\"200.0\" rx=\"9\" fill=\"#F8FAFC\" stroke=\"#FED7AA\" stroke-width=\"1.35\"/>\n<text x=\"642.0\" y=\"80.0\" text-anchor=\"middle\" font-size=\"9.5\" font-weight=\"800\" fill=\"#9A3412\">RAZÃO DE TRANSMISSÃO i</text>\n<text x=\"642.0\" y=\"96.0\" text-anchor=\"middle\" font-size=\"8.4\" font-weight=\"800\" fill=\"#9A3412\" font-family='ui-monospace,SFMono-Regular,Menlo,Consolas,monospace'>i = ω<tspan baseline-shift=\"sub\" font-size=\"72%\">ent</tspan> / ω<tspan baseline-shift=\"sub\" font-size=\"72%\">saída</tspan></text>\n<text x=\"642.0\" y=\"110.5\" text-anchor=\"middle\" font-size=\"8.4\" font-weight=\"800\" fill=\"#B45309\" font-family='ui-monospace,SFMono-Regular,Menlo,Consolas,monospace'>= r<tspan baseline-shift=\"sub\" font-size=\"72%\">saída</tspan> / r<tspan baseline-shift=\"sub\" font-size=\"72%\">ent</tspan></text>\n<text x=\"642.0\" y=\"125.0\" text-anchor=\"middle\" font-size=\"8.4\" font-weight=\"800\" fill=\"#15803D\" font-family='ui-monospace,SFMono-Regular,Menlo,Consolas,monospace'>= D<tspan baseline-shift=\"sub\" font-size=\"72%\">saída</tspan> / D<tspan baseline-shift=\"sub\" font-size=\"72%\">ent</tspan></text>\n<text x=\"642.0\" y=\"139.5\" text-anchor=\"middle\" font-size=\"8.4\" font-weight=\"800\" fill=\"#0369A1\">i &gt; 1 → REDUTOR</text>\n<text x=\"642.0\" y=\"154.0\" text-anchor=\"middle\" font-size=\"8.4\" font-weight=\"600\" fill=\"#1E293B\">(↓ ω, ↑ torque!)</text>\n<text x=\"642.0\" y=\"168.5\" text-anchor=\"middle\" font-size=\"8.4\" font-weight=\"800\" fill=\"#B91C1C\">i &lt; 1 → MULTIPLICADOR</text>\n<text x=\"642.0\" y=\"183.0\" text-anchor=\"middle\" font-size=\"8.4\" font-weight=\"600\" fill=\"#1E293B\">(↑ ω, ↓ torque)</text>\n<rect x=\"544.0\" y=\"282.0\" width=\"196.0\" height=\"130.0\" rx=\"9\" fill=\"#FFFBEB\" stroke=\"#D97706\" stroke-width=\"1.35\"/>\n<text x=\"642.0\" y=\"300.0\" text-anchor=\"middle\" font-size=\"9.5\" font-weight=\"800\" fill=\"#B45309\">⚠ TROCA DE POLIAS</text>\n<text x=\"642.0\" y=\"316.0\" text-anchor=\"middle\" font-size=\"8.4\" font-weight=\"600\" fill=\"#1E293B\">Correia comum (aberta):</text>\n<text x=\"642.0\" y=\"330.5\" text-anchor=\"middle\" font-size=\"8.4\" font-weight=\"600\" fill=\"#1E293B\">mesmo sentido de giro.</text>\n<text x=\"642.0\" y=\"345.0\" text-anchor=\"middle\" font-size=\"8.4\" font-weight=\"800\" fill=\"#B45309\">Correia cruzada (em X):</text>\n<text x=\"642.0\" y=\"359.5\" text-anchor=\"middle\" font-size=\"8.4\" font-weight=\"600\" fill=\"#1E293B\">inverte o sentido de giro!</text>\n<text x=\"642.0\" y=\"374.0\" text-anchor=\"middle\" font-size=\"8.4\" font-weight=\"800\" fill=\"#15803D\">Mesma v em ambos os casos.</text></svg>",
      "legendaSvg": "Curva hiperbólica ω₂ = 12/r₂ para uma correia a 12 m/s (r₁ = 0,10 m, ω₁ = 120 rad/s), distinguindo zona multiplicadora (i < 1) e zona redutora (i > 1).",
      "deducao": {
        "titulo": "Dedução passo a passo: equações cinemáticas e de torque na correia",
        "condicao": "Correia inextensível sem escorregamento entre polias de raios r₁ e r₂.",
        "passos": [
          {
            "titulo": "Vínculo de velocidade tangencial",
            "eq": "$$v_{\\text{correia}} = \\omega_1 r_1 = \\omega_2 r_2 \\implies \\omega_2 = \\omega_1\\frac{r_1}{r_2}$$",
            "explicacao": "A razão de diâmetros funciona igualmente, pois o fator $2$ cancela nos dois lados."
          },
          {
            "titulo": "Derivação no tempo (vínculo de α)",
            "eq": "$$\\frac{dv}{dt} = \\alpha_1 r_1 = \\alpha_2 r_2 \\implies \\alpha_2 = \\alpha_1\\frac{r_1}{r_2}$$",
            "explicacao": "As posições angulares também obedecem $\\theta_1 r_1 = \\theta_2 r_2$."
          },
          {
            "titulo": "Comparação das acelerações centrípetas",
            "eq": "$$a_{c1} = \\frac{v^2}{r_1}, \\quad a_{c2} = \\frac{v^2}{r_2} \\implies \\frac{a_{c1}}{a_{c2}} = \\frac{r_2}{r_1}$$",
            "explicacao": "A polia menor sofre maior aceleração centrípeta porque curva a correia com raio mais fechado!"
          },
          {
            "titulo": "Ganho de torque ideal (P₁ = P₂)",
            "eq": "$$\\tau_1 \\omega_1 = \\tau_2 \\omega_2 \\implies \\tau_2 = \\tau_1\\frac{\\omega_1}{\\omega_2} = \\tau_1\\frac{r_2}{r_1} = i\\,\\tau_1$$",
            "explicacao": "A tensão útil da correia age no braço maior $r_2$, amplificando o torque."
          }
        ]
      },
      "exemploResolvido": {
        "enunciado": "<strong>(Compressor por Correia em V)</strong> Um motor ($n_1 = 1800\\,\\text{RPM}$) com polia $D_1 = 100\\,\\text{mm}$ aciona um compressor com polia $D_2 = 250\\,\\text{mm}$. Calcule: (a) a razão $i$, (b) $n_2$ e $\\omega_2$, e (c) a velocidade da correia $v$.",
        "solucao": "<ol style='margin-left:1.2rem;display:flex;flex-direction:column;gap:0.25rem;'><li><strong>Razão de transmissão:</strong> $i = \\frac{D_2}{D_1} = \\frac{250}{100} = \\mathbf{2{,}5:1}$ (redutor!).</li><li><strong>Rotação movida:</strong> $n_2 = \\frac{1800}{2{,}5} = \\mathbf{720\\,\\text{RPM}} \\implies \\omega_2 = 720\\cdot\\frac{\\pi}{30} = \\mathbf{75{,}4\\,\\text{rad/s}}$.</li><li><strong>Velocidade da correia:</strong> $v = \\omega_2 r_2 = 75{,}4 \\times 0{,}125 = \\mathbf{9{,}42\\,\\text{m/s}}$.</li></ol>",
        "verificacao": "Pela polia motora ($r_1 = 0{,}05\\,\\text{m}$, $\\omega_1 = 188{,}5\\,\\text{rad/s}$): $v = 188{,}5 \\times 0{,}05 = \\mathbf{9{,}42\\,\\text{m/s}}$ ✓."
      },
      "simbolos": [
        {
          "simbolo": "$i = r_2/r_1$",
          "nome": "Razão de transmissão",
          "detalhe": "adimensional — >1 reduz ω e amplia τ"
        },
        {
          "simbolo": "$v_{\\text{correia}}$",
          "nome": "Velocidade linear da correia",
          "detalhe": "m/s — igual em ambas as bordas"
        },
        {
          "simbolo": "$D_1, D_2$",
          "nome": "Diâmetros primitivos",
          "detalhe": "m ou mm (proporção igual!)"
        },
        {
          "simbolo": "$\\eta$",
          "nome": "Eficiência mecânica",
          "detalhe": "P<sub>saída</sub> / P<sub>entrada</sub> (≤ 1)"
        }
      ],
      "aplicacoes": [
        {
          "titulo": "Sistemas de Climatização (HVAC) e Bombas",
          "texto": "Transmissões por correia em V absorvem vibrações e protegem o motor servindo de “fusível mecânico” caso o rotor do ventilador trave.",
          "metrica": "Velocidade linear recomendada para correias em V: ≤ 30 m/s para evitar força centrífuga excessiva (ODS 9)."
        },
        {
          "titulo": "Sincronismo de Motores Automotivos",
          "texto": "A correia dentada mantém razão exata $2:1$ entre virabrequim ($D_1$) e comando de válvulas ($D_2$) — qualquer escorregamento faria válvulas colidirem com pistões!",
          "metrica": "Transmissão positiva (zero escorregamento) e troca preventiva programada."
        }
      ],
      "historia": "Transmissões por correias de couro foram o coração da Primeira Revolução Industrial (séculos XVIII–XIX), distribuindo a rotação de uma única máquina a vapor por todo o teto da fábrica até serem substituídas pelas correias trapezoidais em V e motores individuais.",
      "errosComuns": [
        {
          "titulo": "Igualar ω₁ = ω₂ em polias ligadas por correia",
          "armadilha": "Supor que a correia faz as duas polias darem o mesmo número de RPM.",
          "exemploCorreto": "A correia iguala a velocidade <strong>linear</strong> $v_1 = v_2$ ($\\omega_1 r_1 = \\omega_2 r_2$). Só há $\\omega_1 = \\omega_2$ no mesmo eixo (Tópico 4)!",
          "comoEvitar": "Pergunte: <em>estão no mesmo eixo ou ligadas pela borda?</em>"
        },
        {
          "titulo": "Inverter o sentido de giro em correia aberta",
          "armadilha": "Dizer que uma corrente de bicicleta faz a roda traseira girar ao contrário do pedal.",
          "exemploCorreto": "Correia aberta e corrente giram as duas polias no <strong>mesmo sentido</strong>!",
          "comoEvitar": "Só inverte em correia cruzada (em X) ou engrenagens externas."
        },
        {
          "titulo": "Achar que a<sub>c</sub> é igual nas duas polias",
          "armadilha": "Concluir que $a_{c1} = a_{c2}$ porque $v_1 = v_2$ e $a_{t1} = a_{t2}$.",
          "exemploCorreto": "Como $a_c = v^2/r$, a polia menor (menor $r$) tem $a_c$ <strong>maior</strong>!",
          "comoEvitar": "Substitua os números em $v^2/r_1$ e $v^2/r_2$."
        },
        {
          "titulo": "Misturar raio de uma polia com diâmetro da outra",
          "armadilha": "Escrever $n_1 r_1 = n_2 D_2$.",
          "exemploCorreto": "Use <em>ambos</em> como raio ou <em>ambos</em> como diâmetro (e na mesma unidade!).",
          "comoEvitar": "Padronize sempre a tabela de dados com $r_1, r_2$ em metros."
        }
      ]
    },
    {
      "id": "t3",
      "kicker": "Tópico 3 de 4 • Engrenagens",
      "tituloCurto": "Engrenagens Externas & Nº de Dentes",
      "titulo": "Engrenagens Externas & Nº de Dentes",
      "resumoExpandido": "No ponto de contato primitivo entre duas engrenagens externas, as velocidades tangenciais são iguais ($v_1 = v_2$), mas os <strong>sentidos de rotação se invertem</strong>! Como o passo dos dentes é igual, $r \\propto Z$: <strong>$\\omega_1 Z_1 = -\\omega_2 Z_2$</strong>.",
      "introducao": "<p>Engrenagens oferecem transmissão compacta, altíssima eficiência ($97\\text{–}99\\%$ por estágio) e escorregamento exatamente zero. Por isso, contar o <strong>número de dentes $Z$</strong> substitui medir o raio com paquímetro!</p>\n<figure class=\"sm-figura-inline\">\n  <svg viewBox=\"0 0 720 224\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"Duas engrenagens externas engrenadas invertendo o sentido de rotação\" font-family='-apple-system,BlinkMacSystemFont,Segoe UI,Roboto,Helvetica,Arial,sans-serif'><rect x=\"1\" y=\"1\" width=\"718\" height=\"222\" rx=\"12\" fill=\"#FFFFFF\" stroke=\"#FED7AA\" stroke-width=\"1.5\"/>\n<text x=\"360.0\" y=\"21.0\" text-anchor=\"middle\" font-size=\"11.0\" font-weight=\"800\" fill=\"#9A3412\">Engrenagens Externas:  v₁ = v₂  e  Sentidos de Rotação OPOSTOS!</text>\n<path d=\"M238.0,120.0 L225.7,129.6 L231.6,144.0 L216.2,146.2 L214.0,161.6 L199.6,155.7 L190.0,168.0 L180.4,155.7 L166.0,161.6 L163.8,146.2 L148.4,144.0 L154.3,129.6 L142.0,120.0 L154.3,110.4 L148.4,96.0 L163.8,93.8 L166.0,78.4 L180.4,84.3 L190.0,72.0 L199.6,84.3 L214.0,78.4 L216.2,93.8 L231.6,96.0 L225.7,110.4 Z\" fill=\"#FFF7ED\" stroke=\"#9A3412\" stroke-width=\"1.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<circle cx=\"190.0\" cy=\"120.0\" r=\"42.0\" fill=\"none\" stroke=\"#9A3412\" stroke-width=\"1.0\" stroke-dasharray=\"3,2\"/>\n<circle cx=\"190.0\" cy=\"120.0\" r=\"6.0\" fill=\"#334155\"/>\n<path d=\"M382.0,120.0 L370.2,130.5 L378.2,144.1 L363.7,150.4 L367.1,165.8 L351.4,167.4 L349.8,183.1 L334.4,179.7 L328.1,194.2 L314.5,186.2 L304.0,198.0 L293.5,186.2 L279.9,194.2 L273.6,179.7 L258.2,183.1 L256.6,167.4 L240.9,165.8 L244.3,150.4 L229.8,144.1 L237.8,130.5 L226.0,120.0 L237.8,109.5 L229.8,95.9 L244.3,89.6 L240.9,74.2 L256.6,72.6 L258.2,56.9 L273.6,60.3 L279.9,45.8 L293.5,53.8 L304.0,42.0 L314.5,53.8 L328.1,45.8 L334.4,60.3 L349.8,56.9 L351.4,72.6 L367.1,74.2 L363.7,89.6 L378.2,95.9 L370.2,109.5 Z\" fill=\"#F0F9FF\" stroke=\"#0369A1\" stroke-width=\"1.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<circle cx=\"304.0\" cy=\"120.0\" r=\"72.0\" fill=\"none\" stroke=\"#0369A1\" stroke-width=\"1.0\" stroke-dasharray=\"3,2\"/>\n<circle cx=\"304.0\" cy=\"120.0\" r=\"6.0\" fill=\"#334155\"/>\n<path d=\"M210.8,108.0 L209.5,105.9 L207.9,104.0 L206.2,102.3 L204.3,100.7 L202.3,99.4 L200.1,98.2 L197.9,97.3 L195.5,96.6 L193.1,96.2 L190.7,96.0 L188.3,96.1 L185.8,96.4 L183.5,96.9 L181.1,97.7 L178.9,98.7 L176.8,99.9 L174.8,101.4 L173.0,103.0 L171.4,104.8 L169.9,106.8 L168.7,108.9 L167.7,111.1 L166.9,113.5\" fill=\"none\" stroke=\"#9A3412\" stroke-width=\"2.1\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<polygon points=\"166.4,115.8 164.6,109.8 170.5,111.1\" fill=\"#9A3412\"/>\n<path d=\"M265.9,98.0 L268.3,94.2 L271.1,90.7 L274.3,87.6 L277.7,84.7 L281.4,82.2 L285.4,80.1 L289.6,78.4 L293.9,77.2 L298.3,76.4 L302.7,76.0 L307.2,76.1 L311.6,76.7 L316.0,77.7 L320.2,79.1 L324.3,81.0 L328.2,83.2 L331.8,85.9 L335.1,88.9 L338.1,92.2 L340.8,95.8 L343.0,99.7 L344.9,103.8 L346.3,108.0\" fill=\"none\" stroke=\"#0369A1\" stroke-width=\"2.1\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<polygon points=\"347.3,112.4 343.2,107.7 349.1,106.3\" fill=\"#0369A1\"/>\n<circle cx=\"232.0\" cy=\"120.0\" r=\"4.5\" fill=\"#B91C1C\"/>\n<text x=\"190.0\" y=\"138.0\" text-anchor=\"middle\" font-size=\"8.0\" font-weight=\"800\" fill=\"#9A3412\">Z₁ = 12</text>\n<text x=\"304.0\" y=\"142.0\" text-anchor=\"middle\" font-size=\"8.0\" font-weight=\"800\" fill=\"#0369A1\">Z₂ = 20</text>\n<rect x=\"196.1\" y=\"84.2\" width=\"71.7\" height=\"13.0\" rx=\"3\" fill=\"#FEF2F2\" stroke=\"#B91C1C\" stroke-width=\"0.8\" opacity=\"0.94\"/>\n<text x=\"232.0\" y=\"94.0\" text-anchor=\"middle\" font-size=\"8.0\" font-weight=\"800\" fill=\"#B91C1C\">contato: v₁=v₂</text>\n<text x=\"245.0\" y=\"206.0\" text-anchor=\"middle\" font-size=\"8.0\" font-weight=\"800\" fill=\"#9A3412\">No ponto primitivo, os dentes empurram sem deslizar ⇒ ω₁·Z₁ = ω₂·Z₂ (sinais opostos!)</text>\n<rect x=\"426.0\" y=\"42.0\" width=\"270.0\" height=\"160.0\" rx=\"9\" fill=\"#F8FAFC\" stroke=\"#FED7AA\" stroke-width=\"1.35\"/>\n<text x=\"561.0\" y=\"60.0\" text-anchor=\"middle\" font-size=\"9.5\" font-weight=\"800\" fill=\"#9A3412\">LEI DAS ENGRENAGENS EXTERNAS</text>\n<text x=\"561.0\" y=\"76.0\" text-anchor=\"middle\" font-size=\"8.4\" font-weight=\"800\" fill=\"#9A3412\" font-family='ui-monospace,SFMono-Regular,Menlo,Consolas,monospace'>ω₁ · Z₁ = − ω₂ · Z₂</text>\n<text x=\"561.0\" y=\"90.5\" text-anchor=\"middle\" font-size=\"8.4\" font-weight=\"800\" fill=\"#0369A1\" font-family='ui-monospace,SFMono-Regular,Menlo,Consolas,monospace'>ω₂ / ω₁ = − Z₁ / Z₂ = − r₁ / r₂</text>\n<text x=\"561.0\" y=\"105.0\" text-anchor=\"middle\" font-size=\"8.4\" font-weight=\"800\" fill=\"#B45309\" font-family='ui-monospace,SFMono-Regular,Menlo,Consolas,monospace'>α₂ / α₁ = − Z₁ / Z₂</text>\n<text x=\"561.0\" y=\"119.5\" text-anchor=\"middle\" font-size=\"8.4\" font-weight=\"780\" fill=\"#15803D\" font-family='ui-monospace,SFMono-Regular,Menlo,Consolas,monospace'>Módulo m = D<tspan baseline-shift=\"sub\" font-size=\"72%\">p</tspan> / Z  (deve ser IGUAL!)</text>\n<text x=\"561.0\" y=\"134.0\" text-anchor=\"middle\" font-size=\"8.4\" font-weight=\"650\" fill=\"#64748B\">Engrenagem INTERNA (anel): mesmo sentido!</text></svg>\n  <figcaption><strong>Inversão no contato externo:</strong> se a engrenagem motora ($Z_1=12$) gira no sentido anti-horário, o dente no ponto primitivo empurra a movida ($Z_2=20$) para girar no sentido <strong>horário</strong> — razão $i = 20/12 = 1{,}67:1$.</figcaption>\n</figure>\n<div class=\"sm-tabela-wrap\">\n  <table class=\"sm-tabela\">\n    <thead>\n      <tr><th>Configuração</th><th>Relação ω₂ / ω₁</th><th>Sentido Relativo</th><th>Exemplo</th></tr>\n    </thead>\n    <tbody>\n      <tr><td><strong>Par externo (2 rodas)</strong></td><td class=\"num\">−Z₁ / Z₂</td><td><span class=\"sm-badge-regime re\">Oposto</span></td><td>Caixa de câmbio manual</td></tr>\n      <tr><td><strong>Com roda louca (3 rodas)</strong></td><td class=\"num\">+Z₁ / Z₃</td><td><span class=\"sm-badge-regime ac\">Igual!</span></td><td>Marcha à ré / distância eixos</td></tr>\n      <tr><td><strong>Engrenagem interna (anel)</strong></td><td class=\"num\">+Z₁ / Z₂</td><td><span class=\"sm-badge-regime ac\">Igual!</span></td><td>Redutores planetários</td></tr>\n    </tbody>\n  </table>\n</div>\n<div class=\"sm-discussao\">\n  <strong class=\"sm-disc-tit\">Discussão de Engenharia • Para que Dois Dentes Engrenem, o Módulo m Tem que Ser Igual!</strong>\n  Em engenharia mecânica, define-se o <strong>módulo</strong> $m = D_p / Z$ (mm/dente). Duas engrenagens só engrenam perfeitamente se tiverem o <em>mesmo módulo</em> $m$ (mesmo espaçamento entre dentes). Como $D_p = mZ$, o módulo cancela na razão: $\\frac{D_2}{D_1} = \\frac{Z_2}{Z_1}$.\n</div>",
      "ponteMatematica": [
        "<strong>Proporcionalidade exata:</strong> $D_p = m\\cdot Z \\implies \\frac{r_2}{r_1} = \\frac{Z_2}{Z_1}$.",
        "<strong>Equação com sinal:</strong> $\\omega_2 = -\\omega_1\\frac{Z_1}{Z_2}$ (o menos indica inversão em engrenamento externo!).",
        "<strong>Roda intermediária (louca):</strong> cancela na razão algébrica: $\\frac{\\omega_3}{\\omega_1} = \\left(-\\frac{Z_1}{Z_2}\\right)\\left(-\\frac{Z_2}{Z_3}\\right) = +\\frac{Z_1}{Z_3}$.",
        "<strong>Acelerações tangenciais iguais:</strong> no ponto primitivo, $a_{t1} = a_{t2} \\implies \\alpha_1 Z_1 = -\\alpha_2 Z_2$."
      ],
      "svg": "<svg viewBox=\"0 0 760 434\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"Par redutor de engrenagens e efeito de uma engrenagem intermediária (louca)\" font-family='-apple-system,BlinkMacSystemFont,Segoe UI,Roboto,Helvetica,Arial,sans-serif'><rect x=\"1\" y=\"1\" width=\"758\" height=\"432\" rx=\"12\" fill=\"#FFFFFF\" stroke=\"#FED7AA\" stroke-width=\"1.5\"/>\n<text x=\"380.0\" y=\"23.0\" text-anchor=\"middle\" font-size=\"12.6\" font-weight=\"800\" fill=\"#9A3412\">Engrenagens &amp; Roda Intermediária (Idler) — Inversão de Sentido sem Mudar a Razão</text>\n<rect x=\"28.0\" y=\"46.0\" width=\"492.0\" height=\"162.0\" rx=\"10\" fill=\"#FAFBFD\" stroke=\"#E2E8F0\" stroke-width=\"1.2\"/>\n<text x=\"44.0\" y=\"66.0\" text-anchor=\"start\" font-size=\"9.2\" font-weight=\"800\" fill=\"#9A3412\">(A) Trem Simples com Roda Louca (Z₁ = 16, Z₂ = 40, Z₃ = 32)</text>\n<circle cx=\"98.0\" cy=\"134.0\" r=\"28.0\" fill=\"#FFF7ED\" stroke=\"#9A3412\" stroke-width=\"2.4\"/>\n<circle cx=\"224.0\" cy=\"134.0\" r=\"52.0\" fill=\"#FFFBEB\" stroke=\"#D97706\" stroke-width=\"2.4\"/>\n<circle cx=\"386.0\" cy=\"134.0\" r=\"44.0\" fill=\"#F0F9FF\" stroke=\"#0369A1\" stroke-width=\"2.4\"/>\n<text x=\"98.0\" y=\"138.0\" text-anchor=\"middle\" font-size=\"7.8\" font-weight=\"800\" fill=\"#9A3412\">Z₁=16</text>\n<text x=\"224.0\" y=\"138.0\" text-anchor=\"middle\" font-size=\"8.0\" font-weight=\"800\" fill=\"#B45309\">Z₂=40</text>\n<text x=\"386.0\" y=\"138.0\" text-anchor=\"middle\" font-size=\"8.0\" font-weight=\"800\" fill=\"#0369A1\">Z₃=32</text>\n<text x=\"98.0\" y=\"98.0\" text-anchor=\"middle\" font-size=\"7.8\" font-weight=\"800\" fill=\"#15803D\">CCW (+)</text>\n<text x=\"224.0\" y=\"74.0\" text-anchor=\"middle\" font-size=\"7.8\" font-weight=\"800\" fill=\"#B91C1C\">CW (−)</text>\n<text x=\"386.0\" y=\"82.0\" text-anchor=\"middle\" font-size=\"7.8\" font-weight=\"800\" fill=\"#15803D\">CCW (+)</text>\n<text x=\"468.0\" y=\"126.0\" text-anchor=\"middle\" font-size=\"8.0\" font-weight=\"800\" fill=\"#B91C1C\">Z₂ CANCELA!</text>\n<text x=\"468.0\" y=\"142.0\" text-anchor=\"middle\" font-size=\"8.0\" font-weight=\"800\" fill=\"#1E293B\" font-family='ui-monospace,SFMono-Regular,Menlo,Consolas,monospace'>i = Z₃/Z₁ = 2</text>\n<text x=\"274.0\" y=\"198.0\" text-anchor=\"middle\" font-size=\"8.0\" font-weight=\"800\" fill=\"#9A3412\" font-family='ui-monospace,SFMono-Regular,Menlo,Consolas,monospace'>ω₃ = ω₁ · (Z₁/Z₂) · (Z₂/Z₃) = ω₁ · (16/32) = +½·ω₁  (MESMO SENTIDO!)</text>\n<rect x=\"62.0\" y=\"246.0\" width=\"442.0\" height=\"144.0\" fill=\"#FAFBFD\" stroke=\"#E2E8F0\" stroke-width=\"1\"/>\n<line x1=\"62.0\" y1=\"390.0\" x2=\"504.0\" y2=\"390.0\" stroke=\"#E2E8F0\" stroke-width=\"0.9\"/>\n<text x=\"57.0\" y=\"393.0\" text-anchor=\"end\" font-size=\"8.3\" font-weight=\"500\" fill=\"#64748B\" font-family='ui-monospace,SFMono-Regular,Menlo,Consolas,monospace'>0</text>\n<line x1=\"62.0\" y1=\"337.6\" x2=\"504.0\" y2=\"337.6\" stroke=\"#E2E8F0\" stroke-width=\"0.9\"/>\n<text x=\"57.0\" y=\"340.6\" text-anchor=\"end\" font-size=\"8.3\" font-weight=\"500\" fill=\"#64748B\" font-family='ui-monospace,SFMono-Regular,Menlo,Consolas,monospace'>40</text>\n<line x1=\"62.0\" y1=\"324.5\" x2=\"504.0\" y2=\"324.5\" stroke=\"#E2E8F0\" stroke-width=\"0.9\"/>\n<text x=\"57.0\" y=\"327.5\" text-anchor=\"end\" font-size=\"8.3\" font-weight=\"500\" fill=\"#64748B\" font-family='ui-monospace,SFMono-Regular,Menlo,Consolas,monospace'>50</text>\n<line x1=\"62.0\" y1=\"259.1\" x2=\"504.0\" y2=\"259.1\" stroke=\"#E2E8F0\" stroke-width=\"0.9\"/>\n<text x=\"57.0\" y=\"262.1\" text-anchor=\"end\" font-size=\"8.3\" font-weight=\"500\" fill=\"#64748B\" font-family='ui-monospace,SFMono-Regular,Menlo,Consolas,monospace'>100</text>\n<line x1=\"62.0\" y1=\"390.0\" x2=\"504.0\" y2=\"390.0\" stroke=\"#334155\" stroke-width=\"1.35\"/>\n<line x1=\"62.0\" y1=\"246.0\" x2=\"62.0\" y2=\"390.0\" stroke=\"#334155\" stroke-width=\"1.35\"/>\n<text x=\"62.0\" y=\"240.5\" text-anchor=\"start\" font-size=\"9.9\" font-weight=\"800\" fill=\"#0369A1\">(B) Rotação (% de ω₁) em Cada Engrenagem  [Z₁=16 → Z₂=40 → Z₃=32]</text>\n<text x=\"504.0\" y=\"240.5\" text-anchor=\"end\" font-size=\"8.2\" font-weight=\"600\" fill=\"#64748B\">% ω₁</text>\n<rect x=\"98.8\" y=\"259.1\" width=\"74.0\" height=\"130.9\" rx=\"3\" fill=\"#9A3412\"/>\n<text x=\"135.8\" y=\"328.5\" text-anchor=\"middle\" font-size=\"8.8\" font-weight=\"800\" fill=\"#FFF\" font-family='ui-monospace,SFMono-Regular,Menlo,Consolas,monospace'>100%</text>\n<text x=\"135.8\" y=\"403.0\" text-anchor=\"middle\" font-size=\"7.8\" font-weight=\"800\" fill=\"#9A3412\">Z₁ (16)</text>\n<text x=\"135.8\" y=\"414.0\" text-anchor=\"middle\" font-size=\"7.2\" font-weight=\"700\" fill=\"#64748B\">100%</text>\n<rect x=\"240.0\" y=\"337.6\" width=\"74.0\" height=\"52.4\" rx=\"3\" fill=\"#B45309\"/>\n<text x=\"277.0\" y=\"367.8\" text-anchor=\"middle\" font-size=\"8.8\" font-weight=\"800\" fill=\"#FFF\" font-family='ui-monospace,SFMono-Regular,Menlo,Consolas,monospace'>40%</text>\n<text x=\"277.0\" y=\"403.0\" text-anchor=\"middle\" font-size=\"7.8\" font-weight=\"800\" fill=\"#B45309\">Z₂ (40)</text>\n<text x=\"277.0\" y=\"414.0\" text-anchor=\"middle\" font-size=\"7.2\" font-weight=\"700\" fill=\"#64748B\">40% (CW)</text>\n<rect x=\"381.2\" y=\"324.5\" width=\"74.0\" height=\"65.5\" rx=\"3\" fill=\"#0369A1\"/>\n<text x=\"418.2\" y=\"361.3\" text-anchor=\"middle\" font-size=\"8.8\" font-weight=\"800\" fill=\"#FFF\" font-family='ui-monospace,SFMono-Regular,Menlo,Consolas,monospace'>50%</text>\n<text x=\"418.2\" y=\"403.0\" text-anchor=\"middle\" font-size=\"7.8\" font-weight=\"800\" fill=\"#0369A1\">Z₃ (32)</text>\n<text x=\"418.2\" y=\"414.0\" text-anchor=\"middle\" font-size=\"7.2\" font-weight=\"700\" fill=\"#64748B\">50% (CCW)</text>\n<rect x=\"540.0\" y=\"46.0\" width=\"200.0\" height=\"198.0\" rx=\"9\" fill=\"#F8FAFC\" stroke=\"#FED7AA\" stroke-width=\"1.35\"/>\n<text x=\"640.0\" y=\"64.0\" text-anchor=\"middle\" font-size=\"9.5\" font-weight=\"800\" fill=\"#9A3412\">REGRA DA PARIDADE</text>\n<text x=\"640.0\" y=\"80.0\" text-anchor=\"middle\" font-size=\"8.4\" font-weight=\"800\" fill=\"#B91C1C\">Nº par de engrenagens (2,4)</text>\n<text x=\"640.0\" y=\"94.5\" text-anchor=\"middle\" font-size=\"8.4\" font-weight=\"600\" fill=\"#1E293B\">Saída gira em SENTIDO OPOSTO</text>\n<text x=\"640.0\" y=\"109.0\" text-anchor=\"middle\" font-size=\"8.4\" font-weight=\"800\" fill=\"#15803D\">Nº ímpar (3, 5 — c/ louca)</text>\n<text x=\"640.0\" y=\"123.5\" text-anchor=\"middle\" font-size=\"8.4\" font-weight=\"600\" fill=\"#1E293B\">Saída gira no MESMO SENTIDO</text>\n<text x=\"640.0\" y=\"138.0\" text-anchor=\"middle\" font-size=\"8.4\" font-weight=\"800\" fill=\"#9A3412\">Por que usar roda louca?</text>\n<text x=\"640.0\" y=\"152.5\" text-anchor=\"middle\" font-size=\"8.4\" font-weight=\"600\" fill=\"#1E293B\">1. Inverter o sentido (ré!)</text>\n<text x=\"640.0\" y=\"167.0\" text-anchor=\"middle\" font-size=\"8.4\" font-weight=\"600\" fill=\"#1E293B\">2. Preencher distância entre</text>\n<text x=\"640.0\" y=\"181.5\" text-anchor=\"middle\" font-size=\"8.4\" font-weight=\"600\" fill=\"#1E293B\">   eixos sem aumentar Z₁/Z₃!</text>\n<rect x=\"540.0\" y=\"264.0\" width=\"200.0\" height=\"146.0\" rx=\"9\" fill=\"#F0F9FF\" stroke=\"#0369A1\" stroke-width=\"1.35\"/>\n<text x=\"640.0\" y=\"282.0\" text-anchor=\"middle\" font-size=\"9.5\" font-weight=\"800\" fill=\"#0369A1\">⚠ TREM SIMPLES ≠ COMPOSTO</text>\n<text x=\"640.0\" y=\"298.0\" text-anchor=\"middle\" font-size=\"8.4\" font-weight=\"600\" fill=\"#1E293B\">No trem SIMPLES, rodas</text>\n<text x=\"640.0\" y=\"312.5\" text-anchor=\"middle\" font-size=\"8.4\" font-weight=\"600\" fill=\"#1E293B\">intermediárias cancelam na</text>\n<text x=\"640.0\" y=\"327.0\" text-anchor=\"middle\" font-size=\"8.4\" font-weight=\"600\" fill=\"#1E293B\">razão i = Z<tspan baseline-shift=\"sub\" font-size=\"72%\">saída</tspan> / Z<tspan baseline-shift=\"sub\" font-size=\"72%\">ent</tspan>.</text>\n<text x=\"640.0\" y=\"341.5\" text-anchor=\"middle\" font-size=\"8.4\" font-weight=\"800\" fill=\"#0369A1\">No trem COMPOSTO (M6-T4),</text>\n<text x=\"640.0\" y=\"356.0\" text-anchor=\"middle\" font-size=\"8.4\" font-weight=\"800\" fill=\"#0369A1\">eixos coaxiais MULTIPLICAM!</text></svg>",
      "legendaSvg": "Trem simples de 3 engrenagens com roda louca Z₂ = 40: inversão dupla mantém ω₃ no mesmo sentido de ω₁ e cancela Z₂ na razão final (i = 32/16 = 2:1).",
      "deducao": {
        "titulo": "Dedução passo a passo: lei das engrenagens externas e roda louca",
        "condicao": "Engrenagens cilíndricas de mesmo módulo m sem folga no círculo primitivo.",
        "passos": [
          {
            "titulo": "Condição geométrica de engrenamento",
            "eq": "$$D_1 = m Z_1, \\quad D_2 = m Z_2 \\implies \\frac{r_2}{r_1} = \\frac{D_2}{D_1} = \\frac{Z_2}{Z_1}$$",
            "explicacao": "Cada dente ocupa o mesmo arco primitivo (passo $p = \\pi m$) nas duas rodas."
          },
          {
            "titulo": "Não deslizamento no ponto primitivo",
            "eq": "$$v_1 = v_2 \\implies \\omega_1 r_1 = -\\omega_2 r_2 \\implies \\omega_2 = -\\omega_1\\frac{Z_1}{Z_2}$$",
            "explicacao": "A relação de módulos é inversa ao número de dentes: roda menor gira mais rápido."
          },
          {
            "titulo": "Adicionando uma 3ª engrenagem (trem simples)",
            "eq": "$$\\omega_3 = -\\omega_2\\frac{Z_2}{Z_3} = -\\left(-\\omega_1\\frac{Z_1}{Z_2}\\right)\\frac{Z_2}{Z_3} = +\\omega_1\\frac{Z_1}{Z_3}$$",
            "explicacao": "Tanto o sinal negativo quanto o termo $Z_2$ se cancelam exatamente!"
          },
          {
            "titulo": "Verificação numérica (16 → 40 → 32 dentes)",
            "eq": "$$i = \\frac{Z_3}{Z_1} = \\frac{32}{16} = 2{,}0 \\implies \\omega_3 = +0{,}5\\,\\omega_1$$",
            "explicacao": "Se $Z_1$ gira a $+1000\\,\\text{RPM}$, $Z_2$ gira a $-400\\,\\text{RPM}$ e $Z_3$ a $+500\\,\\text{RPM}$."
          }
        ]
      },
      "exemploResolvido": {
        "enunciado": "<strong>(Par Redutor de Caixa)</strong> Um pinhão ($Z_1 = 18$ dentes) gira a $+1500\\,\\text{RPM}$ (CCW) e aciona uma coroa ($Z_2 = 54$ dentes). Determine (a) a rotação da coroa (com sentido) e (b) o torque na coroa se o pinhão aplica $20\\,\\text{N}\\cdot\\text{m}$ (ideal).",
        "solucao": "<ol style='margin-left:1.2rem;display:flex;flex-direction:column;gap:0.25rem;'><li><strong>Razão de redução:</strong> $i = \\frac{Z_2}{Z_1} = \\frac{54}{18} = \\mathbf{3{,}0:1}$.</li><li><strong>Rotação e sentido:</strong> $n_2 = -\\frac{1500}{3} = \\mathbf{-500\\,\\text{RPM}}$ (horário / CW).</li><li><strong>Torque multiplicado:</strong> $\\tau_2 = i\\,\\tau_1 = 3{,}0 \\times 20 = \\mathbf{60\\,\\text{N}\\cdot\\text{m}}$.</li></ol>",
        "verificacao": "Potência entrada $= 20 \\times (1500\\pi/30) = 3142\\,\\text{W}$. Saída $= 60 \\times (500\\pi/30) = \\mathbf{3142\\,\\text{W}}$ ✓."
      },
      "simbolos": [
        {
          "simbolo": "$Z$",
          "nome": "Número de dentes",
          "detalhe": "inteiro adimensional (∝ raio primitivo)"
        },
        {
          "simbolo": "$m = D_p/Z$",
          "nome": "Módulo da engrenagem",
          "detalhe": "mm — deve ser igual no par engrenado"
        },
        {
          "simbolo": "$i = Z_2/Z_1$",
          "nome": "Razão de transmissão",
          "detalhe": "adimensional — positiva p/ redução"
        },
        {
          "simbolo": "Sinal $(-)$",
          "nome": "Inversão de sentido",
          "detalhe": "presente em cada contato externo"
        }
      ],
      "aplicacoes": [
        {
          "titulo": "Caixas de Câmbio Automotivas e Marcha à Ré",
          "texto": "A marcha à ré intercala exatamente uma <em>roda louca</em> (3ª engrenagem) entre eixo piloto e secundário para inverter o sentido de rotação das rodas.",
          "metrica": "Eficiência por par helicoidal: 97% a 98,5% (ODS 9)."
        },
        {
          "titulo": "Engrenagens Planetárias em Turbinas Eólicas",
          "texto": "Multiplicam a lentíssima rotação da pá (~14 RPM) em ~1500 RPM no gerador elétrico usando engrenamento externo + anel interno compacto.",
          "metrica": "Razão total multiplicadora típica: 1:80 a 1:120 (ODS 7)."
        }
      ],
      "historia": "Rodas dentadas existem desde a Antiguidade — como o extraordinário <strong>Mecanismo de Anticítera</strong> (~100 a.C.), com mais de 30 engrenagens de bronze! O perfil moderno de dente <em>evolvente</em> (que garante velocidade constante no contato) foi desenvolvido por <strong>Leonhard Euler</strong> no século XVIII.",
      "errosComuns": [
        {
          "titulo": "Esquecer que duas engrenagens externas invertem o sentido",
          "armadilha": "Assumir que um par de engrenagens gira para o mesmo lado como uma correia.",
          "exemploCorreto": "A cada contato externo, o sentido <strong>alterna</strong> (+, −, +, −).",
          "comoEvitar": "Coloque setas curvas de giro imediatamente ao lado de cada roda."
        },
        {
          "titulo": "Achar que roda louca altera a razão total",
          "armadilha": "Multiplicar $i = (Z_2/Z_1)(Z_3/Z_1)$ ou incluir $Z_2$ na conta final.",
          "exemploCorreto": "Em trem simples, $Z_2$ cancela: $i = Z_3 / Z_1$!",
          "comoEvitar": "Escreva a fração encadeada $(Z_1/Z_2)(Z_2/Z_3)$ e risque $Z_2$."
        },
        {
          "titulo": "Dividir Z₁ por Z₂ para achar a razão de torque",
          "armadilha": "Escrever $\\tau_2 = \\tau_1(18/54) = 6{,}7\\,\\text{N}\\cdot\\text{m}$ numa redução!",
          "exemploCorreto": "Roda <em>maior</em> é mais lenta e tem <strong>MAIOR torque</strong>: $\\tau_2 = 20(54/18) = \\mathbf{60\\,\\text{N}\\cdot\\text{m}}$.",
          "comoEvitar": "Cheque sempre pela conservação de potência: $\\tau\\cdot\\omega = \\text{cte}$."
        },
        {
          "titulo": "Ignorar a inversão do sinal em α₂",
          "armadilha": "Se $\\alpha_1 > 0$, escrever $\\alpha_2 = +\\alpha_1(Z_1/Z_2)$.",
          "exemploCorreto": "Como $\\omega_2 = -\\omega_1(Z_1/Z_2)$, derivar mantém o menos: $\\alpha_2 = -\\alpha_1(Z_1/Z_2)$.",
          "comoEvitar": "O sinal de $\\alpha$ acompanha a convenção de rotação de cada eixo."
        }
      ]
    },
    {
      "id": "t4",
      "kicker": "Tópico 4 de 4 • Eixo Coaxial",
      "tituloCurto": "Eixo Comum & Trens Compostos",
      "titulo": "Eixo Comum & Trens Compostos",
      "resumoExpandido": "Polias ou engrenagens fixadas solidamente ao <strong>mesmo eixo rígido</strong> giram em bloco: têm a <strong>mesma $\\omega$ e $\\alpha$</strong> (enquanto $v = \\omega r$ cresce com o raio). Em <strong>trens compostos</strong>, as razões de cada estágio se <strong>multiplicam</strong>: $i_{\\text{tot}} = i_1 \\cdot i_2 \\cdots$!",
      "introducao": "<p>Para obter grandes reduções (como 9:1, 50:1 ou 200:1) sem construir uma única engrenagem colossal, acoplamos duas rodas de tamanhos diferentes no <strong>mesmo eixo intermediário</strong> ($B$ e $C$). Esse truque geométrico faz as razões dos estágios se multiplicarem!</p>\n<figure class=\"sm-figura-inline\">\n  <svg viewBox=\"0 0 720 224\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"Trem composto de engrenagens com eixo coaxial multiplicando razões\" font-family='-apple-system,BlinkMacSystemFont,Segoe UI,Roboto,Helvetica,Arial,sans-serif'><rect x=\"1\" y=\"1\" width=\"718\" height=\"222\" rx=\"12\" fill=\"#FFFFFF\" stroke=\"#FED7AA\" stroke-width=\"1.5\"/>\n<text x=\"360.0\" y=\"21.0\" text-anchor=\"middle\" font-size=\"11.0\" font-weight=\"800\" fill=\"#9A3412\">Eixo Coaxial &amp; Trem Composto:  ω<tspan baseline-shift=\"sub\" font-size=\"72%\">B</tspan> = ω<tspan baseline-shift=\"sub\" font-size=\"72%\">C</tspan>  (Multiplica as Razões!)</text>\n<rect x=\"24.0\" y=\"42.0\" width=\"434.0\" height=\"162.0\" rx=\"10\" fill=\"#FAFBFD\" stroke=\"#E2E8F0\" stroke-width=\"1.2\"/>\n<line x1=\"70.0\" y1=\"74.0\" x2=\"140.0\" y2=\"74.0\" stroke=\"#334155\" stroke-width=\"4\"/>\n<rect x=\"92.0\" y=\"54.0\" width=\"24.0\" height=\"40.0\" rx=\"3\" fill=\"#9A3412\" stroke=\"#7C2D12\" stroke-width=\"1.3\"/>\n<text x=\"104.0\" y=\"108.0\" text-anchor=\"middle\" font-size=\"7.8\" font-weight=\"800\" fill=\"#9A3412\">A (Z=15)</text>\n<line x1=\"156.0\" y1=\"128.0\" x2=\"300.0\" y2=\"128.0\" stroke=\"#334155\" stroke-width=\"5\"/>\n<rect x=\"192.0\" y=\"92.0\" width=\"22.0\" height=\"72.0\" rx=\"3\" fill=\"#D97706\" stroke=\"#B45309\" stroke-width=\"1.3\"/>\n<text x=\"203.0\" y=\"179.0\" text-anchor=\"middle\" font-size=\"7.8\" font-weight=\"800\" fill=\"#B45309\">B (Z=45)</text>\n<rect x=\"246.0\" y=\"110.0\" width=\"22.0\" height=\"36.0\" rx=\"3\" fill=\"#B45309\" stroke=\"#78350F\" stroke-width=\"1.3\"/>\n<text x=\"257.0\" y=\"162.0\" text-anchor=\"middle\" font-size=\"7.8\" font-weight=\"800\" fill=\"#B45309\">C (Z=20)</text>\n<rect x=\"200.9\" y=\"108.2\" width=\"58.3\" height=\"13.0\" rx=\"3\" fill=\"#FFF\" stroke=\"#334155\" stroke-width=\"0.8\" opacity=\"0.94\"/>\n<text x=\"230.0\" y=\"118.0\" text-anchor=\"middle\" font-size=\"8.0\" font-weight=\"800\" fill=\"#1E293B\">mesmo eixo!</text>\n<line x1=\"330.0\" y1=\"158.0\" x2=\"420.0\" y2=\"158.0\" stroke=\"#334155\" stroke-width=\"4\"/>\n<rect x=\"356.0\" y=\"122.0\" width=\"24.0\" height=\"72.0\" rx=\"3\" fill=\"#0369A1\" stroke=\"#075985\" stroke-width=\"1.3\"/>\n<text x=\"368.0\" y=\"112.0\" text-anchor=\"middle\" font-size=\"7.8\" font-weight=\"800\" fill=\"#0369A1\">D (Z=60)</text>\n<text x=\"154.0\" y=\"84.0\" text-anchor=\"middle\" font-size=\"8.0\" font-weight=\"800\" fill=\"#15803D\">i₁ = 3:1</text>\n<text x=\"312.0\" y=\"146.0\" text-anchor=\"middle\" font-size=\"8.0\" font-weight=\"800\" fill=\"#15803D\">i₂ = 3:1</text>\n<rect x=\"476.0\" y=\"42.0\" width=\"220.0\" height=\"162.0\" rx=\"9\" fill=\"#F0FDF4\" stroke=\"#15803D\" stroke-width=\"1.35\"/>\n<text x=\"586.0\" y=\"60.0\" text-anchor=\"middle\" font-size=\"9.5\" font-weight=\"800\" fill=\"#15803D\">PRODUTO DAS RAZÕES</text>\n<text x=\"586.0\" y=\"76.0\" text-anchor=\"middle\" font-size=\"8.4\" font-weight=\"800\" fill=\"#9A3412\" font-family='ui-monospace,SFMono-Regular,Menlo,Consolas,monospace'>Estágio 1 (A→B): i₁ = 45/15 = 3</text>\n<text x=\"586.0\" y=\"90.5\" text-anchor=\"middle\" font-size=\"8.4\" font-weight=\"800\" fill=\"#B45309\" font-family='ui-monospace,SFMono-Regular,Menlo,Consolas,monospace'>Coaxial (B→C):   ω<tspan baseline-shift=\"sub\" font-size=\"72%\">C</tspan> = ω<tspan baseline-shift=\"sub\" font-size=\"72%\">B</tspan></text>\n<text x=\"586.0\" y=\"105.0\" text-anchor=\"middle\" font-size=\"8.4\" font-weight=\"800\" fill=\"#0369A1\" font-family='ui-monospace,SFMono-Regular,Menlo,Consolas,monospace'>Estágio 2 (C→D): i₂ = 60/20 = 3</text>\n<text x=\"586.0\" y=\"119.5\" text-anchor=\"middle\" font-size=\"8.4\" font-weight=\"800\" fill=\"#15803D\" font-family='ui-monospace,SFMono-Regular,Menlo,Consolas,monospace'>Total: i = i₁ × i₂ = 9:1!</text>\n<text x=\"586.0\" y=\"134.0\" text-anchor=\"middle\" font-size=\"8.4\" font-weight=\"800\" fill=\"#15803D\" font-family='ui-monospace,SFMono-Regular,Menlo,Consolas,monospace'>n<tspan baseline-shift=\"sub\" font-size=\"72%\">D</tspan> = 1800 / 9 = 200 RPM</text></svg>\n  <figcaption><strong>Anatomia de um trem composto:</strong> $A$ aciona $B$ ($v_A = v_B$, redução $3:1$); $B$ e $C$ compartilham o <em>mesmo eixo</em> ($\\omega_B = \\omega_C$!); $C$ aciona $D$ ($v_C = v_D$, nova redução $3:1$). Resultado: <strong>$9:1$</strong>!</figcaption>\n</figure>\n<div class=\"sm-tabela-wrap\">\n  <table class=\"sm-tabela\">\n    <thead>\n      <tr><th>Trecho</th><th>Vínculo Físico</th><th>Equação</th><th>Rotação (RPM)</th><th>Torque Ideal (N·m)</th></tr>\n    </thead>\n    <tbody>\n      <tr><td><strong>Eixo 1 (A, Z=15)</strong></td><td>Entrada motor</td><td class=\"num\">n<sub>A</sub> = 1800</td><td class=\"num\">+1 800</td><td class=\"num\">10</td></tr>\n      <tr><td><strong>A → B (Z=45)</strong></td><td>Contato dente</td><td class=\"num\">v<sub>A</sub> = v<sub>B</sub></td><td class=\"num\">−600</td><td class=\"num\">30</td></tr>\n      <tr><td><strong>B → C (Z=20)</strong></td><td>Eixo coaxial!</td><td class=\"num\">ω<sub>C</sub> = ω<sub>B</sub></td><td class=\"num\">−600</td><td class=\"num\">30</td></tr>\n      <tr><td><strong>C → D (Z=60)</strong></td><td>Contato dente</td><td class=\"num\">v<sub>C</sub> = v<sub>D</sub></td><td class=\"num\">+200</td><td class=\"num\">90</td></tr>\n    </tbody>\n  </table>\n</div>\n<div class=\"sm-discussao\">\n  <strong class=\"sm-disc-tit\">Discussão de Engenharia • Rendimento Real em Múltiplos Estágios</strong>\n  Cada par de engrenagens dissipa pequena fração por atrito de rolamento/deslizamento nos dentes (~$2\\%$ a $3\\%$). Em um trem composto de $k$ estágios, os rendimentos também se multiplicam: $\\eta_{\\text{tot}} = \\eta_1 \\cdot \\eta_2 \\cdots \\eta_k$. Assim, dois estágios com $\\eta = 97\\%$ entregam $\\eta_{\\text{tot}} = 0{,}97^2 \\approx 94{,}1\\%$ da potência!\n</div>",
      "ponteMatematica": [
        "<strong>Regra do eixo coaxial:</strong> $\\theta_B = \\theta_C$, $\\omega_B = \\omega_C$, $\\alpha_B = \\alpha_C$ (mesmo sentido!).",
        "<strong>Velocidades no coaxial:</strong> $\\frac{v_C}{v_B} = \\frac{r_C}{r_B}$ (a roda menor tem $v$ menor!).",
        "<strong>Fórmula do trem composto:</strong> $i_{\\text{tot}} = \\frac{\\omega_{\\text{ent}}}{\\omega_{\\text{saída}}} = \\frac{\\prod Z_{\\text{movidas}}}{\\prod Z_{\\text{motoras}}}$.",
        "<strong>Torque real com perda:</strong> $\\tau_{\\text{saída}} = \\eta_{\\text{tot}} \\cdot i_{\\text{tot}} \\cdot \\tau_{\\text{ent}}$."
      ],
      "svg": "<svg viewBox=\"0 0 760 434\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"Comparação de redução e ganho de torque em trem composto de 2 estágios\" font-family='-apple-system,BlinkMacSystemFont,Segoe UI,Roboto,Helvetica,Arial,sans-serif'><rect x=\"1\" y=\"1\" width=\"758\" height=\"432\" rx=\"12\" fill=\"#FFFFFF\" stroke=\"#FED7AA\" stroke-width=\"1.5\"/>\n<text x=\"380.0\" y=\"23.0\" text-anchor=\"middle\" font-size=\"12.6\" font-weight=\"800\" fill=\"#9A3412\">Trem Composto vs. Simples — Redução 9:1 em Espaço Compacto (1800 → 200 RPM)</text>\n<rect x=\"62.0\" y=\"64.0\" width=\"456.0\" height=\"224.0\" fill=\"#FAFBFD\" stroke=\"#E2E8F0\" stroke-width=\"1\"/>\n<line x1=\"62.0\" y1=\"288.0\" x2=\"518.0\" y2=\"288.0\" stroke=\"#E2E8F0\" stroke-width=\"0.9\"/>\n<text x=\"57.0\" y=\"291.0\" text-anchor=\"end\" font-size=\"8.3\" font-weight=\"500\" fill=\"#64748B\" font-family='ui-monospace,SFMono-Regular,Menlo,Consolas,monospace'>0</text>\n<line x1=\"62.0\" y1=\"219.1\" x2=\"518.0\" y2=\"219.1\" stroke=\"#E2E8F0\" stroke-width=\"0.9\"/>\n<text x=\"57.0\" y=\"222.1\" text-anchor=\"end\" font-size=\"8.3\" font-weight=\"500\" fill=\"#64748B\" font-family='ui-monospace,SFMono-Regular,Menlo,Consolas,monospace'>600</text>\n<line x1=\"62.0\" y1=\"150.2\" x2=\"518.0\" y2=\"150.2\" stroke=\"#E2E8F0\" stroke-width=\"0.9\"/>\n<text x=\"57.0\" y=\"153.2\" text-anchor=\"end\" font-size=\"8.3\" font-weight=\"500\" fill=\"#64748B\" font-family='ui-monospace,SFMono-Regular,Menlo,Consolas,monospace'>1200</text>\n<line x1=\"62.0\" y1=\"81.2\" x2=\"518.0\" y2=\"81.2\" stroke=\"#E2E8F0\" stroke-width=\"0.9\"/>\n<text x=\"57.0\" y=\"84.2\" text-anchor=\"end\" font-size=\"8.3\" font-weight=\"500\" fill=\"#64748B\" font-family='ui-monospace,SFMono-Regular,Menlo,Consolas,monospace'>1800</text>\n<line x1=\"62.0\" y1=\"288.0\" x2=\"518.0\" y2=\"288.0\" stroke=\"#334155\" stroke-width=\"1.35\"/>\n<line x1=\"62.0\" y1=\"64.0\" x2=\"62.0\" y2=\"288.0\" stroke=\"#334155\" stroke-width=\"1.35\"/>\n<text x=\"62.0\" y=\"58.5\" text-anchor=\"start\" font-size=\"9.9\" font-weight=\"800\" fill=\"#9A3412\">(A) Queda de Rotação (RPM) por Estágio [Motor: 1800 RPM, τ₁ = 10 N·m]</text>\n<text x=\"518.0\" y=\"58.5\" text-anchor=\"end\" font-size=\"8.2\" font-weight=\"600\" fill=\"#64748B\">RPM</text>\n<rect x=\"100.0\" y=\"81.2\" width=\"78.0\" height=\"206.8\" rx=\"4\" fill=\"#9A3412\"/>\n<text x=\"139.0\" y=\"74.2\" text-anchor=\"middle\" font-size=\"8.4\" font-weight=\"800\" fill=\"#9A3412\" font-family='ui-monospace,SFMono-Regular,Menlo,Consolas,monospace'>1800 RPM</text>\n<text x=\"139.0\" y=\"302.0\" text-anchor=\"middle\" font-size=\"7.8\" font-weight=\"800\" fill=\"#1E293B\">Eixo 1 (A)</text>\n<text x=\"139.0\" y=\"313.0\" text-anchor=\"middle\" font-size=\"7.5\" font-weight=\"800\" fill=\"#9A3412\">τ = 10 N·m</text>\n<rect x=\"239.3\" y=\"219.1\" width=\"78.0\" height=\"68.9\" rx=\"4\" fill=\"#B45309\"/>\n<text x=\"278.3\" y=\"212.1\" text-anchor=\"middle\" font-size=\"8.4\" font-weight=\"800\" fill=\"#B45309\" font-family='ui-monospace,SFMono-Regular,Menlo,Consolas,monospace'>600 RPM</text>\n<text x=\"278.3\" y=\"302.0\" text-anchor=\"middle\" font-size=\"7.8\" font-weight=\"800\" fill=\"#1E293B\">Eixo 2 (B=C)</text>\n<text x=\"278.3\" y=\"313.0\" text-anchor=\"middle\" font-size=\"7.5\" font-weight=\"800\" fill=\"#B45309\">τ = 30 N·m</text>\n<rect x=\"378.7\" y=\"265.0\" width=\"78.0\" height=\"23.0\" rx=\"4\" fill=\"#15803D\"/>\n<text x=\"417.7\" y=\"258.0\" text-anchor=\"middle\" font-size=\"8.4\" font-weight=\"800\" fill=\"#15803D\" font-family='ui-monospace,SFMono-Regular,Menlo,Consolas,monospace'>200 RPM</text>\n<text x=\"417.7\" y=\"302.0\" text-anchor=\"middle\" font-size=\"7.8\" font-weight=\"800\" fill=\"#1E293B\">Eixo 3 (D)</text>\n<text x=\"417.7\" y=\"313.0\" text-anchor=\"middle\" font-size=\"7.5\" font-weight=\"800\" fill=\"#15803D\">τ = 90 N·m!</text>\n<rect x=\"62.0\" y=\"332.0\" width=\"456.0\" height=\"80.0\" rx=\"9\" fill=\"#FFF7ED\" stroke=\"#FED7AA\" stroke-width=\"1.2\"/>\n<text x=\"290.0\" y=\"354.0\" text-anchor=\"middle\" font-size=\"9.2\" font-weight=\"800\" fill=\"#9A3412\">FÓRMULA GERAL DO TREM COMPOSTO</text>\n<text x=\"290.0\" y=\"376.0\" text-anchor=\"middle\" font-size=\"8.3\" font-weight=\"800\" fill=\"#1E293B\" font-family='ui-monospace,SFMono-Regular,Menlo,Consolas,monospace'>i<tspan baseline-shift=\"sub\" font-size=\"72%\">total</tspan> = (Z<tspan baseline-shift=\"sub\" font-size=\"72%\">mov1</tspan> · Z<tspan baseline-shift=\"sub\" font-size=\"72%\">mov2</tspan> · ...) / (Z<tspan baseline-shift=\"sub\" font-size=\"72%\">mot1</tspan> · Z<tspan baseline-shift=\"sub\" font-size=\"72%\">mot2</tspan> · ...)  =  ω<tspan baseline-shift=\"sub\" font-size=\"72%\">ent</tspan> / ω<tspan baseline-shift=\"sub\" font-size=\"72%\">saída</tspan></text>\n<text x=\"290.0\" y=\"396.0\" text-anchor=\"middle\" font-size=\"7.9\" font-weight=\"600\" fill=\"#64748B\">Sem eixo coaxial, uma redução 9:1 exigiria engrenagem D de 135 dentes (gigante!).</text>\n<rect x=\"538.0\" y=\"64.0\" width=\"202.0\" height=\"200.0\" rx=\"9\" fill=\"#F8FAFC\" stroke=\"#FED7AA\" stroke-width=\"1.35\"/>\n<text x=\"639.0\" y=\"82.0\" text-anchor=\"middle\" font-size=\"9.5\" font-weight=\"800\" fill=\"#9A3412\">DUAS REGRAS DE OURO</text>\n<text x=\"639.0\" y=\"98.0\" text-anchor=\"middle\" font-size=\"8.4\" font-weight=\"800\" fill=\"#9A3412\">1. Contato externo (correia/dente)</text>\n<text x=\"639.0\" y=\"112.5\" text-anchor=\"middle\" font-size=\"8.4\" font-weight=\"800\" fill=\"#9A3412\" font-family='ui-monospace,SFMono-Regular,Menlo,Consolas,monospace'>v<tspan baseline-shift=\"sub\" font-size=\"72%\">A</tspan> = v<tspan baseline-shift=\"sub\" font-size=\"72%\">B</tspan>  ⇒  ω·r = cte</text>\n<text x=\"639.0\" y=\"127.0\" text-anchor=\"middle\" font-size=\"8.4\" font-weight=\"800\" fill=\"#0369A1\">2. Mesmo eixo (coaxial)</text>\n<text x=\"639.0\" y=\"141.5\" text-anchor=\"middle\" font-size=\"8.4\" font-weight=\"800\" fill=\"#0369A1\" font-family='ui-monospace,SFMono-Regular,Menlo,Consolas,monospace'>ω<tspan baseline-shift=\"sub\" font-size=\"72%\">B</tspan> = ω<tspan baseline-shift=\"sub\" font-size=\"72%\">C</tspan>  ⇒  v = ω·r</text>\n<text x=\"639.0\" y=\"156.0\" text-anchor=\"middle\" font-size=\"8.4\" font-weight=\"800\" fill=\"#15803D\">3. Eficiência real (η):</text>\n<text x=\"639.0\" y=\"170.5\" text-anchor=\"middle\" font-size=\"8.4\" font-weight=\"760\" fill=\"#15803D\" font-family='ui-monospace,SFMono-Regular,Menlo,Consolas,monospace'>η<tspan baseline-shift=\"sub\" font-size=\"72%\">tot</tspan> = η₁ × η₂  (ex.: 0,97² = 94%)</text>\n<rect x=\"538.0\" y=\"282.0\" width=\"202.0\" height=\"130.0\" rx=\"9\" fill=\"#FEF2F2\" stroke=\"#B91C1C\" stroke-width=\"1.35\"/>\n<text x=\"639.0\" y=\"300.0\" text-anchor=\"middle\" font-size=\"9.5\" font-weight=\"800\" fill=\"#B91C1C\">⚠ SOMAR vs. MULTIPLICAR</text>\n<text x=\"639.0\" y=\"316.0\" text-anchor=\"middle\" font-size=\"8.4\" font-weight=\"600\" fill=\"#1E293B\">Para i₁ = 3 e i₂ = 3,</text>\n<text x=\"639.0\" y=\"330.5\" text-anchor=\"middle\" font-size=\"8.4\" font-weight=\"600\" fill=\"#1E293B\">um erro clássico é somar</text>\n<text x=\"639.0\" y=\"345.0\" text-anchor=\"middle\" font-size=\"8.4\" font-weight=\"600\" fill=\"#1E293B\">i<tspan baseline-shift=\"sub\" font-size=\"72%\">total</tspan> = 3 + 3 = 6!</text>\n<text x=\"639.0\" y=\"359.5\" text-anchor=\"middle\" font-size=\"8.4\" font-weight=\"800\" fill=\"#B91C1C\" font-family='ui-monospace,SFMono-Regular,Menlo,Consolas,monospace'>SEMPRE multiplique: 3×3 = 9!</text>\n<text x=\"639.0\" y=\"374.0\" text-anchor=\"middle\" font-size=\"8.4\" font-weight=\"800\" fill=\"#15803D\" font-family='ui-monospace,SFMono-Regular,Menlo,Consolas,monospace'>Torque final: 10×9 = 90 N·m.</text></svg>",
      "legendaSvg": "Queda em escada da rotação (1800 → 600 → 200 RPM) e crescimento proporcional do torque (10 → 30 → 90 N·m) em trem composto 9:1, com alerta contra somar razões.",
      "deducao": {
        "titulo": "Dedução passo a passo: multiplicação das razões no trem composto",
        "condicao": "Dois estágios de engrenagens externas ligados pelo eixo rígido comum B–C.",
        "passos": [
          {
            "titulo": "Estágio 1 (engrenamento A → B)",
            "eq": "$$\\omega_B = -\\omega_A\\frac{Z_A}{Z_B}$$",
            "explicacao": "Contato externo: velocidade tangencial igual e sentido invertido."
          },
          {
            "titulo": "Vínculo coaxial rígido (B e C no mesmo eixo)",
            "eq": "$$\\omega_C = \\omega_B = -\\omega_A\\frac{Z_A}{Z_B}$$",
            "explicacao": "Como estão chavetadas ao mesmo eixo, giram juntas (mesma $\\omega$, mesmo sentido!)."
          },
          {
            "titulo": "Estágio 2 (engrenamento C → D)",
            "eq": "$$\\omega_D = -\\omega_C\\frac{Z_C}{Z_D} = +\\omega_A\\frac{Z_A\\cdot Z_C}{Z_B\\cdot Z_D}$$",
            "explicacao": "A razão total é o <strong>produto</strong> $i_{\\text{tot}} = \\frac{Z_B}{Z_A}\\cdot\\frac{Z_D}{Z_C} = i_1\\cdot i_2$."
          },
          {
            "titulo": "Balanço de potência e torque real",
            "eq": "$$P_{\\text{saída}} = \\eta_{\\text{tot}}\\,P_{\\text{ent}} \\implies \\tau_D = \\eta_{\\text{tot}}\\cdot i_{\\text{tot}}\\cdot \\tau_A$$",
            "explicacao": "A potência útil cai ligeiramente pelo rendimento $\\eta_{\\text{tot}}$, mas o torque multiplica por $\\approx 9\\times$!"
          }
        ]
      },
      "exemploResolvido": {
        "enunciado": "<strong>(Guincho com Redutor Composto)</strong> Um motor ($1800\\,\\text{RPM}$, $\\tau_A = 10\\,\\text{N}\\cdot\\text{m}$) aciona um trem composto $Z_A=15, Z_B=45, Z_C=20, Z_D=60$ com eficiência $\\eta = 96\\%$ por estágio. Determine $n_D$, $\\tau_D$ e $P_{\\text{saída}}$.",
        "solucao": "<ol style='margin-left:1.2rem;display:flex;flex-direction:column;gap:0.25rem;'><li><strong>Razão e rotação:</strong> $i_{\\text{tot}} = \\frac{45\\times 60}{15\\times 20} = 3\\times 3 = \\mathbf{9{,}0:1} \\implies n_D = \\frac{1800}{9} = \\mathbf{200\\,\\text{RPM}}$.</li><li><strong>Rendimento total:</strong> $\\eta_{\\text{tot}} = 0{,}96^2 = 0{,}9216$ ($92{,}2\\%$).</li><li><strong>Torque e potência:</strong> $\\tau_D = 0{,}9216 \\times 9 \\times 10 = \\mathbf{82{,}9\\,\\text{N}\\cdot\\text{m}}$; $P_{\\text{saída}} = 82{,}9 \\times (200\\pi/30) = \\mathbf{1{,}74\\,\\text{kW}}$.</li></ol>",
        "verificacao": "Potência de entrada: $10 \\times 188{,}5 = 1{,}885\\,\\text{kW}$. Saída esperada: $0{,}9216 \\times 1{,}885 = \\mathbf{1{,}74\\,\\text{kW}}$ ✓."
      },
      "simbolos": [
        {
          "simbolo": "$\\omega_B = \\omega_C$",
          "nome": "Vínculo coaxial",
          "detalhe": "rad/s — mesmas rotação, α e sentido"
        },
        {
          "simbolo": "$i_{\\text{tot}} = i_1\\cdot i_2$",
          "nome": "Razão composta",
          "detalhe": "adimensional — produto dos estágios"
        },
        {
          "simbolo": "$\\eta_{\\text{tot}}$",
          "nome": "Rendimento composto",
          "detalhe": "adimensional — η₁ · η₂ · ..."
        },
        {
          "simbolo": "$\\tau_D$",
          "nome": "Torque de saída",
          "detalhe": "N·m — η<sub>tot</sub> · i<sub>tot</sub> · τ<sub>ent</sub>"
        }
      ],
      "aplicacoes": [
        {
          "titulo": "Caixas Redutoras Industriais e Talhas",
          "texto": "Um motor elétrico pequeno e barato de alta rotação (1800 RPM) aliado a um redutor composto de 2 ou 3 estágios movimenta cargas de toneladas em pontes rolantes e esteiras.",
          "metrica": "Densidade de potência muito maior e menor custo de cobre no motor (ODS 9 e 12)."
        },
        {
          "titulo": "Relógios Mecânicos e Atuadores de Satélite",
          "texto": "Trens compostos permitem dividir ou multiplicar rotações em fatores de milhares (ex.: $12\\times$ entre ponteiro de minuto e hora) em volumes milimétricos.",
          "metrica": "Baixíssima folga angular (backlash) para precisão de posicionamento."
        }
      ],
      "historia": "Os trens compostos de múltiplos estágios atingiram sofisticação notável na relojoaria europeia do século XVII (com <strong>Christiaan Huygens</strong> e <strong>John Harrison</strong>) e foram escalados para ferrovias, navios e fábricas durante a Revolução Industrial.",
      "errosComuns": [
        {
          "titulo": "Somar razões em vez de multiplicar",
          "armadilha": "Para dois estágios $3:1$ e $3:1$, concluir que $i_{\\text{tot}} = 3 + 3 = 6$.",
          "exemploCorreto": "As razões sempre se <strong>multiplicam</strong>: $i_{\\text{tot}} = 3 \\times 3 = \\mathbf{9:1}$.",
          "comoEvitar": "Acompanhe a rotação passo a passo: $1800 \\to 600 \\to 200\\,\\text{RPM}$ ($1800/200 = 9$!)."
        },
        {
          "titulo": "Igualar v<sub>B</sub> = v<sub>C</sub> no mesmo eixo",
          "armadilha": "Dizer que duas polias soldadas no mesmo eixo têm a mesma velocidade linear na borda.",
          "exemploCorreto": "No mesmo eixo, $\\omega_B = \\omega_C$ — a polia maior tem velocidade linear $v$ <em>maior</em>!",
          "comoEvitar": "Marque no desenho: <em>MESMO EIXO → ω igual; CORREIA/DENTE → v igual</em>."
        },
        {
          "titulo": "Multiplicar o rendimento por 2 em vez de elevar ao quadrado",
          "armadilha": "Para 2 estágios de $96\\%$, calcular $\\eta = 1 - 0{,}04 = 96\\%$ ou $0{,}96/2 = 48\\%$.",
          "exemploCorreto": "A saída do 1º alimenta o 2º: $\\eta_{\\text{tot}} = 0{,}96 \\times 0{,}96 = \\mathbf{0{,}9216}$ ($92{,}2\\%$).",
          "comoEvitar": "Sempre multiplique os rendimentos em série."
        },
        {
          "titulo": "Ignorar a inversão em cada estágio externo",
          "armadilha": "Concluir que um trem composto de 2 estágios externos inverte o sentido final.",
          "exemploCorreto": "Dois contatos externos dão $(-1)(-1) = +1$: a saída $D$ gira no <strong>mesmo sentido</strong> de $A$!",
          "comoEvitar": "Conte apenas os <em>engrenamentos externos</em> (eixo coaxial nunca inverte sentido!)."
        }
      ]
    }
  ],
  "paraIrAlem": {
    "titulo": "Para ir Além — Correias Reais, Engrenagens Planetárias & Backlash",
    "subtitulo": "Por que uma correia nunca transmite exatamente ω₁R₁ = ω₂R₂ e como caixas automáticas mudam marchas sem engate bruto.",
    "ondeQuebra": {
      "resumo": "No vínculo cinemático ideal, não há escorregamento, deformação nem folga entre dentes. Em transmissões reais, o lado tenso da correia estica mais que o lado frouxo (<em>creep</em>), e a razão de atrito segue a <strong>equação de Euler-Eytelwein</strong>:",
      "eq": "$$\\frac{T_{\\text{tenso}}}{T_{\\text{frouxo}}} \\le e^{\\mu\\,\\beta}$$",
      "pontos": [
        "<strong>Ângulo de abraçamento $\\beta$:</strong> quanto menor a polia motora, menor $\\beta$ e maior o risco de escorregamento — por isso polias tensoras aumentam $\\beta$!",
        "<strong>Trem epicicloidal (planetário):</strong> combinando sol, satélites e coroa, consegue-se altíssimas reduções em um espaço compacto (usado em câmbios automáticos e parafusadeiras!).",
        "<strong>Backlash (folga entre dentes):</strong> necessário para lubrificação e dilatação térmica, mas gera atraso e impacto na inversão de giro em robôs CNC."
      ]
    },
    "conexoes": [
      {
        "disciplina": "Elementos de Máquinas",
        "texto": "Dimensionamento de correias em V/sincronizadas, perfil evolvente de dentes e trens de engrenagens."
      },
      {
        "disciplina": "Cinemática de Mecanismos",
        "texto": "Centro instantâneo de rotação (CIR), método de velocidades relativas e mecanismo biela-manivela."
      },
      {
        "disciplina": "Robótica Industrial",
        "texto": "Redutores harmônicos (Harmonic Drive) para atingir altíssimo torque com folga praticamente nula."
      }
    ],
    "desafio": {
      "titulo": "A polia menor sempre escorrega primeiro — como corrigir sem trocar o motor?",
      "enunciado": "Numa esteira industrial acionada por correia plana, o lado tenso patina exatamente sobre a polia motora (que é a menor). O chefe sugeriu \"esticar a correia até parar\", mas isso está destruindo os rolamentos. <strong>Que alternativas de Engenharia resolvem o problema</strong> usando a física de $T_1/T_2 \\le e^{\\mu\\beta}$?",
      "criterios": [
        "Explicar por que o escorregamento ocorre na polia menor (menor ângulo de abraçamento $\\beta$).",
        "Listar alavancas da exponencial: aumentar $\\beta$ (polia guia/esticador), aumentar $\\mu$ (revestimento/perfil em V) ou usar correia dentada (vínculo de forma, não atrito!).",
        "Alertar sobre a carga radial excessiva que esticar demais a correia gera nos mancais."
      ],
      "promptGuru": "Estou no desafio aberto 'Para ir Além' de Transmissões (M6 - CDIN): resolver o escorregamento na polia menor de uma correia sem esticar excessivamente e destruir os rolamentos. Me conduza com perguntas socráticas!"
    },
    "leiturasEProjetos": [
      {
        "tipo": "Leitura",
        "titulo": "Norton — Cinemática e Dinâmica dos Mecanismos",
        "texto": "Referência excelente para trens planetários, correias e análise gráfica de mecanismos."
      },
      {
        "tipo": "Leitura",
        "titulo": "Shigley — Projeto de Engenharia Mecânica",
        "texto": "Cap. 13 e 17: engrenagens evolventes e projeto completo de correias."
      },
      {
        "tipo": "Projeto",
        "titulo": "Relação de transmissão da bicicleta",
        "texto": "Meça dentes da coroa/catraca, calcule o desenvolvimento por pedalada e compare com a velocidade medida no GPS/app."
      }
    ]
  },
  "referencias": [
    {
      "autor": "AWANO, C. M.",
      "obra": "Dinâmica Aplicada à Engenharia. FHO/CEMAD, 2019.",
      "onde": "Capítulo 4.1.7 — Rotação de Corpos Rígidos e Transmissões Mecânicas."
    },
    {
      "autor": "HIBBELER, R. C.",
      "obra": "Dinâmica: Mecânica para Engenharia. 14ª ed., Pearson, 2017.",
      "onde": "Seção 16.3 — Rotação em Torno de um Eixo Fixo."
    },
    {
      "autor": "BEER, F. P.; JOHNSTON, E. R. et al.",
      "obra": "Mecânica Vetorial para Engenheiros: Dinâmica. 11ª ed., McGraw-Hill, 2019.",
      "onde": "Seção 15.3 — Rotação em Torno de um Eixo Fixo."
    }
  ]
};
})();
