/* =========================================================================
   CDIN — Saiba Mais • Módulo M7: Momento de Inércia de Massa
   Prof. Dr. Pedro Ivo Brasil • Alinhamento 1:1 com .conceito-slide (t1–t4)
   Exposição gráfica de alta precisão (SVGs gerados matematicamente)
   ========================================================================= */
(function () {
  'use strict';
  window.CFIS_SAIBA_MAIS = window.CFIS_SAIBA_MAIS || {};
  window.CFIS_SAIBA_MAIS.m7 = {
  "codigo": "M7",
  "unidade": "Unidade 2",
  "titulo": "Momento de Inércia de Massa",
  "subtitulo": "Significado físico de I = Σm·r², cálculo por integração contínua ∫r²dm, tabela clássica de fatores c = I/(MR²) e raio de giração k (Awano Cap. 5.1.1–5.1.2).",
  "arquivoModulo": "modulos/m7-momento-inercia.html",
  "topicos": [
    {
      "id": "t1",
      "kicker": "Tópico 1 de 4 • Significado Físico",
      "tituloCurto": "O que é Momento de Inércia (I)?",
      "titulo": "O que é o Momento de Inércia (I)?",
      "resumoExpandido": "Na translação, a massa $m$ mede a resistência a acelerar. Na rotação, o <strong>momento de inércia $I = \\sum m_i r_i^2$</strong> (unidade SI <code>kg·m²</code>) mede a resistência a acelerar angularmente — e depende dramaticamente da <strong>distância ao quadrado ($r^2$)</strong> até o eixo escolhido!",
      "introducao": "<p>Um patinador gira rápido ao recolher os braços e desacelera ao abri-los — embora sua massa não tenha mudado em 1 grama! O que mudou foi o <strong>momento de inércia $I$</strong>, que pondera cada pedaço de massa pelo <em>quadrado</em> de sua distância ao eixo de rotação.</p>\n<figure class=\"sm-figura-inline\">\n  <svg viewBox=\"0 0 720 224\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"Comparação de duas barras de mesma massa com massas próximas ou afastadas do eixo\" font-family='-apple-system,BlinkMacSystemFont,Segoe UI,Roboto,Helvetica,Arial,sans-serif'><rect x=\"1\" y=\"1\" width=\"718\" height=\"222\" rx=\"12\" fill=\"#FFFFFF\" stroke=\"#FED7AA\" stroke-width=\"1.5\"/>\n<text x=\"360.0\" y=\"21.0\" text-anchor=\"middle\" font-size=\"11.0\" font-weight=\"800\" fill=\"#9A3412\">Mesma Massa Total (2 kg) — Distribuições de I Radicalmente Diferentes!</text>\n<rect x=\"24.0\" y=\"42.0\" width=\"322.0\" height=\"162.0\" rx=\"10\" fill=\"#F0FDF4\" stroke=\"#15803D\" stroke-width=\"1.3\"/>\n<text x=\"185.0\" y=\"62.0\" text-anchor=\"middle\" font-size=\"9.2\" font-weight=\"800\" fill=\"#15803D\">(A) Massas Perto do Eixo (r = 0,2 m)</text>\n<line x1=\"185.0\" y1=\"76.0\" x2=\"185.0\" y2=\"148.0\" stroke=\"#334155\" stroke-width=\"2.5\" stroke-dasharray=\"4,2\"/>\n<line x1=\"95.0\" y1=\"112.0\" x2=\"275.0\" y2=\"112.0\" stroke=\"#334155\" stroke-width=\"4\"/>\n<circle cx=\"145.0\" cy=\"112.0\" r=\"14.0\" fill=\"#15803D\" stroke=\"#FFF\" stroke-width=\"1.5\"/>\n<text x=\"145.0\" y=\"116.0\" text-anchor=\"middle\" font-size=\"7.2\" font-weight=\"800\" fill=\"#FFF\">1 kg</text>\n<circle cx=\"225.0\" cy=\"112.0\" r=\"14.0\" fill=\"#15803D\" stroke=\"#FFF\" stroke-width=\"1.5\"/>\n<text x=\"225.0\" y=\"116.0\" text-anchor=\"middle\" font-size=\"7.2\" font-weight=\"800\" fill=\"#FFF\">1 kg</text>\n<rect x=\"44.0\" y=\"158.0\" width=\"282.0\" height=\"34.0\" rx=\"6\" fill=\"#FFF\" stroke=\"#15803D\" stroke-width=\"0.9\"/>\n<text x=\"185.0\" y=\"179.0\" text-anchor=\"middle\" font-size=\"8.4\" font-weight=\"800\" fill=\"#15803D\" font-family='ui-monospace,SFMono-Regular,Menlo,Consolas,monospace'>I = 2 × (1 · 0,2²) = 0,08 kg·m²  (1×)</text>\n<rect x=\"374.0\" y=\"42.0\" width=\"322.0\" height=\"162.0\" rx=\"10\" fill=\"#FEF2F2\" stroke=\"#B91C1C\" stroke-width=\"1.3\"/>\n<text x=\"535.0\" y=\"62.0\" text-anchor=\"middle\" font-size=\"9.2\" font-weight=\"800\" fill=\"#B91C1C\">(B) Massas Afastadas (r = 0,6 m = 3×)</text>\n<line x1=\"535.0\" y1=\"76.0\" x2=\"535.0\" y2=\"148.0\" stroke=\"#334155\" stroke-width=\"2.5\" stroke-dasharray=\"4,2\"/>\n<line x1=\"415.0\" y1=\"112.0\" x2=\"655.0\" y2=\"112.0\" stroke=\"#334155\" stroke-width=\"4\"/>\n<circle cx=\"425.0\" cy=\"112.0\" r=\"14.0\" fill=\"#B91C1C\" stroke=\"#FFF\" stroke-width=\"1.5\"/>\n<text x=\"425.0\" y=\"116.0\" text-anchor=\"middle\" font-size=\"7.2\" font-weight=\"800\" fill=\"#FFF\">1 kg</text>\n<circle cx=\"645.0\" cy=\"112.0\" r=\"14.0\" fill=\"#B91C1C\" stroke=\"#FFF\" stroke-width=\"1.5\"/>\n<text x=\"645.0\" y=\"116.0\" text-anchor=\"middle\" font-size=\"7.2\" font-weight=\"800\" fill=\"#FFF\">1 kg</text>\n<rect x=\"394.0\" y=\"158.0\" width=\"282.0\" height=\"34.0\" rx=\"6\" fill=\"#FFF\" stroke=\"#B91C1C\" stroke-width=\"0.9\"/>\n<text x=\"535.0\" y=\"179.0\" text-anchor=\"middle\" font-size=\"8.4\" font-weight=\"800\" fill=\"#B91C1C\" font-family='ui-monospace,SFMono-Regular,Menlo,Consolas,monospace'>I = 2 × (1 · 0,6²) = 0,72 kg·m²  (9×!)</text></svg>\n  <figcaption><strong>O poder de $r^2$:</strong> triplicar a distância das duas massas de $1\\,\\text{kg}$ até o eixo (de $0{,}2$ para $0{,}6\\,\\text{m}$) mantém $M = 2\\,\\text{kg}$, mas multiplica o momento de inércia por <strong>9 vezes</strong> ($0{,}08 \\to 0{,}72\\,\\text{kg}\\cdot\\text{m}^2$)!</figcaption>\n</figure>\n<div class=\"sm-tabela-wrap\">\n  <table class=\"sm-tabela\">\n    <thead>\n      <tr><th>Grandeza Linear</th><th>Grandeza Rotacional</th><th>Unidade SI</th><th>Relação Física</th></tr>\n    </thead>\n    <tbody>\n      <tr><td><strong>Massa m</strong></td><td class=\"num\">Inércia I</td><td class=\"num\">kg·m²</td><td>Resistência à aceleração</td></tr>\n      <tr><td><strong>Força F = m·a</strong></td><td class=\"num\">Torque τ = I·α</td><td class=\"num\">N·m</td><td>Dinâmica de rotação</td></tr>\n      <tr><td><strong>Momento p = m·v</strong></td><td class=\"num\">Mom. angular L = I·ω</td><td class=\"num\">kg·m²/s</td><td>Conservação</td></tr>\n      <tr><td><strong>Energia K = ½mv²</strong></td><td class=\"num\">K<sub>rot</sub> = ½Iω²</td><td class=\"num\">J</td><td>Armazenamento energético</td></tr>\n    </tbody>\n  </table>\n</div>\n<div class=\"sm-discussao\">\n  <strong class=\"sm-disc-tit\">Discussão de Engenharia • Quando Querer I Grande vs. I Pequeno?</strong>\n  Em um <strong>volante de inércia (flywheel)</strong> de motor ou prensa, queremos $I$ máximo com pouca massa — logo colocamos aço espesso na borda externa. Já em <strong>rodas automotivas, discos de freio e braços de robô</strong>, queremos $I$ mínimo para acelerar e frear com menor energia e menor desgaste (ODS 9 e 12)!\n</div>",
      "ponteMatematica": [
        "<strong>Definição discreta:</strong> $I = \\sum_{i=1}^n m_i r_i^2$ (sempre $\\ge 0$, pois $m_i > 0$ e $r_i^2 \\ge 0$!).",
        "<strong>$r_i$ é a distância perpendicular ao eixo:</strong> massas situadas exatamente <em>sobre</em> o eixo contribuem com $0$!",
        "<strong>Unidade SI:</strong> $\\text{kg}\\cdot\\text{m}^2$ (atenção: não confundir com o momento de área $I_x$ em $\\text{m}^4$ da Resistência dos Materiais!).",
        "<strong>Aditividade:</strong> para vários corpos girando em torno do mesmo eixo, basta somar: $I_{\\text{tot}} = I_1 + I_2 + \\dots$."
      ],
      "svg": "<svg viewBox=\"0 0 760 434\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"Crescimento quadrático da contribuição m·r² ao momento de inércia de uma partícula\" font-family='-apple-system,BlinkMacSystemFont,Segoe UI,Roboto,Helvetica,Arial,sans-serif'><rect x=\"1\" y=\"1\" width=\"758\" height=\"432\" rx=\"12\" fill=\"#FFFFFF\" stroke=\"#FED7AA\" stroke-width=\"1.5\"/>\n<text x=\"380.0\" y=\"23.0\" text-anchor=\"middle\" font-size=\"12.6\" font-weight=\"800\" fill=\"#9A3412\">Momento de Inércia Discreto  I = Σ m<tspan baseline-shift=\"sub\" font-size=\"72%\">i</tspan> · r<tspan baseline-shift=\"sub\" font-size=\"72%\">i</tspan>²  — Sensibilidade Quadrática ao Raio</text>\n<rect x=\"62.0\" y=\"62.0\" width=\"462.0\" height=\"232.0\" fill=\"#FAFBFD\" stroke=\"#E2E8F0\" stroke-width=\"1\"/>\n<line x1=\"62.0\" y1=\"62.0\" x2=\"62.0\" y2=\"294.0\" stroke=\"#E2E8F0\" stroke-width=\"0.9\"/>\n<text x=\"62.0\" y=\"305.5\" text-anchor=\"middle\" font-size=\"8.4\" font-weight=\"500\" fill=\"#64748B\" font-family='ui-monospace,SFMono-Regular,Menlo,Consolas,monospace'>0</text>\n<line x1=\"177.5\" y1=\"62.0\" x2=\"177.5\" y2=\"294.0\" stroke=\"#E2E8F0\" stroke-width=\"0.9\"/>\n<text x=\"177.5\" y=\"305.5\" text-anchor=\"middle\" font-size=\"8.4\" font-weight=\"500\" fill=\"#64748B\" font-family='ui-monospace,SFMono-Regular,Menlo,Consolas,monospace'>0,2</text>\n<line x1=\"293.0\" y1=\"62.0\" x2=\"293.0\" y2=\"294.0\" stroke=\"#E2E8F0\" stroke-width=\"0.9\"/>\n<text x=\"293.0\" y=\"305.5\" text-anchor=\"middle\" font-size=\"8.4\" font-weight=\"500\" fill=\"#64748B\" font-family='ui-monospace,SFMono-Regular,Menlo,Consolas,monospace'>0,5</text>\n<line x1=\"408.5\" y1=\"62.0\" x2=\"408.5\" y2=\"294.0\" stroke=\"#E2E8F0\" stroke-width=\"0.9\"/>\n<text x=\"408.5\" y=\"305.5\" text-anchor=\"middle\" font-size=\"8.4\" font-weight=\"500\" fill=\"#64748B\" font-family='ui-monospace,SFMono-Regular,Menlo,Consolas,monospace'>0,8</text>\n<line x1=\"524.0\" y1=\"62.0\" x2=\"524.0\" y2=\"294.0\" stroke=\"#E2E8F0\" stroke-width=\"0.9\"/>\n<text x=\"524.0\" y=\"305.5\" text-anchor=\"middle\" font-size=\"8.4\" font-weight=\"500\" fill=\"#64748B\" font-family='ui-monospace,SFMono-Regular,Menlo,Consolas,monospace'>1</text>\n<line x1=\"62.0\" y1=\"294.0\" x2=\"524.0\" y2=\"294.0\" stroke=\"#E2E8F0\" stroke-width=\"0.9\"/>\n<text x=\"57.0\" y=\"297.0\" text-anchor=\"end\" font-size=\"8.3\" font-weight=\"500\" fill=\"#64748B\" font-family='ui-monospace,SFMono-Regular,Menlo,Consolas,monospace'>0</text>\n<line x1=\"62.0\" y1=\"241.3\" x2=\"524.0\" y2=\"241.3\" stroke=\"#E2E8F0\" stroke-width=\"0.9\"/>\n<text x=\"57.0\" y=\"244.3\" text-anchor=\"end\" font-size=\"8.3\" font-weight=\"500\" fill=\"#64748B\" font-family='ui-monospace,SFMono-Regular,Menlo,Consolas,monospace'>0,5</text>\n<line x1=\"62.0\" y1=\"188.5\" x2=\"524.0\" y2=\"188.5\" stroke=\"#E2E8F0\" stroke-width=\"0.9\"/>\n<text x=\"57.0\" y=\"191.5\" text-anchor=\"end\" font-size=\"8.3\" font-weight=\"500\" fill=\"#64748B\" font-family='ui-monospace,SFMono-Regular,Menlo,Consolas,monospace'>1</text>\n<line x1=\"62.0\" y1=\"135.8\" x2=\"524.0\" y2=\"135.8\" stroke=\"#E2E8F0\" stroke-width=\"0.9\"/>\n<text x=\"57.0\" y=\"138.8\" text-anchor=\"end\" font-size=\"8.3\" font-weight=\"500\" fill=\"#64748B\" font-family='ui-monospace,SFMono-Regular,Menlo,Consolas,monospace'>1,5</text>\n<line x1=\"62.0\" y1=\"83.1\" x2=\"524.0\" y2=\"83.1\" stroke=\"#E2E8F0\" stroke-width=\"0.9\"/>\n<text x=\"57.0\" y=\"86.1\" text-anchor=\"end\" font-size=\"8.3\" font-weight=\"500\" fill=\"#64748B\" font-family='ui-monospace,SFMono-Regular,Menlo,Consolas,monospace'>2</text>\n<line x1=\"62.0\" y1=\"294.0\" x2=\"524.0\" y2=\"294.0\" stroke=\"#334155\" stroke-width=\"1.35\"/>\n<line x1=\"62.0\" y1=\"62.0\" x2=\"62.0\" y2=\"294.0\" stroke=\"#334155\" stroke-width=\"1.35\"/>\n<text x=\"62.0\" y=\"56.5\" text-anchor=\"start\" font-size=\"9.9\" font-weight=\"800\" fill=\"#9A3412\">Contribuição I(r) = m·r² para uma partícula de m = 2 kg</text>\n<text x=\"524.0\" y=\"56.5\" text-anchor=\"end\" font-size=\"8.2\" font-weight=\"600\" fill=\"#64748B\">kg·m²</text>\n<text x=\"293.0\" y=\"317.0\" text-anchor=\"middle\" font-size=\"9.0\" font-weight=\"700\" fill=\"#334155\">Distância perpendicular ao eixo r (m)</text>\n<path d=\"M62.0,294.0 L62.0,294.0 L67.8,294.0 L73.5,293.9 L79.3,293.7 L85.1,293.5 L90.9,293.2 L96.7,292.8 L102.4,292.4 L108.2,291.9 L114.0,291.3 L119.8,290.7 L125.5,290.0 L131.3,289.3 L137.1,288.4 L142.8,287.5 L148.6,286.6 L154.4,285.6 L160.2,284.5 L165.9,283.3 L171.7,282.1 L177.5,280.8 L183.3,279.5 L189.1,278.1 L194.8,276.6 L200.6,275.0 L206.4,273.4 L212.2,271.7 L217.9,270.0 L223.7,268.2 L229.5,266.3 L235.2,264.3 L241.0,262.3 L246.8,260.3 L252.6,258.1 L258.4,255.9 L264.1,253.6 L269.9,251.3 L275.7,248.9 L281.4,246.4 L287.2,243.9 L293.0,241.3 L298.8,238.6 L304.6,235.9 L310.3,233.1 L316.1,230.2 L321.9,227.3 L327.6,224.3 L333.4,221.2 L339.2,218.1 L345.0,214.9 L350.8,211.6 L356.5,208.3 L362.3,204.9 L368.1,201.4 L373.9,197.9 L379.6,194.3 L385.4,190.7 L391.2,186.9 L396.9,183.1 L402.7,179.3 L408.5,175.4 L414.3,171.4 L420.1,167.3 L425.8,163.2 L431.6,159.0 L437.4,154.8 L443.1,150.5 L448.9,146.1 L454.7,141.6 L460.5,137.1 L466.2,132.5 L472.0,127.9 L477.8,123.2 L483.6,118.4 L489.4,113.5 L495.1,108.6 L500.9,103.7 L506.7,98.6 L512.5,93.5 L518.2,88.3 L524.0,83.1 L524.0,294.0 Z\" fill=\"rgba(154,52,18,0.14)\"/>\n<path d=\"M62.0,294.0 L65.8,294.0 L69.7,293.9 L73.5,293.9 L77.4,293.8 L81.2,293.6 L85.1,293.5 L89.0,293.3 L92.8,293.1 L96.7,292.8 L100.5,292.5 L104.3,292.2 L108.2,291.9 L112.1,291.5 L115.9,291.1 L119.8,290.7 L123.6,290.3 L127.5,289.8 L131.3,289.3 L135.1,288.7 L139.0,288.1 L142.8,287.5 L146.7,286.9 L150.6,286.3 L154.4,285.6 L158.2,284.8 L162.1,284.1 L165.9,283.3 L169.8,282.5 L173.7,281.7 L177.5,280.8 L181.4,279.9 L185.2,279.0 L189.1,278.1 L192.9,277.1 L196.8,276.1 L200.6,275.0 L204.5,273.9 L208.3,272.9 L212.2,271.7 L216.0,270.6 L219.8,269.4 L223.7,268.2 L227.6,266.9 L231.4,265.6 L235.2,264.3 L239.1,263.0 L242.9,261.6 L246.8,260.3 L250.7,258.8 L254.5,257.4 L258.4,255.9 L262.2,254.4 L266.0,252.9 L269.9,251.3 L273.8,249.7 L277.6,248.1 L281.4,246.4 L285.3,244.7 L289.1,243.0 L293.0,241.3 L296.9,239.5 L300.7,237.7 L304.6,235.9 L308.4,234.0 L312.2,232.1 L316.1,230.2 L319.9,228.3 L323.8,226.3 L327.6,224.3 L331.5,222.2 L335.4,220.2 L339.2,218.1 L343.0,215.9 L346.9,213.8 L350.8,211.6 L354.6,209.4 L358.5,207.2 L362.3,204.9 L366.1,202.6 L370.0,200.3 L373.9,197.9 L377.7,195.5 L381.6,193.1 L385.4,190.7 L389.2,188.2 L393.1,185.7 L396.9,183.1 L400.8,180.6 L404.7,178.0 L408.5,175.4 L412.3,172.7 L416.2,170.0 L420.1,167.3 L423.9,164.6 L427.8,161.8 L431.6,159.0 L435.4,156.2 L439.3,153.3 L443.1,150.5 L447.0,147.5 L450.9,144.6 L454.7,141.6 L458.5,138.6 L462.4,135.6 L466.2,132.5 L470.1,129.4 L474.0,126.3 L477.8,123.2 L481.6,120.0 L485.5,116.8 L489.4,113.5 L493.2,110.3 L497.1,107.0 L500.9,103.7 L504.8,100.3 L508.6,96.9 L512.5,93.5 L516.3,90.1 L520.2,86.6 L524.0,83.1\" fill=\"none\" stroke=\"#9A3412\" stroke-width=\"2.8\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<circle cx=\"177.5\" cy=\"280.8\" r=\"3.8\" fill=\"#15803D\" stroke=\"#FFF\" stroke-width=\"1.2\"/>\n<rect x=\"174.4\" y=\"259.0\" width=\"70.2\" height=\"13.0\" rx=\"3\" fill=\"#FFF\" stroke=\"#15803D\" stroke-width=\"0.8\" opacity=\"0.94\"/>\n<text x=\"209.5\" y=\"268.8\" text-anchor=\"middle\" font-size=\"7.8\" font-weight=\"800\" fill=\"#15803D\">r=0,25 → 0,125</text>\n<circle cx=\"293.0\" cy=\"241.3\" r=\"3.8\" fill=\"#B45309\" stroke=\"#FFF\" stroke-width=\"1.2\"/>\n<rect x=\"281.2\" y=\"219.5\" width=\"87.6\" height=\"13.0\" rx=\"3\" fill=\"#FFF\" stroke=\"#B45309\" stroke-width=\"0.8\" opacity=\"0.94\"/>\n<text x=\"325.0\" y=\"229.3\" text-anchor=\"middle\" font-size=\"7.8\" font-weight=\"800\" fill=\"#B45309\">r=0,50 → 0,50 (4×)</text>\n<circle cx=\"524.0\" cy=\"83.1\" r=\"3.8\" fill=\"#B91C1C\" stroke=\"#FFF\" stroke-width=\"1.2\"/>\n<rect x=\"427.8\" y=\"61.3\" width=\"96.4\" height=\"13.0\" rx=\"3\" fill=\"#FFF\" stroke=\"#B91C1C\" stroke-width=\"0.8\" opacity=\"0.94\"/>\n<text x=\"476.0\" y=\"71.1\" text-anchor=\"middle\" font-size=\"7.8\" font-weight=\"800\" fill=\"#B91C1C\">r=1,00 → 2,00 (16×!)</text>\n<rect x=\"62.0\" y=\"336.0\" width=\"462.0\" height=\"76.0\" rx=\"9\" fill=\"#FFF7ED\" stroke=\"#FED7AA\" stroke-width=\"1.2\"/>\n<text x=\"293.0\" y=\"358.0\" text-anchor=\"middle\" font-size=\"8.6\" font-weight=\"800\" fill=\"#9A3412\">CONSEQUÊNCIA NA ENGENHARIA (PROJETO DE VOLANTES vs. RODAS LEVES)</text>\n<text x=\"293.0\" y=\"378.0\" text-anchor=\"middle\" font-size=\"8.1\" font-weight=\"800\" fill=\"#15803D\">Para MAXIMIZAR I (volante): concentre massa na borda externa!</text>\n<text x=\"293.0\" y=\"396.0\" text-anchor=\"middle\" font-size=\"8.0\" font-weight=\"800\" fill=\"#0369A1\">Para MINIMIZAR I (roda esportiva/braço robótico): concentre massa perto do eixo!</text>\n<rect x=\"544.0\" y=\"62.0\" width=\"196.0\" height=\"202.0\" rx=\"9\" fill=\"#F8FAFC\" stroke=\"#FED7AA\" stroke-width=\"1.35\"/>\n<text x=\"642.0\" y=\"80.0\" text-anchor=\"middle\" font-size=\"9.5\" font-weight=\"800\" fill=\"#9A3412\">TRANSLAÇÃO ↔ ROTAÇÃO</text>\n<text x=\"642.0\" y=\"96.0\" text-anchor=\"middle\" font-size=\"8.4\" font-weight=\"800\" fill=\"#334155\" font-family='ui-monospace,SFMono-Regular,Menlo,Consolas,monospace'>Massa m [kg]</text>\n<text x=\"642.0\" y=\"110.5\" text-anchor=\"middle\" font-size=\"8.4\" font-weight=\"600\" fill=\"#1E293B\">propriedade intrínseca</text>\n<text x=\"642.0\" y=\"125.0\" text-anchor=\"middle\" font-size=\"8.4\" font-weight=\"800\" fill=\"#9A3412\" font-family='ui-monospace,SFMono-Regular,Menlo,Consolas,monospace'>Inércia I [kg·m²]</text>\n<text x=\"642.0\" y=\"139.5\" text-anchor=\"middle\" font-size=\"8.4\" font-weight=\"600\" fill=\"#1E293B\">DEPENDE do eixo escolhido!</text>\n<text x=\"642.0\" y=\"154.0\" text-anchor=\"middle\" font-size=\"8.4\" font-weight=\"780\" fill=\"#0369A1\" font-family='ui-monospace,SFMono-Regular,Menlo,Consolas,monospace'>K<tspan baseline-shift=\"sub\" font-size=\"72%\">lin</tspan> = ½ m v²</text>\n<text x=\"642.0\" y=\"168.5\" text-anchor=\"middle\" font-size=\"8.4\" font-weight=\"780\" fill=\"#15803D\" font-family='ui-monospace,SFMono-Regular,Menlo,Consolas,monospace'>K<tspan baseline-shift=\"sub\" font-size=\"72%\">rot</tspan> = ½ I ω²</text>\n<text x=\"642.0\" y=\"183.0\" text-anchor=\"middle\" font-size=\"8.4\" font-weight=\"780\" fill=\"#B45309\" font-family='ui-monospace,SFMono-Regular,Menlo,Consolas,monospace'>F = m·a  ↔  τ = I·α</text>\n<rect x=\"544.0\" y=\"282.0\" width=\"196.0\" height=\"130.0\" rx=\"9\" fill=\"#FEF2F2\" stroke=\"#B91C1C\" stroke-width=\"1.35\"/>\n<text x=\"642.0\" y=\"300.0\" text-anchor=\"middle\" font-size=\"9.5\" font-weight=\"800\" fill=\"#B91C1C\">⚠ I NÃO É FIXO!</text>\n<text x=\"642.0\" y=\"316.0\" text-anchor=\"middle\" font-size=\"8.4\" font-weight=\"600\" fill=\"#1E293B\">Diferente da massa m, o</text>\n<text x=\"642.0\" y=\"330.5\" text-anchor=\"middle\" font-size=\"8.4\" font-weight=\"600\" fill=\"#1E293B\">momento de inércia I MUDA</text>\n<text x=\"642.0\" y=\"345.0\" text-anchor=\"middle\" font-size=\"8.4\" font-weight=\"600\" fill=\"#1E293B\">se você mudar o eixo!</text>\n<text x=\"642.0\" y=\"359.5\" text-anchor=\"middle\" font-size=\"8.4\" font-weight=\"800\" fill=\"#B91C1C\">Pergunte SEMPRE:</text>\n<text x=\"642.0\" y=\"374.0\" text-anchor=\"middle\" font-size=\"8.4\" font-weight=\"800\" fill=\"#B91C1C\">“em relação a QUAL eixo?”</text></svg>",
      "legendaSvg": "Curva quadrática I(r) = 2r² mostrando salto de 16× ao quadruplicar o raio, tabela comparativa translação ↔ rotação e alerta de dependência do eixo.",
      "deducao": {
        "titulo": "Dedução passo a passo: surgimento natural de I pela energia cinética",
        "condicao": "Sistema rígido de n partículas girando com velocidade angular ω em torno de eixo fixo.",
        "passos": [
          {
            "titulo": "Energia cinética de cada partícula i",
            "eq": "$$K_i = \\frac{1}{2}m_i v_i^2 = \\frac{1}{2}m_i (\\omega r_i)^2$$",
            "explicacao": "Cada partícula tem velocidade tangencial $v_i = \\omega r_i$ proporcional ao seu raio."
          },
          {
            "titulo": "Soma sobre todas as partículas",
            "eq": "$$K_{\\text{rot}} = \\sum_{i=1}^n \\frac{1}{2}m_i r_i^2 \\omega^2 = \\frac{1}{2}\\left(\\sum_{i=1}^n m_i r_i^2\\right)\\omega^2$$",
            "explicacao": "Como o corpo é rígido, $\\omega^2$ é igual para todas as partículas e sai da somatória!"
          },
          {
            "titulo": "Definição do momento de inércia de massa",
            "eq": "$$I \\equiv \\sum_{i=1}^n m_i r_i^2 \\implies K_{\\text{rot}} = \\frac{1}{2}I\\omega^2$$",
            "explicacao": "O termo entre parênteses faz exatamente o papel da massa na energia cinética linear."
          },
          {
            "titulo": "Sensibilidade ao raio (2 kg a 0,2 m vs. 0,6 m)",
            "eq": "$$\\frac{I_B}{I_A} = \\left(\\frac{0{,}6}{0{,}2}\\right)^2 = 3^2 = 9\\times$$",
            "explicacao": "Afastar a massa é quadraticamente mais eficaz do que aumentar a massa!"
          }
        ]
      },
      "exemploResolvido": {
        "enunciado": "<strong>(Rotor em Cruz)</strong> Quatro massas pontuais ($m = 2\\,\\text{kg}$ cada) estão nos vértices de um quadrado de lado $L = 0{,}8\\,\\text{m}$. Calcule $I$ em relação: (a) ao eixo central ⊥ ao plano e (b) a um eixo passando por duas massas vizinhas.",
        "solucao": "<ol style='margin-left:1.2rem;display:flex;flex-direction:column;gap:0.25rem;'><li><strong>(a) Eixo no centro:</strong> distância até cada vértice é metade da diagonal: $r = \\frac{0{,}8\\sqrt{2}}{2} = 0{,}566\\,\\text{m} \\implies r^2 = 0{,}32\\,\\text{m}^2$. Assim $I_c = 4(2)(0{,}32) = \\mathbf{2{,}56\\,\\text{kg}\\cdot\\text{m}^2}$.</li><li><strong>(b) Eixo em duas massas:</strong> duas massas têm $r = 0$ e duas têm $r = 0{,}8\\,\\text{m}$.</li><li><strong>Resultado (b):</strong> $I_b = 0 + 0 + 2(0{,}8^2) + 2(0{,}8^2) = 4(0{,}64) = \\mathbf{2{,}56\\,\\text{kg}\\cdot\\text{m}^2}$.</li></ol>",
        "verificacao": "Pelo Teorema dos Eixos Perpendicular ($I_z = I_x + I_y$): aqui $I_x$ e $I_y$ pelo centro são $4(2)(0{,}4^2) = 1{,}28$, logo $I_z = 1{,}28 + 1{,}28 = \\mathbf{2{,}56\\,\\text{kg}\\cdot\\text{m}^2}$ ✓."
      },
      "simbolos": [
        {
          "simbolo": "$I$",
          "nome": "Momento de inércia de massa",
          "detalhe": "kg·m² — sempre relativo a um eixo"
        },
        {
          "simbolo": "$r_i$",
          "nome": "Distância perpendicular",
          "detalhe": "m — menor distância do ponto ao eixo"
        },
        {
          "simbolo": "$m_i$",
          "nome": "Massa da partícula",
          "detalhe": "kg"
        },
        {
          "simbolo": "$K_{\\text{rot}}$",
          "nome": "Energia rotacional",
          "detalhe": "J — ½ I ω²"
        }
      ],
      "aplicacoes": [
        {
          "titulo": "Rodas de Liga Leve vs. Aço no Automobilismo",
          "texto": "Reduzir $1\\,\\text{kg}$ na borda do aro/pneu equivale a muito mais ganho de aceleração do que reduzir $1\\,\\text{kg}$ no teto do carro, pois o motor precisa vencer $I\\alpha$ além de $ma$!",
          "metrica": "A energia rotacional de uma roda adiciona $m_{\\text{eq}} = I/R^2$ à massa aparente do veículo."
        },
        {
          "titulo": "Balanceamento de Virabrequins e Turbinas",
          "texto": "A distribuição radial de massa define não só a inércia $I$ mas também a suavidade de marcha e o nível de vibração nos mancais.",
          "metrica": "Grau de qualidade de balanceamento ISO 1940 (G2.5 a G6.3 em rotores industriais)."
        }
      ],
      "historia": "O conceito de momento de inércia foi batizado e sistematizado por <strong>Leonhard Euler</strong> em 1765 (<em>Theoria Motus Corporum Solidorum</em>), unificando a dinâmica de rotação ao introduzir a grandeza análoga à massa de Newton.",
      "errosComuns": [
        {
          "titulo": "Esquecer de elevar r ao quadrado",
          "armadilha": "Calcular $I = \\sum m_i r_i$ (errando tanto o número quanto a unidade para $\\text{kg}\\cdot\\text{m}$).",
          "exemploCorreto": "A definição é sempre $I = \\sum m_i \\mathbf{r_i^2}$ (unidade $\\text{kg}\\cdot\\text{m}^2$).",
          "comoEvitar": "Cheque a unidade ao lado do resultado final."
        },
        {
          "titulo": "Usar distância em 3D em vez da distância perpendicular ao eixo",
          "armadilha": "Em eixo $z$, incluir a coordenada $z^2$ no raio $r^2$.",
          "exemploCorreto": "A distância ao eixo $z$ usa apenas as coordenadas normais: $r^2 = x^2 + y^2$!",
          "comoEvitar": "Desenhe a projeção ortogonal da massa sobre o eixo."
        },
        {
          "titulo": "Achar que I é propriedade fixa do corpo (como m)",
          "armadilha": "Usar o mesmo $I$ quando o eixo muda do centro para a borda.",
          "exemploCorreto": "Mudar o eixo altera $r_i$ e muda completamente $I$ (veja Steiner em M8!).",
          "comoEvitar": "Escreva sempre o subscrito do eixo: $I_O$, $I_{\\text{cm}}$ ou $I_z$."
        },
        {
          "titulo": "Confundir I de massa (kg·m²) com I de área (m⁴)",
          "armadilha": "Pegar $\\frac{\\pi R^4}{4}$ de Resistência dos Materiais em um problema de torque $\\tau = I\\alpha$.",
          "exemploCorreto": "Em Dinâmica usamos momento de inércia de <strong>massa</strong>: $\\frac{1}{2}MR^2$ ($\\text{kg}\\cdot\\text{m}^2$).",
          "comoEvitar": "Confirme a presença da massa $M$ na fórmula."
        }
      ]
    },
    {
      "id": "t2",
      "kicker": "Tópico 2 de 4 • Integração",
      "tituloCurto": "Corpos Rígidos Contínuos (∫ r² dm)",
      "titulo": "Corpos Rígidos Contínuos (∫ r² dm)",
      "resumoExpandido": "Para um corpo contínuo homogêneo, substituímos o somatório por uma <strong>integral $I = \\int r^2\\,dm$</strong> sobre todo o sólido, escolhendo elementos diferenciais $dm$ em que todos os pontos fiquem à <em>mesma distância $r$</em> do eixo.",
      "introducao": "<p>De onde vêm as fórmulas clássicas $\\frac{1}{12}ML^2$ da barra e $\\frac{1}{2}MR^2$ do disco? Elas nascem diretamente da integral $I = \\int r^2\\,dm$ — escolhendo um elemento geométrico esperto (fatia fina ou casca cilíndrica) para transformar uma integral 3D em uma integral 1D trivial!</p>\n<figure class=\"sm-figura-inline\">\n  <svg viewBox=\"0 0 720 224\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"Elemento infinitesimal dm em uma barra delgada e em um disco maciço\" font-family='-apple-system,BlinkMacSystemFont,Segoe UI,Roboto,Helvetica,Arial,sans-serif'><rect x=\"1\" y=\"1\" width=\"718\" height=\"222\" rx=\"12\" fill=\"#FFFFFF\" stroke=\"#FED7AA\" stroke-width=\"1.5\"/>\n<text x=\"360.0\" y=\"21.0\" text-anchor=\"middle\" font-size=\"11.0\" font-weight=\"800\" fill=\"#9A3412\">Decomposição em Elementos dm para Integrar  I = ∫ r² dm</text>\n<rect x=\"24.0\" y=\"42.0\" width=\"322.0\" height=\"162.0\" rx=\"10\" fill=\"#FAFBFD\" stroke=\"#E2E8F0\" stroke-width=\"1.2\"/>\n<text x=\"185.0\" y=\"62.0\" text-anchor=\"middle\" font-size=\"9.1\" font-weight=\"800\" fill=\"#9A3412\">(A) Barra Delgada Uniforme (dm = λ·dx)</text>\n<rect x=\"62.0\" y=\"106.0\" width=\"246.0\" height=\"16.0\" rx=\"3\" fill=\"#FFF7ED\" stroke=\"#9A3412\" stroke-width=\"2\"/>\n<line x1=\"185.0\" y1=\"78.0\" x2=\"185.0\" y2=\"146.0\" stroke=\"#334155\" stroke-width=\"2.0\" stroke-dasharray=\"4,2\"/>\n<text x=\"185.0\" y=\"158.0\" text-anchor=\"middle\" font-size=\"7.6\" font-weight=\"700\" fill=\"#334155\">eixo CM (x=0)</text>\n<rect x=\"242.0\" y=\"106.0\" width=\"14.0\" height=\"16.0\" fill=\"#9A3412\" stroke=\"#7C2D12\" stroke-width=\"1\"/>\n<line x1=\"188.8\" y1=\"92.0\" x2=\"245.2\" y2=\"92.0\" stroke=\"#0369A1\" stroke-width=\"1.4\"/>\n<polygon points=\"249.0,92.0 243.5,94.8 243.5,89.2\" fill=\"#0369A1\"/>\n<polygon points=\"185.0,92.0 190.5,94.8 190.5,89.2\" fill=\"#0369A1\"/>\n<text x=\"217.0\" y=\"86.0\" text-anchor=\"middle\" font-size=\"8.4\" font-weight=\"800\" fill=\"#0369A1\" font-style=\"italic\">x</text>\n<text x=\"249.0\" y=\"136.0\" text-anchor=\"middle\" font-size=\"7.8\" font-weight=\"800\" fill=\"#9A3412\">dx</text>\n<text x=\"185.0\" y=\"184.0\" text-anchor=\"middle\" font-size=\"8.4\" font-weight=\"800\" fill=\"#9A3412\" font-family='ui-monospace,SFMono-Regular,Menlo,Consolas,monospace'>I<tspan baseline-shift=\"sub\" font-size=\"72%\">cm</tspan> = ∫₋L/₂⁺L/₂ x²(M/L)dx = ML² / 12</text>\n<rect x=\"374.0\" y=\"42.0\" width=\"322.0\" height=\"162.0\" rx=\"10\" fill=\"#FAFBFD\" stroke=\"#E2E8F0\" stroke-width=\"1.2\"/>\n<text x=\"535.0\" y=\"62.0\" text-anchor=\"middle\" font-size=\"9.1\" font-weight=\"800\" fill=\"#0369A1\">(B) Disco Maciço (anel dm = σ·2πr·dr)</text>\n<circle cx=\"535.0\" cy=\"114.0\" r=\"44.0\" fill=\"#F0F9FF\" stroke=\"#0369A1\" stroke-width=\"1.8\"/>\n<circle cx=\"535.0\" cy=\"114.0\" r=\"30.0\" fill=\"none\" stroke=\"#9A3412\" stroke-width=\"5.5\"/>\n<circle cx=\"535.0\" cy=\"114.0\" r=\"3.5\" fill=\"#334155\"/>\n<line x1=\"535.0\" y1=\"114.0\" x2=\"556.3\" y2=\"102.1\" stroke=\"#334155\" stroke-width=\"1.6\"/>\n<polygon points=\"560.0,100.0 556.9,104.7 554.4,100.2\" fill=\"#334155\"/>\n<text x=\"548.0\" y=\"99.0\" text-anchor=\"start\" font-size=\"8.2\" font-weight=\"800\" fill=\"#334155\" font-style=\"italic\">r</text>\n<text x=\"588.0\" y=\"122.0\" text-anchor=\"start\" font-size=\"8.0\" font-weight=\"800\" fill=\"#9A3412\">dr</text>\n<text x=\"535.0\" y=\"184.0\" text-anchor=\"middle\" font-size=\"8.4\" font-weight=\"800\" fill=\"#0369A1\" font-family='ui-monospace,SFMono-Regular,Menlo,Consolas,monospace'>I<tspan baseline-shift=\"sub\" font-size=\"72%\">cm</tspan> = ∫₀ᴿ r²(2Mr/R²)dr = ½ M R²</text></svg>\n  <figcaption><strong>Escolha do elemento $dm$:</strong> na barra, usamos uma fatia $dx$ ($dm = \\frac{M}{L}dx$); no disco, usamos um anel fino de raio $r$ e espessura $dr$ ($dm = \\sigma\\,2\\pi r\\,dr$) para que todo ponto do anel esteja à mesma distância $r$ do eixo!</figcaption>\n</figure>\n<div class=\"sm-tabela-wrap\">\n  <table class=\"sm-tabela\">\n    <thead>\n      <tr><th>Dimensão</th><th>Densidade</th><th>Elemento dm</th><th>Expressão de I</th></tr>\n    </thead>\n    <tbody>\n      <tr><td><strong>1D (barra/fio)</strong></td><td class=\"num\">λ = M / L</td><td class=\"num\">λ · dx</td><td class=\"num\">∫ x² (M/L) dx</td></tr>\n      <tr><td><strong>2D (disco/placa)</strong></td><td class=\"num\">σ = M / A</td><td class=\"num\">σ · 2πr dr</td><td class=\"num\">∫ r² (2Mr/R²) dr</td></tr>\n      <tr><td><strong>3D (sólido)</strong></td><td class=\"num\">ρ = M / V</td><td class=\"num\">ρ · dV</td><td class=\"num\">∫ r² ρ dV</td></tr>\n    </tbody>\n  </table>\n</div>\n<div class=\"sm-discussao\">\n  <strong class=\"sm-disc-tit\">Discussão de Engenharia • Por que 93,75% da Inércia de um Disco Está na Metade Externa?</strong>\n  Como o integrando do disco é $dI/dr \\propto r^3$, integrar de $0$ a $R/2$ entrega $(1/2)^4 = 1/16 = \\mathbf{6{,}25\\%}$, enquanto de $R/2$ a $R$ entrega os outros $\\mathbf{93{,}75\\%}$! Por isso volantes usam raios vazados no miolo e aro espesso na borda.\n</div>",
      "ponteMatematica": [
        "<strong>Regra de ouro da escolha de $dm$:</strong> todos os pontos de $dm$ devem ter o <em>mesmo</em> $r$ (ou usar o $I$ conhecido de um disco fino!).",
        "<strong>Eliminando a densidade:</strong> sempre expresse $\\lambda = M/L$, $\\sigma = M/(\\pi R^2)$ ou $\\rho = M/V$ para que o resultado final dependa só de $M$ e da geometria.",
        "<strong>Simetria reduz trabalho:</strong> para a barra em $[-L/2, +L/2]$, integre de $0$ a $L/2$ e multiplique por $2$.",
        "<strong>Checagem dimensional:</strong> o resultado final precisa ter a forma $c \\cdot M \\cdot (\\text{comprimento})^2$."
      ],
      "svg": "<svg viewBox=\"0 0 760 434\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"Visualização do integrando r²·(dm/dr) mostrando que a borda domina a inércia do disco\" font-family='-apple-system,BlinkMacSystemFont,Segoe UI,Roboto,Helvetica,Arial,sans-serif'><rect x=\"1\" y=\"1\" width=\"758\" height=\"432\" rx=\"12\" fill=\"#FFFFFF\" stroke=\"#FED7AA\" stroke-width=\"1.5\"/>\n<text x=\"380.0\" y=\"23.0\" text-anchor=\"middle\" font-size=\"12.6\" font-weight=\"800\" fill=\"#9A3412\">Integração Contínua no Disco — O Integrando  dI/dr = (2M/R²) · r³  (M = 4 kg, R = 0,5 m)</text>\n<rect x=\"62.0\" y=\"62.0\" width=\"462.0\" height=\"232.0\" fill=\"#FAFBFD\" stroke=\"#E2E8F0\" stroke-width=\"1\"/>\n<line x1=\"62.0\" y1=\"62.0\" x2=\"62.0\" y2=\"294.0\" stroke=\"#E2E8F0\" stroke-width=\"0.9\"/>\n<text x=\"62.0\" y=\"305.5\" text-anchor=\"middle\" font-size=\"8.4\" font-weight=\"500\" fill=\"#64748B\" font-family='ui-monospace,SFMono-Regular,Menlo,Consolas,monospace'>0</text>\n<line x1=\"154.4\" y1=\"62.0\" x2=\"154.4\" y2=\"294.0\" stroke=\"#E2E8F0\" stroke-width=\"0.9\"/>\n<text x=\"154.4\" y=\"305.5\" text-anchor=\"middle\" font-size=\"8.4\" font-weight=\"500\" fill=\"#64748B\" font-family='ui-monospace,SFMono-Regular,Menlo,Consolas,monospace'>0,1</text>\n<line x1=\"246.8\" y1=\"62.0\" x2=\"246.8\" y2=\"294.0\" stroke=\"#E2E8F0\" stroke-width=\"0.9\"/>\n<text x=\"246.8\" y=\"305.5\" text-anchor=\"middle\" font-size=\"8.4\" font-weight=\"500\" fill=\"#64748B\" font-family='ui-monospace,SFMono-Regular,Menlo,Consolas,monospace'>0,2</text>\n<line x1=\"339.2\" y1=\"62.0\" x2=\"339.2\" y2=\"294.0\" stroke=\"#E2E8F0\" stroke-width=\"0.9\"/>\n<text x=\"339.2\" y=\"305.5\" text-anchor=\"middle\" font-size=\"8.4\" font-weight=\"500\" fill=\"#64748B\" font-family='ui-monospace,SFMono-Regular,Menlo,Consolas,monospace'>0,3</text>\n<line x1=\"431.6\" y1=\"62.0\" x2=\"431.6\" y2=\"294.0\" stroke=\"#E2E8F0\" stroke-width=\"0.9\"/>\n<text x=\"431.6\" y=\"305.5\" text-anchor=\"middle\" font-size=\"8.4\" font-weight=\"500\" fill=\"#64748B\" font-family='ui-monospace,SFMono-Regular,Menlo,Consolas,monospace'>0,4</text>\n<line x1=\"524.0\" y1=\"62.0\" x2=\"524.0\" y2=\"294.0\" stroke=\"#E2E8F0\" stroke-width=\"0.9\"/>\n<text x=\"524.0\" y=\"305.5\" text-anchor=\"middle\" font-size=\"8.4\" font-weight=\"500\" fill=\"#64748B\" font-family='ui-monospace,SFMono-Regular,Menlo,Consolas,monospace'>0,5</text>\n<line x1=\"62.0\" y1=\"294.0\" x2=\"524.0\" y2=\"294.0\" stroke=\"#E2E8F0\" stroke-width=\"0.9\"/>\n<text x=\"57.0\" y=\"297.0\" text-anchor=\"end\" font-size=\"8.3\" font-weight=\"500\" fill=\"#64748B\" font-family='ui-monospace,SFMono-Regular,Menlo,Consolas,monospace'>0</text>\n<line x1=\"62.0\" y1=\"241.3\" x2=\"524.0\" y2=\"241.3\" stroke=\"#E2E8F0\" stroke-width=\"0.9\"/>\n<text x=\"57.0\" y=\"244.3\" text-anchor=\"end\" font-size=\"8.3\" font-weight=\"500\" fill=\"#64748B\" font-family='ui-monospace,SFMono-Regular,Menlo,Consolas,monospace'>1</text>\n<line x1=\"62.0\" y1=\"188.5\" x2=\"524.0\" y2=\"188.5\" stroke=\"#E2E8F0\" stroke-width=\"0.9\"/>\n<text x=\"57.0\" y=\"191.5\" text-anchor=\"end\" font-size=\"8.3\" font-weight=\"500\" fill=\"#64748B\" font-family='ui-monospace,SFMono-Regular,Menlo,Consolas,monospace'>2</text>\n<line x1=\"62.0\" y1=\"135.8\" x2=\"524.0\" y2=\"135.8\" stroke=\"#E2E8F0\" stroke-width=\"0.9\"/>\n<text x=\"57.0\" y=\"138.8\" text-anchor=\"end\" font-size=\"8.3\" font-weight=\"500\" fill=\"#64748B\" font-family='ui-monospace,SFMono-Regular,Menlo,Consolas,monospace'>3</text>\n<line x1=\"62.0\" y1=\"83.1\" x2=\"524.0\" y2=\"83.1\" stroke=\"#E2E8F0\" stroke-width=\"0.9\"/>\n<text x=\"57.0\" y=\"86.1\" text-anchor=\"end\" font-size=\"8.3\" font-weight=\"500\" fill=\"#64748B\" font-family='ui-monospace,SFMono-Regular,Menlo,Consolas,monospace'>4</text>\n<line x1=\"62.0\" y1=\"294.0\" x2=\"524.0\" y2=\"294.0\" stroke=\"#334155\" stroke-width=\"1.35\"/>\n<line x1=\"62.0\" y1=\"62.0\" x2=\"62.0\" y2=\"294.0\" stroke=\"#334155\" stroke-width=\"1.35\"/>\n<text x=\"62.0\" y=\"56.5\" text-anchor=\"start\" font-size=\"9.9\" font-weight=\"800\" fill=\"#9A3412\">Contribuição à Inércia por Raio:  dI/dr ∝ r³  (área total = ½MR² = 0,50 kg·m²)</text>\n<text x=\"524.0\" y=\"56.5\" text-anchor=\"end\" font-size=\"8.2\" font-weight=\"600\" fill=\"#64748B\">kg·m</text>\n<text x=\"293.0\" y=\"317.0\" text-anchor=\"middle\" font-size=\"9.0\" font-weight=\"700\" fill=\"#334155\">Raio r (m)</text>\n<path d=\"M62.0,294.0 L62.0,294.0 L64.9,294.0 L67.8,294.0 L70.7,294.0 L73.5,294.0 L76.4,294.0 L79.3,294.0 L82.2,294.0 L85.1,294.0 L88.0,294.0 L90.9,293.9 L93.8,293.9 L96.7,293.9 L99.5,293.9 L102.4,293.9 L105.3,293.8 L108.2,293.8 L111.1,293.7 L114.0,293.7 L116.9,293.6 L119.8,293.6 L122.6,293.5 L125.5,293.5 L128.4,293.4 L131.3,293.3 L134.2,293.2 L137.1,293.1 L140.0,293.0 L142.8,292.9 L145.7,292.7 L148.6,292.6 L151.5,292.5 L154.4,292.3 L157.3,292.1 L160.2,292.0 L163.1,291.8 L165.9,291.6 L168.8,291.4 L171.7,291.2 L174.6,290.9 L177.5,290.7 L180.4,290.5 L183.3,290.2 L186.2,289.9 L189.1,289.6 L191.9,289.3 L194.8,289.0 L197.7,288.7 L200.6,288.3 L203.5,287.9 L206.4,287.6 L209.3,287.2 L212.2,286.8 L215.0,286.3 L217.9,285.9 L220.8,285.4 L223.7,285.0 L226.6,284.5 L229.5,284.0 L232.4,283.4 L235.2,282.9 L238.1,282.3 L241.0,281.7 L243.9,281.1 L246.8,280.5 L249.7,279.9 L252.6,279.2 L255.5,278.5 L258.4,277.8 L261.2,277.1 L264.1,276.3 L267.0,275.6 L269.9,274.8 L272.8,274.0 L275.7,273.1 L278.6,272.3 L281.4,271.4 L284.3,270.5 L287.2,269.6 L290.1,268.6 L293.0,267.6 L293.0,294.0 Z\" fill=\"rgba(3,105,161,0.22)\" stroke=\"#0369A1\" stroke-width=\"1.0\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<path d=\"M293.0,294.0 L293.0,267.6 L295.9,266.6 L298.8,265.6 L301.7,264.6 L304.6,263.5 L307.4,262.4 L310.3,261.2 L313.2,260.1 L316.1,258.9 L319.0,257.7 L321.9,256.5 L324.8,255.2 L327.6,253.9 L330.5,252.6 L333.4,251.2 L336.3,249.9 L339.2,248.4 L342.1,247.0 L345.0,245.5 L347.9,244.0 L350.8,242.5 L353.6,240.9 L356.5,239.4 L359.4,237.7 L362.3,236.1 L365.2,234.4 L368.1,232.7 L371.0,230.9 L373.9,229.1 L376.7,227.3 L379.6,225.5 L382.5,223.6 L385.4,221.7 L388.3,219.7 L391.2,217.7 L394.1,215.7 L396.9,213.6 L399.8,211.5 L402.7,209.4 L405.6,207.2 L408.5,205.0 L411.4,202.8 L414.3,200.5 L417.2,198.2 L420.1,195.8 L422.9,193.4 L425.8,191.0 L428.7,188.5 L431.6,186.0 L434.5,183.5 L437.4,180.9 L440.3,178.2 L443.1,175.6 L446.0,172.9 L448.9,170.1 L451.8,167.3 L454.7,164.5 L457.6,161.6 L460.5,158.7 L463.4,155.7 L466.2,152.7 L469.1,149.7 L472.0,146.6 L474.9,143.4 L477.8,140.2 L480.7,137.0 L483.6,133.8 L486.5,130.4 L489.4,127.1 L492.2,123.7 L495.1,120.2 L498.0,116.7 L500.9,113.2 L503.8,109.6 L506.7,105.9 L509.6,102.3 L512.5,98.5 L515.3,94.7 L518.2,90.9 L521.1,87.0 L524.0,83.1 L524.0,294.0 Z\" fill=\"rgba(154,52,18,0.24)\" stroke=\"#9A3412\" stroke-width=\"1.0\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<path d=\"M62.0,294.0 L65.8,294.0 L69.7,294.0 L73.5,294.0 L77.4,294.0 L81.2,294.0 L85.1,294.0 L89.0,294.0 L92.8,293.9 L96.7,293.9 L100.5,293.9 L104.3,293.8 L108.2,293.8 L112.1,293.7 L115.9,293.7 L119.8,293.6 L123.6,293.5 L127.5,293.4 L131.3,293.3 L135.1,293.2 L139.0,293.0 L142.8,292.9 L146.7,292.7 L150.6,292.5 L154.4,292.3 L158.2,292.1 L162.1,291.9 L165.9,291.6 L169.8,291.3 L173.7,291.0 L177.5,290.7 L181.4,290.4 L185.2,290.0 L189.1,289.6 L192.9,289.2 L196.8,288.8 L200.6,288.3 L204.5,287.8 L208.3,287.3 L212.2,286.8 L216.0,286.2 L219.8,285.6 L223.7,285.0 L227.6,284.3 L231.4,283.6 L235.2,282.9 L239.1,282.1 L242.9,281.3 L246.8,280.5 L250.7,279.6 L254.5,278.7 L258.4,277.8 L262.2,276.8 L266.0,275.8 L269.9,274.8 L273.8,273.7 L277.6,272.6 L281.4,271.4 L285.3,270.2 L289.1,268.9 L293.0,267.6 L296.9,266.3 L300.7,264.9 L304.6,263.5 L308.4,262.0 L312.2,260.5 L316.1,258.9 L319.9,257.3 L323.8,255.6 L327.6,253.9 L331.5,252.1 L335.4,250.3 L339.2,248.4 L343.0,246.5 L346.9,244.5 L350.8,242.5 L354.6,240.4 L358.5,238.3 L362.3,236.1 L366.1,233.8 L370.0,231.5 L373.9,229.1 L377.7,226.7 L381.6,224.2 L385.4,221.7 L389.2,219.0 L393.1,216.4 L396.9,213.6 L400.8,210.8 L404.7,208.0 L408.5,205.0 L412.3,202.0 L416.2,199.0 L420.1,195.8 L423.9,192.6 L427.8,189.4 L431.6,186.0 L435.4,182.6 L439.3,179.1 L443.1,175.6 L447.0,171.9 L450.9,168.2 L454.7,164.5 L458.5,160.6 L462.4,156.7 L466.2,152.7 L470.1,148.6 L474.0,144.5 L477.8,140.2 L481.6,135.9 L485.5,131.5 L489.4,127.1 L493.2,122.5 L497.1,117.9 L500.9,113.2 L504.8,108.4 L508.6,103.5 L512.5,98.5 L516.3,93.5 L520.2,88.3 L524.0,83.1\" fill=\"none\" stroke=\"#9A3412\" stroke-width=\"2.8\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<line x1=\"293.0\" y1=\"62.0\" x2=\"293.0\" y2=\"294.0\" stroke=\"#334155\" stroke-width=\"1.1\" stroke-dasharray=\"4,3\" opacity=\"0.75\"/>\n<rect x=\"152.9\" y=\"224.0\" width=\"113.8\" height=\"13.0\" rx=\"3\" fill=\"#F0F9FF\" stroke=\"#0369A1\" stroke-width=\"0.8\" opacity=\"0.94\"/>\n<text x=\"209.8\" y=\"233.8\" text-anchor=\"middle\" font-size=\"7.8\" font-weight=\"800\" fill=\"#0369A1\">Miolo (0→R/2): só 6,25%!</text>\n<rect x=\"369.8\" y=\"210.4\" width=\"105.1\" height=\"13.0\" rx=\"3\" fill=\"#FFF7ED\" stroke=\"#9A3412\" stroke-width=\"0.8\" opacity=\"0.94\"/>\n<text x=\"422.4\" y=\"220.2\" text-anchor=\"middle\" font-size=\"7.8\" font-weight=\"800\" fill=\"#9A3412\">Borda (R/2→R): 93,75%!</text>\n<rect x=\"62.0\" y=\"336.0\" width=\"462.0\" height=\"76.0\" rx=\"9\" fill=\"#FFFBEB\" stroke=\"#D97706\" stroke-width=\"1.2\"/>\n<text x=\"293.0\" y=\"358.0\" text-anchor=\"middle\" font-size=\"9.0\" font-weight=\"800\" fill=\"#B45309\">FATO IMPRESSIONANTE DA GEOMETRIA DE R³:</text>\n<text x=\"293.0\" y=\"378.0\" text-anchor=\"middle\" font-size=\"8.0\" font-weight=\"800\" fill=\"#1E293B\">A metade EXTERNA do raio (r &gt; R/2) concentra 75% da massa — e 93,75% de TODO o I!</text>\n<text x=\"293.0\" y=\"396.0\" text-anchor=\"middle\" font-size=\"7.8\" font-weight=\"600\" fill=\"#64748B\">Por isso remover material perto do centro alivia o peso quase sem perder capacidade de volante!</text>\n<rect x=\"544.0\" y=\"62.0\" width=\"196.0\" height=\"200.0\" rx=\"9\" fill=\"#F8FAFC\" stroke=\"#FED7AA\" stroke-width=\"1.35\"/>\n<text x=\"642.0\" y=\"80.0\" text-anchor=\"middle\" font-size=\"9.5\" font-weight=\"800\" fill=\"#9A3412\">PASSO A PASSO ∫ r² dm</text>\n<text x=\"642.0\" y=\"96.0\" text-anchor=\"middle\" font-size=\"8.4\" font-weight=\"800\" fill=\"#9A3412\">1. Escolha o elemento dm</text>\n<text x=\"642.0\" y=\"110.5\" text-anchor=\"middle\" font-size=\"8.4\" font-weight=\"600\" fill=\"#1E293B\">Mesmo raio r em todo dm!</text>\n<text x=\"642.0\" y=\"125.0\" text-anchor=\"middle\" font-size=\"8.4\" font-weight=\"800\" fill=\"#B45309\">2. Escreva dm pela densidade</text>\n<text x=\"642.0\" y=\"139.5\" text-anchor=\"middle\" font-size=\"8.4\" font-weight=\"700\" fill=\"#1E293B\" font-family='ui-monospace,SFMono-Regular,Menlo,Consolas,monospace'>1D: λ dx | 2D: σ dA | 3D: ρ dV</text>\n<text x=\"642.0\" y=\"154.0\" text-anchor=\"middle\" font-size=\"8.4\" font-weight=\"800\" fill=\"#15803D\">3. Integre no corpo todo</text>\n<text x=\"642.0\" y=\"168.5\" text-anchor=\"middle\" font-size=\"8.4\" font-weight=\"800\" fill=\"#15803D\" font-family='ui-monospace,SFMono-Regular,Menlo,Consolas,monospace'>I = ∫ r² dm</text>\n<text x=\"642.0\" y=\"183.0\" text-anchor=\"middle\" font-size=\"8.4\" font-weight=\"800\" fill=\"#0369A1\">4. Troque λ, σ ou ρ por M!</text>\n<rect x=\"544.0\" y=\"282.0\" width=\"196.0\" height=\"130.0\" rx=\"9\" fill=\"#FEF2F2\" stroke=\"#B91C1C\" stroke-width=\"1.35\"/>\n<text x=\"642.0\" y=\"300.0\" text-anchor=\"middle\" font-size=\"9.5\" font-weight=\"800\" fill=\"#B91C1C\">⚠ INTEGRAIS EM 3D</text>\n<text x=\"642.0\" y=\"316.0\" text-anchor=\"middle\" font-size=\"8.4\" font-weight=\"600\" fill=\"#1E293B\">No disco, NÃO basta usar</text>\n<text x=\"642.0\" y=\"330.5\" text-anchor=\"middle\" font-size=\"8.4\" font-weight=\"600\" fill=\"#1E293B\">dm = ρ·dr (falta o 2πr!).</text>\n<text x=\"642.0\" y=\"345.0\" text-anchor=\"middle\" font-size=\"8.4\" font-weight=\"800\" fill=\"#B91C1C\" font-family='ui-monospace,SFMono-Regular,Menlo,Consolas,monospace'>Área do anel = 2πr · dr</text>\n<text x=\"642.0\" y=\"359.5\" text-anchor=\"middle\" font-size=\"8.4\" font-weight=\"800\" fill=\"#9A3412\" font-family='ui-monospace,SFMono-Regular,Menlo,Consolas,monospace'>Logo I ∝ ∫ r³ dr = R⁴/4.</text>\n<text x=\"642.0\" y=\"374.0\" text-anchor=\"middle\" font-size=\"8.4\" font-weight=\"600\" fill=\"#64748B\">Sempre cheque unidade kg·m².</text></svg>",
      "legendaSvg": "Gráfico do integrando dI/dr = (2M/R²)r³ para um disco (M = 4 kg, R = 0,5 m): o miolo interno (0→R/2) soma apenas 6,25% da inércia enquanto a borda (R/2→R) domina com 93,75%.",
      "deducao": {
        "titulo": "Dedução passo a passo: I<sub>cm</sub> do disco maciço e da barra delgada",
        "condicao": "Corpos homogêneos (densidade constante) com eixo passando pelo CM.",
        "passos": [
          {
            "titulo": "Barra delgada: elemento dm = (M/L) dx",
            "eq": "$$I_{\\text{barra}} = \\int_{-L/2}^{+L/2} x^2\\frac{M}{L}\\,dx = \\frac{M}{L}\\left[\\frac{x^3}{3}\\right]_{-L/2}^{+L/2} = \\frac{M}{3L}\\left(\\frac{L^3}{8}+\\frac{L^3}{8}\\right)$$",
            "explicacao": "A simplificação final produz o resultado clássico $\\mathbf{\\frac{1}{12}ML^2}$!"
          },
          {
            "titulo": "Disco maciço: área do anel dA = 2πr dr",
            "eq": "$$dm = \\sigma\\,dA = \\frac{M}{\\pi R^2}(2\\pi r\\,dr) = \\frac{2M}{R^2}r\\,dr$$",
            "explicacao": "Observe como o fator $\\pi$ cancela imediatamente!"
          },
          {
            "titulo": "Integral de 0 a R (potência r³!)",
            "eq": "$$I_{\\text{disco}} = \\int_0^R r^2\\left(\\frac{2M}{R^2}r\\,dr\\right) = \\frac{2M}{R^2}\\int_0^R r^3\\,dr = \\frac{2M}{R^2}\\cdot\\frac{R^4}{4}$$",
            "explicacao": "Simplificando $\\frac{2}{4} = \\frac{1}{2}$ e $\\frac{R^4}{R^2} = R^2$, obtemos $\\mathbf{\\frac{1}{2}MR^2}$!"
          },
          {
            "titulo": "Cilindro oco (limites R<sub>i</sub> a R<sub>e</sub>)",
            "eq": "$$I_{\\text{oco}} = \\frac{2M}{R_e^2 - R_i^2}\\cdot\\frac{R_e^4 - R_i^4}{4} = \\frac{1}{2}M(R_e^2 + R_i^2)$$",
            "explicacao": "Fatorando $R_e^4 - R_i^4 = (R_e^2 - R_i^2)(R_e^2 + R_i^2)$, o termo com sinal negativo cancela!"
          }
        ]
      },
      "exemploResolvido": {
        "enunciado": "<strong>(Cilindro Oco / Tubo Espesso)</strong> Um volante em formato de tubo espesso tem $M = 12\\,\\text{kg}$, raio interno $R_i = 0{,}20\\,\\text{m}$ e raio externo $R_e = 0{,}40\\,\\text{m}$. Calcule $I_{\\text{cm}}$ e compare com um disco maciço de mesma massa e $R_e$.",
        "solucao": "<ol style='margin-left:1.2rem;display:flex;flex-direction:column;gap:0.25rem;'><li><strong>Tubo espesso:</strong> $I_{\\text{oco}} = \\frac{1}{2}(12)(0{,}40^2 + 0{,}20^2) = 6(0{,}16 + 0{,}04) = \\mathbf{1{,}20\\,\\text{kg}\\cdot\\text{m}^2}$.</li><li><strong>Disco maciço equivalente:</strong> $I_{\\text{disco}} = \\frac{1}{2}(12)(0{,}40^2) = \\mathbf{0{,}96\\,\\text{kg}\\cdot\\text{m}^2}$.</li><li><strong>Ganho de inércia:</strong> para a mesma massa, retirar o miolo e concentrá-lo mais perto da borda aumentou $I$ em <strong>+25%</strong>!</li></ol>",
        "verificacao": "Como $R_i = 0{,}5 R_e$, temos $\\frac{I_{\\text{oco}}}{I_{\\text{disco}}} = 1 + 0{,}5^2 = \\mathbf{1{,}25}$ (+25%) ✓."
      },
      "simbolos": [
        {
          "simbolo": "$dm$",
          "nome": "Massa infinitesimal",
          "detalhe": "kg — λdx, σdA ou ρdV"
        },
        {
          "simbolo": "$\\lambda, \\sigma, \\rho$",
          "nome": "Densidades linear/sup./vol.",
          "detalhe": "kg/m, kg/m², kg/m³"
        },
        {
          "simbolo": "$2\\pi r\\,dr$",
          "nome": "Área do anel fino",
          "detalhe": "m² — perímetro × espessura"
        },
        {
          "simbolo": "$R_i, R_e$",
          "nome": "Raios interno e externo",
          "detalhe": "m — cilindro/disco vazado"
        }
      ],
      "aplicacoes": [
        {
          "titulo": "Análise por Elementos Finitos (FEA/CAD)",
          "texto": "Softwares como SolidWorks, Inventor e Ansys calculam $I = \\int r^2\\,dm$ numericamente sobre malhas 3D tetraédricas para qualquer peça real, incluindo chavetas, nervuras e furos.",
          "metrica": "Matriz de inércia completa ($I_{xx}, I_{yy}, I_{zz}$ e produtos de inércia) gerada automaticamente (ODS 9)."
        },
        {
          "titulo": "Otimização Topológica de Volantes",
          "texto": "Sabendo que $dI/dr \\propto r^3$, engenheiros projetam volantes compósitos de fibra de carbono em formato de anel oco de alta rotação para baterias mecânicas (flywheel energy storage).",
          "metrica": "Energia específica elevada reduzindo massa estrutural morta (ODS 7 e 12)."
        }
      ],
      "historia": "Os métodos integrais para momentos de massa evoluíram junto ao Cálculo de <strong>Newton</strong> e <strong>Leibniz</strong> e ganharam catalogação sistemática no século XIX por engenheiros como <strong>Siméon Denis Poisson</strong> e <strong>Augustin-Louis Cauchy</strong>.",
      "errosComuns": [
        {
          "titulo": "Esquecer o fator 2πr no elemento do disco",
          "armadilha": "Escrever $dm = \\frac{M}{R}dr$ (tratando o disco 2D como uma barra 1D!).",
          "exemploCorreto": "A área cresce com o raio: $dm = \\frac{M}{\\pi R^2}(2\\pi r\\,dr) = \\frac{2M}{R^2}r\\,dr$.",
          "comoEvitar": "Desenhe o anel e imagine “desenrolá-lo”: vira um retângulo de comprimento $2\\pi r$ e largura $dr$."
        },
        {
          "titulo": "Subtrair R<sub>e</sub>² − R<sub>i</sub>² no cilindro oco",
          "armadilha": "Escrever $I_{\\text{oco}} = \\frac{1}{2}M(R_e^2 - R_i^2)$ em vez da soma.",
          "exemploCorreto": "A fórmula correta com massa $M$ total é $\\frac{1}{2}M(R_e^2 + R_i^2)$!",
          "comoEvitar": "Faça o teste do anel fino ($R_i \\approx R_e$): a soma dá $MR^2$ ✓; a subtração daria $0$ (absurdo!)."
        },
        {
          "titulo": "Integrar barra central de 0 a L",
          "armadilha": "Obter $\\frac{1}{3}ML^2$ quando o enunciado pede em torno do centro de massa.",
          "exemploCorreto": "No centro de massa os limites são $[-L/2, +L/2]$, dando $\\frac{1}{12}ML^2$.",
          "comoEvitar": "Sempre verifique onde fica a origem $x = 0$ no desenho."
        },
        {
          "titulo": "Deixar a densidade ρ no resultado sem substituir por M",
          "armadilha": "Entregar $I = \\frac{1}{2}\\pi\\rho h R^4$ quando o problema fornece a massa $M$.",
          "exemploCorreto": "Substitua $M = \\rho\\pi R^2 h$ para obter $I = \\frac{1}{2}MR^2$.",
          "comoEvitar": "Confirme se todas as variáveis da resposta final foram dadas no enunciado."
        }
      ]
    },
    {
      "id": "t3",
      "kicker": "Tópico 3 de 4 • Tabela Clássica",
      "tituloCurto": "Fatores c em I = c·M·R²",
      "titulo": "Fatores c em I = c·M·R²",
      "resumoExpandido": "Comparando sólidos simétricos de mesma massa $M$ e raio $R$ em torno do CM, todos obedecem a <strong>$I_{\\text{cm}} = c\\,M\\,R^2$</strong>: quanto mais concentrada no centro estiver a massa, menor é $c$ — esfera maciça ($2/5$), disco ($1/2$), casca esférica ($2/3$) e anel ($1$).",
      "introducao": "<p>Se soltarmos uma esfera maciça, um cilindro maciço, uma casca esférica e um anel do alto da mesma rampa, <strong>quem chega primeiro embaixo?</strong> A resposta independe completamente da massa e do raio — depende apenas do <em>fator de forma $c$</em>!</p>\n<figure class=\"sm-figura-inline\">\n  <svg viewBox=\"0 0 720 224\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"Comparação visual dos fatores geométricos c em I = c·M·R²\" font-family='-apple-system,BlinkMacSystemFont,Segoe UI,Roboto,Helvetica,Arial,sans-serif'><rect x=\"1\" y=\"1\" width=\"718\" height=\"222\" rx=\"12\" fill=\"#FFFFFF\" stroke=\"#FED7AA\" stroke-width=\"1.5\"/>\n<text x=\"360.0\" y=\"21.0\" text-anchor=\"middle\" font-size=\"11.0\" font-weight=\"800\" fill=\"#9A3412\">Corrida da Inércia: Mesma Massa M e Mesmo Raio R  (I = c · M · R²)</text>\n<rect x=\"22.0\" y=\"40.0\" width=\"162.0\" height=\"164.0\" rx=\"10\" fill=\"#F8FAFC\" stroke=\"#15803D\" stroke-width=\"1.4\"/>\n<circle cx=\"103.0\" cy=\"94.0\" r=\"30.0\" fill=\"#15803D\" stroke=\"#1E293B\" stroke-width=\"1.5\" opacity=\"0.85\"/>\n<circle cx=\"94.0\" cy=\"85.0\" r=\"9.0\" fill=\"#FFF\" opacity=\"0.35\"/>\n<text x=\"103.0\" y=\"144.0\" text-anchor=\"middle\" font-size=\"8.6\" font-weight=\"800\" fill=\"#15803D\">Esfera Maciça</text>\n<text x=\"103.0\" y=\"164.0\" text-anchor=\"middle\" font-size=\"8.4\" font-weight=\"800\" fill=\"#1E293B\" font-family='ui-monospace,SFMono-Regular,Menlo,Consolas,monospace'>c = 2/5 = 0,40</text>\n<text x=\"103.0\" y=\"186.0\" text-anchor=\"middle\" font-size=\"7.5\" font-weight=\"700\" fill=\"#64748B\">rápida na rampa!</text>\n<rect x=\"194.0\" y=\"40.0\" width=\"162.0\" height=\"164.0\" rx=\"10\" fill=\"#F8FAFC\" stroke=\"#0369A1\" stroke-width=\"1.4\"/>\n<circle cx=\"275.0\" cy=\"94.0\" r=\"30.0\" fill=\"#0369A1\" stroke=\"#0369A1\" stroke-width=\"3.2\" opacity=\"0.5\"/>\n<circle cx=\"275.0\" cy=\"94.0\" r=\"4.0\" fill=\"#334155\"/>\n<text x=\"275.0\" y=\"144.0\" text-anchor=\"middle\" font-size=\"8.6\" font-weight=\"800\" fill=\"#0369A1\">Disco / Cilindro</text>\n<text x=\"275.0\" y=\"164.0\" text-anchor=\"middle\" font-size=\"8.4\" font-weight=\"800\" fill=\"#1E293B\" font-family='ui-monospace,SFMono-Regular,Menlo,Consolas,monospace'>c = 1/2 = 0,50</text>\n<text x=\"275.0\" y=\"186.0\" text-anchor=\"middle\" font-size=\"7.5\" font-weight=\"700\" fill=\"#64748B\">intermediária</text>\n<rect x=\"366.0\" y=\"40.0\" width=\"162.0\" height=\"164.0\" rx=\"10\" fill=\"#F8FAFC\" stroke=\"#B45309\" stroke-width=\"1.4\"/>\n<circle cx=\"447.0\" cy=\"94.0\" r=\"30.0\" fill=\"none\" stroke=\"#B45309\" stroke-width=\"5.5\"/>\n<circle cx=\"447.0\" cy=\"94.0\" r=\"24.0\" fill=\"none\" stroke=\"#E2E8F0\" stroke-width=\"1.0\" stroke-dasharray=\"3,2\"/>\n<text x=\"447.0\" y=\"144.0\" text-anchor=\"middle\" font-size=\"8.6\" font-weight=\"800\" fill=\"#B45309\">Casca Esférica</text>\n<text x=\"447.0\" y=\"164.0\" text-anchor=\"middle\" font-size=\"8.4\" font-weight=\"800\" fill=\"#1E293B\" font-family='ui-monospace,SFMono-Regular,Menlo,Consolas,monospace'>c = 2/3 = 0,67</text>\n<text x=\"447.0\" y=\"186.0\" text-anchor=\"middle\" font-size=\"7.5\" font-weight=\"700\" fill=\"#64748B\">massa na superfície</text>\n<rect x=\"538.0\" y=\"40.0\" width=\"162.0\" height=\"164.0\" rx=\"10\" fill=\"#F8FAFC\" stroke=\"#B91C1C\" stroke-width=\"1.4\"/>\n<circle cx=\"619.0\" cy=\"94.0\" r=\"30.0\" fill=\"none\" stroke=\"#B91C1C\" stroke-width=\"7.5\"/>\n<circle cx=\"619.0\" cy=\"94.0\" r=\"3.5\" fill=\"#334155\"/>\n<text x=\"619.0\" y=\"144.0\" text-anchor=\"middle\" font-size=\"8.6\" font-weight=\"800\" fill=\"#B91C1C\">Anel / Tubo Fino</text>\n<text x=\"619.0\" y=\"164.0\" text-anchor=\"middle\" font-size=\"8.4\" font-weight=\"800\" fill=\"#1E293B\" font-family='ui-monospace,SFMono-Regular,Menlo,Consolas,monospace'>c = 1 = 1,00</text>\n<text x=\"619.0\" y=\"186.0\" text-anchor=\"middle\" font-size=\"7.5\" font-weight=\"700\" fill=\"#64748B\">mais lenta (I máx!)</text></svg>\n  <figcaption><strong>Ordem crescente de inércia (e decrescente de velocidade na rampa):</strong> $c = 0{,}40 < 0{,}50 < 0{,}67 < 1{,}00$. Quanto menor $c$, menor parcela de energia potencial vira rotação e mais sobra para translação!</figcaption>\n</figure>\n<div class=\"sm-tabela-wrap\">\n  <table class=\"sm-tabela\">\n    <thead>\n      <tr><th>Sólido Homogêneo (Eixo no CM)</th><th>Fator c</th><th>Fórmula Exata I<sub>cm</sub></th><th>Valor Decimal</th></tr>\n    </thead>\n    <tbody>\n      <tr><td><strong>Esfera maciça</strong></td><td class=\"num\">2 / 5</td><td class=\"num\">(2/5) M R²</td><td class=\"num\">0,400 MR²</td></tr>\n      <tr><td><strong>Disco / Cilindro maciço</strong></td><td class=\"num\">1 / 2</td><td class=\"num\">(1/2) M R²</td><td class=\"num\">0,500 MR²</td></tr>\n      <tr><td><strong>Casca esférica fina</strong></td><td class=\"num\">2 / 3</td><td class=\"num\">(2/3) M R²</td><td class=\"num\">0,667 MR²</td></tr>\n      <tr><td><strong>Anel / Tubo fino</strong></td><td class=\"num\">1</td><td class=\"num\">M R²</td><td class=\"num\">1,000 MR²</td></tr>\n      <tr><td><strong>Barra delgada (centro)</strong></td><td class=\"num\">1 / 12</td><td class=\"num\">(1/12) M L²</td><td class=\"num\">0,083 ML²</td></tr>\n    </tbody>\n  </table>\n</div>\n<div class=\"sm-discussao\">\n  <strong class=\"sm-disc-tit\">Discussão de Engenharia • Corrida na Rampa: Por que a Esfera Maciça Vence Sempre?</strong>\n  Pela conservação da energia mecânica: $Mgh = \\frac{1}{2}Mv^2 + \\frac{1}{2}(cMR^2)(v/R)^2 = \\frac{1}{2}(1 + c)Mv^2$. Logo $v = \\sqrt{\\frac{2gh}{1+c}}$. Note como $M$ e $R$ desaparecem — apenas $c$ decide o vencedor!\n</div>",
      "ponteMatematica": [
        "<strong>Padrão universal:</strong> $I_{\\text{cm}} = c\\,M\\,R^2$, com $0 < c \\le 1$ para qualquer corpo de raio máximo $R$.",
        "<strong>Ordem fácil de memorizar:</strong> $\\frac{2}{5}$ (esfera) $<$ $\\frac{1}{2}$ (disco) $<$ $\\frac{2}{3}$ (casca) $<$ $1$ (anel).",
        "<strong>Fração da energia que vira rotação:</strong> $\\frac{K_{\\text{rot}}}{K_{\\text{tot}}} = \\frac{c}{1+c}$ (no anel é 50%; na esfera, só 28,6%!).",
        "<strong>Placa retangular $a\\times b$:</strong> $I_{\\text{cm}} = \\frac{1}{12}M(a^2 + b^2)$ (eixo ⊥ ao plano)."
      ],
      "svg": "<svg viewBox=\"0 0 760 434\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"Gráfico de barras comparando o fator c e a velocidade final rolando uma rampa\" font-family='-apple-system,BlinkMacSystemFont,Segoe UI,Roboto,Helvetica,Arial,sans-serif'><rect x=\"1\" y=\"1\" width=\"758\" height=\"432\" rx=\"12\" fill=\"#FFFFFF\" stroke=\"#FED7AA\" stroke-width=\"1.5\"/>\n<text x=\"380.0\" y=\"23.0\" text-anchor=\"middle\" font-size=\"12.6\" font-weight=\"800\" fill=\"#9A3412\">Comparador de Geometrias — Fator c = I / (M·R²) e Velocidade ao Descer uma Rampa</text>\n<rect x=\"62.0\" y=\"64.0\" width=\"456.0\" height=\"224.0\" fill=\"#FAFBFD\" stroke=\"#E2E8F0\" stroke-width=\"1\"/>\n<line x1=\"62.0\" y1=\"288.0\" x2=\"518.0\" y2=\"288.0\" stroke=\"#E2E8F0\" stroke-width=\"0.9\"/>\n<text x=\"57.0\" y=\"291.0\" text-anchor=\"end\" font-size=\"8.3\" font-weight=\"500\" fill=\"#64748B\" font-family='ui-monospace,SFMono-Regular,Menlo,Consolas,monospace'>0</text>\n<line x1=\"62.0\" y1=\"239.3\" x2=\"518.0\" y2=\"239.3\" stroke=\"#E2E8F0\" stroke-width=\"0.9\"/>\n<text x=\"57.0\" y=\"242.3\" text-anchor=\"end\" font-size=\"8.3\" font-weight=\"500\" fill=\"#64748B\" font-family='ui-monospace,SFMono-Regular,Menlo,Consolas,monospace'>0,2</text>\n<line x1=\"62.0\" y1=\"210.1\" x2=\"518.0\" y2=\"210.1\" stroke=\"#E2E8F0\" stroke-width=\"0.9\"/>\n<text x=\"57.0\" y=\"213.1\" text-anchor=\"end\" font-size=\"8.3\" font-weight=\"500\" fill=\"#64748B\" font-family='ui-monospace,SFMono-Regular,Menlo,Consolas,monospace'>0,4</text>\n<line x1=\"62.0\" y1=\"190.6\" x2=\"518.0\" y2=\"190.6\" stroke=\"#E2E8F0\" stroke-width=\"0.9\"/>\n<text x=\"57.0\" y=\"193.6\" text-anchor=\"end\" font-size=\"8.3\" font-weight=\"500\" fill=\"#64748B\" font-family='ui-monospace,SFMono-Regular,Menlo,Consolas,monospace'>0,5</text>\n<line x1=\"62.0\" y1=\"157.5\" x2=\"518.0\" y2=\"157.5\" stroke=\"#E2E8F0\" stroke-width=\"0.9\"/>\n<text x=\"57.0\" y=\"160.5\" text-anchor=\"end\" font-size=\"8.3\" font-weight=\"500\" fill=\"#64748B\" font-family='ui-monospace,SFMono-Regular,Menlo,Consolas,monospace'>0,7</text>\n<line x1=\"62.0\" y1=\"93.2\" x2=\"518.0\" y2=\"93.2\" stroke=\"#E2E8F0\" stroke-width=\"0.9\"/>\n<text x=\"57.0\" y=\"96.2\" text-anchor=\"end\" font-size=\"8.3\" font-weight=\"500\" fill=\"#64748B\" font-family='ui-monospace,SFMono-Regular,Menlo,Consolas,monospace'>1</text>\n<line x1=\"62.0\" y1=\"288.0\" x2=\"518.0\" y2=\"288.0\" stroke=\"#334155\" stroke-width=\"1.35\"/>\n<line x1=\"62.0\" y1=\"64.0\" x2=\"62.0\" y2=\"288.0\" stroke=\"#334155\" stroke-width=\"1.35\"/>\n<text x=\"62.0\" y=\"58.5\" text-anchor=\"start\" font-size=\"9.9\" font-weight=\"800\" fill=\"#9A3412\">(A) Fator c em I<tspan baseline-shift=\"sub\" font-size=\"72%\">cm</tspan> = c·M·R²  (quanto menor c, mais rápido rola!)</text>\n<text x=\"518.0\" y=\"58.5\" text-anchor=\"end\" font-size=\"8.2\" font-weight=\"600\" fill=\"#64748B\">fator c</text>\n<rect x=\"87.9\" y=\"210.1\" width=\"74.0\" height=\"77.9\" rx=\"4\" fill=\"#15803D\"/>\n<text x=\"124.9\" y=\"203.1\" text-anchor=\"middle\" font-size=\"8.0\" font-weight=\"800\" fill=\"#15803D\" font-family='ui-monospace,SFMono-Regular,Menlo,Consolas,monospace'>2/5 = 0,40</text>\n<text x=\"124.9\" y=\"302.0\" text-anchor=\"middle\" font-size=\"7.8\" font-weight=\"800\" fill=\"#1E293B\">Esfera</text>\n<text x=\"124.9\" y=\"313.0\" text-anchor=\"middle\" font-size=\"7.6\" font-weight=\"700\" fill=\"#1E293B\">Maciça</text>\n<rect x=\"191.5\" y=\"190.6\" width=\"74.0\" height=\"97.4\" rx=\"4\" fill=\"#0369A1\"/>\n<text x=\"228.5\" y=\"183.6\" text-anchor=\"middle\" font-size=\"8.0\" font-weight=\"800\" fill=\"#0369A1\" font-family='ui-monospace,SFMono-Regular,Menlo,Consolas,monospace'>1/2 = 0,50</text>\n<text x=\"228.5\" y=\"302.0\" text-anchor=\"middle\" font-size=\"7.8\" font-weight=\"800\" fill=\"#1E293B\">Disco /</text>\n<text x=\"228.5\" y=\"313.0\" text-anchor=\"middle\" font-size=\"7.6\" font-weight=\"700\" fill=\"#1E293B\">Cilindro</text>\n<rect x=\"295.2\" y=\"158.1\" width=\"74.0\" height=\"129.9\" rx=\"4\" fill=\"#B45309\"/>\n<text x=\"332.2\" y=\"151.1\" text-anchor=\"middle\" font-size=\"8.0\" font-weight=\"800\" fill=\"#B45309\" font-family='ui-monospace,SFMono-Regular,Menlo,Consolas,monospace'>2/3 = 0,67</text>\n<text x=\"332.2\" y=\"302.0\" text-anchor=\"middle\" font-size=\"7.8\" font-weight=\"800\" fill=\"#1E293B\">Casca</text>\n<text x=\"332.2\" y=\"313.0\" text-anchor=\"middle\" font-size=\"7.6\" font-weight=\"700\" fill=\"#1E293B\">Esférica</text>\n<rect x=\"398.8\" y=\"93.2\" width=\"74.0\" height=\"194.8\" rx=\"4\" fill=\"#B91C1C\"/>\n<text x=\"435.8\" y=\"86.2\" text-anchor=\"middle\" font-size=\"8.0\" font-weight=\"800\" fill=\"#B91C1C\" font-family='ui-monospace,SFMono-Regular,Menlo,Consolas,monospace'>1,00</text>\n<text x=\"435.8\" y=\"302.0\" text-anchor=\"middle\" font-size=\"7.8\" font-weight=\"800\" fill=\"#1E293B\">Anel /</text>\n<text x=\"435.8\" y=\"313.0\" text-anchor=\"middle\" font-size=\"7.6\" font-weight=\"700\" fill=\"#1E293B\">Tubo</text>\n<rect x=\"62.0\" y=\"332.0\" width=\"456.0\" height=\"80.0\" rx=\"9\" fill=\"#F0FDF4\" stroke=\"#15803D\" stroke-width=\"1.2\"/>\n<text x=\"290.0\" y=\"354.0\" text-anchor=\"middle\" font-size=\"8.9\" font-weight=\"800\" fill=\"#15803D\" font-family='ui-monospace,SFMono-Regular,Menlo,Consolas,monospace'>ROLAMENTO SEM DESLIZAR NUMA RAMPA:   v = √[ 2gh / (1 + c) ]</text>\n<text x=\"290.0\" y=\"375.0\" text-anchor=\"middle\" font-size=\"8.1\" font-weight=\"700\" fill=\"#1E293B\">Independe da massa M e do raio R! Só depende do fator de forma c!</text>\n<text x=\"290.0\" y=\"394.0\" text-anchor=\"middle\" font-size=\"7.9\" font-weight=\"800\" fill=\"#15803D\">Esfera maciça (c=0,40) vence SEMPRE o disco (0,50), a casca (0,67) e o anel (1,00)!</text>\n<rect x=\"538.0\" y=\"64.0\" width=\"202.0\" height=\"200.0\" rx=\"9\" fill=\"#F8FAFC\" stroke=\"#FED7AA\" stroke-width=\"1.35\"/>\n<text x=\"639.0\" y=\"82.0\" text-anchor=\"middle\" font-size=\"9.5\" font-weight=\"800\" fill=\"#9A3412\">OUTRAS GEOMETRIAS (CM)</text>\n<text x=\"639.0\" y=\"98.0\" text-anchor=\"middle\" font-size=\"8.4\" font-weight=\"800\" fill=\"#9A3412\">Barra (eixo central):</text>\n<text x=\"639.0\" y=\"112.5\" text-anchor=\"middle\" font-size=\"8.4\" font-weight=\"800\" fill=\"#9A3412\" font-family='ui-monospace,SFMono-Regular,Menlo,Consolas,monospace'>I = (1/12) M L²</text>\n<text x=\"639.0\" y=\"127.0\" text-anchor=\"middle\" font-size=\"8.4\" font-weight=\"800\" fill=\"#B45309\">Barra (ponta, Steiner):</text>\n<text x=\"639.0\" y=\"141.5\" text-anchor=\"middle\" font-size=\"8.4\" font-weight=\"800\" fill=\"#B45309\" font-family='ui-monospace,SFMono-Regular,Menlo,Consolas,monospace'>I = (1/3) M L²  (4×!)</text>\n<text x=\"639.0\" y=\"156.0\" text-anchor=\"middle\" font-size=\"8.4\" font-weight=\"800\" fill=\"#0369A1\">Placa a × b (⊥ ao plano):</text>\n<text x=\"639.0\" y=\"170.5\" text-anchor=\"middle\" font-size=\"8.4\" font-weight=\"760\" fill=\"#0369A1\" font-family='ui-monospace,SFMono-Regular,Menlo,Consolas,monospace'>I = (1/12) M (a² + b²)</text>\n<text x=\"639.0\" y=\"185.0\" text-anchor=\"middle\" font-size=\"8.4\" font-weight=\"800\" fill=\"#15803D\">Cilindro oco (R<tspan baseline-shift=\"sub\" font-size=\"72%\">i</tspan>, R<tspan baseline-shift=\"sub\" font-size=\"72%\">e</tspan>):</text>\n<text x=\"639.0\" y=\"199.5\" text-anchor=\"middle\" font-size=\"8.4\" font-weight=\"760\" fill=\"#15803D\" font-family='ui-monospace,SFMono-Regular,Menlo,Consolas,monospace'>I = ½ M (R<tspan baseline-shift=\"sub\" font-size=\"72%\">e</tspan>² + R<tspan baseline-shift=\"sub\" font-size=\"72%\">i</tspan>²)</text>\n<rect x=\"538.0\" y=\"282.0\" width=\"202.0\" height=\"130.0\" rx=\"9\" fill=\"#FEF2F2\" stroke=\"#B91C1C\" stroke-width=\"1.35\"/>\n<text x=\"639.0\" y=\"300.0\" text-anchor=\"middle\" font-size=\"9.5\" font-weight=\"800\" fill=\"#B91C1C\">⚠ CILINDRO OCO!</text>\n<text x=\"639.0\" y=\"316.0\" text-anchor=\"middle\" font-size=\"8.4\" font-weight=\"600\" fill=\"#1E293B\">No cilindro vazado,</text>\n<text x=\"639.0\" y=\"330.5\" text-anchor=\"middle\" font-size=\"8.4\" font-weight=\"800\" fill=\"#B91C1C\" font-family='ui-monospace,SFMono-Regular,Menlo,Consolas,monospace'>É SOMA: R<tspan baseline-shift=\"sub\" font-size=\"72%\">e</tspan>² + R<tspan baseline-shift=\"sub\" font-size=\"72%\">i</tspan>²!</text>\n<text x=\"639.0\" y=\"345.0\" text-anchor=\"middle\" font-size=\"8.4\" font-weight=\"600\" fill=\"#1E293B\">NÃO é subtração R<tspan baseline-shift=\"sub\" font-size=\"72%\">e</tspan>² − R<tspan baseline-shift=\"sub\" font-size=\"72%\">i</tspan>²!</text>\n<text x=\"639.0\" y=\"359.5\" text-anchor=\"middle\" font-size=\"8.4\" font-weight=\"600\" fill=\"#1E293B\">Teste: se R<tspan baseline-shift=\"sub\" font-size=\"72%\">i</tspan> → R<tspan baseline-shift=\"sub\" font-size=\"72%\">e</tspan>, vira</text>\n<text x=\"639.0\" y=\"374.0\" text-anchor=\"middle\" font-size=\"8.4\" font-weight=\"800\" fill=\"#15803D\" font-family='ui-monospace,SFMono-Regular,Menlo,Consolas,monospace'>½M(2R²) = MR² (anel!).</text></svg>",
      "legendaSvg": "Comparação em barras dos fatores c (0,40; 0,50; 0,67; 1,00), fórmula v = √[2gh/(1+c)] da corrida na rampa e lembrete de outras geometrias clássicas.",
      "deducao": {
        "titulo": "Dedução passo a passo: velocidade de rolamento em função do fator c",
        "condicao": "Corpo simétrico de raio R rolando sem escorregar a partir do repouso por desnível vertical h.",
        "passos": [
          {
            "titulo": "Energia potencial inicial e cinética total final",
            "eq": "$$Mgh = \\frac{1}{2}Mv^2 + \\frac{1}{2}I_{\\text{cm}}\\omega^2$$",
            "explicacao": "No rolamento puro, não há perda por atrito estático (o ponto de contato tem $v=0$!)."
          },
          {
            "titulo": "Vínculo de rolamento puro e I = cMR²",
            "eq": "$$\\omega = \\frac{v}{R}, \\quad I_{\\text{cm}} = cMR^2 \\implies \\frac{1}{2}I_{\\text{cm}}\\omega^2 = \\frac{1}{2}cMv^2$$",
            "explicacao": "O raio $R^2$ cancela imediatamente com $(1/R)^2$!"
          },
          {
            "titulo": "Cancelamento da massa M e isolamento de v",
            "eq": "$$gh = \\frac{1}{2}(1 + c)v^2 \\implies v = \\sqrt{\\frac{2gh}{1 + c}}$$",
            "explicacao": "Para um bloco escorregando sem atrito ($c = 0$), recuperamos a queda livre $v = \\sqrt{2gh}$."
          },
          {
            "titulo": "Comparação numérica em h = 1,0 m (g = 9,81)",
            "eq": "$$v_{\\text{esf}} = 3{,}74, \\quad v_{\\text{disco}} = 3{,}62, \\quad v_{\\text{casca}} = 3{,}43, \\quad v_{\\text{anel}} = 3{,}13\\,\\text{m/s}$$",
            "explicacao": "A esfera chega quase $20\\%$ mais rápido do que o anel de mesma massa e raio!"
          }
        ]
      },
      "exemploResolvido": {
        "enunciado": "<strong>(Roda de Bicicleta vs. Disco Sólido)</strong> Um aro fino ($c=1$) e um disco maciço ($c=0{,}5$), ambos de $M=4\\,\\text{kg}$ e $R=0{,}5\\,\\text{m}$, rolam a $v = 10\\,\\text{m/s}$ sem deslizar. Calcule a energia cinética <em>total</em> (translação + rotação) de cada um.",
        "solucao": "<ol style='margin-left:1.2rem;display:flex;flex-direction:column;gap:0.25rem;'><li><strong>Translação comum:</strong> $K_{\\text{lin}} = \\frac{1}{2}(4)(10^2) = 200\\,\\text{J}$ para ambos.</li><li><strong>Aro fino ($c=1$):</strong> $K_{\\text{rot}} = 200 \\times 1 = 200\\,\\text{J} \\implies K_{\\text{tot}} = \\mathbf{400\\,\\text{J}}$ (50% rotação!).</li><li><strong>Disco maciço ($c=0{,}5$):</strong> $K_{\\text{rot}} = 200 \\times 0{,}5 = 100\\,\\text{J} \\implies K_{\\text{tot}} = \\mathbf{300\\,\\text{J}}$ (33% rotação).</li></ol>",
        "verificacao": "Pela fórmula $K_{\\text{tot}} = \\frac{1}{2}(1+c)Mv^2$: aro $= \\frac{1}{2}(2)(4)(100) = 400\\,\\text{J}$; disco $= \\frac{1}{2}(1{,}5)(4)(100) = \\mathbf{300\\,\\text{J}}$ ✓."
      },
      "simbolos": [
        {
          "simbolo": "$c$",
          "nome": "Fator geométrico adimensional",
          "detalhe": "I<sub>cm</sub> / (MR²) — entre 0 e 1"
        },
        {
          "simbolo": "$I_{\\text{cm}}$",
          "nome": "Inércia centroidal",
          "detalhe": "kg·m² — eixo passa pelo CM"
        },
        {
          "simbolo": "$K_{\\text{rot}}/K_{\\text{tot}}$",
          "nome": "Fração rotacional",
          "detalhe": "igual a c / (1 + c)"
        },
        {
          "simbolo": "$v = \\omega R$",
          "nome": "Rolamento puro",
          "detalhe": "m/s — sem escorregamento"
        }
      ],
      "aplicacoes": [
        {
          "titulo": "Esferas e Roletes em Rolamentos",
          "texto": "Rolamentos de esferas ($c=0{,}40$) oferecem menor inércia de giro em altas rotações do que rolamentos de rolos cilíndricos ($c=0{,}50$).",
          "metrica": "Menor energia parasita em arranques rápidos (ODS 9)."
        },
        {
          "titulo": "Lata Cheia vs. Lata Congelada / Oca",
          "texto": "Em linhas de envase e qualidade, rolar latas por rampa separa automaticamente recipientes vazios ($c \\approx 1$) de cheios (menor $c$ efetivo), sem sensores ópticos!",
          "metrica": "Inspeção dinâmica passiva baseada apenas no tempo de descida."
        }
      ],
      "historia": "A célebre “corrida na rampa” entre esfera, cilindro e anel é usada desde o século XIX como demonstração física direta de como a distribuição interna de massa governa a dinâmica de rotação — mesmo quando os objetos têm massa idêntica.",
      "errosComuns": [
        {
          "titulo": "Trocar 2/5 (esfera maciça) por 2/3 (casca esférica)",
          "armadilha": "Usar $I = \\frac{2}{3}MR^2$ para uma bola maciça de aço ou boliche.",
          "exemploCorreto": "Maciça tem massa por dentro, logo $c$ é <strong>menor</strong> ($2/5 = 0{,}40$); oca (casca) tem $c = 2/3 = 0{,}67$.",
          "comoEvitar": "Compare os decimais: oca sempre tem $I$ maior que maciça!"
        },
        {
          "titulo": "Dizer que o cilindro mais pesado vence o mais leve na rampa",
          "armadilha": "Achar que um disco de 10 kg desce mais rápido que um de 1 kg.",
          "exemploCorreto": "Ambos têm $c = 0{,}50$: $M$ cancela e chegam <strong>empatados</strong>!",
          "comoEvitar": "Verifique: $v = \\sqrt{2gh/(1+c)}$ não contém $M$ nem $R$."
        },
        {
          "titulo": "Esquecer o fator K<sub>rot</sub> no rolamento",
          "armadilha": "Igualar $Mgh = \\frac{1}{2}Mv^2$ para uma roda descendo a ladeira.",
          "exemploCorreto": "Inclua sempre a rotação: $Mgh = \\frac{1}{2}(1 + c)Mv^2$.",
          "comoEvitar": "Para qualquer corpo que <em>rola</em>, some translação + rotação."
        },
        {
          "titulo": "Aplicar I<sub>cm</sub> quando o eixo está na borda",
          "armadilha": "Usar $\\frac{1}{2}MR^2$ para um disco pendurado por um pino na borda.",
          "exemploCorreto": "Use Steiner (M8): $\\frac{1}{2}MR^2 + MR^2 = \\mathbf{\\frac{3}{2}MR^2}$ (3× maior!).",
          "comoEvitar": "Confirme sempre se o eixo atravessa o CM."
        }
      ]
    },
    {
      "id": "t4",
      "kicker": "Tópico 4 de 4 • Raio de Giração",
      "tituloCurto": "Raio de Giração (k)",
      "titulo": "Raio de Giração (k)",
      "resumoExpandido": "Em catálogos de polias, hélices e volantes reais (de geometria complexa), os fabricantes informam a massa $M$ e o <strong>raio de giração $k$</strong> (em metros): basta calcular <strong>$I = M\\,k^2$</strong> (ou $k = \\sqrt{I/M}$). Fisicamente, $k$ é o raio de um anel fino equivalente com mesma massa e mesma inércia!",
      "introducao": "<p>Como você especifica o momento de inércia de um volante cheio de raios, nervuras, furos de alívio e cubos sem entregar uma página inteira de integrais? Com apenas <strong>dois números</strong> no catálogo: a massa total $M$ e o <strong>raio de giração $k$</strong>!</p>\n<figure class=\"sm-figura-inline\">\n  <svg viewBox=\"0 0 720 218\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"Significado físico do raio de giração k concentrando toda a massa num anel equivalente\" font-family='-apple-system,BlinkMacSystemFont,Segoe UI,Roboto,Helvetica,Arial,sans-serif'><rect x=\"1\" y=\"1\" width=\"718\" height=\"216\" rx=\"12\" fill=\"#FFFFFF\" stroke=\"#FED7AA\" stroke-width=\"1.5\"/>\n<text x=\"360.0\" y=\"21.0\" text-anchor=\"middle\" font-size=\"10.8\" font-weight=\"800\" fill=\"#9A3412\">Raio de Giração k: Substituindo Qualquer Peça Complexa por um Anel Fino Equivalente</text>\n<rect x=\"28.0\" y=\"40.0\" width=\"260.0\" height=\"160.0\" rx=\"10\" fill=\"#FAFBFD\" stroke=\"#E2E8F0\" stroke-width=\"1.2\"/>\n<text x=\"158.0\" y=\"59.0\" text-anchor=\"middle\" font-size=\"8.8\" font-weight=\"800\" fill=\"#334155\">Volante Real Complexo (M, I)</text>\n<circle cx=\"158.0\" cy=\"120.0\" r=\"48.0\" fill=\"#FFF7ED\" stroke=\"#9A3412\" stroke-width=\"6\"/>\n<circle cx=\"158.0\" cy=\"120.0\" r=\"28.0\" fill=\"#FFF\" stroke=\"#9A3412\" stroke-width=\"1.5\"/>\n<line x1=\"168.0\" y1=\"120.0\" x2=\"202.0\" y2=\"120.0\" stroke=\"#9A3412\" stroke-width=\"5\"/>\n<line x1=\"163.0\" y1=\"128.7\" x2=\"180.0\" y2=\"158.1\" stroke=\"#9A3412\" stroke-width=\"5\"/>\n<line x1=\"153.0\" y1=\"128.7\" x2=\"136.0\" y2=\"158.1\" stroke=\"#9A3412\" stroke-width=\"5\"/>\n<line x1=\"148.0\" y1=\"120.0\" x2=\"114.0\" y2=\"120.0\" stroke=\"#9A3412\" stroke-width=\"5\"/>\n<line x1=\"153.0\" y1=\"111.3\" x2=\"136.0\" y2=\"81.9\" stroke=\"#9A3412\" stroke-width=\"5\"/>\n<line x1=\"163.0\" y1=\"111.3\" x2=\"180.0\" y2=\"81.9\" stroke=\"#9A3412\" stroke-width=\"5\"/>\n<circle cx=\"158.0\" cy=\"120.0\" r=\"10.0\" fill=\"#334155\"/>\n<text x=\"158.0\" y=\"188.0\" text-anchor=\"middle\" font-size=\"7.6\" font-weight=\"600\" fill=\"#64748B\">Raios, cubos, furos, aro espesso</text>\n<text x=\"318.0\" y=\"126.0\" text-anchor=\"middle\" font-size=\"24\" font-weight=\"800\" fill=\"#9A3412\">≡</text>\n<rect x=\"348.0\" y=\"40.0\" width=\"260.0\" height=\"160.0\" rx=\"10\" fill=\"#F0FDF4\" stroke=\"#15803D\" stroke-width=\"1.3\"/>\n<text x=\"478.0\" y=\"59.0\" text-anchor=\"middle\" font-size=\"8.8\" font-weight=\"800\" fill=\"#15803D\">Anel Fino Equivalente (M, k)</text>\n<circle cx=\"478.0\" cy=\"120.0\" r=\"39.0\" fill=\"none\" stroke=\"#15803D\" stroke-width=\"5.0\"/>\n<circle cx=\"478.0\" cy=\"120.0\" r=\"3.5\" fill=\"#334155\"/>\n<line x1=\"478.0\" y1=\"120.0\" x2=\"508.7\" y2=\"106.8\" stroke=\"#15803D\" stroke-width=\"2.1\"/>\n<polygon points=\"513.0,105.0 509.1,109.8 506.8,104.5\" fill=\"#15803D\"/>\n<text x=\"493.0\" y=\"104.0\" text-anchor=\"start\" font-size=\"9.2\" font-weight=\"800\" fill=\"#15803D\" font-style=\"italic\">k</text>\n<text x=\"478.0\" y=\"188.0\" text-anchor=\"middle\" font-size=\"7.8\" font-weight=\"800\" fill=\"#15803D\">Mesma massa M e mesmo I = M·k²!</text>\n<rect x=\"624.0\" y=\"62.0\" width=\"74.0\" height=\"114.0\" rx=\"8\" fill=\"#FFF7ED\" stroke=\"#9A3412\" stroke-width=\"1.3\"/>\n<text x=\"661.0\" y=\"96.0\" text-anchor=\"middle\" font-size=\"10.5\" font-weight=\"800\" fill=\"#9A3412\">k =</text>\n<text x=\"661.0\" y=\"122.0\" text-anchor=\"middle\" font-size=\"10.0\" font-weight=\"800\" fill=\"#9A3412\" font-family='ui-monospace,SFMono-Regular,Menlo,Consolas,monospace'>√(I/M)</text>\n<text x=\"661.0\" y=\"148.0\" text-anchor=\"middle\" font-size=\"8.2\" font-weight=\"700\" fill=\"#64748B\">[m]</text></svg>\n  <figcaption><strong>Equivalência do anel fino:</strong> toda a massa $M$ do volante complexo pode ser imaginada concentrada em um único anel de espessura zero e raio $k = \\sqrt{I/M}$ — produzindo exatamente o mesmo $I$!</figcaption>\n</figure>\n<div class=\"sm-tabela-wrap\">\n  <table class=\"sm-tabela\">\n    <thead>\n      <tr><th>Sólido (Eixo no CM)</th><th>Fator c = I/(MR²)</th><th>Raio de Giração k = √c · R</th><th>Percentual do Raio</th></tr>\n    </thead>\n    <tbody>\n      <tr><td><strong>Esfera maciça</strong></td><td class=\"num\">2/5 = 0,400</td><td class=\"num\">√(2/5)·R = 0,632·R</td><td class=\"num\">63,2%</td></tr>\n      <tr><td><strong>Disco / Cilindro maciço</strong></td><td class=\"num\">1/2 = 0,500</td><td class=\"num\">R / √2 = 0,707·R</td><td class=\"num\">70,7%</td></tr>\n      <tr><td><strong>Casca esférica fina</strong></td><td class=\"num\">2/3 = 0,667</td><td class=\"num\">√(2/3)·R = 0,816·R</td><td class=\"num\">81,6%</td></tr>\n      <tr><td><strong>Anel / Tubo fino</strong></td><td class=\"num\">1,000</td><td class=\"num\">1,000·R</td><td class=\"num\">100%</td></tr>\n      <tr><td><strong>Barra delgada (centro)</strong></td><td class=\"num\">1/12 = 0,083</td><td class=\"num\">L / √12 = 0,289·L</td><td class=\"num\">28,9% de L</td></tr>\n    </tbody>\n  </table>\n</div>\n<div class=\"sm-discussao\">\n  <strong class=\"sm-disc-tit\">Discussão de Engenharia • Teorema de Steiner Escrito com Raio de Giração</strong>\n  Dividindo $I = I_{\\text{cm}} + Md^2$ por $M$, surge uma relação pitagórica lindíssima: <strong>$k_O^2 = k_{\\text{cm}}^2 + d^2$</strong>! Além disso, se um catálogo informar $k > R_{\\text{externo}}$ para um eixo no CM, há erro de digitação — é fisicamente impossível!\n</div>",
      "ponteMatematica": [
        "<strong>Definição:</strong> $I = M\\,k^2 \\iff k = \\sqrt{I / M}$ (unidade SI: metros).",
        "<strong>Relação com o fator $c$:</strong> $k = \\sqrt{c}\\,R$ (para disco maciço: $k = R/\\sqrt{2} \\approx 0{,}707R$).",
        "<strong>Steiner em $k$:</strong> $k_O = \\sqrt{k_{\\text{cm}}^2 + d^2}$ (nunca some $k_{\\text{cm}} + d$!).",
        "<strong>Limite geométrico (eixo no CM):</strong> $0 < k \\le R_{\\text{máx}}$ sempre."
      ],
      "svg": "<svg viewBox=\"0 0 760 434\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"Valores do raio de giração k em fração do raio R para diversas geometrias\" font-family='-apple-system,BlinkMacSystemFont,Segoe UI,Roboto,Helvetica,Arial,sans-serif'><rect x=\"1\" y=\"1\" width=\"758\" height=\"432\" rx=\"12\" fill=\"#FFFFFF\" stroke=\"#FED7AA\" stroke-width=\"1.5\"/>\n<text x=\"380.0\" y=\"23.0\" text-anchor=\"middle\" font-size=\"12.6\" font-weight=\"800\" fill=\"#9A3412\">Raio de Giração  k = √(I / M)  — Fração k / R para Geometrias Clássicas</text>\n<rect x=\"62.0\" y=\"64.0\" width=\"456.0\" height=\"224.0\" fill=\"#FAFBFD\" stroke=\"#E2E8F0\" stroke-width=\"1\"/>\n<line x1=\"62.0\" y1=\"288.0\" x2=\"518.0\" y2=\"288.0\" stroke=\"#E2E8F0\" stroke-width=\"0.9\"/>\n<text x=\"57.0\" y=\"291.0\" text-anchor=\"end\" font-size=\"8.3\" font-weight=\"500\" fill=\"#64748B\" font-family='ui-monospace,SFMono-Regular,Menlo,Consolas,monospace'>0</text>\n<line x1=\"62.0\" y1=\"190.6\" x2=\"518.0\" y2=\"190.6\" stroke=\"#E2E8F0\" stroke-width=\"0.9\"/>\n<text x=\"57.0\" y=\"193.6\" text-anchor=\"end\" font-size=\"8.3\" font-weight=\"500\" fill=\"#64748B\" font-family='ui-monospace,SFMono-Regular,Menlo,Consolas,monospace'>0,5</text>\n<line x1=\"62.0\" y1=\"164.9\" x2=\"518.0\" y2=\"164.9\" stroke=\"#E2E8F0\" stroke-width=\"0.9\"/>\n<text x=\"57.0\" y=\"167.9\" text-anchor=\"end\" font-size=\"8.3\" font-weight=\"500\" fill=\"#64748B\" font-family='ui-monospace,SFMono-Regular,Menlo,Consolas,monospace'>0,6</text>\n<line x1=\"62.0\" y1=\"150.3\" x2=\"518.0\" y2=\"150.3\" stroke=\"#E2E8F0\" stroke-width=\"0.9\"/>\n<text x=\"57.0\" y=\"153.3\" text-anchor=\"end\" font-size=\"8.3\" font-weight=\"500\" fill=\"#64748B\" font-family='ui-monospace,SFMono-Regular,Menlo,Consolas,monospace'>0,7</text>\n<line x1=\"62.0\" y1=\"129.1\" x2=\"518.0\" y2=\"129.1\" stroke=\"#E2E8F0\" stroke-width=\"0.9\"/>\n<text x=\"57.0\" y=\"132.1\" text-anchor=\"end\" font-size=\"8.3\" font-weight=\"500\" fill=\"#64748B\" font-family='ui-monospace,SFMono-Regular,Menlo,Consolas,monospace'>0,8</text>\n<line x1=\"62.0\" y1=\"93.2\" x2=\"518.0\" y2=\"93.2\" stroke=\"#E2E8F0\" stroke-width=\"0.9\"/>\n<text x=\"57.0\" y=\"96.2\" text-anchor=\"end\" font-size=\"8.3\" font-weight=\"500\" fill=\"#64748B\" font-family='ui-monospace,SFMono-Regular,Menlo,Consolas,monospace'>1</text>\n<line x1=\"62.0\" y1=\"288.0\" x2=\"518.0\" y2=\"288.0\" stroke=\"#334155\" stroke-width=\"1.35\"/>\n<line x1=\"62.0\" y1=\"64.0\" x2=\"62.0\" y2=\"288.0\" stroke=\"#334155\" stroke-width=\"1.35\"/>\n<text x=\"62.0\" y=\"58.5\" text-anchor=\"start\" font-size=\"9.9\" font-weight=\"800\" fill=\"#9A3412\">Razão k / R = √c  (quanto mais perto de 1,0, mais massa está na borda!)</text>\n<text x=\"518.0\" y=\"58.5\" text-anchor=\"end\" font-size=\"8.2\" font-weight=\"600\" fill=\"#64748B\">k / R</text>\n<rect x=\"87.9\" y=\"164.8\" width=\"74.0\" height=\"123.2\" rx=\"4\" fill=\"#15803D\"/>\n<text x=\"124.9\" y=\"157.8\" text-anchor=\"middle\" font-size=\"8.0\" font-weight=\"800\" fill=\"#15803D\" font-family='ui-monospace,SFMono-Regular,Menlo,Consolas,monospace'>0,632·R</text>\n<text x=\"124.9\" y=\"302.0\" text-anchor=\"middle\" font-size=\"7.8\" font-weight=\"800\" fill=\"#1E293B\">Esfera</text>\n<text x=\"124.9\" y=\"313.0\" text-anchor=\"middle\" font-size=\"7.6\" font-weight=\"700\" fill=\"#1E293B\">Maciça</text>\n<rect x=\"191.5\" y=\"150.3\" width=\"74.0\" height=\"137.7\" rx=\"4\" fill=\"#0369A1\"/>\n<text x=\"228.5\" y=\"143.3\" text-anchor=\"middle\" font-size=\"8.0\" font-weight=\"800\" fill=\"#0369A1\" font-family='ui-monospace,SFMono-Regular,Menlo,Consolas,monospace'>0,707·R</text>\n<text x=\"228.5\" y=\"302.0\" text-anchor=\"middle\" font-size=\"7.8\" font-weight=\"800\" fill=\"#1E293B\">Disco /</text>\n<text x=\"228.5\" y=\"313.0\" text-anchor=\"middle\" font-size=\"7.6\" font-weight=\"700\" fill=\"#1E293B\">Cilindro</text>\n<rect x=\"295.2\" y=\"129.0\" width=\"74.0\" height=\"159.0\" rx=\"4\" fill=\"#B45309\"/>\n<text x=\"332.2\" y=\"122.0\" text-anchor=\"middle\" font-size=\"8.0\" font-weight=\"800\" fill=\"#B45309\" font-family='ui-monospace,SFMono-Regular,Menlo,Consolas,monospace'>0,816·R</text>\n<text x=\"332.2\" y=\"302.0\" text-anchor=\"middle\" font-size=\"7.8\" font-weight=\"800\" fill=\"#1E293B\">Casca</text>\n<text x=\"332.2\" y=\"313.0\" text-anchor=\"middle\" font-size=\"7.6\" font-weight=\"700\" fill=\"#1E293B\">Esférica</text>\n<rect x=\"398.8\" y=\"93.2\" width=\"74.0\" height=\"194.8\" rx=\"4\" fill=\"#B91C1C\"/>\n<text x=\"435.8\" y=\"86.2\" text-anchor=\"middle\" font-size=\"8.0\" font-weight=\"800\" fill=\"#B91C1C\" font-family='ui-monospace,SFMono-Regular,Menlo,Consolas,monospace'>1,000·R</text>\n<text x=\"435.8\" y=\"302.0\" text-anchor=\"middle\" font-size=\"7.8\" font-weight=\"800\" fill=\"#1E293B\">Anel /</text>\n<text x=\"435.8\" y=\"313.0\" text-anchor=\"middle\" font-size=\"7.6\" font-weight=\"700\" fill=\"#1E293B\">Tubo</text>\n<rect x=\"62.0\" y=\"332.0\" width=\"456.0\" height=\"80.0\" rx=\"9\" fill=\"#F0F9FF\" stroke=\"#0369A1\" stroke-width=\"1.2\"/>\n<text x=\"290.0\" y=\"354.0\" text-anchor=\"middle\" font-size=\"9.0\" font-weight=\"800\" fill=\"#0369A1\">EXEMPLO DE CATÁLOGO INDUSTRIAL (VOLANTE DE AÇO)</text>\n<text x=\"290.0\" y=\"375.0\" text-anchor=\"middle\" font-size=\"8.2\" font-weight=\"800\" fill=\"#1E293B\" font-family='ui-monospace,SFMono-Regular,Menlo,Consolas,monospace'>Fabricante informa: M = 50 kg  e  k = 0,40 m   ⇒   I = 50 × 0,40² = 8,0 kg·m²</text>\n<text x=\"290.0\" y=\"395.0\" text-anchor=\"middle\" font-size=\"8.0\" font-weight=\"800\" fill=\"#15803D\">Se girar a ω = 100 rad/s:  K<tspan baseline-shift=\"sub\" font-size=\"72%\">rot</tspan> = ½·8,0·100² = 40 kJ armazenados!</text>\n<rect x=\"538.0\" y=\"64.0\" width=\"202.0\" height=\"200.0\" rx=\"9\" fill=\"#F8FAFC\" stroke=\"#FED7AA\" stroke-width=\"1.35\"/>\n<text x=\"639.0\" y=\"82.0\" text-anchor=\"middle\" font-size=\"9.5\" font-weight=\"800\" fill=\"#9A3412\">ONDE USAR O RAIO k?</text>\n<text x=\"639.0\" y=\"98.0\" text-anchor=\"middle\" font-size=\"8.4\" font-weight=\"800\" fill=\"#9A3412\">1. Peças com CAD/catálogo:</text>\n<text x=\"639.0\" y=\"112.5\" text-anchor=\"middle\" font-size=\"8.4\" font-weight=\"600\" fill=\"#1E293B\">Polias, hélices, volantes</text>\n<text x=\"639.0\" y=\"127.0\" text-anchor=\"middle\" font-size=\"8.4\" font-weight=\"800\" fill=\"#0369A1\">2. Steiner com k:</text>\n<text x=\"639.0\" y=\"141.5\" text-anchor=\"middle\" font-size=\"8.4\" font-weight=\"800\" fill=\"#0369A1\" font-family='ui-monospace,SFMono-Regular,Menlo,Consolas,monospace'>k<tspan baseline-shift=\"sub\" font-size=\"72%\">O</tspan>² = k<tspan baseline-shift=\"sub\" font-size=\"72%\">cm</tspan>² + d²</text>\n<text x=\"639.0\" y=\"156.0\" text-anchor=\"middle\" font-size=\"8.4\" font-weight=\"600\" fill=\"#1E293B\">(Pitágoras direto!)</text>\n<text x=\"639.0\" y=\"170.5\" text-anchor=\"middle\" font-size=\"8.4\" font-weight=\"800\" fill=\"#15803D\">3. Unidade sempre em [m]:</text>\n<text x=\"639.0\" y=\"185.0\" text-anchor=\"middle\" font-size=\"8.4\" font-weight=\"780\" fill=\"#15803D\" font-family='ui-monospace,SFMono-Regular,Menlo,Consolas,monospace'>k = √(I/M)  →  k ≤ R<tspan baseline-shift=\"sub\" font-size=\"72%\">ext</tspan>!</text>\n<rect x=\"538.0\" y=\"282.0\" width=\"202.0\" height=\"130.0\" rx=\"9\" fill=\"#FEF2F2\" stroke=\"#B91C1C\" stroke-width=\"1.35\"/>\n<text x=\"639.0\" y=\"300.0\" text-anchor=\"middle\" font-size=\"9.5\" font-weight=\"800\" fill=\"#B91C1C\">⚠ NÃO CONFUNDA k COM CM!</text>\n<text x=\"639.0\" y=\"316.0\" text-anchor=\"middle\" font-size=\"8.4\" font-weight=\"600\" fill=\"#1E293B\">No disco maciço, o CM está</text>\n<text x=\"639.0\" y=\"330.5\" text-anchor=\"middle\" font-size=\"8.4\" font-weight=\"600\" fill=\"#1E293B\">em r = 0, mas o raio de</text>\n<text x=\"639.0\" y=\"345.0\" text-anchor=\"middle\" font-size=\"8.4\" font-weight=\"800\" fill=\"#B91C1C\" font-family='ui-monospace,SFMono-Regular,Menlo,Consolas,monospace'>giração é k = 0,707·R!</text>\n<text x=\"639.0\" y=\"359.5\" text-anchor=\"middle\" font-size=\"8.4\" font-weight=\"600\" fill=\"#1E293B\">Porque k vem de média</text>\n<text x=\"639.0\" y=\"374.0\" text-anchor=\"middle\" font-size=\"8.4\" font-weight=\"600\" fill=\"#1E293B\">quadrática (RMS), não linear!</text></svg>",
      "legendaSvg": "Razão k/R = √c para os 4 sólidos clássicos, exemplo industrial de volante (M = 50 kg, k = 0,40 m → I = 8,0 kg·m²) e alerta para não confundir k com o centro de massa.",
      "deducao": {
        "titulo": "Dedução passo a passo: da definição de k à relação pitagórica",
        "condicao": "Corpo rígido de massa M com momento de inércia I em torno de um eixo especificado.",
        "passos": [
          {
            "titulo": "Igualdade com um anel fino de raio k",
            "eq": "$$I = I_{\\text{anel}} = M\\,k^2$$",
            "explicacao": "Um anel infinitamente fino tem toda sua massa a distância $k$ do eixo."
          },
          {
            "titulo": "Isolando k (média quadrática RMS)",
            "eq": "$$k = \\sqrt{\\frac{I}{M}} = \\sqrt{\\frac{\\int r^2\\,dm}{\\int dm}}$$",
            "explicacao": "Por isso $k$ é literalmente o raio médio quadrático (RMS) da massa em torno do eixo."
          },
          {
            "titulo": "Aplicação ao disco maciço (I = ½MR²)",
            "eq": "$$k_{\\text{disco}} = \\sqrt{\\frac{\\tfrac{1}{2}MR^2}{M}} = \\frac{R}{\\sqrt{2}} \\approx 0{,}707\\,R$$",
            "explicacao": "Significa que metade da inércia não está em $R/2$: a média RMS fica bem mais próxima da borda!"
          },
          {
            "titulo": "Translação do eixo via Steiner",
            "eq": "$$M k_O^2 = M k_{\\text{cm}}^2 + M d^2 \\implies k_O^2 = k_{\\text{cm}}^2 + d^2$$",
            "explicacao": "Exemplo: disco na borda ($d = R$) tem $k_O = \\sqrt{0{,}5 + 1}\\,R = 1{,}225\\,R$."
          }
        ]
      },
      "exemploResolvido": {
        "enunciado": "<strong>(Volante de Prensa)</strong> Um catálogo informa massa $M = 50\\,\\text{kg}$ e raio de giração $k_{\\text{cm}} = 0{,}40\\,\\text{m}$. Calcule: (a) $I_{\\text{cm}}$, (b) a energia armazenada a $100\\,\\text{rad/s}$ e (c) o novo $k_O$ se o eixo for deslocado $d = 0{,}30\\,\\text{m}$.",
        "solucao": "<ol style='margin-left:1.2rem;display:flex;flex-direction:column;gap:0.25rem;'><li><strong>Inércia centroidal:</strong> $I_{\\text{cm}} = M k_{\\text{cm}}^2 = 50 \\times 0{,}40^2 = \\mathbf{8{,}0\\,\\text{kg}\\cdot\\text{m}^2}$.</li><li><strong>Energia armazenada:</strong> $K_{\\text{rot}} = \\frac{1}{2}(8{,}0)(100^2) = \\mathbf{40\\,000\\,\\text{J} = 40\\,\\text{kJ}}$.</li><li><strong>Novo $k_O$ (Steiner):</strong> $k_O = \\sqrt{0{,}40^2 + 0{,}30^2} = \\mathbf{0{,}50\\,\\text{m}}$ (triângulo 3–4–5!).</li></ol>",
        "verificacao": "Pela inércia total: $I_O = 8{,}0 + 50(0{,}30^2) = 12{,}5\\,\\text{kg}\\cdot\\text{m}^2 \\implies k_O = \\sqrt{12{,}5/50} = \\sqrt{0{,}25} = \\mathbf{0{,}50\\,\\text{m}}$ ✓."
      },
      "simbolos": [
        {
          "simbolo": "$k$",
          "nome": "Raio de giração",
          "detalhe": "m — √(I / M)"
        },
        {
          "simbolo": "$I = Mk^2$",
          "nome": "Inércia pelo catálogo",
          "detalhe": "kg·m²"
        },
        {
          "simbolo": "$k_O^2 = k_{\\text{cm}}^2 + d^2$",
          "nome": "Steiner em raios",
          "detalhe": "m² — soma pitagórica"
        },
        {
          "simbolo": "$0{,}707R$",
          "nome": "Disco maciço (CM)",
          "detalhe": "R / √2"
        }
      ],
      "aplicacoes": [
        {
          "titulo": "Catálogos de Polias, Volantes e Rotores",
          "texto": "Fabricantes de motores e engrenagens usam $M$ e $k$ (ou o parâmetro $GD^2 = 4I$ em catálogos antigos europeus) para simplificar o cálculo de tempo de partida.",
          "metrica": "Tempo de aceleração: $t = \\frac{I\\,\\omega}{\\tau_{\\text{méd}}} = \\frac{Mk^2\\omega}{\\tau_{\\text{méd}}}$ (ODS 9)."
        },
        {
          "titulo": "Análise de Passo em Navios e Aviões",
          "texto": "O raio de giração em torno do eixo de arfagem/rolagem define o período natural de oscilação e o conforto de tripulantes e cargas.",
          "metrica": "Relação direta com a estabilidade dinâmica transversal."
        }
      ],
      "historia": "O uso do <em>raio de giração</em> tornou-se padrão na engenharia mecânica do século XIX porque permitia aos projetistas calcular $I = Mk^2$ de peças fundidas (como grandes volantes de máquinas a vapor) diretamente a partir de experimentos de pêndulo físico.",
      "errosComuns": [
        {
          "titulo": "Somar k<sub>cm</sub> + d em vez de √(k<sub>cm</sub>² + d²)",
          "armadilha": "Para $k_{\\text{cm}} = 0{,}40$ e $d = 0{,}30$, responder $k_O = 0{,}70\\,\\text{m}$.",
          "exemploCorreto": "A relação é quadrática (Pitágoras!): $k_O = \\sqrt{0{,}4^2 + 0{,}3^2} = \\mathbf{0{,}50\\,\\text{m}}$.",
          "comoEvitar": "Escreva sempre os termos ao quadrado primeiro: $I_O = M(k_{\\text{cm}}^2 + d^2)$."
        },
        {
          "titulo": "Esquecer de elevar k ao quadrado em I = M·k²",
          "armadilha": "Calcular $I = 50 \\times 0{,}40 = 20\\,\\text{kg}\\cdot\\text{m}$.",
          "exemploCorreto": "$I = 50 \\times 0{,}40^2 = \\mathbf{8{,}0\\,\\text{kg}\\cdot\\text{m}^2}$.",
          "comoEvitar": "Confira sempre a unidade <code>kg·m²</code>."
        },
        {
          "titulo": "Achar que o raio de giração é o raio externo do disco",
          "armadilha": "Usar $k = R$ para um disco maciço (tratando-o como anel fino).",
          "exemploCorreto": "Para disco maciço, $k = R/\\sqrt{2} \\approx \\mathbf{0{,}707\\,R}$ ($< R$!).",
          "comoEvitar": "Só vale $k = R$ para um anel ou tubo de parede finíssima."
        },
        {
          "titulo": "Confundir k com distância até o CM",
          "armadilha": "Dizer que em um disco simétrico $k = 0$ porque o CM está no centro.",
          "exemploCorreto": "O CM mede a média linear ($0$), enquanto $k$ mede o espalhamento RMS ($0{,}707R$).",
          "comoEvitar": "Lembre: $k$ só é zero se toda a massa estiver concentrada em um único ponto sobre o eixo."
        }
      ]
    }
  ],
  "paraIrAlem": {
    "titulo": "Para ir Além — Tensor de Inércia 3D & Balanceamento de Rotores",
    "subtitulo": "Por que um objeto assimétrico pode girar em torno de um eixo — e querer chacoalhar seu mancal inteiro!",
    "ondeQuebra": {
      "resumo": "O escalar $I = \\int r^2\\,dm$ só descreve rotação em torno de um único eixo fixo simétrico. Em 3D geral, torque e aceleração angular nem sempre são paralelos — quem os conecta é uma matriz $3\\times 3$, o <strong>tensor de inércia $\\mathbf{I}$</strong>:",
      "eq": "$$\\vec{L} = \\mathbf{I}\\,\\vec{\\omega} \\qquad \\mathbf{I} = \\begin{pmatrix} I_{xx} & -I_{xy} & -I_{xz} \\\\ -I_{xy} & I_{yy} & -I_{yz} \\\\ -I_{xz} & -I_{yz} & I_{zz} \\end{pmatrix}$$",
      "pontos": [
        "<strong>Produtos de inércia ($I_{xy}, I_{xz}, I_{yz}$):</strong> quando não são zero, o eixo é \"desbalanceado dinamicamente\" — mesmo que o centro de massa esteja exatamente no eixo!",
        "<strong>Eixos principais de inércia:</strong> diagonalizar $\\mathbf{I}$ (autovetores!) encontra os 3 eixos naturais onde a rotação é limpa.",
        "<strong>Teorema da raquete de tênis (eixo intermediário):</strong> girar um corpo rígido livre em torno do eixo de inércia intermediário é <em>instável</em> (ele vira sozinho no ar!)."
      ]
    },
    "conexoes": [
      {
        "disciplina": "Álgebra Linear",
        "texto": "Autovalores e autovetores de matriz simétrica real ($\\mathbf{I}$) viram literalmente momentos principais e eixos de equilíbrio dinâmico!"
      },
      {
        "disciplina": "Vibrações & Manutenção Preditiva",
        "texto": "Balanceamento em dois planos de turbinas, virabrequins e rodas automotivas."
      },
      {
        "disciplina": "CAD / CAE (SolidWorks, ANSYS)",
        "texto": "Todos os softwares calculam automaticamente o tensor completo de inércia para geometrias complexas."
      }
    ],
    "desafio": {
      "titulo": "Estático ≠ dinâmico: como um eixo equilibrado pode vibrar violentamente?",
      "enunciado": "Duas massas iguais são soldadas em lados opostos de um eixo, porém em <em>pontas diferentes</em> (uma na esquerda em cima, outra na direita embaixo). Se você apoiar o eixo livre em dois cavaletes, ele fica parado em qualquer ângulo — <strong>mas ao ligá-lo a 3000 RPM os mancais sofrem um conjugado enorme.</strong> Por quê?",
      "criterios": [
        "Distinguir <em>balanceamento estático</em> (CM no eixo: $\\sum m_i \\vec{r}_i = 0$) de <em>balanceamento dinâmico</em> (produtos de inércia $I_{xz} = 0$!).",
        "Visualizar o par de forças centrífugas opostas separadas axialmente gerando um torque rotativo ($F \\cdot d$).",
        "Explicar por que máquinas de balancear rodas usam pesos em <em>dois planos</em> (interno e externo do aro)."
      ],
      "promptGuru": "Estou no desafio aberto 'Para ir Além' de Momento de Inércia (M7 - CDIN): duas massas iguais opostas em extremidades diferentes deixam o eixo estaticamente equilibrado, mas geram grande vibração em alta rotação. Me conduza com perguntas socráticas!"
    },
    "leiturasEProjetos": [
      {
        "tipo": "Leitura",
        "titulo": "Beer & Johnston — Cap. 9 e 18",
        "texto": "Introdução muito clara a produtos de inércia e matriz/tensor de inércia."
      },
      {
        "tipo": "Leitura",
        "titulo": "Meriam & Kraige — Dynamics (Apêndice B)",
        "texto": "Rotação de eixos e teorema do eixo intermediário."
      },
      {
        "tipo": "Projeto",
        "titulo": "Teste da raquete/celular no ar",
        "texto": "Gire um livro fino (com cuidado!) em torno dos 3 eixos principais: menor, maior e intermediário — observe a inversão espontânea!"
      }
    ]
  },
  "referencias": [
    {
      "autor": "AWANO, C. M.",
      "obra": "Dinâmica Aplicada à Engenharia. FHO/CEMAD, 2019.",
      "onde": "Capítulo 5.1.1–5.1.2 — Momento de Inércia de Massa e Raio de Giração."
    },
    {
      "autor": "HIBBELER, R. C.",
      "obra": "Dinâmica: Mecânica para Engenharia. 14ª ed., Pearson, 2017.",
      "onde": "Seção 17.1 — Momento de Inércia de Massa."
    },
    {
      "autor": "BEER, F. P.; JOHNSTON, E. R. et al.",
      "obra": "Mecânica Vetorial para Engenheiros: Dinâmica. 11ª ed., McGraw-Hill, 2019.",
      "onde": "Seções 9.11–9.13 (Estática) e Cap. 16 — Momentos de Inércia de Massas."
    }
  ]
};
})();
