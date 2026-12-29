/* =========================================================================
   CDIN — Saiba Mais • Módulo M10: Momento Angular e Conservação
   Prof. Dr. Pedro Ivo Brasil • Alinhamento 1:1 com .conceito-slide (t1–t4)
   Exposição gráfica de alta precisão (SVGs gerados matematicamente)
   ========================================================================= */
(function () {
  'use strict';
  window.CFIS_SAIBA_MAIS = window.CFIS_SAIBA_MAIS || {};
  window.CFIS_SAIBA_MAIS.m10 = {
  "codigo": "M10",
  "unidade": "Unidade 3",
  "titulo": "Momento Angular e Conservação",
  "subtitulo": "Definição escalar L = I·ω, forma vetorial para partículas L = r × p, princípio da conservação do momento angular e balanço energético K = L²/(2I) (Awano Cap. 6.1–6.2).",
  "arquivoModulo": "modulos/m10-momento-angular.html",
  "topicos": [
    {
      "id": "t1",
      "kicker": "Tópico 1 de 4 • Definição Escalar",
      "tituloCurto": "Momento Angular (L = I·ω)",
      "titulo": "Momento Angular (L = I·ω)",
      "resumoExpandido": "O <strong>momento angular $L = I\\,\\omega$</strong> é o análogo rotacional do momento linear ($p = mv$): mede a “quantidade de rotação” de um corpo rígido em torno de um eixo fixo. Sua unidade SI é <strong><code>kg·m²/s = N·m·s</code></strong>.",
      "introducao": "<p>Um giroscópio pesado girando rápido resiste fortemente a mudar seu eixo de orientação; uma turbina de avião precisa de grande torque para acelerar ou frear. A grandeza vetorial que quantifica esse estado dinâmico é o <strong>momento angular $L = I\\omega$</strong>.</p>\n<figure class=\"sm-figura-inline\">\n  <svg viewBox=\"0 0 720 214\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"Analogia direta entre momento linear p = m·v e momento angular L = I·ω\" font-family='-apple-system,BlinkMacSystemFont,Segoe UI,Roboto,Helvetica,Arial,sans-serif'><rect x=\"1\" y=\"1\" width=\"718\" height=\"212\" rx=\"12\" fill=\"#FFFFFF\" stroke=\"#FED7AA\" stroke-width=\"1.5\"/>\n<text x=\"360.0\" y=\"21.0\" text-anchor=\"middle\" font-size=\"11.0\" font-weight=\"800\" fill=\"#9A3412\">Momento Angular L = I · ω  —  O Análogo Rotacional de p = m · v</text>\n<rect x=\"24.0\" y=\"44.0\" width=\"146.0\" height=\"33.0\" rx=\"6\" fill=\"#F1F5F9\" stroke=\"#E2E8F0\" stroke-width=\"1\"/>\n<text x=\"97.0\" y=\"64.5\" text-anchor=\"middle\" font-size=\"8.5\" font-weight=\"800\" fill=\"#1E293B\">Grandeza</text>\n<rect x=\"186.0\" y=\"44.0\" width=\"218.0\" height=\"33.0\" rx=\"6\" fill=\"#FAFBFD\" stroke=\"#E2E8F0\" stroke-width=\"1\"/>\n<text x=\"295.0\" y=\"64.5\" text-anchor=\"middle\" font-size=\"8.8\" font-weight=\"700\" fill=\"#334155\" font-family='ui-monospace,SFMono-Regular,Menlo,Consolas,monospace'>p = m · v</text>\n<line x1=\"412.0\" y1=\"60.5\" x2=\"433.3\" y2=\"60.5\" stroke=\"#9A3412\" stroke-width=\"2.0\"/>\n<polygon points=\"438.0,60.5 432.5,63.4 432.5,57.6\" fill=\"#9A3412\"/>\n<rect x=\"446.0\" y=\"44.0\" width=\"248.0\" height=\"33.0\" rx=\"6\" fill=\"#FFF\" stroke=\"#9A3412\" stroke-width=\"1.4\"/>\n<text x=\"570.0\" y=\"64.5\" text-anchor=\"middle\" font-size=\"8.8\" font-weight=\"800\" fill=\"#9A3412\" font-family='ui-monospace,SFMono-Regular,Menlo,Consolas,monospace'>L = I · ω</text>\n<rect x=\"24.0\" y=\"85.0\" width=\"146.0\" height=\"33.0\" rx=\"6\" fill=\"#F1F5F9\" stroke=\"#E2E8F0\" stroke-width=\"1\"/>\n<text x=\"97.0\" y=\"105.5\" text-anchor=\"middle\" font-size=\"8.5\" font-weight=\"800\" fill=\"#1E293B\">Unidade SI</text>\n<rect x=\"186.0\" y=\"85.0\" width=\"218.0\" height=\"33.0\" rx=\"6\" fill=\"#FAFBFD\" stroke=\"#E2E8F0\" stroke-width=\"1\"/>\n<text x=\"295.0\" y=\"105.5\" text-anchor=\"middle\" font-size=\"8.8\" font-weight=\"700\" fill=\"#334155\" font-family='ui-monospace,SFMono-Regular,Menlo,Consolas,monospace'>kg·m/s = N·s</text>\n<line x1=\"412.0\" y1=\"101.5\" x2=\"433.3\" y2=\"101.5\" stroke=\"#B45309\" stroke-width=\"2.0\"/>\n<polygon points=\"438.0,101.5 432.5,104.4 432.5,98.6\" fill=\"#B45309\"/>\n<rect x=\"446.0\" y=\"85.0\" width=\"248.0\" height=\"33.0\" rx=\"6\" fill=\"#FFF\" stroke=\"#B45309\" stroke-width=\"1.4\"/>\n<text x=\"570.0\" y=\"105.5\" text-anchor=\"middle\" font-size=\"8.8\" font-weight=\"800\" fill=\"#B45309\" font-family='ui-monospace,SFMono-Regular,Menlo,Consolas,monospace'>kg·m²/s = N·m·s</text>\n<rect x=\"24.0\" y=\"126.0\" width=\"146.0\" height=\"33.0\" rx=\"6\" fill=\"#F1F5F9\" stroke=\"#E2E8F0\" stroke-width=\"1\"/>\n<text x=\"97.0\" y=\"146.5\" text-anchor=\"middle\" font-size=\"8.5\" font-weight=\"800\" fill=\"#1E293B\">2ª Lei (taxa)</text>\n<rect x=\"186.0\" y=\"126.0\" width=\"218.0\" height=\"33.0\" rx=\"6\" fill=\"#FAFBFD\" stroke=\"#E2E8F0\" stroke-width=\"1\"/>\n<text x=\"295.0\" y=\"146.5\" text-anchor=\"middle\" font-size=\"8.8\" font-weight=\"700\" fill=\"#334155\" font-family='ui-monospace,SFMono-Regular,Menlo,Consolas,monospace'>ΣF = dp / dt</text>\n<line x1=\"412.0\" y1=\"142.5\" x2=\"433.3\" y2=\"142.5\" stroke=\"#15803D\" stroke-width=\"2.0\"/>\n<polygon points=\"438.0,142.5 432.5,145.4 432.5,139.6\" fill=\"#15803D\"/>\n<rect x=\"446.0\" y=\"126.0\" width=\"248.0\" height=\"33.0\" rx=\"6\" fill=\"#FFF\" stroke=\"#15803D\" stroke-width=\"1.4\"/>\n<text x=\"570.0\" y=\"146.5\" text-anchor=\"middle\" font-size=\"8.8\" font-weight=\"800\" fill=\"#15803D\" font-family='ui-monospace,SFMono-Regular,Menlo,Consolas,monospace'>Στ = dL / dt</text>\n<rect x=\"24.0\" y=\"167.0\" width=\"146.0\" height=\"33.0\" rx=\"6\" fill=\"#F1F5F9\" stroke=\"#E2E8F0\" stroke-width=\"1\"/>\n<text x=\"97.0\" y=\"187.5\" text-anchor=\"middle\" font-size=\"8.5\" font-weight=\"800\" fill=\"#1E293B\">Energia cinética</text>\n<rect x=\"186.0\" y=\"167.0\" width=\"218.0\" height=\"33.0\" rx=\"6\" fill=\"#FAFBFD\" stroke=\"#E2E8F0\" stroke-width=\"1\"/>\n<text x=\"295.0\" y=\"187.5\" text-anchor=\"middle\" font-size=\"8.8\" font-weight=\"700\" fill=\"#334155\" font-family='ui-monospace,SFMono-Regular,Menlo,Consolas,monospace'>K = p² / (2m)</text>\n<line x1=\"412.0\" y1=\"183.5\" x2=\"433.3\" y2=\"183.5\" stroke=\"#0369A1\" stroke-width=\"2.0\"/>\n<polygon points=\"438.0,183.5 432.5,186.4 432.5,180.6\" fill=\"#0369A1\"/>\n<rect x=\"446.0\" y=\"167.0\" width=\"248.0\" height=\"33.0\" rx=\"6\" fill=\"#FFF\" stroke=\"#0369A1\" stroke-width=\"1.4\"/>\n<text x=\"570.0\" y=\"187.5\" text-anchor=\"middle\" font-size=\"8.8\" font-weight=\"800\" fill=\"#0369A1\" font-family='ui-monospace,SFMono-Regular,Menlo,Consolas,monospace'>K<tspan baseline-shift=\"sub\" font-size=\"72%\">rot</tspan> = L² / (2I)</text></svg>\n  <figcaption><strong>Espelho perfeito com M3:</strong> cada equação do momento linear ($p = mv$, $\\Sigma F = dp/dt$, $K = p^2/2m$) possui sua versão rotacional exata trocando $m \\to I$, $v \\to \\omega$ e $F \\to \\tau$.</figcaption>\n</figure>\n<div class=\"sm-tabela-wrap\">\n  <table class=\"sm-tabela\">\n    <thead>\n      <tr><th>Sistema Rotativo</th><th>Inércia I (kg·m²)</th><th>ω (rad/s)</th><th>Momento L = I·ω</th><th>Energia K = ½Iω²</th></tr>\n    </thead>\n    <tbody>\n      <tr><td><strong>Patinador (braços abertos)</strong></td><td class=\"num\">4,0</td><td class=\"num\">2,0</td><td class=\"num\">8,0 kg·m²/s</td><td class=\"num\">8,0 J</td></tr>\n      <tr><td><strong>Volante de bancada</strong></td><td class=\"num\">2,5</td><td class=\"num\">60</td><td class=\"num\">150 kg·m²/s</td><td class=\"num\">4,5 kJ</td></tr>\n      <tr><td><strong>Volante industrial</strong></td><td class=\"num\">5,0</td><td class=\"num\">60</td><td class=\"num\">300 kg·m²/s</td><td class=\"num\">9,0 kJ</td></tr>\n    </tbody>\n  </table>\n</div>\n<div class=\"sm-discussao\">\n  <strong class=\"sm-disc-tit\">Discussão de Engenharia • Estabilidade de Giroscópios e Bicicletas</strong>\n  Como $\\vec{\\tau}_{\\text{ext}} = d\\vec{L}/dt$, um corpo com alto momento angular $L$ exige grande torque externo para inclinar seu eixo de rotação. Esse fenômeno sustenta bússolas giroscópicas de navios, sistemas de controle de atitude em satélites e a estabilidade dinâmica de motocicletas em movimento!\n</div>",
      "ponteMatematica": [
        "<strong>Forma escalar em eixo fixo:</strong> $L = I\\,\\omega$ (CCW = $+$, CW = $-$).",
        "<strong>Forma diferencial (2ª Lei):</strong> $\\sum \\tau_O = \\frac{dL_O}{dt}$ (vale mesmo quando $I$ varia no tempo!).",
        "<strong>Unidades idênticas:</strong> $1\\,\\text{kg}\\cdot\\text{m}^2/\\text{s} = 1\\,\\text{N}\\cdot\\text{m}\\cdot\\text{s}$.",
        "<strong>Relação $L$–$K$:</strong> $K_{\\text{rot}} = \\frac{L^2}{2I}$ (exatamente análogo a $K = \\frac{p^2}{2m}$!)."
      ],
      "svg": "<svg viewBox=\"0 0 760 434\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"Relação linear L(ω) = I·ω comparada para disco pequeno e volante grande\" font-family='-apple-system,BlinkMacSystemFont,Segoe UI,Roboto,Helvetica,Arial,sans-serif'><rect x=\"1\" y=\"1\" width=\"758\" height=\"432\" rx=\"12\" fill=\"#FFFFFF\" stroke=\"#FED7AA\" stroke-width=\"1.5\"/>\n<text x=\"380.0\" y=\"23.0\" text-anchor=\"middle\" font-size=\"12.6\" font-weight=\"800\" fill=\"#9A3412\">Momento Angular Escalar  L = I · ω  — Comparação de Três Rotores em 0–100 rad/s</text>\n<rect x=\"62.0\" y=\"62.0\" width=\"462.0\" height=\"232.0\" fill=\"#FAFBFD\" stroke=\"#E2E8F0\" stroke-width=\"1\"/>\n<line x1=\"62.0\" y1=\"62.0\" x2=\"62.0\" y2=\"294.0\" stroke=\"#E2E8F0\" stroke-width=\"0.9\"/>\n<text x=\"62.0\" y=\"305.5\" text-anchor=\"middle\" font-size=\"8.4\" font-weight=\"500\" fill=\"#64748B\" font-family='ui-monospace,SFMono-Regular,Menlo,Consolas,monospace'>0</text>\n<line x1=\"154.4\" y1=\"62.0\" x2=\"154.4\" y2=\"294.0\" stroke=\"#E2E8F0\" stroke-width=\"0.9\"/>\n<text x=\"154.4\" y=\"305.5\" text-anchor=\"middle\" font-size=\"8.4\" font-weight=\"500\" fill=\"#64748B\" font-family='ui-monospace,SFMono-Regular,Menlo,Consolas,monospace'>20</text>\n<line x1=\"246.8\" y1=\"62.0\" x2=\"246.8\" y2=\"294.0\" stroke=\"#E2E8F0\" stroke-width=\"0.9\"/>\n<text x=\"246.8\" y=\"305.5\" text-anchor=\"middle\" font-size=\"8.4\" font-weight=\"500\" fill=\"#64748B\" font-family='ui-monospace,SFMono-Regular,Menlo,Consolas,monospace'>40</text>\n<line x1=\"339.2\" y1=\"62.0\" x2=\"339.2\" y2=\"294.0\" stroke=\"#E2E8F0\" stroke-width=\"0.9\"/>\n<text x=\"339.2\" y=\"305.5\" text-anchor=\"middle\" font-size=\"8.4\" font-weight=\"500\" fill=\"#64748B\" font-family='ui-monospace,SFMono-Regular,Menlo,Consolas,monospace'>60</text>\n<line x1=\"431.6\" y1=\"62.0\" x2=\"431.6\" y2=\"294.0\" stroke=\"#E2E8F0\" stroke-width=\"0.9\"/>\n<text x=\"431.6\" y=\"305.5\" text-anchor=\"middle\" font-size=\"8.4\" font-weight=\"500\" fill=\"#64748B\" font-family='ui-monospace,SFMono-Regular,Menlo,Consolas,monospace'>80</text>\n<line x1=\"524.0\" y1=\"62.0\" x2=\"524.0\" y2=\"294.0\" stroke=\"#E2E8F0\" stroke-width=\"0.9\"/>\n<text x=\"524.0\" y=\"305.5\" text-anchor=\"middle\" font-size=\"8.4\" font-weight=\"500\" fill=\"#64748B\" font-family='ui-monospace,SFMono-Regular,Menlo,Consolas,monospace'>100</text>\n<line x1=\"62.0\" y1=\"294.0\" x2=\"524.0\" y2=\"294.0\" stroke=\"#E2E8F0\" stroke-width=\"0.9\"/>\n<text x=\"57.0\" y=\"297.0\" text-anchor=\"end\" font-size=\"8.3\" font-weight=\"500\" fill=\"#64748B\" font-family='ui-monospace,SFMono-Regular,Menlo,Consolas,monospace'>0</text>\n<line x1=\"62.0\" y1=\"249.4\" x2=\"524.0\" y2=\"249.4\" stroke=\"#E2E8F0\" stroke-width=\"0.9\"/>\n<text x=\"57.0\" y=\"252.4\" text-anchor=\"end\" font-size=\"8.3\" font-weight=\"500\" fill=\"#64748B\" font-family='ui-monospace,SFMono-Regular,Menlo,Consolas,monospace'>100</text>\n<line x1=\"62.0\" y1=\"204.8\" x2=\"524.0\" y2=\"204.8\" stroke=\"#E2E8F0\" stroke-width=\"0.9\"/>\n<text x=\"57.0\" y=\"207.8\" text-anchor=\"end\" font-size=\"8.3\" font-weight=\"500\" fill=\"#64748B\" font-family='ui-monospace,SFMono-Regular,Menlo,Consolas,monospace'>200</text>\n<line x1=\"62.0\" y1=\"160.2\" x2=\"524.0\" y2=\"160.2\" stroke=\"#E2E8F0\" stroke-width=\"0.9\"/>\n<text x=\"57.0\" y=\"163.2\" text-anchor=\"end\" font-size=\"8.3\" font-weight=\"500\" fill=\"#64748B\" font-family='ui-monospace,SFMono-Regular,Menlo,Consolas,monospace'>300</text>\n<line x1=\"62.0\" y1=\"115.5\" x2=\"524.0\" y2=\"115.5\" stroke=\"#E2E8F0\" stroke-width=\"0.9\"/>\n<text x=\"57.0\" y=\"118.5\" text-anchor=\"end\" font-size=\"8.3\" font-weight=\"500\" fill=\"#64748B\" font-family='ui-monospace,SFMono-Regular,Menlo,Consolas,monospace'>400</text>\n<line x1=\"62.0\" y1=\"70.9\" x2=\"524.0\" y2=\"70.9\" stroke=\"#E2E8F0\" stroke-width=\"0.9\"/>\n<text x=\"57.0\" y=\"73.9\" text-anchor=\"end\" font-size=\"8.3\" font-weight=\"500\" fill=\"#64748B\" font-family='ui-monospace,SFMono-Regular,Menlo,Consolas,monospace'>500</text>\n<line x1=\"62.0\" y1=\"294.0\" x2=\"524.0\" y2=\"294.0\" stroke=\"#334155\" stroke-width=\"1.35\"/>\n<line x1=\"62.0\" y1=\"62.0\" x2=\"62.0\" y2=\"294.0\" stroke=\"#334155\" stroke-width=\"1.35\"/>\n<text x=\"62.0\" y=\"56.5\" text-anchor=\"start\" font-size=\"9.9\" font-weight=\"800\" fill=\"#9A3412\">L(ω) = I · ω  [inclinação = momento de inércia I]</text>\n<text x=\"524.0\" y=\"56.5\" text-anchor=\"end\" font-size=\"8.2\" font-weight=\"600\" fill=\"#64748B\">kg·m²/s</text>\n<text x=\"293.0\" y=\"317.0\" text-anchor=\"middle\" font-size=\"9.0\" font-weight=\"700\" fill=\"#334155\">Velocidade angular ω (rad/s)</text>\n<line x1=\"62.0\" y1=\"294.0\" x2=\"524.0\" y2=\"249.4\" stroke=\"#15803D\" stroke-width=\"2.6\"/>\n<line x1=\"62.0\" y1=\"294.0\" x2=\"524.0\" y2=\"182.5\" stroke=\"#0369A1\" stroke-width=\"2.6\"/>\n<line x1=\"62.0\" y1=\"294.0\" x2=\"524.0\" y2=\"70.9\" stroke=\"#9A3412\" stroke-width=\"2.8\"/>\n<text x=\"431.6\" y=\"267.2\" text-anchor=\"middle\" font-size=\"8.0\" font-weight=\"800\" fill=\"#15803D\">I = 1,0 kg·m²</text>\n<text x=\"422.4\" y=\"215.9\" text-anchor=\"middle\" font-size=\"8.0\" font-weight=\"800\" fill=\"#0369A1\">I = 2,5 kg·m²</text>\n<text x=\"376.2\" y=\"120.0\" text-anchor=\"middle\" font-size=\"8.0\" font-weight=\"800\" fill=\"#9A3412\">I = 5,0 kg·m² (volante!)</text>\n<circle cx=\"339.2\" cy=\"160.2\" r=\"3.8\" fill=\"#9A3412\" stroke=\"#FFF\" stroke-width=\"1.2\"/>\n<circle cx=\"339.2\" cy=\"227.1\" r=\"3.8\" fill=\"#0369A1\" stroke=\"#FFF\" stroke-width=\"1.2\"/>\n<circle cx=\"339.2\" cy=\"267.2\" r=\"3.8\" fill=\"#15803D\" stroke=\"#FFF\" stroke-width=\"1.2\"/>\n<line x1=\"339.2\" y1=\"62.0\" x2=\"339.2\" y2=\"294.0\" stroke=\"#334155\" stroke-width=\"1.1\" stroke-dasharray=\"4,3\" opacity=\"0.75\"/>\n<rect x=\"283.0\" y=\"140.4\" width=\"48.3\" height=\"13.0\" rx=\"3\" fill=\"#FFF7ED\" stroke=\"#FED7AA\" stroke-width=\"0.8\" opacity=\"0.94\"/>\n<text x=\"307.2\" y=\"150.2\" text-anchor=\"middle\" font-size=\"7.8\" font-weight=\"800\" fill=\"#9A3412\">300 N·m·s</text>\n<rect x=\"62.0\" y=\"336.0\" width=\"462.0\" height=\"76.0\" rx=\"9\" fill=\"#FFF7ED\" stroke=\"#FED7AA\" stroke-width=\"1.2\"/>\n<text x=\"293.0\" y=\"358.0\" text-anchor=\"middle\" font-size=\"9.0\" font-weight=\"800\" fill=\"#9A3412\">SINAL DO MOMENTO ANGULAR (EIXO FIXO):</text>\n<text x=\"293.0\" y=\"378.0\" text-anchor=\"middle\" font-size=\"8.3\" font-weight=\"800\" fill=\"#1E293B\" font-family='ui-monospace,SFMono-Regular,Menlo,Consolas,monospace'>Anti-horário (CCW): +L  (+k)     |     Horário (CW): −L  (−k)</text>\n<text x=\"293.0\" y=\"396.0\" text-anchor=\"middle\" font-size=\"8.0\" font-weight=\"800\" fill=\"#B91C1C\">Ao parar um volante de +300 para −300 N·m·s, ΔL = −600 N·m·s!</text>\n<rect x=\"544.0\" y=\"62.0\" width=\"196.0\" height=\"200.0\" rx=\"9\" fill=\"#F8FAFC\" stroke=\"#FED7AA\" stroke-width=\"1.35\"/>\n<text x=\"642.0\" y=\"80.0\" text-anchor=\"middle\" font-size=\"9.5\" font-weight=\"800\" fill=\"#9A3412\">CONFERÊNCIA DE UNIDADE</text>\n<text x=\"642.0\" y=\"96.0\" text-anchor=\"middle\" font-size=\"8.4\" font-weight=\"800\" fill=\"#334155\" font-family='ui-monospace,SFMono-Regular,Menlo,Consolas,monospace'>I = [kg·m²]</text>\n<text x=\"642.0\" y=\"110.5\" text-anchor=\"middle\" font-size=\"8.4\" font-weight=\"800\" fill=\"#334155\" font-family='ui-monospace,SFMono-Regular,Menlo,Consolas,monospace'>ω = [rad/s] = [1/s]</text>\n<text x=\"642.0\" y=\"125.0\" text-anchor=\"middle\" font-size=\"8.4\" font-weight=\"800\" fill=\"#9A3412\" font-family='ui-monospace,SFMono-Regular,Menlo,Consolas,monospace'>L = I·ω = [kg·m²/s]</text>\n<text x=\"642.0\" y=\"139.5\" text-anchor=\"middle\" font-size=\"8.4\" font-weight=\"800\" fill=\"#0369A1\" font-family='ui-monospace,SFMono-Regular,Menlo,Consolas,monospace'>τ·t = [N·m·s]</text>\n<text x=\"642.0\" y=\"154.0\" text-anchor=\"middle\" font-size=\"8.4\" font-weight=\"760\" fill=\"#0369A1\" font-family='ui-monospace,SFMono-Regular,Menlo,Consolas,monospace'>= [kg·m²/s² · s]</text>\n<text x=\"642.0\" y=\"168.5\" text-anchor=\"middle\" font-size=\"8.4\" font-weight=\"800\" fill=\"#15803D\" font-family='ui-monospace,SFMono-Regular,Menlo,Consolas,monospace'>= [kg·m²/s]  ✓</text>\n<rect x=\"544.0\" y=\"282.0\" width=\"196.0\" height=\"130.0\" rx=\"9\" fill=\"#FEF2F2\" stroke=\"#B91C1C\" stroke-width=\"1.35\"/>\n<text x=\"642.0\" y=\"300.0\" text-anchor=\"middle\" font-size=\"9.5\" font-weight=\"800\" fill=\"#B91C1C\">⚠ USE rad/s, NÃO RPM!</text>\n<text x=\"642.0\" y=\"316.0\" text-anchor=\"middle\" font-size=\"8.4\" font-weight=\"600\" fill=\"#1E293B\">Para I = 5 kg·m² girando</text>\n<text x=\"642.0\" y=\"330.5\" text-anchor=\"middle\" font-size=\"8.4\" font-weight=\"600\" fill=\"#1E293B\">a 600 RPM (62,8 rad/s):</text>\n<text x=\"642.0\" y=\"345.0\" text-anchor=\"middle\" font-size=\"8.4\" font-weight=\"760\" fill=\"#15803D\" font-family='ui-monospace,SFMono-Regular,Menlo,Consolas,monospace'>L = 5 × 62,8 = 314 N·m·s</text>\n<text x=\"642.0\" y=\"359.5\" text-anchor=\"middle\" font-size=\"8.4\" font-weight=\"600\" fill=\"#1E293B\">Nunca calcule 5 × 600 = 3000!</text>\n<text x=\"642.0\" y=\"374.0\" text-anchor=\"middle\" font-size=\"8.4\" font-weight=\"800\" fill=\"#B91C1C\">Converta RPM × π/30.</text></svg>",
      "legendaSvg": "Reta L(ω) = I·ω para três rotores (I = 1,0; 2,5; 5,0 kg·m²), convenção de sinal CCW/CW, verificação dimensional e alerta de conversão RPM → rad/s.",
      "deducao": {
        "titulo": "Dedução passo a passo: da soma das partículas até L = I·ω",
        "condicao": "Corpo rígido girando em torno de eixo fixo com velocidade angular ω.",
        "passos": [
          {
            "titulo": "Momento angular de uma partícula do corpo",
            "eq": "$$L_i = r_i\\,p_i = r_i (m_i v_i) = m_i r_i (\\omega r_i) = m_i r_i^2 \\omega$$",
            "explicacao": "A velocidade tangencial $v_i = \\omega r_i$ é sempre perpendicular ao raio $r_i$."
          },
          {
            "titulo": "Somatório sobre todo o corpo rígido",
            "eq": "$$L = \\sum_i m_i r_i^2 \\omega = \\left(\\sum_i m_i r_i^2\\right)\\omega = I\\,\\omega$$",
            "explicacao": "Como $\\omega$ é igual em todos os pontos do corpo rígido, ele sai da somatória!"
          },
          {
            "titulo": "Derivada temporal (2ª Lei rotacional geral)",
            "eq": "$$\\sum \\tau_{\\text{ext}} = \\frac{dL}{dt} = I\\alpha \\quad (\\text{para } I = \\text{cte})$$",
            "explicacao": "Se $\\sum \\tau_{\\text{ext}} = 0$, então $dL/dt = 0 \\implies L$ é constante!"
          },
          {
            "titulo": "Energia cinética em termos de L",
            "eq": "$$\\omega = \\frac{L}{I} \\implies K_{\\text{rot}} = \\frac{1}{2}I\\left(\\frac{L}{I}\\right)^2 = \\frac{L^2}{2I}$$",
            "explicacao": "Chave para entender o aumento de energia no Tópico 4!"
          }
        ]
      },
      "exemploResolvido": {
        "enunciado": "<strong>(Volante em Reversão)</strong> Um volante de $I = 5{,}0\\,\\text{kg}\\cdot\\text{m}^2$ gira a $+600\\,\\text{RPM}$ (CCW) e é invertido para $-600\\,\\text{RPM}$ (CW). Calcule $L_i$, $L_f$ e $\\Delta L$.",
        "solucao": "<ol style='margin-left:1.2rem;display:flex;flex-direction:column;gap:0.25rem;'><li><strong>Conversão SI:</strong> $\\omega_i = +600\\cdot\\frac{\\pi}{30} = +62{,}83\\,\\text{rad/s}$; $\\omega_f = -62{,}83\\,\\text{rad/s}$.</li><li><strong>Momentos angulares:</strong> $L_i = 5(+62{,}83) = \\mathbf{+314{,}2\\,\\text{N}\\cdot\\text{m}\\cdot\\text{s}}$ e $L_f = \\mathbf{-314{,}2\\,\\text{N}\\cdot\\text{m}\\cdot\\text{s}}$.</li><li><strong>Variação total:</strong> $\\Delta L = L_f - L_i = (-314{,}2) - (+314{,}2) = \\mathbf{-628{,}3\\,\\text{N}\\cdot\\text{m}\\cdot\\text{s}}$.</li></ol>",
        "verificacao": "Em módulos, a inversão exige parar ($314{,}2$) e relançar ao contrário ($314{,}2$), somando $2L_i = \\mathbf{628{,}3\\,\\text{N}\\cdot\\text{m}\\cdot\\text{s}}$ ✓."
      },
      "simbolos": [
        {
          "simbolo": "$L = I\\omega$",
          "nome": "Momento angular escalar",
          "detalhe": "kg·m²/s = N·m·s"
        },
        {
          "simbolo": "$\\Delta L$",
          "nome": "Variação de L",
          "detalhe": "N·m·s — sempre L<sub>f</sub> − L<sub>i</sub>"
        },
        {
          "simbolo": "$\\sum\\tau = dL/dt$",
          "nome": "2ª Lei angular geral",
          "detalhe": "N·m — taxa temporal de L"
        },
        {
          "simbolo": "$K = L^2/2I$",
          "nome": "Energia rotacional",
          "detalhe": "J — útil quando L é constante"
        }
      ],
      "aplicacoes": [
        {
          "titulo": "Controle de Atitude de Satélites (Reaction Wheels)",
          "texto": "Satélites apontam antenas e telescópios (como o Hubble/JWST) acelerando ou freando internamente pequenas rodas de reação de momento $L = I\\omega$, sem queimar combustível!",
          "metrica": "Precisão de apontamento da ordem de milissegundos de arco (ODS 9)."
        },
        {
          "titulo": "Dimensionamento de Embreagens Industriais",
          "texto": "O torque médio para sincronizar dois eixos vem diretamente de $\\Delta L / \\Delta t$, evitando patinação excessiva e superaquecimento dos discos.",
          "metrica": "Tempo de engate e energia dissipada no atrito."
        }
      ],
      "historia": "A formulação geral do momento angular para corpos rígidos deve-se a <strong>Leonhard Euler</strong> (1750–1775), tornando-se um dos três pilares de conservação fundamentais da Física (junto com momento linear e energia).",
      "errosComuns": [
        {
          "titulo": "Esquecer o sinal na inversão de sentido de ω",
          "armadilha": "Para $+600$ virando $-600\\,\\text{RPM}$, concluir que $\\Delta L = 0$.",
          "exemploCorreto": "A inversão dobra a variação: $\\Delta L = -628{,}3\\,\\text{N}\\cdot\\text{m}\\cdot\\text{s}$!",
          "comoEvitar": "Adote CCW = $+$ e CW = $-$ antes de qualquer subtração."
        },
        {
          "titulo": "Calcular L = I · RPM sem converter para rad/s",
          "armadilha": "Escrever $L = 5 \\times 600 = 3000$.",
          "exemploCorreto": "Converta sempre: $L = 5 \\times 62{,}83 = \\mathbf{314{,}2\\,\\text{N}\\cdot\\text{m}\\cdot\\text{s}}$.",
          "comoEvitar": "Coloque <code>rad/s</code> na tabela de dados."
        },
        {
          "titulo": "Confundir L com torque τ",
          "armadilha": "Escrever $L$ em $\\text{N}\\cdot\\text{m}$.",
          "exemploCorreto": "Torque é $\\text{N}\\cdot\\text{m}$; momento angular tem um fator tempo extra: $\\mathbf{\\text{N}\\cdot\\text{m}\\cdot\\text{s}}$.",
          "comoEvitar": "Lembre: $\\tau = dL/dt \\implies L = \\tau\\cdot t$."
        },
        {
          "titulo": "Somar momentos angulares de eixos diferentes",
          "armadilha": "Somar $L_1 + L_2$ quando os rotores giram em eixos perpendiculares.",
          "exemploCorreto": "$\\vec{L}$ é vetor! Some apenas componentes no mesmo eixo (ou use Pitágoras $\\sqrt{L_x^2 + L_y^2}$).",
          "comoEvitar": "Indique sempre o eixo de referência ($L_z$, $L_O$)."
        }
      ]
    },
    {
      "id": "t2",
      "kicker": "Tópico 2 de 4 • Forma Vetorial",
      "tituloCurto": "Partículas em 3D: L = r × p",
      "titulo": "Partículas em 3D: L = r × p",
      "resumoExpandido": "Mesmo uma partícula viajando em <strong>linha reta</strong> possui momento angular em relação a um ponto fora de sua trajetória! Em 3D usamos o produto vetorial <strong>$\\vec{L}_O = \\vec{r}\\times m\\vec{v}$</strong>; no plano, o atalho escalar é <strong>$L_O = m\\,v\\,d_\\perp$</strong>.",
      "introducao": "<p>Quando um projétil viaja em linha reta na direção de uma barra suspensa por um pino $O$ (Tópico 4 de M11!), ele <em>já carrega</em> momento angular $L_O = mvd_\\perp$ em relação ao pino antes mesmo de bater! Entender $\\vec{L} = \\vec{r}\\times\\vec{p}$ desbloqueia todos os problemas de impacto excêntrico.</p>\n<figure class=\"sm-figura-inline\">\n  <svg viewBox=\"0 0 720 224\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"Partícula em linha reta com braço perpendicular d_perp gerando momento angular L = m·v·d_perp\" font-family='-apple-system,BlinkMacSystemFont,Segoe UI,Roboto,Helvetica,Arial,sans-serif'><rect x=\"1\" y=\"1\" width=\"718\" height=\"222\" rx=\"12\" fill=\"#FFFFFF\" stroke=\"#FED7AA\" stroke-width=\"1.5\"/>\n<text x=\"360.0\" y=\"21.0\" text-anchor=\"middle\" font-size=\"10.6\" font-weight=\"800\" fill=\"#9A3412\">Partícula em Linha Reta Também Tem Momento Angular:  L = r · p · sen θ = m · v · d<tspan baseline-shift=\"sub\" font-size=\"72%\">⊥</tspan>!</text>\n<rect x=\"24.0\" y=\"42.0\" width=\"434.0\" height=\"162.0\" rx=\"10\" fill=\"#FAFBFD\" stroke=\"#E2E8F0\" stroke-width=\"1.2\"/>\n<circle cx=\"110.0\" cy=\"162.0\" r=\"5.0\" fill=\"#334155\"/>\n<text x=\"110.0\" y=\"180.0\" text-anchor=\"middle\" font-size=\"8.0\" font-weight=\"800\" fill=\"#334155\">Origem O</text>\n<line x1=\"60.0\" y1=\"82.0\" x2=\"428.0\" y2=\"82.0\" stroke=\"#0369A1\" stroke-width=\"1.8\" stroke-dasharray=\"5,3\"/>\n<text x=\"422.0\" y=\"74.0\" text-anchor=\"end\" font-size=\"7.6\" font-weight=\"700\" fill=\"#0369A1\">trajetória reta</text>\n<circle cx=\"278.0\" cy=\"82.0\" r=\"7.0\" fill=\"#9A3412\" stroke=\"#FFF\" stroke-width=\"1.5\"/>\n<line x1=\"285.0\" y1=\"82.0\" x2=\"347.6\" y2=\"82.0\" stroke=\"#15803D\" stroke-width=\"2.6\"/>\n<polygon points=\"354.0,82.0 346.5,85.9 346.5,78.1\" fill=\"#15803D\"/>\n<text x=\"322.0\" y=\"73.0\" text-anchor=\"middle\" font-size=\"8.2\" font-weight=\"800\" fill=\"#15803D\">p = m·v</text>\n<line x1=\"110.0\" y1=\"162.0\" x2=\"267.2\" y2=\"88.7\" stroke=\"#9A3412\" stroke-width=\"2.2\"/>\n<polygon points=\"273.0,86.0 267.9,92.7 264.6,85.6\" fill=\"#9A3412\"/>\n<text x=\"176.0\" y=\"128.0\" text-anchor=\"start\" font-size=\"9.2\" font-weight=\"800\" fill=\"#9A3412\" font-style=\"italic\">r</text>\n<line x1=\"110.0\" y1=\"162.0\" x2=\"110.0\" y2=\"82.0\" stroke=\"#B91C1C\" stroke-width=\"2.0\" stroke-dasharray=\"4,2\"/>\n<text x=\"102.0\" y=\"124.0\" text-anchor=\"end\" font-size=\"8.8\" font-weight=\"800\" fill=\"#B91C1C\">d<tspan baseline-shift=\"sub\" font-size=\"72%\">⊥</tspan></text>\n<rect x=\"110.0\" y=\"82.0\" width=\"8.0\" height=\"8.0\" fill=\"none\" stroke=\"#B91C1C\" stroke-width=\"1.2\"/>\n<text x=\"242.0\" y=\"190.0\" text-anchor=\"middle\" font-size=\"7.9\" font-weight=\"800\" fill=\"#9A3412\">Mesmo movendo-se em reta, se v = cte e d<tspan baseline-shift=\"sub\" font-size=\"72%\">⊥</tspan> = cte ⇒ L = m·v·d<tspan baseline-shift=\"sub\" font-size=\"72%\">⊥</tspan> = CONSTANTE!</text>\n<rect x=\"478.0\" y=\"42.0\" width=\"218.0\" height=\"162.0\" rx=\"9\" fill=\"#F8FAFC\" stroke=\"#FED7AA\" stroke-width=\"1.35\"/>\n<text x=\"587.0\" y=\"60.0\" text-anchor=\"middle\" font-size=\"9.5\" font-weight=\"800\" fill=\"#9A3412\">FORMA VETORIAL 3D</text>\n<text x=\"587.0\" y=\"76.0\" text-anchor=\"middle\" font-size=\"8.4\" font-weight=\"800\" fill=\"#9A3412\" font-family='ui-monospace,SFMono-Regular,Menlo,Consolas,monospace'>L = r × p = r × (m·v)</text>\n<text x=\"587.0\" y=\"90.5\" text-anchor=\"middle\" font-size=\"8.4\" font-weight=\"800\" fill=\"#B45309\" font-family='ui-monospace,SFMono-Regular,Menlo,Consolas,monospace'>Módulo: L = r·m·v·sen θ</text>\n<text x=\"587.0\" y=\"105.0\" text-anchor=\"middle\" font-size=\"8.4\" font-weight=\"800\" fill=\"#15803D\" font-family='ui-monospace,SFMono-Regular,Menlo,Consolas,monospace'>= m · v · d<tspan baseline-shift=\"sub\" font-size=\"72%\">⊥</tspan></text>\n<text x=\"587.0\" y=\"119.5\" text-anchor=\"middle\" font-size=\"8.4\" font-weight=\"800\" fill=\"#334155\">Se a reta passa por O:</text>\n<text x=\"587.0\" y=\"134.0\" text-anchor=\"middle\" font-size=\"8.4\" font-weight=\"800\" fill=\"#B91C1C\" font-family='ui-monospace,SFMono-Regular,Menlo,Consolas,monospace'>d<tspan baseline-shift=\"sub\" font-size=\"72%\">⊥</tspan> = 0  ⇒  L = 0!</text>\n<text x=\"587.0\" y=\"148.5\" text-anchor=\"middle\" font-size=\"8.4\" font-weight=\"780\" fill=\"#0369A1\" font-family='ui-monospace,SFMono-Regular,Menlo,Consolas,monospace'>Mão direita: CCW = +k</text></svg>\n  <figcaption><strong>Momento angular de uma reta:</strong> embora o vetor $\\vec{r}$ cresça continuamente à medida que a partícula se afasta, o produto $r\\sin\\theta = d_\\perp$ permanece <em>exatamente constante</em> — logo $L_O = mvd_\\perp$ não muda!</figcaption>\n</figure>\n<div class=\"sm-tabela-wrap\">\n  <table class=\"sm-tabela\">\n    <thead>\n      <tr><th>Posição da Partícula (m=2, v=+5 î)</th><th>Vetor r</th><th>r × (m·v)</th><th>d<sub>⊥</sub></th><th>L<sub>z</sub> (kg·m²/s)</th></tr>\n    </thead>\n    <tbody>\n      <tr><td><strong>P₁ = (2, 3) m</strong></td><td class=\"num\">2î + 3ĵ</td><td class=\"num\">(2î+3ĵ) × 10î</td><td class=\"num\">3 m</td><td class=\"num\">−30</td></tr>\n      <tr><td><strong>P₂ = (4, 3) m</strong></td><td class=\"num\">4î + 3ĵ</td><td class=\"num\">(4î+3ĵ) × 10î</td><td class=\"num\">3 m</td><td class=\"num\">−30</td></tr>\n      <tr><td><strong>P₃ = (6, 3) m</strong></td><td class=\"num\">6î + 3ĵ</td><td class=\"num\">(6î+3ĵ) × 10î</td><td class=\"num\">3 m</td><td class=\"num\">−30</td></tr>\n    </tbody>\n  </table>\n</div>\n<div class=\"sm-discussao\">\n  <strong class=\"sm-disc-tit\">Discussão de Engenharia • Por que L<sub>O</sub> só Existe em Relação a um Ponto de Referência O?</strong>\n  Diferente do momento linear $\\vec{p} = m\\vec{v}$, o momento angular depende explicitamente do braço $\\vec{r}$ medido a partir do ponto $O$ escolhido. Para a mesma partícula, escolher $O$ sobre a linha da trajetória resulta em $L_O = 0$! Por isso, em Dinâmica, sempre nomeamos o ponto: <em>“momento angular em torno do pino $O$”</em>.\n</div>",
      "ponteMatematica": [
        "<strong>Produto vetorial 3D:</strong> $\\vec{L}_O = \\vec{r}\\times\\vec{p}$ (ordem importa: $\\vec{r}\\times\\vec{p} = -\\vec{p}\\times\\vec{r}$!).",
        "<strong>Atalho escalar 2D:</strong> $L_z = m(x\\,v_y - y\\,v_x)$ ou $|L| = m\\,v\\,d_\\perp$.",
        "<strong>Regra da mão direita:</strong> aponte os dedos em $\\vec{r}$, dobre até $\\vec{v}$ — o polegar indica $\\vec{L}$ ($+\\hat{k}$ = CCW).",
        "<strong>Nulidade:</strong> $L_O = 0$ se $\\vec{v} = 0$, ou se $\\vec{r} = 0$, ou se a trajetória aponta direto para $O$."
      ],
      "svg": "<svg viewBox=\"0 0 760 434\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"Cálculo do momento angular vetorial de uma partícula em 3D/2D pelo determinante\" font-family='-apple-system,BlinkMacSystemFont,Segoe UI,Roboto,Helvetica,Arial,sans-serif'><rect x=\"1\" y=\"1\" width=\"758\" height=\"432\" rx=\"12\" fill=\"#FFFFFF\" stroke=\"#FED7AA\" stroke-width=\"1.5\"/>\n<text x=\"380.0\" y=\"23.0\" text-anchor=\"middle\" font-size=\"12.6\" font-weight=\"800\" fill=\"#9A3412\">Momento Angular de Partícula — L = r × p = m·v·d<tspan baseline-shift=\"sub\" font-size=\"72%\">⊥</tspan>  (Caso Numérico: m = 2 kg, v = 5 m/s)</text>\n<rect x=\"62.0\" y=\"62.0\" width=\"444.0\" height=\"240.0\" fill=\"#FAFBFD\" stroke=\"#E2E8F0\" stroke-width=\"1\"/>\n<line x1=\"62.0\" y1=\"62.0\" x2=\"62.0\" y2=\"302.0\" stroke=\"#E2E8F0\" stroke-width=\"0.9\"/>\n<text x=\"62.0\" y=\"313.5\" text-anchor=\"middle\" font-size=\"8.4\" font-weight=\"500\" fill=\"#64748B\" font-family='ui-monospace,SFMono-Regular,Menlo,Consolas,monospace'>0</text>\n<line x1=\"173.0\" y1=\"62.0\" x2=\"173.0\" y2=\"302.0\" stroke=\"#E2E8F0\" stroke-width=\"0.9\"/>\n<text x=\"173.0\" y=\"313.5\" text-anchor=\"middle\" font-size=\"8.4\" font-weight=\"500\" fill=\"#64748B\" font-family='ui-monospace,SFMono-Regular,Menlo,Consolas,monospace'>2</text>\n<line x1=\"284.0\" y1=\"62.0\" x2=\"284.0\" y2=\"302.0\" stroke=\"#E2E8F0\" stroke-width=\"0.9\"/>\n<text x=\"284.0\" y=\"313.5\" text-anchor=\"middle\" font-size=\"8.4\" font-weight=\"500\" fill=\"#64748B\" font-family='ui-monospace,SFMono-Regular,Menlo,Consolas,monospace'>4</text>\n<line x1=\"395.0\" y1=\"62.0\" x2=\"395.0\" y2=\"302.0\" stroke=\"#E2E8F0\" stroke-width=\"0.9\"/>\n<text x=\"395.0\" y=\"313.5\" text-anchor=\"middle\" font-size=\"8.4\" font-weight=\"500\" fill=\"#64748B\" font-family='ui-monospace,SFMono-Regular,Menlo,Consolas,monospace'>6</text>\n<line x1=\"506.0\" y1=\"62.0\" x2=\"506.0\" y2=\"302.0\" stroke=\"#E2E8F0\" stroke-width=\"0.9\"/>\n<text x=\"506.0\" y=\"313.5\" text-anchor=\"middle\" font-size=\"8.4\" font-weight=\"500\" fill=\"#64748B\" font-family='ui-monospace,SFMono-Regular,Menlo,Consolas,monospace'>8</text>\n<line x1=\"62.0\" y1=\"302.0\" x2=\"506.0\" y2=\"302.0\" stroke=\"#E2E8F0\" stroke-width=\"0.9\"/>\n<text x=\"57.0\" y=\"305.0\" text-anchor=\"end\" font-size=\"8.3\" font-weight=\"500\" fill=\"#64748B\" font-family='ui-monospace,SFMono-Regular,Menlo,Consolas,monospace'>0</text>\n<line x1=\"62.0\" y1=\"254.0\" x2=\"506.0\" y2=\"254.0\" stroke=\"#E2E8F0\" stroke-width=\"0.9\"/>\n<text x=\"57.0\" y=\"257.0\" text-anchor=\"end\" font-size=\"8.3\" font-weight=\"500\" fill=\"#64748B\" font-family='ui-monospace,SFMono-Regular,Menlo,Consolas,monospace'>1</text>\n<line x1=\"62.0\" y1=\"206.0\" x2=\"506.0\" y2=\"206.0\" stroke=\"#E2E8F0\" stroke-width=\"0.9\"/>\n<text x=\"57.0\" y=\"209.0\" text-anchor=\"end\" font-size=\"8.3\" font-weight=\"500\" fill=\"#64748B\" font-family='ui-monospace,SFMono-Regular,Menlo,Consolas,monospace'>2</text>\n<line x1=\"62.0\" y1=\"158.0\" x2=\"506.0\" y2=\"158.0\" stroke=\"#E2E8F0\" stroke-width=\"0.9\"/>\n<text x=\"57.0\" y=\"161.0\" text-anchor=\"end\" font-size=\"8.3\" font-weight=\"500\" fill=\"#64748B\" font-family='ui-monospace,SFMono-Regular,Menlo,Consolas,monospace'>3</text>\n<line x1=\"62.0\" y1=\"110.0\" x2=\"506.0\" y2=\"110.0\" stroke=\"#E2E8F0\" stroke-width=\"0.9\"/>\n<text x=\"57.0\" y=\"113.0\" text-anchor=\"end\" font-size=\"8.3\" font-weight=\"500\" fill=\"#64748B\" font-family='ui-monospace,SFMono-Regular,Menlo,Consolas,monospace'>4</text>\n<line x1=\"62.0\" y1=\"62.0\" x2=\"506.0\" y2=\"62.0\" stroke=\"#E2E8F0\" stroke-width=\"0.9\"/>\n<text x=\"57.0\" y=\"65.0\" text-anchor=\"end\" font-size=\"8.3\" font-weight=\"500\" fill=\"#64748B\" font-family='ui-monospace,SFMono-Regular,Menlo,Consolas,monospace'>5</text>\n<line x1=\"62.0\" y1=\"302.0\" x2=\"506.0\" y2=\"302.0\" stroke=\"#334155\" stroke-width=\"1.35\"/>\n<line x1=\"62.0\" y1=\"62.0\" x2=\"62.0\" y2=\"302.0\" stroke=\"#334155\" stroke-width=\"1.35\"/>\n<text x=\"62.0\" y=\"56.5\" text-anchor=\"start\" font-size=\"9.9\" font-weight=\"800\" fill=\"#9A3412\">Trajetória Reta y = 3 m (v = +5 î m/s): L<tspan baseline-shift=\"sub\" font-size=\"72%\">z</tspan> é SEMPRE −30 kg·m²/s!</text>\n<text x=\"506.0\" y=\"56.5\" text-anchor=\"end\" font-size=\"8.2\" font-weight=\"600\" fill=\"#64748B\">y (m)</text>\n<text x=\"284.0\" y=\"325.0\" text-anchor=\"middle\" font-size=\"9.0\" font-weight=\"700\" fill=\"#334155\">x (m)</text>\n<line x1=\"62.0\" y1=\"158.0\" x2=\"506.0\" y2=\"158.0\" stroke=\"#0369A1\" stroke-width=\"2.4\" stroke-dasharray=\"5,3\"/>\n<circle cx=\"62.0\" cy=\"302.0\" r=\"5.0\" fill=\"#334155\" stroke=\"#FFF\" stroke-width=\"1.2\"/>\n<text x=\"81.4\" y=\"287.6\" text-anchor=\"start\" font-size=\"7.8\" font-weight=\"800\" fill=\"#334155\">O (0,0)</text>\n<line x1=\"62.0\" y1=\"302.0\" x2=\"173.0\" y2=\"158.0\" stroke=\"#9A3412\" stroke-width=\"1.4\" opacity=\"0.6\"/>\n<circle cx=\"173.0\" cy=\"158.0\" r=\"4.5\" fill=\"#9A3412\" stroke=\"#FFF\" stroke-width=\"1.2\"/>\n<text x=\"173.0\" y=\"136.4\" text-anchor=\"middle\" font-size=\"7.6\" font-weight=\"800\" fill=\"#9A3412\">P₁ (2,3)</text>\n<line x1=\"62.0\" y1=\"302.0\" x2=\"284.0\" y2=\"158.0\" stroke=\"#9A3412\" stroke-width=\"1.4\" opacity=\"0.6\"/>\n<circle cx=\"284.0\" cy=\"158.0\" r=\"4.5\" fill=\"#9A3412\" stroke=\"#FFF\" stroke-width=\"1.2\"/>\n<text x=\"284.0\" y=\"136.4\" text-anchor=\"middle\" font-size=\"7.6\" font-weight=\"800\" fill=\"#9A3412\">P₂ (4,3)</text>\n<line x1=\"62.0\" y1=\"302.0\" x2=\"395.0\" y2=\"158.0\" stroke=\"#9A3412\" stroke-width=\"1.4\" opacity=\"0.6\"/>\n<circle cx=\"395.0\" cy=\"158.0\" r=\"4.5\" fill=\"#9A3412\" stroke=\"#FFF\" stroke-width=\"1.2\"/>\n<text x=\"395.0\" y=\"136.4\" text-anchor=\"middle\" font-size=\"7.6\" font-weight=\"800\" fill=\"#9A3412\">P₃ (6,3)</text>\n<line x1=\"62.0\" y1=\"302.0\" x2=\"62.0\" y2=\"158.0\" stroke=\"#B91C1C\" stroke-width=\"2.4\"/>\n<rect x=\"89.6\" y=\"220.2\" width=\"48.3\" height=\"13.0\" rx=\"3\" fill=\"#FEF2F2\" stroke=\"#B91C1C\" stroke-width=\"0.8\" opacity=\"0.94\"/>\n<text x=\"113.8\" y=\"230.0\" text-anchor=\"middle\" font-size=\"7.8\" font-weight=\"800\" fill=\"#B91C1C\">d<tspan baseline-shift=\"sub\" font-size=\"72%\">⊥</tspan> = 3 m</text>\n<line x1=\"295.1\" y1=\"158.0\" x2=\"366.4\" y2=\"158.0\" stroke=\"#15803D\" stroke-width=\"2.6\"/>\n<polygon points=\"372.8,158.0 365.3,161.9 365.3,154.1\" fill=\"#15803D\"/>\n<text x=\"334.0\" y=\"181.0\" text-anchor=\"middle\" font-size=\"7.8\" font-weight=\"800\" fill=\"#15803D\">p = 10 î</text>\n<rect x=\"62.0\" y=\"338.0\" width=\"444.0\" height=\"74.0\" rx=\"9\" fill=\"#F0F9FF\" stroke=\"#0369A1\" stroke-width=\"1.2\"/>\n<text x=\"284.0\" y=\"360.0\" text-anchor=\"middle\" font-size=\"8.6\" font-weight=\"800\" fill=\"#0369A1\">PROVA DE QUE L<tspan baseline-shift=\"sub\" font-size=\"72%\">z</tspan> NÃO DEPENDE DA POSIÇÃO x NA RETA:</text>\n<text x=\"284.0\" y=\"381.0\" text-anchor=\"middle\" font-size=\"8.3\" font-weight=\"800\" fill=\"#1E293B\" font-family='ui-monospace,SFMono-Regular,Menlo,Consolas,monospace'>L<tspan baseline-shift=\"sub\" font-size=\"72%\">z</tspan> = x·p<tspan baseline-shift=\"sub\" font-size=\"72%\">y</tspan> − y·p<tspan baseline-shift=\"sub\" font-size=\"72%\">x</tspan> = x·(0) − 3·(10) = −30 kg·m²/s (para QUALQUER x!)</text>\n<text x=\"284.0\" y=\"399.0\" text-anchor=\"middle\" font-size=\"7.8\" font-weight=\"800\" fill=\"#B91C1C\">Sinal negativo (−k̂): gira no sentido HORÁRIO visto de cima em torno de O.</text>\n<rect x=\"526.0\" y=\"62.0\" width=\"214.0\" height=\"200.0\" rx=\"9\" fill=\"#F8FAFC\" stroke=\"#FED7AA\" stroke-width=\"1.35\"/>\n<text x=\"633.0\" y=\"80.0\" text-anchor=\"middle\" font-size=\"9.5\" font-weight=\"800\" fill=\"#9A3412\">DETERMINANTE 3D</text>\n<text x=\"633.0\" y=\"96.0\" text-anchor=\"middle\" font-size=\"8.4\" font-weight=\"800\" fill=\"#9A3412\">L = r × p =</text>\n<text x=\"633.0\" y=\"110.5\" text-anchor=\"middle\" font-size=\"8.4\" font-weight=\"800\" fill=\"#1E293B\" font-family='ui-monospace,SFMono-Regular,Menlo,Consolas,monospace'>|  î    ĵ    k̂  |</text>\n<text x=\"633.0\" y=\"125.0\" text-anchor=\"middle\" font-size=\"8.4\" font-weight=\"800\" fill=\"#1E293B\" font-family='ui-monospace,SFMono-Regular,Menlo,Consolas,monospace'>|  x    y    z  |</text>\n<text x=\"633.0\" y=\"139.5\" text-anchor=\"middle\" font-size=\"8.4\" font-weight=\"800\" fill=\"#1E293B\" font-family='ui-monospace,SFMono-Regular,Menlo,Consolas,monospace'>| p<tspan baseline-shift=\"sub\" font-size=\"72%\">x</tspan>  p<tspan baseline-shift=\"sub\" font-size=\"72%\">y</tspan>  p<tspan baseline-shift=\"sub\" font-size=\"72%\">z</tspan> |</text>\n<text x=\"633.0\" y=\"154.0\" text-anchor=\"middle\" font-size=\"8.4\" font-weight=\"800\" fill=\"#0369A1\">No plano xy (z=0, p<tspan baseline-shift=\"sub\" font-size=\"72%\">z</tspan>=0):</text>\n<text x=\"633.0\" y=\"168.5\" text-anchor=\"middle\" font-size=\"8.4\" font-weight=\"800\" fill=\"#0369A1\" font-family='ui-monospace,SFMono-Regular,Menlo,Consolas,monospace'>L<tspan baseline-shift=\"sub\" font-size=\"72%\">z</tspan> = m(x·v<tspan baseline-shift=\"sub\" font-size=\"72%\">y</tspan> − y·v<tspan baseline-shift=\"sub\" font-size=\"72%\">x</tspan>)</text>\n<rect x=\"526.0\" y=\"282.0\" width=\"214.0\" height=\"130.0\" rx=\"9\" fill=\"#FEF2F2\" stroke=\"#B91C1C\" stroke-width=\"1.35\"/>\n<text x=\"633.0\" y=\"300.0\" text-anchor=\"middle\" font-size=\"9.5\" font-weight=\"800\" fill=\"#B91C1C\">⚠ L DEPENDE DO PONTO O!</text>\n<text x=\"633.0\" y=\"316.0\" text-anchor=\"middle\" font-size=\"8.4\" font-weight=\"600\" fill=\"#1E293B\">Se escolhermos o ponto O'</text>\n<text x=\"633.0\" y=\"330.5\" text-anchor=\"middle\" font-size=\"8.4\" font-weight=\"600\" fill=\"#1E293B\">SOBRE a reta y = 3 m,</text>\n<text x=\"633.0\" y=\"345.0\" text-anchor=\"middle\" font-size=\"8.4\" font-weight=\"800\" fill=\"#B91C1C\" font-family='ui-monospace,SFMono-Regular,Menlo,Consolas,monospace'>d<tspan baseline-shift=\"sub\" font-size=\"72%\">⊥</tspan> = 0  ⇒  L<tspan baseline-shift=\"sub\" font-size=\"72%\">O</tspan>' = 0!</text>\n<text x=\"633.0\" y=\"359.5\" text-anchor=\"middle\" font-size=\"8.4\" font-weight=\"600\" fill=\"#1E293B\">Ao resolver qualquer questão,</text>\n<text x=\"633.0\" y=\"374.0\" text-anchor=\"middle\" font-size=\"8.4\" font-weight=\"800\" fill=\"#15803D\">fixe primeiro o pivô O!</text></svg>",
      "legendaSvg": "Partícula de 2 kg em movimento retilíneo y = 3 m (v = +5î m/s): em P₁, P₂ e P₃ o vetor r varia, mas d<sub>⊥</sub> = 3 m e L<sub>z</sub> = −30 kg·m²/s permanecem rigorosamente constantes.",
      "deducao": {
        "titulo": "Dedução passo a passo: L = r × p e conservação na reta livre",
        "condicao": "Partícula de massa m movendo-se em linha reta com velocidade constante v⃗.",
        "passos": [
          {
            "titulo": "Definição vetorial",
            "eq": "$$\\vec{L}_O = \\vec{r}\\times\\vec{p} = m(\\vec{r}\\times\\vec{v})$$",
            "explicacao": "A direção de $\\vec{L}_O$ é perpendicular ao plano formado por $\\vec{r}$ e $\\vec{v}$."
          },
          {
            "titulo": "Derivada temporal (verificando torque)",
            "eq": "$$\\frac{d\\vec{L}_O}{dt} = \\underbrace{\\frac{d\\vec{r}}{dt}\\times m\\vec{v}}_{\\vec{v}\\times m\\vec{v}=0} + \\vec{r}\\times m\\vec{a} = \\vec{r}\\times\\vec{F} = \\vec{\\tau}_O$$",
            "explicacao": "Quando não há força ($\\vec{F} = 0$), $d\\vec{L}_O/dt = 0$ automaticamente!"
          },
          {
            "titulo": "Expansão em 2D (plano xy)",
            "eq": "$$L_z = x(mv_y) - y(mv_x) = m(xv_y - yv_x)$$",
            "explicacao": "Para movimento horizontal ($v_y = 0, y = d_\\perp$), reduz-se a $-m v_x d_\\perp$."
          },
          {
            "titulo": "Verificação numérica em x = 2, 4 e 6 m",
            "eq": "$$L_z = 2(x\\cdot 0 - 3\\cdot 5) = -30\\,\\text{kg}\\cdot\\text{m}^2/\\text{s} \\quad (\\text{constante!})$$",
            "explicacao": "A coordenada $x$ desaparece completamente da expressão."
          }
        ]
      },
      "exemploResolvido": {
        "enunciado": "<strong>(Projeção 3D)</strong> Uma partícula de $m = 3\\,\\text{kg}$ passa por $\\vec{r} = (2, -1, 0)\\,\\text{m}$ com velocidade $\\vec{v} = (1, 4, 0)\\,\\text{m/s}$. Calcule o vetor $\\vec{L}_O = \\vec{r}\\times m\\vec{v}$.",
        "solucao": "<ol style='margin-left:1.2rem;display:flex;flex-direction:column;gap:0.25rem;'><li><strong>Momento linear:</strong> $\\vec{p} = 3(1, 4, 0) = (3, 12, 0)\\,\\text{kg}\\cdot\\text{m/s}$.</li><li><strong>Produto vetorial em $z$:</strong> $L_z = x p_y - y p_x = 2(12) - (-1)(3) = 24 + 3 = \\mathbf{+27\\,\\text{kg}\\cdot\\text{m}^2/\\text{s}}$.</li><li><strong>Vetor final:</strong> $\\vec{L}_O = \\mathbf{+27\\,\\hat{k}\\,\\text{kg}\\cdot\\text{m}^2/\\text{s}}$ (sentido anti-horário!).</li></ol>",
        "verificacao": "Conferindo $L_x = 0, L_y = 0$ (pois $z = 0$ e $p_z = 0$). Sinal positivo: de $(2,-1)$ indo para $(1,4)$ contorna a origem no sentido anti-horário ✓."
      },
      "simbolos": [
        {
          "simbolo": "$\\vec{r}\\times\\vec{p}$",
          "nome": "Produto vetorial",
          "detalhe": "kg·m²/s — não comutativo!"
        },
        {
          "simbolo": "$d_\\perp$",
          "nome": "Braço perpendicular",
          "detalhe": "m — menor distância de O à reta de v"
        },
        {
          "simbolo": "$L_z$",
          "nome": "Componente plana",
          "detalhe": "m(x·v<sub>y</sub> − y·v<sub>x</sub>)"
        },
        {
          "simbolo": "$\\hat{k}$",
          "nome": "Versor normal ao plano",
          "detalhe": "+k̂ = CCW | −k̂ = CW"
        }
      ],
      "aplicacoes": [
        {
          "titulo": "Órbitas Planetárias e Satélites (2ª Lei de Kepler)",
          "texto": "A gravidade é uma força central ($\\vec{F} \\parallel \\vec{r}$), logo $\\vec{\\tau}_O = 0$ e $L = mvd_\\perp$ se conserva: o satélite acelera no perigeu ($d_\\perp$ menor) e desacelera no apogeu!",
          "metrica": "A velocidade areolar $\\frac{dA}{dt} = \\frac{L}{2m}$ é rigorosamente constante."
        },
        {
          "titulo": "Choque Excêntrico em Portas e Barras",
          "texto": "Antes de uma bola atingir uma porta ou pêndulo balístico, calculamos seu momento angular em torno da dobradiça usando $L_O = mvd_\\perp$ (aplicado no M11!).",
          "metrica": "A distância $d_\\perp$ ao pino determina diretamente $\\omega$ final."
        }
      ],
      "historia": "A conservação do momento angular orbital foi observada empiricamente por <strong>Johannes Kepler</strong> (1609) na forma de sua 2ª Lei (“áreas iguais em tempos iguais”) décadas antes de <strong>Newton</strong> explicá-la pelas forças centrais.",
      "errosComuns": [
        {
          "titulo": "Achar que corpo em linha reta tem L = 0",
          "armadilha": "Concluir que um projétil sem girar em torno de si não tem momento angular.",
          "exemploCorreto": "Se a reta não passa pelo ponto $O$, existe $d_\\perp \\neq 0$, logo $L_O = mvd_\\perp \\neq 0$!",
          "comoEvitar": "Só zera se o prolongamento da trajetória passar exatamente por $O$."
        },
        {
          "titulo": "Inverter a ordem do produto vetorial (p × r)",
          "armadilha": "Calcular $p_x y - p_y x$ e errar o sinal de $\\vec{L}_O$.",
          "exemploCorreto": "O braço $\\vec{r}$ vem sempre <strong>primeiro</strong>: $\\vec{L}_O = \\vec{r}\\times\\vec{p}$!",
          "comoEvitar": "Memorize: <em>“r primeiro, tanto em $\\vec{r}\\times\\vec{F}$ quanto em $\\vec{r}\\times\\vec{p}$”</em>."
        },
        {
          "titulo": "Usar o módulo |r| em vez de d<sub>⊥</sub>",
          "armadilha": "Para $(4,3)$ e $v = 5\\hat{i}$, usar $r = 5\\,\\text{m}$ e achar $L = 2(5)(5) = 50$.",
          "exemploCorreto": "A distância perpendicular à reta horizontal é $d_\\perp = y = 3\\,\\text{m}$: $L = 2(5)(3) = \\mathbf{30}$!",
          "comoEvitar": "Use sempre $L_z = m(xv_y - yv_x)$ para evitar erros geométricos."
        },
        {
          "titulo": "Esquecer o sinal negativo no sentido horário",
          "armadilha": "Reportar $+30$ para a partícula em $y=3$ indo para a direita ($+x$).",
          "exemploCorreto": "Em relação a $(0,0)$, ela contorna no sentido <strong>horário</strong>: $L_z = \\mathbf{-30\\,\\text{kg}\\cdot\\text{m}^2/\\text{s}}$.",
          "comoEvitar": "Imagine um ponteiro de relógio preso em $O$ seguindo a partícula."
        }
      ]
    },
    {
      "id": "t3",
      "kicker": "Tópico 3 de 4 • Conservação",
      "tituloCurto": "Conservação do Momento Angular",
      "titulo": "Conservação do Momento Angular",
      "resumoExpandido": "Como $\\sum \\vec{\\tau}_{\\text{ext}} = d\\vec{L}/dt$, sempre que o <strong>torque externo resultante for nulo</strong> em torno de um eixo, o momento angular total conserva-se rigorosamente: <strong>$I_1\\omega_1 = I_2\\omega_2$</strong> (ou $\\sum L_i = \\sum L_f$).",
      "introducao": "<p>Se um patinador encolhe os braços, ou se dois discos em um mesmo eixo livre acoplam por embreagem, as forças internas não criam torque líquido externo! Logo o momento angular total <strong>antes e depois é exatamente igual</strong> — e o produto $I\\cdot\\omega$ permanece constante!</p>\n<figure class=\"sm-figura-inline\">\n  <svg viewBox=\"0 0 720 224\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"Conservação do momento angular em um patinador recolhendo os braços\" font-family='-apple-system,BlinkMacSystemFont,Segoe UI,Roboto,Helvetica,Arial,sans-serif'><rect x=\"1\" y=\"1\" width=\"718\" height=\"222\" rx=\"12\" fill=\"#FFFFFF\" stroke=\"#FED7AA\" stroke-width=\"1.5\"/>\n<text x=\"360.0\" y=\"21.0\" text-anchor=\"middle\" font-size=\"11.0\" font-weight=\"800\" fill=\"#9A3412\">Conservação do Momento Angular (Στ<tspan baseline-shift=\"sub\" font-size=\"72%\">ext</tspan> = 0):   I₁ · ω₁  =  I₂ · ω₂</text>\n<rect x=\"24.0\" y=\"42.0\" width=\"316.0\" height=\"162.0\" rx=\"10\" fill=\"#F0F9FF\" stroke=\"#0369A1\" stroke-width=\"1.3\"/>\n<text x=\"182.0\" y=\"62.0\" text-anchor=\"middle\" font-size=\"9.2\" font-weight=\"800\" fill=\"#0369A1\">(A) Braços Abertos (I₁ Grande)</text>\n<line x1=\"182.0\" y1=\"74.0\" x2=\"182.0\" y2=\"148.0\" stroke=\"#334155\" stroke-width=\"2.4\" stroke-dasharray=\"3,2\"/>\n<line x1=\"96.0\" y1=\"106.0\" x2=\"268.0\" y2=\"106.0\" stroke=\"#0369A1\" stroke-width=\"4.0\"/>\n<circle cx=\"96.0\" cy=\"106.0\" r=\"11.0\" fill=\"#0369A1\"/>\n<circle cx=\"268.0\" cy=\"106.0\" r=\"11.0\" fill=\"#0369A1\"/>\n<circle cx=\"182.0\" cy=\"90.0\" r=\"9.0\" fill=\"#334155\"/>\n<path d=\"M161.2,124.0 L162.3,122.2 L163.6,120.6 L165.0,119.0 L166.6,117.6 L168.2,116.3 L170.0,115.2 L171.9,114.2 L173.8,113.4 L175.8,112.8 L177.8,112.4 L179.9,112.1 L182.0,112.0 L184.1,112.1 L186.2,112.4 L188.2,112.8 L190.2,113.4 L192.1,114.2 L194.0,115.2 L195.8,116.3 L197.4,117.6 L199.0,119.0 L200.4,120.6 L201.7,122.2\" fill=\"none\" stroke=\"#0369A1\" stroke-width=\"2.0\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<polygon points=\"202.8,124.0 197.8,121.3 202.4,118.3\" fill=\"#0369A1\"/>\n<text x=\"182.0\" y=\"174.0\" text-anchor=\"middle\" font-size=\"8.0\" font-weight=\"700\" fill=\"#1E293B\" font-family='ui-monospace,SFMono-Regular,Menlo,Consolas,monospace'>I₁ = 4,0 kg·m²  |  ω₁ = 2,0 rad/s</text>\n<text x=\"182.0\" y=\"191.0\" text-anchor=\"middle\" font-size=\"8.2\" font-weight=\"800\" fill=\"#0369A1\" font-family='ui-monospace,SFMono-Regular,Menlo,Consolas,monospace'>L₁ = 8,0 kg·m²/s  (K₁ = 8 J)</text>\n<line x1=\"346.0\" y1=\"122.0\" x2=\"367.6\" y2=\"122.0\" stroke=\"#9A3412\" stroke-width=\"2.6\"/>\n<polygon points=\"374.0,122.0 366.5,125.9 366.5,118.1\" fill=\"#9A3412\"/>\n<rect x=\"380.0\" y=\"42.0\" width=\"316.0\" height=\"162.0\" rx=\"10\" fill=\"#F0FDF4\" stroke=\"#15803D\" stroke-width=\"1.3\"/>\n<text x=\"538.0\" y=\"62.0\" text-anchor=\"middle\" font-size=\"9.2\" font-weight=\"800\" fill=\"#15803D\">(B) Braços Recolhidos (I₂ = ¼ I₁)</text>\n<line x1=\"538.0\" y1=\"74.0\" x2=\"538.0\" y2=\"148.0\" stroke=\"#334155\" stroke-width=\"2.4\" stroke-dasharray=\"3,2\"/>\n<line x1=\"506.0\" y1=\"106.0\" x2=\"570.0\" y2=\"106.0\" stroke=\"#15803D\" stroke-width=\"4.0\"/>\n<circle cx=\"506.0\" cy=\"106.0\" r=\"11.0\" fill=\"#15803D\"/>\n<circle cx=\"570.0\" cy=\"106.0\" r=\"11.0\" fill=\"#15803D\"/>\n<circle cx=\"538.0\" cy=\"90.0\" r=\"9.0\" fill=\"#334155\"/>\n<path d=\"M508.5,130.8 L509.3,127.4 L510.5,124.1 L512.0,121.0 L513.9,118.1 L516.2,115.4 L518.7,113.0 L521.5,110.9 L524.5,109.2 L527.7,107.8 L531.1,106.8 L534.5,106.2 L538.0,106.0 L541.5,106.2 L544.9,106.8 L548.3,107.8 L551.5,109.2 L554.5,110.9 L557.3,113.0 L559.8,115.4 L562.1,118.1 L564.0,121.0 L565.5,124.1 L566.7,127.4\" fill=\"none\" stroke=\"#15803D\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<polygon points=\"567.5,130.8 562.9,125.7 569.4,124.2\" fill=\"#15803D\"/>\n<text x=\"538.0\" y=\"174.0\" text-anchor=\"middle\" font-size=\"8.0\" font-weight=\"700\" fill=\"#1E293B\" font-family='ui-monospace,SFMono-Regular,Menlo,Consolas,monospace'>I₂ = 1,0 kg·m²  |  ω₂ = 8,0 rad/s (4×!)</text>\n<text x=\"538.0\" y=\"191.0\" text-anchor=\"middle\" font-size=\"8.2\" font-weight=\"800\" fill=\"#B91C1C\" font-family='ui-monospace,SFMono-Regular,Menlo,Consolas,monospace'>L₂ = 8,0 kg·m²/s  (K₂ = 32 J = 4×!)</text></svg>\n  <figcaption><strong>Reduzir $I$ em $4\\times$ multiplica $\\omega$ por $4\\times$:</strong> o patinador mantém $L = 8{,}0\\,\\text{kg}\\cdot\\text{m}^2/\\text{s}$ rigorosamente intacto, saltando de $2{,}0$ para $8{,}0\\,\\text{rad/s}$!</figcaption>\n</figure>\n<div class=\"sm-tabela-wrap\">\n  <table class=\"sm-tabela\">\n    <thead>\n      <tr><th>Configuração</th><th>I₁ (kg·m²)</th><th>ω₁ (rad/s)</th><th>I₂ (kg·m²)</th><th>ω₂ = L/I₂</th><th>L (constante)</th></tr>\n    </thead>\n    <tbody>\n      <tr><td><strong>Braços abertos</strong></td><td class=\"num\">4,0</td><td class=\"num\">2,0</td><td class=\"num\">4,0</td><td class=\"num\">2,0 rad/s</td><td class=\"num\">8,0</td></tr>\n      <tr><td><strong>Braços dobrados</strong></td><td class=\"num\">4,0</td><td class=\"num\">2,0</td><td class=\"num\">2,0</td><td class=\"num\">4,0 rad/s</td><td class=\"num\">8,0</td></tr>\n      <tr><td><strong>Braços fechados</strong></td><td class=\"num\">4,0</td><td class=\"num\">2,0</td><td class=\"num\">1,0</td><td class=\"num\">8,0 rad/s</td><td class=\"num\">8,0</td></tr>\n    </tbody>\n  </table>\n</div>\n<div class=\"sm-discussao\">\n  <strong class=\"sm-disc-tit\">Discussão de Engenharia • Acoplamento de Embreagem (Análogo Angular de Colisão Plástica)</strong>\n  Quando um disco parado ($I_2, \\omega_2 = 0$) cai sobre outro girando ($I_1, \\omega_1$) num eixo sem atrito, ambos passam a girar juntos em bloco com $\\omega_f = \\frac{I_1\\omega_1}{I_1 + I_2}$! Como no choque de vagões (M3), $L$ se conserva — mas a energia cinética $K_{\\text{rot}}$ <em>diminui</em> (aquecimento pelo atrito entre os discos!).\n</div>",
      "ponteMatematica": [
        "<strong>Corpo que muda de formato:</strong> $I_1\\omega_1 = I_2\\omega_2 \\implies \\omega_2 = \\omega_1\\frac{I_1}{I_2}$.",
        "<strong>Acoplamento de dois rotores:</strong> $I_1\\omega_1 + I_2\\omega_2 = (I_1 + I_2)\\omega_f$ (com sinais CCW/CW!).",
        "<strong>Condição de validade:</strong> $\\sum \\tau_{\\text{ext}} = 0$ no eixo considerado (atrito interno não quebra a lei!).",
        "<strong>Forças radiais:</strong> qualquer força que passe pelo eixo tem $\\tau = 0$ e NÃO altera $L$."
      ],
      "svg": "<svg viewBox=\"0 0 760 434\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"Relação hiperbólica ω(I) = L/I para momento angular conservado L = 8,0 kg·m²/s\" font-family='-apple-system,BlinkMacSystemFont,Segoe UI,Roboto,Helvetica,Arial,sans-serif'><rect x=\"1\" y=\"1\" width=\"758\" height=\"432\" rx=\"12\" fill=\"#FFFFFF\" stroke=\"#FED7AA\" stroke-width=\"1.5\"/>\n<text x=\"380.0\" y=\"23.0\" text-anchor=\"middle\" font-size=\"12.6\" font-weight=\"800\" fill=\"#9A3412\">Conservação de L — Curva Hiperbólica  ω(I) = L / I  (L = 8,0 kg·m²/s Constante)</text>\n<rect x=\"62.0\" y=\"62.0\" width=\"462.0\" height=\"232.0\" fill=\"#FAFBFD\" stroke=\"#E2E8F0\" stroke-width=\"1\"/>\n<line x1=\"62.0\" y1=\"62.0\" x2=\"62.0\" y2=\"294.0\" stroke=\"#E2E8F0\" stroke-width=\"0.9\"/>\n<text x=\"62.0\" y=\"305.5\" text-anchor=\"middle\" font-size=\"8.4\" font-weight=\"500\" fill=\"#64748B\" font-family='ui-monospace,SFMono-Regular,Menlo,Consolas,monospace'>0,5</text>\n<line x1=\"119.8\" y1=\"62.0\" x2=\"119.8\" y2=\"294.0\" stroke=\"#E2E8F0\" stroke-width=\"0.9\"/>\n<text x=\"119.8\" y=\"305.5\" text-anchor=\"middle\" font-size=\"8.4\" font-weight=\"500\" fill=\"#64748B\" font-family='ui-monospace,SFMono-Regular,Menlo,Consolas,monospace'>1</text>\n<line x1=\"235.2\" y1=\"62.0\" x2=\"235.2\" y2=\"294.0\" stroke=\"#E2E8F0\" stroke-width=\"0.9\"/>\n<text x=\"235.2\" y=\"305.5\" text-anchor=\"middle\" font-size=\"8.4\" font-weight=\"500\" fill=\"#64748B\" font-family='ui-monospace,SFMono-Regular,Menlo,Consolas,monospace'>2</text>\n<line x1=\"350.8\" y1=\"62.0\" x2=\"350.8\" y2=\"294.0\" stroke=\"#E2E8F0\" stroke-width=\"0.9\"/>\n<text x=\"350.8\" y=\"305.5\" text-anchor=\"middle\" font-size=\"8.4\" font-weight=\"500\" fill=\"#64748B\" font-family='ui-monospace,SFMono-Regular,Menlo,Consolas,monospace'>3</text>\n<line x1=\"466.2\" y1=\"62.0\" x2=\"466.2\" y2=\"294.0\" stroke=\"#E2E8F0\" stroke-width=\"0.9\"/>\n<text x=\"466.2\" y=\"305.5\" text-anchor=\"middle\" font-size=\"8.4\" font-weight=\"500\" fill=\"#64748B\" font-family='ui-monospace,SFMono-Regular,Menlo,Consolas,monospace'>4</text>\n<line x1=\"62.0\" y1=\"294.0\" x2=\"524.0\" y2=\"294.0\" stroke=\"#E2E8F0\" stroke-width=\"0.9\"/>\n<text x=\"57.0\" y=\"297.0\" text-anchor=\"end\" font-size=\"8.3\" font-weight=\"500\" fill=\"#64748B\" font-family='ui-monospace,SFMono-Regular,Menlo,Consolas,monospace'>0</text>\n<line x1=\"62.0\" y1=\"239.4\" x2=\"524.0\" y2=\"239.4\" stroke=\"#E2E8F0\" stroke-width=\"0.9\"/>\n<text x=\"57.0\" y=\"242.4\" text-anchor=\"end\" font-size=\"8.3\" font-weight=\"500\" fill=\"#64748B\" font-family='ui-monospace,SFMono-Regular,Menlo,Consolas,monospace'>4</text>\n<line x1=\"62.0\" y1=\"184.8\" x2=\"524.0\" y2=\"184.8\" stroke=\"#E2E8F0\" stroke-width=\"0.9\"/>\n<text x=\"57.0\" y=\"187.8\" text-anchor=\"end\" font-size=\"8.3\" font-weight=\"500\" fill=\"#64748B\" font-family='ui-monospace,SFMono-Regular,Menlo,Consolas,monospace'>8</text>\n<line x1=\"62.0\" y1=\"130.2\" x2=\"524.0\" y2=\"130.2\" stroke=\"#E2E8F0\" stroke-width=\"0.9\"/>\n<text x=\"57.0\" y=\"133.2\" text-anchor=\"end\" font-size=\"8.3\" font-weight=\"500\" fill=\"#64748B\" font-family='ui-monospace,SFMono-Regular,Menlo,Consolas,monospace'>12</text>\n<line x1=\"62.0\" y1=\"75.6\" x2=\"524.0\" y2=\"75.6\" stroke=\"#E2E8F0\" stroke-width=\"0.9\"/>\n<text x=\"57.0\" y=\"78.6\" text-anchor=\"end\" font-size=\"8.3\" font-weight=\"500\" fill=\"#64748B\" font-family='ui-monospace,SFMono-Regular,Menlo,Consolas,monospace'>16</text>\n<line x1=\"62.0\" y1=\"294.0\" x2=\"524.0\" y2=\"294.0\" stroke=\"#334155\" stroke-width=\"1.35\"/>\n<line x1=\"62.0\" y1=\"62.0\" x2=\"62.0\" y2=\"294.0\" stroke=\"#334155\" stroke-width=\"1.35\"/>\n<text x=\"62.0\" y=\"56.5\" text-anchor=\"start\" font-size=\"9.9\" font-weight=\"800\" fill=\"#9A3412\">Velocidade Angular ω = 8,0 / I  em Função do Momento de Inércia I</text>\n<text x=\"524.0\" y=\"56.5\" text-anchor=\"end\" font-size=\"8.2\" font-weight=\"600\" fill=\"#64748B\">rad/s</text>\n<text x=\"293.0\" y=\"317.0\" text-anchor=\"middle\" font-size=\"9.0\" font-weight=\"700\" fill=\"#334155\">Momento de inércia I (kg·m²)</text>\n<path d=\"M62.0,75.6 L65.8,89.3 L69.7,101.3 L73.5,112.0 L77.4,121.6 L81.2,130.2 L85.1,138.0 L89.0,145.1 L92.8,151.6 L96.7,157.5 L100.5,163.0 L104.3,168.0 L108.2,172.7 L112.1,177.0 L115.9,181.1 L119.8,184.8 L123.6,188.3 L127.5,191.6 L131.3,194.7 L135.1,197.7 L139.0,200.4 L142.8,203.0 L146.7,205.5 L150.6,207.8 L154.4,210.0 L158.2,212.1 L162.1,214.1 L165.9,216.0 L169.8,217.8 L173.7,219.6 L177.5,221.2 L181.4,222.8 L185.2,224.3 L189.1,225.8 L192.9,227.2 L196.8,228.5 L200.6,229.8 L204.5,231.0 L208.3,232.2 L212.2,233.3 L216.0,234.4 L219.8,235.5 L223.7,236.5 L227.6,237.5 L231.4,238.5 L235.2,239.4 L239.1,240.3 L242.9,241.2 L246.8,242.0 L250.7,242.8 L254.5,243.6 L258.4,244.4 L262.2,245.1 L266.0,245.8 L269.9,246.5 L273.8,247.2 L277.6,247.9 L281.4,248.5 L285.3,249.1 L289.1,249.7 L293.0,250.3 L296.9,250.9 L300.7,251.5 L304.6,252.0 L308.4,252.5 L312.2,253.1 L316.1,253.6 L319.9,254.1 L323.8,254.5 L327.6,255.0 L331.5,255.5 L335.4,255.9 L339.2,256.4 L343.0,256.8 L346.9,257.2 L350.8,257.6 L354.6,258.0 L358.5,258.4 L362.3,258.8 L366.1,259.2 L370.0,259.5 L373.9,259.9 L377.7,260.2 L381.6,260.6 L385.4,260.9 L389.2,261.2 L393.1,261.6 L396.9,261.9 L400.8,262.2 L404.7,262.5 L408.5,262.8 L412.3,263.1 L416.2,263.4 L420.1,263.7 L423.9,264.0 L427.8,264.2 L431.6,264.5 L435.4,264.8 L439.3,265.0 L443.1,265.3 L447.0,265.5 L450.9,265.8 L454.7,266.0 L458.5,266.2 L462.4,266.5 L466.2,266.7 L470.1,266.9 L473.9,267.2 L477.8,267.4 L481.6,267.6 L485.5,267.8 L489.4,268.0 L493.2,268.2 L497.1,268.4 L500.9,268.6 L504.8,268.8 L508.6,269.0 L512.5,269.2 L516.3,269.4 L520.2,269.6 L524.0,269.7\" fill=\"none\" stroke=\"#9A3412\" stroke-width=\"2.8\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<circle cx=\"466.2\" cy=\"266.7\" r=\"3.8\" fill=\"#0369A1\" stroke=\"#FFF\" stroke-width=\"1.2\"/>\n<rect x=\"371.3\" y=\"244.9\" width=\"113.8\" height=\"13.0\" rx=\"3\" fill=\"#FFF\" stroke=\"#0369A1\" stroke-width=\"0.8\" opacity=\"0.94\"/>\n<text x=\"428.2\" y=\"254.7\" text-anchor=\"middle\" font-size=\"7.8\" font-weight=\"800\" fill=\"#0369A1\">Braços abertos (2 rad/s)</text>\n<circle cx=\"235.2\" cy=\"239.4\" r=\"3.8\" fill=\"#B45309\" stroke=\"#FFF\" stroke-width=\"1.2\"/>\n<rect x=\"195.8\" y=\"217.6\" width=\"78.9\" height=\"13.0\" rx=\"3\" fill=\"#FFF\" stroke=\"#B45309\" stroke-width=\"0.8\" opacity=\"0.94\"/>\n<text x=\"235.2\" y=\"227.4\" text-anchor=\"middle\" font-size=\"7.8\" font-weight=\"800\" fill=\"#B45309\">Metade (4 rad/s)</text>\n<circle cx=\"119.8\" cy=\"184.8\" r=\"3.8\" fill=\"#15803D\" stroke=\"#FFF\" stroke-width=\"1.2\"/>\n<rect x=\"75.9\" y=\"163.0\" width=\"87.6\" height=\"13.0\" rx=\"3\" fill=\"#FFF\" stroke=\"#15803D\" stroke-width=\"0.8\" opacity=\"0.94\"/>\n<text x=\"119.8\" y=\"172.8\" text-anchor=\"middle\" font-size=\"7.8\" font-weight=\"800\" fill=\"#15803D\">Fechados (8 rad/s)</text>\n<circle cx=\"62.0\" cy=\"75.6\" r=\"3.8\" fill=\"#B91C1C\" stroke=\"#FFF\" stroke-width=\"1.2\"/>\n<rect x=\"69.8\" y=\"53.8\" width=\"96.4\" height=\"13.0\" rx=\"3\" fill=\"#FFF\" stroke=\"#B91C1C\" stroke-width=\"0.8\" opacity=\"0.94\"/>\n<text x=\"118.0\" y=\"63.6\" text-anchor=\"middle\" font-size=\"7.8\" font-weight=\"800\" fill=\"#B91C1C\">Compacto (16 rad/s!)</text>\n<rect x=\"62.0\" y=\"336.0\" width=\"462.0\" height=\"76.0\" rx=\"9\" fill=\"#F0F9FF\" stroke=\"#0369A1\" stroke-width=\"1.2\"/>\n<text x=\"293.0\" y=\"358.0\" text-anchor=\"middle\" font-size=\"8.6\" font-weight=\"800\" fill=\"#0369A1\">CONSERVAÇÃO EM ACOPLAMENTO DE EMBREAGEM / DISCOS (Στ<tspan baseline-shift=\"sub\" font-size=\"72%\">ext</tspan> = 0):</text>\n<text x=\"293.0\" y=\"378.0\" text-anchor=\"middle\" font-size=\"8.2\" font-weight=\"800\" fill=\"#1E293B\" font-family='ui-monospace,SFMono-Regular,Menlo,Consolas,monospace'>I₁·ω₁ + I₂·ω₂  =  (I₁ + I₂)·ω<tspan baseline-shift=\"sub\" font-size=\"72%\">f</tspan>    ⇒    ω<tspan baseline-shift=\"sub\" font-size=\"72%\">f</tspan> = (I₁ω₁ + I₂ω₂) / (I₁ + I₂)</text>\n<text x=\"293.0\" y=\"396.0\" text-anchor=\"middle\" font-size=\"7.9\" font-weight=\"600\" fill=\"#64748B\">Idêntico ao acoplamento de vagões (M3): troca I por m e ω por v!</text>\n<rect x=\"544.0\" y=\"62.0\" width=\"196.0\" height=\"200.0\" rx=\"9\" fill=\"#F8FAFC\" stroke=\"#FED7AA\" stroke-width=\"1.35\"/>\n<text x=\"642.0\" y=\"80.0\" text-anchor=\"middle\" font-size=\"9.5\" font-weight=\"800\" fill=\"#9A3412\">EXEMPLOS DA NATUREZA</text>\n<text x=\"642.0\" y=\"96.0\" text-anchor=\"middle\" font-size=\"8.4\" font-weight=\"800\" fill=\"#0369A1\">1. Patinador / mergulhador</text>\n<text x=\"642.0\" y=\"110.5\" text-anchor=\"middle\" font-size=\"8.4\" font-weight=\"600\" fill=\"#1E293B\">Encolhe p/ girar rápido!</text>\n<text x=\"642.0\" y=\"125.0\" text-anchor=\"middle\" font-size=\"8.4\" font-weight=\"800\" fill=\"#15803D\">2. Planetas (2ª Lei Kepler)</text>\n<text x=\"642.0\" y=\"139.5\" text-anchor=\"middle\" font-size=\"8.4\" font-weight=\"600\" fill=\"#1E293B\">Mais rápidos no periélio!</text>\n<text x=\"642.0\" y=\"154.0\" text-anchor=\"middle\" font-size=\"8.4\" font-weight=\"800\" fill=\"#9A3412\">3. Estrelas de nêutrons</text>\n<text x=\"642.0\" y=\"168.5\" text-anchor=\"middle\" font-size=\"8.4\" font-weight=\"600\" fill=\"#1E293B\">Colapso de R gera 1000 Hz!</text>\n<text x=\"642.0\" y=\"183.0\" text-anchor=\"middle\" font-size=\"8.4\" font-weight=\"800\" fill=\"#B45309\">4. Rodas de reação (satélite)</text>\n<text x=\"642.0\" y=\"197.5\" text-anchor=\"middle\" font-size=\"8.4\" font-weight=\"600\" fill=\"#1E293B\">Gira sem gastar combustível.</text>\n<rect x=\"544.0\" y=\"282.0\" width=\"196.0\" height=\"130.0\" rx=\"9\" fill=\"#F0FDF4\" stroke=\"#15803D\" stroke-width=\"1.35\"/>\n<text x=\"642.0\" y=\"300.0\" text-anchor=\"middle\" font-size=\"9.5\" font-weight=\"800\" fill=\"#15803D\">⚠ QUANDO CONSERVA L?</text>\n<text x=\"642.0\" y=\"316.0\" text-anchor=\"middle\" font-size=\"8.4\" font-weight=\"600\" fill=\"#1E293B\">Só quando Στ<tspan baseline-shift=\"sub\" font-size=\"72%\">ext</tspan> = 0!</text>\n<text x=\"642.0\" y=\"330.5\" text-anchor=\"middle\" font-size=\"8.4\" font-weight=\"600\" fill=\"#1E293B\">Ex.: sem atrito no mancal</text>\n<text x=\"642.0\" y=\"345.0\" text-anchor=\"middle\" font-size=\"8.4\" font-weight=\"600\" fill=\"#1E293B\">e sem motor externo.</text>\n<text x=\"642.0\" y=\"359.5\" text-anchor=\"middle\" font-size=\"8.4\" font-weight=\"800\" fill=\"#15803D\">Forças que passam pelo</text>\n<text x=\"642.0\" y=\"374.0\" text-anchor=\"middle\" font-size=\"8.4\" font-weight=\"800\" fill=\"#15803D\">eixo (pivô) têm τ = 0!</text></svg>",
      "legendaSvg": "Curva hiperbólica ω(I) = 8,0/I mostrando a multiplicação inversa de rotação quando I diminui, fórmula de acoplamento de embreagem e exemplos da natureza.",
      "deducao": {
        "titulo": "Dedução passo a passo: acoplamento de dois discos coaxiais",
        "condicao": "Dois discos coaxiais com mancais sem atrito (τ<sub>ext</sub> = 0) acoplados por atrito mútuo interno.",
        "passos": [
          {
            "titulo": "Momento angular antes do contato",
            "eq": "$$L_i = I_1\\omega_1 + I_2\\omega_2$$",
            "explicacao": "Preserve sinais: se giram em sentidos opostos, uma velocidade entra negativa!"
          },
          {
            "titulo": "Cancelamento interno durante o escorregamento",
            "eq": "$$\\tau_{2\\to 1} + \\tau_{1\\to 2} = 0 \\implies \\frac{d(L_1 + L_2)}{dt} = 0$$",
            "explicacao": "Pela 3ª Lei de Newton, os torques de atrito interno se cancelam mutuamente."
          },
          {
            "titulo": "Velocidade comum final",
            "eq": "$$(I_1 + I_2)\\omega_f = I_1\\omega_1 + I_2\\omega_2 \\implies \\omega_f = \\frac{I_1\\omega_1 + I_2\\omega_2}{I_1 + I_2}$$",
            "explicacao": "A rotação final é a média ponderada pelos momentos de inércia!"
          },
          {
            "titulo": "Perda térmica (se ω₂ = 0)",
            "eq": "$$\\frac{K_f}{K_i} = \\frac{I_1}{I_1 + I_2} < 1 \\implies Q_{\\text{atrito}} = K_i\\frac{I_2}{I_1+I_2}$$",
            "explicacao": "A energia perdida vira calor exatamente na superfície dos discos da embreagem!"
          }
        ]
      },
      "exemploResolvido": {
        "enunciado": "<strong>(Embreagem de Dois Discos)</strong> Um disco $A$ ($I_1 = 3{,}0\\,\\text{kg}\\cdot\\text{m}^2$, $\\omega_1 = +20\\,\\text{rad/s}$) acopla-se a um disco $B$ ($I_2 = 1{,}0\\,\\text{kg}\\cdot\\text{m}^2$, $\\omega_2 = -8{,}0\\,\\text{rad/s}$). Calcule $\\omega_f$ e a energia dissipada em calor.",
        "solucao": "<ol style='margin-left:1.2rem;display:flex;flex-direction:column;gap:0.25rem;'><li><strong>Momento angular inicial:</strong> $L_i = 3(20) + 1(-8) = 60 - 8 = +52\\,\\text{kg}\\cdot\\text{m}^2/\\text{s}$.</li><li><strong>Velocidade comum:</strong> $\\omega_f = \\frac{52}{3 + 1} = \\mathbf{+13{,}0\\,\\text{rad/s}}$ (CCW).</li><li><strong>Calor dissipado:</strong> $K_i = \\frac{1}{2}(3)(400) + \\frac{1}{2}(1)(64) = 632\\,\\text{J}$; $K_f = \\frac{1}{2}(4)(169) = 338\\,\\text{J} \\implies Q = \\mathbf{294\\,\\text{J}}$!</li></ol>",
        "verificacao": "Momento final: $(3+1)(13) = +52 = L_i$ ✓. A perda de $294\\,\\text{J}$ ($46{,}5\\%$) é dissipada como calor na embreagem."
      },
      "simbolos": [
        {
          "simbolo": "$I_1\\omega_1 = I_2\\omega_2$",
          "nome": "Conservação em 1 corpo",
          "detalhe": "quando I muda sem torque externo"
        },
        {
          "simbolo": "$\\omega_f$",
          "nome": "Velocidade comum",
          "detalhe": "rad/s — após acoplamento"
        },
        {
          "simbolo": "$Q_{\\text{atrito}}$",
          "nome": "Calor dissipado",
          "detalhe": "J — K<sub>i</sub> − K<sub>f</sub> na embreagem"
        },
        {
          "simbolo": "$\\sum\\tau_{\\text{ext}}=0$",
          "nome": "Condição necessária",
          "detalhe": "mancais lisos e sem motor externo"
        }
      ],
      "aplicacoes": [
        {
          "titulo": "Embreagens e Sincronizadores Automotivos",
          "texto": "O engate suave de marchas depende do atrito interno que iguala $\\omega$ das engrenagens conservando $L$ localmente — o calor $Q = \\Delta K$ dimensiona o material de fricção!",
          "metrica": "Resistência térmica e taxa de desgaste por acoplamento (ODS 9 e 12)."
        },
        {
          "titulo": "Aterrissagem de Gatos e Mergulhadores",
          "texto": "Saltadores ornamentais alternam entre posição grupada ($I$ pequeno, múltiplos mortais) e posição estendida ($I$ grande, freada antes de entrar na água) usando $I_1\\omega_1 = I_2\\omega_2$.",
          "metrica": "Redução de até 3×–4× em $I$ entre aberto e grupado."
        }
      ],
      "historia": "A conservação do momento angular explica inclusive a formação do Sistema Solar: à medida que a nuvem primordial de gás e poeira contraiu sob gravidade (reduzindo $I$), sua rotação acelerou drasticamente formando o disco protoplanetário!",
      "errosComuns": [
        {
          "titulo": "Conservar energia cinética em vez de L na embreagem",
          "armadilha": "Escrever $\\frac{1}{2}I_1\\omega_1^2 = \\frac{1}{2}(I_1+I_2)\\omega_f^2$ para discos acoplados.",
          "exemploCorreto": "Há escorregamento e calor! Conserve sempre o <strong>momento angular</strong>: $I_1\\omega_1 = (I_1+I_2)\\omega_f$.",
          "comoEvitar": "Em qualquer acoplamento/engate, $L$ conserva e $K$ diminui."
        },
        {
          "titulo": "Esquecer o sinal negativo de rotações opostas",
          "armadilha": "No exemplo, somar $3(20) + 1(8) = 68$ em vez de $60 - 8 = 52$.",
          "exemploCorreto": "CCW ($+20$) e CW ($-8$) têm sinais opostos: $\\omega_f = \\mathbf{+13{,}0\\,\\text{rad/s}}$.",
          "comoEvitar": "Escreva CCW/CW ao lado de cada rotação."
        },
        {
          "titulo": "Achar que o patinador precisa de empurrão externo p/ acelerar",
          "armadilha": "Dizer que só um torque externo pode aumentar $\\omega$.",
          "exemploCorreto": "Com $L = I\\omega$ fixo, reduzir $I$ internamente <em>obriga</em> $\\omega$ a aumentar!",
          "comoEvitar": "Distinga aumentar $L$ (exige $\\tau_{\\text{ext}}$) de aumentar $\\omega$ (basta reduzir $I$)."
        },
        {
          "titulo": "Esquecer de incluir a inércia das duas peças na soma",
          "armadilha": "Ao jogar uma massa pontual $m$ no raio $R$ de um disco, esquecer de somar $mR^2$ a $I_2$.",
          "exemploCorreto": "$I_2 = I_{\\text{disco}} + mR^2$ (use o mesmo eixo!).",
          "comoEvitar": "Liste cada corpo no estado 1 e no estado 2."
        }
      ]
    },
    {
      "id": "t4",
      "kicker": "Tópico 4 de 4 • Energia",
      "tituloCurto": "Por que K<sub>rot</sub> Aumenta quando I Diminui?",
      "titulo": "Por que K<sub>rot</sub> Aumenta quando I Diminui?",
      "resumoExpandido": "Embora <strong>$L$ permaneça constante</strong> quando o patinador puxa os braços, a energia cinética <strong>$K_{\\text{rot}} = \\frac{L^2}{2I}$</strong> cresce inversamente com $I$! A energia extra não surge do nada: vem do <strong>trabalho interno</strong> ($W = \\int F_r\\,(-dr) > 0$) puxando as massas para dentro.",
      "introducao": "<p>Um dos maiores “sustos” da Dinâmica é calcular $K_1 = 8\\,\\text{J}$ com os braços abertos e $K_2 = 32\\,\\text{J}$ com os braços fechados — <strong>4× mais energia sem ninguém empurrar de fora!</strong> Será que a Conservação da Energia quebrou? De jeito nenhum!</p>\n<figure class=\"sm-figura-inline\">\n  <svg viewBox=\"0 0 720 224\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"Comparação de K_rot = L²/(2I) quando I cai para 1/4 com L constante\" font-family='-apple-system,BlinkMacSystemFont,Segoe UI,Roboto,Helvetica,Arial,sans-serif'><rect x=\"1\" y=\"1\" width=\"718\" height=\"222\" rx=\"12\" fill=\"#FFFFFF\" stroke=\"#FED7AA\" stroke-width=\"1.5\"/>\n<text x=\"360.0\" y=\"21.0\" text-anchor=\"middle\" font-size=\"10.8\" font-weight=\"800\" fill=\"#9A3412\">Paradoxo da Energia:  Com L Constante,  K = L² / (2I)  SOBRE Quando I Diminui!</text>\n<rect x=\"48.0\" y=\"128.0\" width=\"150.0\" height=\"44.0\" rx=\"5\" fill=\"#0369A1\"/>\n<text x=\"123.0\" y=\"155.0\" text-anchor=\"middle\" font-size=\"10.0\" font-weight=\"800\" fill=\"#FFF\" font-family='ui-monospace,SFMono-Regular,Menlo,Consolas,monospace'>K₁ = 8 J</text>\n<text x=\"123.0\" y=\"190.0\" text-anchor=\"middle\" font-size=\"8.0\" font-weight=\"800\" fill=\"#0369A1\" font-family='ui-monospace,SFMono-Regular,Menlo,Consolas,monospace'>I₁ = 4,0  |  ω₁ = 2 rad/s</text>\n<line x1=\"212.0\" y1=\"150.0\" x2=\"319.6\" y2=\"150.0\" stroke=\"#9A3412\" stroke-width=\"2.8\"/>\n<polygon points=\"326.0,150.0 318.5,153.9 318.5,146.1\" fill=\"#9A3412\"/>\n<rect x=\"224.2\" y=\"122.2\" width=\"89.6\" height=\"13.0\" rx=\"3\" fill=\"#FFF7ED\" stroke=\"#9A3412\" stroke-width=\"0.8\" opacity=\"0.94\"/>\n<text x=\"269.0\" y=\"132.0\" text-anchor=\"middle\" font-size=\"8.0\" font-weight=\"800\" fill=\"#9A3412\">+W<tspan baseline-shift=\"sub\" font-size=\"72%\">interno</tspan> = +24 J</text>\n<text x=\"269.0\" y=\"168.0\" text-anchor=\"middle\" font-size=\"7.6\" font-weight=\"700\" fill=\"#64748B\">(força muscular p/ dentro!)</text>\n<rect x=\"342.0\" y=\"62.0\" width=\"150.0\" height=\"110.0\" rx=\"5\" fill=\"#15803D\"/>\n<rect x=\"342.0\" y=\"128.0\" width=\"150.0\" height=\"44.0\" rx=\"2\" fill=\"#0369A1\"/>\n<text x=\"417.0\" y=\"100.0\" text-anchor=\"middle\" font-size=\"9.2\" font-weight=\"800\" fill=\"#FFF\" font-family='ui-monospace,SFMono-Regular,Menlo,Consolas,monospace'>+24 J (novo!)</text>\n<text x=\"417.0\" y=\"155.0\" text-anchor=\"middle\" font-size=\"8.4\" font-weight=\"700\" fill=\"#FFF\" font-family='ui-monospace,SFMono-Regular,Menlo,Consolas,monospace'>8 J (antes)</text>\n<text x=\"417.0\" y=\"190.0\" text-anchor=\"middle\" font-size=\"8.0\" font-weight=\"800\" fill=\"#15803D\" font-family='ui-monospace,SFMono-Regular,Menlo,Consolas,monospace'>I₂ = 1,0  |  ω₂ = 8 rad/s</text>\n<rect x=\"518.0\" y=\"46.0\" width=\"178.0\" height=\"146.0\" rx=\"9\" fill=\"#F8FAFC\" stroke=\"#FED7AA\" stroke-width=\"1.35\"/>\n<text x=\"607.0\" y=\"64.0\" text-anchor=\"middle\" font-size=\"9.5\" font-weight=\"800\" fill=\"#9A3412\">NÃO É MÁGICA!</text>\n<text x=\"607.0\" y=\"80.0\" text-anchor=\"middle\" font-size=\"8.4\" font-weight=\"600\" fill=\"#1E293B\">De onde vieram os +24 J?</text>\n<text x=\"607.0\" y=\"94.5\" text-anchor=\"middle\" font-size=\"8.4\" font-weight=\"800\" fill=\"#9A3412\">Do TRABALHO INTERNO</text>\n<text x=\"607.0\" y=\"109.0\" text-anchor=\"middle\" font-size=\"8.4\" font-weight=\"600\" fill=\"#1E293B\">puxando as massas contra</text>\n<text x=\"607.0\" y=\"123.5\" text-anchor=\"middle\" font-size=\"8.4\" font-weight=\"600\" fill=\"#1E293B\">a inércia radial!</text>\n<text x=\"607.0\" y=\"138.0\" text-anchor=\"middle\" font-size=\"8.4\" font-weight=\"780\" fill=\"#15803D\" font-family='ui-monospace,SFMono-Regular,Menlo,Consolas,monospace'>W = ∫ F<tspan baseline-shift=\"sub\" font-size=\"72%\">r</tspan> · (−dr) &gt; 0!</text>\n<text x=\"607.0\" y=\"152.5\" text-anchor=\"middle\" font-size=\"8.4\" font-weight=\"800\" fill=\"#B91C1C\" font-family='ui-monospace,SFMono-Regular,Menlo,Consolas,monospace'>L fica = 8, mas K × 4!</text></svg>\n  <figcaption><strong>Origem dos +24 J:</strong> para puxar as massas para o eixo enquanto giram, é preciso vencer a enorme tendência inercial (força centrípeta $F_r = m\\omega^2 r$!). O músculo que puxa realiza exatamente <strong>$W = +24\\,\\text{J}$</strong> de trabalho!</figcaption>\n</figure>\n<div class=\"sm-tabela-wrap\">\n  <table class=\"sm-tabela\">\n    <thead>\n      <tr><th>Evento (Στ<sub>ext</sub> = 0)</th><th>Como muda I?</th><th>O que muda em L?</th><th>O que muda em K?</th><th>Motivo Físico</th></tr>\n    </thead>\n    <tbody>\n      <tr><td><strong>Puxar massas p/ dentro</strong></td><td class=\"num\">I ↓ (diminui)</td><td><span class=\"sm-badge-regime ac\">L = cte</span></td><td><span class=\"sm-badge-regime mru\">K ↑ (aumenta!)</span></td><td>Músculo/cabo faz W<sub>int</sub> > 0</td></tr>\n      <tr><td><strong>Abrir os braços</strong></td><td class=\"num\">I ↑ (aumenta)</td><td><span class=\"sm-badge-regime ac\">L = cte</span></td><td><span class=\"sm-badge-regime re\">K ↓ (diminui)</span></td><td>Músculo absorve W<sub>int</sub> < 0</td></tr>\n      <tr><td><strong>Acoplar embreagem</strong></td><td class=\"num\">I ↑ (aumenta)</td><td><span class=\"sm-badge-regime ac\">L = cte</span></td><td><span class=\"sm-badge-regime re\">K ↓ (calor!)</span></td><td>Atrito dissipa energia</td></tr>\n    </tbody>\n  </table>\n</div>\n<div class=\"sm-discussao\">\n  <strong class=\"sm-disc-tit\">Discussão de Engenharia • Prova Direta pela Integral da Força Centrípeta</strong>\n  Imagine uma massa $m$ girando amarrada a um barbante por um furo numa mesa lisa. Para puxar o barbante de $r_1$ até $r_2$ ($r_2 < r_1$), aplicamos tensão $T(r) = m\\omega^2 r = \\frac{L^2}{mr^3}$. O trabalho realizado vale $W = \\int_{r_1}^{r_2} (-T)\\,dr = \\frac{L^2}{2m}\\left(\\frac{1}{r_2^2} - \\frac{1}{r_1^2}\\right) = \\mathbf{\\frac{L^2}{2I_2} - \\frac{L^2}{2I_1} = \\Delta K}$! Exacto ao último Joule!\n</div>",
      "ponteMatematica": [
        "<strong>Energia em função de $L$ e $I$:</strong> $K = \\frac{L^2}{2I}$ (com $L = \\text{cte} \\implies K \\propto \\frac{1}{I}$).",
        "<strong>Razão direta:</strong> $\\frac{K_2}{K_1} = \\frac{I_1}{I_2} = \\frac{\\omega_2}{\\omega_1}$ (válida <em>somente</em> com $L$ constante!).",
        "<strong>Trabalho interno exigido:</strong> $W_{\\text{int}} = K_2 - K_1 = \\frac{L^2}{2}\\left(\\frac{1}{I_2} - \\frac{1}{I_1}\\right)$.",
        "<strong>Por que $T$ não muda $L$?</strong> A tensão do barbante é radial ($\\vec{T} \\parallel \\vec{r}$), logo $\\tau = 0$, mas tem deslocamento radial ($W = \\int T\\,dr \\neq 0$!)."
      ],
      "svg": "<svg viewBox=\"0 0 760 434\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"Gráfico K_rot(I) = L²/(2I) contrastado com perda de energia em acoplamento de discos\" font-family='-apple-system,BlinkMacSystemFont,Segoe UI,Roboto,Helvetica,Arial,sans-serif'><rect x=\"1\" y=\"1\" width=\"758\" height=\"432\" rx=\"12\" fill=\"#FFFFFF\" stroke=\"#FED7AA\" stroke-width=\"1.5\"/>\n<text x=\"380.0\" y=\"23.0\" text-anchor=\"middle\" font-size=\"12.6\" font-weight=\"800\" fill=\"#9A3412\">K<tspan baseline-shift=\"sub\" font-size=\"72%\">rot</tspan> = L² / (2I)  — Reduzir I Injeta Energia  vs.  Aumentar I (Embreagem) Dissipa Calor!</text>\n<rect x=\"62.0\" y=\"62.0\" width=\"462.0\" height=\"232.0\" fill=\"#FAFBFD\" stroke=\"#E2E8F0\" stroke-width=\"1\"/>\n<line x1=\"87.0\" y1=\"62.0\" x2=\"87.0\" y2=\"294.0\" stroke=\"#E2E8F0\" stroke-width=\"0.9\"/>\n<text x=\"87.0\" y=\"305.5\" text-anchor=\"middle\" font-size=\"8.4\" font-weight=\"500\" fill=\"#64748B\" font-family='ui-monospace,SFMono-Regular,Menlo,Consolas,monospace'>1</text>\n<line x1=\"211.8\" y1=\"62.0\" x2=\"211.8\" y2=\"294.0\" stroke=\"#E2E8F0\" stroke-width=\"0.9\"/>\n<text x=\"211.8\" y=\"305.5\" text-anchor=\"middle\" font-size=\"8.4\" font-weight=\"500\" fill=\"#64748B\" font-family='ui-monospace,SFMono-Regular,Menlo,Consolas,monospace'>2</text>\n<line x1=\"336.7\" y1=\"62.0\" x2=\"336.7\" y2=\"294.0\" stroke=\"#E2E8F0\" stroke-width=\"0.9\"/>\n<text x=\"336.7\" y=\"305.5\" text-anchor=\"middle\" font-size=\"8.4\" font-weight=\"500\" fill=\"#64748B\" font-family='ui-monospace,SFMono-Regular,Menlo,Consolas,monospace'>3</text>\n<line x1=\"461.6\" y1=\"62.0\" x2=\"461.6\" y2=\"294.0\" stroke=\"#E2E8F0\" stroke-width=\"0.9\"/>\n<text x=\"461.6\" y=\"305.5\" text-anchor=\"middle\" font-size=\"8.4\" font-weight=\"500\" fill=\"#64748B\" font-family='ui-monospace,SFMono-Regular,Menlo,Consolas,monospace'>4</text>\n<line x1=\"62.0\" y1=\"294.0\" x2=\"524.0\" y2=\"294.0\" stroke=\"#E2E8F0\" stroke-width=\"0.9\"/>\n<text x=\"57.0\" y=\"297.0\" text-anchor=\"end\" font-size=\"8.3\" font-weight=\"500\" fill=\"#64748B\" font-family='ui-monospace,SFMono-Regular,Menlo,Consolas,monospace'>0</text>\n<line x1=\"62.0\" y1=\"252.8\" x2=\"524.0\" y2=\"252.8\" stroke=\"#E2E8F0\" stroke-width=\"0.9\"/>\n<text x=\"57.0\" y=\"255.8\" text-anchor=\"end\" font-size=\"8.3\" font-weight=\"500\" fill=\"#64748B\" font-family='ui-monospace,SFMono-Regular,Menlo,Consolas,monospace'>8</text>\n<line x1=\"62.0\" y1=\"211.5\" x2=\"524.0\" y2=\"211.5\" stroke=\"#E2E8F0\" stroke-width=\"0.9\"/>\n<text x=\"57.0\" y=\"214.5\" text-anchor=\"end\" font-size=\"8.3\" font-weight=\"500\" fill=\"#64748B\" font-family='ui-monospace,SFMono-Regular,Menlo,Consolas,monospace'>16</text>\n<line x1=\"62.0\" y1=\"170.3\" x2=\"524.0\" y2=\"170.3\" stroke=\"#E2E8F0\" stroke-width=\"0.9\"/>\n<text x=\"57.0\" y=\"173.3\" text-anchor=\"end\" font-size=\"8.3\" font-weight=\"500\" fill=\"#64748B\" font-family='ui-monospace,SFMono-Regular,Menlo,Consolas,monospace'>24</text>\n<line x1=\"62.0\" y1=\"129.0\" x2=\"524.0\" y2=\"129.0\" stroke=\"#E2E8F0\" stroke-width=\"0.9\"/>\n<text x=\"57.0\" y=\"132.0\" text-anchor=\"end\" font-size=\"8.3\" font-weight=\"500\" fill=\"#64748B\" font-family='ui-monospace,SFMono-Regular,Menlo,Consolas,monospace'>32</text>\n<line x1=\"62.0\" y1=\"87.8\" x2=\"524.0\" y2=\"87.8\" stroke=\"#E2E8F0\" stroke-width=\"0.9\"/>\n<text x=\"57.0\" y=\"90.8\" text-anchor=\"end\" font-size=\"8.3\" font-weight=\"500\" fill=\"#64748B\" font-family='ui-monospace,SFMono-Regular,Menlo,Consolas,monospace'>40</text>\n<line x1=\"62.0\" y1=\"294.0\" x2=\"524.0\" y2=\"294.0\" stroke=\"#334155\" stroke-width=\"1.35\"/>\n<line x1=\"62.0\" y1=\"62.0\" x2=\"62.0\" y2=\"294.0\" stroke=\"#334155\" stroke-width=\"1.35\"/>\n<text x=\"62.0\" y=\"56.5\" text-anchor=\"start\" font-size=\"9.9\" font-weight=\"800\" fill=\"#9A3412\">Energia Cinética K(I) = 32 / I  (para L = 8 kg·m²/s fixo!)</text>\n<text x=\"524.0\" y=\"56.5\" text-anchor=\"end\" font-size=\"8.2\" font-weight=\"600\" fill=\"#64748B\">J</text>\n<text x=\"293.0\" y=\"317.0\" text-anchor=\"middle\" font-size=\"9.0\" font-weight=\"700\" fill=\"#334155\">Momento de inércia final I (kg·m²)</text>\n<path d=\"M62.0,87.8 L65.9,95.4 L69.7,102.5 L73.5,109.2 L77.4,115.3 L81.2,121.1 L85.1,126.5 L88.9,131.6 L92.8,136.4 L96.7,140.9 L100.5,145.1 L104.3,149.2 L108.2,153.0 L112.1,156.6 L115.9,160.1 L119.8,163.3 L123.6,166.4 L127.5,169.4 L131.3,172.2 L135.1,175.0 L139.0,177.5 L142.9,180.0 L146.7,182.4 L150.6,184.7 L154.4,186.9 L158.2,189.0 L162.1,191.0 L165.9,192.9 L169.8,194.8 L173.7,196.6 L177.5,198.4 L181.3,200.0 L185.2,201.7 L189.1,203.2 L192.9,204.7 L196.7,206.2 L200.6,207.6 L204.5,209.0 L208.3,210.3 L212.2,211.6 L216.0,212.9 L219.9,214.1 L223.7,215.3 L227.6,216.4 L231.4,217.5 L235.2,218.6 L239.1,219.6 L242.9,220.6 L246.8,221.6 L250.7,222.6 L254.5,223.5 L258.4,224.5 L262.2,225.4 L266.1,226.2 L269.9,227.1 L273.8,227.9 L277.6,228.7 L281.4,229.5 L285.3,230.3 L289.1,231.0 L293.0,231.7 L296.9,232.5 L300.7,233.2 L304.6,233.8 L308.4,234.5 L312.3,235.2 L316.1,235.8 L320.0,236.4 L323.8,237.0 L327.7,237.6 L331.5,238.2 L335.4,238.8 L339.2,239.4 L343.1,239.9 L346.9,240.5 L350.8,241.0 L354.6,241.5 L358.5,242.0 L362.3,242.5 L366.2,243.0 L370.0,243.5 L373.9,244.0 L377.7,244.4 L381.6,244.9 L385.4,245.3 L389.2,245.8 L393.1,246.2 L396.9,246.6 L400.8,247.0 L404.6,247.5 L408.5,247.9 L412.3,248.2 L416.2,248.6 L420.1,249.0 L423.9,249.4 L427.8,249.8 L431.6,250.1 L435.4,250.5 L439.3,250.8 L443.2,251.2 L447.0,251.5 L450.9,251.9 L454.7,252.2 L458.6,252.5 L462.4,252.8 L466.2,253.1 L470.1,253.4 L474.0,253.8 L477.8,254.1 L481.7,254.3 L485.5,254.6 L489.4,254.9 L493.2,255.2 L497.1,255.5 L500.9,255.8 L504.7,256.0 L508.6,256.3 L512.5,256.6 L516.3,256.8 L520.2,257.1 L524.0,257.3\" fill=\"none\" stroke=\"#9A3412\" stroke-width=\"2.8\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<circle cx=\"461.6\" cy=\"252.8\" r=\"3.8\" fill=\"#0369A1\" stroke=\"#FFF\" stroke-width=\"1.2\"/>\n<circle cx=\"211.8\" cy=\"211.5\" r=\"3.8\" fill=\"#B45309\" stroke=\"#FFF\" stroke-width=\"1.2\"/>\n<circle cx=\"87.0\" cy=\"129.0\" r=\"3.8\" fill=\"#15803D\" stroke=\"#FFF\" stroke-width=\"1.2\"/>\n<rect x=\"411.2\" y=\"231.0\" width=\"52.7\" height=\"13.0\" rx=\"3\" fill=\"#F0F9FF\" stroke=\"#0369A1\" stroke-width=\"0.8\" opacity=\"0.94\"/>\n<text x=\"437.6\" y=\"240.8\" text-anchor=\"middle\" font-size=\"7.8\" font-weight=\"800\" fill=\"#0369A1\">I=4: K=8 J</text>\n<rect x=\"216.4\" y=\"195.7\" width=\"78.9\" height=\"13.0\" rx=\"3\" fill=\"#FFFBEB\" stroke=\"#D97706\" stroke-width=\"0.8\" opacity=\"0.94\"/>\n<text x=\"255.8\" y=\"205.5\" text-anchor=\"middle\" font-size=\"7.8\" font-weight=\"800\" fill=\"#B45309\">I=2: K=16 J (2×)</text>\n<rect x=\"93.3\" y=\"113.2\" width=\"83.3\" height=\"13.0\" rx=\"3\" fill=\"#F0FDF4\" stroke=\"#15803D\" stroke-width=\"0.8\" opacity=\"0.94\"/>\n<text x=\"135.0\" y=\"123.0\" text-anchor=\"middle\" font-size=\"7.8\" font-weight=\"800\" fill=\"#15803D\">I=1: K=32 J (4×!)</text>\n<line x1=\"436.6\" y1=\"234.7\" x2=\"118.0\" y2=\"138.6\" stroke=\"#15803D\" stroke-width=\"1.8\" stroke-dasharray=\"4,3\"/>\n<polygon points=\"111.9,136.8 120.3,135.2 118.0,142.7\" fill=\"#15803D\"/>\n<text x=\"324.2\" y=\"165.1\" text-anchor=\"middle\" font-size=\"7.8\" font-weight=\"800\" fill=\"#15803D\">Puxa p/ dentro: W &gt; 0 (K↑)</text>\n<rect x=\"62.0\" y=\"336.0\" width=\"462.0\" height=\"76.0\" rx=\"9\" fill=\"#FFFBEB\" stroke=\"#D97706\" stroke-width=\"1.2\"/>\n<text x=\"293.0\" y=\"358.0\" text-anchor=\"middle\" font-size=\"9.0\" font-weight=\"800\" fill=\"#B45309\" font-family='ui-monospace,SFMono-Regular,Menlo,Consolas,monospace'>REGRA GERAL DE OURO:   K₂ / K₁  =  I₁ / I₂  =  ω₂ / ω₁</text>\n<text x=\"293.0\" y=\"378.0\" text-anchor=\"middle\" font-size=\"8.0\" font-weight=\"800\" fill=\"#15803D\">Ao PUXAR massas p/ dentro (I↓): músculos realizam +W e K SOBE!</text>\n<text x=\"293.0\" y=\"396.0\" text-anchor=\"middle\" font-size=\"8.0\" font-weight=\"800\" fill=\"#B91C1C\">Ao SOLTAR disco em embreagem (I↑): atrito interno dissipa calor e K CAI!</text>\n<rect x=\"544.0\" y=\"62.0\" width=\"196.0\" height=\"200.0\" rx=\"9\" fill=\"#F8FAFC\" stroke=\"#FED7AA\" stroke-width=\"1.35\"/>\n<text x=\"642.0\" y=\"80.0\" text-anchor=\"middle\" font-size=\"9.5\" font-weight=\"800\" fill=\"#9A3412\">TRABALHO INTERNO (EXEMPLO)</text>\n<text x=\"642.0\" y=\"96.0\" text-anchor=\"middle\" font-size=\"8.4\" font-weight=\"760\" fill=\"#0369A1\" font-family='ui-monospace,SFMono-Regular,Menlo,Consolas,monospace'>K₁ = 8,0 J  (I₁=4, ω₁=2)</text>\n<text x=\"642.0\" y=\"110.5\" text-anchor=\"middle\" font-size=\"8.4\" font-weight=\"760\" fill=\"#15803D\" font-family='ui-monospace,SFMono-Regular,Menlo,Consolas,monospace'>K₂ = 32,0 J (I₂=1, ω₂=8)</text>\n<text x=\"642.0\" y=\"125.0\" text-anchor=\"middle\" font-size=\"8.4\" font-weight=\"800\" fill=\"#9A3412\" font-family='ui-monospace,SFMono-Regular,Menlo,Consolas,monospace'>W<tspan baseline-shift=\"sub\" font-size=\"72%\">int</tspan> = ΔK = K₂ − K₁</text>\n<text x=\"642.0\" y=\"139.5\" text-anchor=\"middle\" font-size=\"8.4\" font-weight=\"800\" fill=\"#9A3412\" font-family='ui-monospace,SFMono-Regular,Menlo,Consolas,monospace'>= 32 − 8 = +24,0 J!</text>\n<text x=\"642.0\" y=\"154.0\" text-anchor=\"middle\" font-size=\"8.4\" font-weight=\"650\" fill=\"#64748B\">Energia vem dos músculos</text>\n<text x=\"642.0\" y=\"168.5\" text-anchor=\"middle\" font-size=\"8.4\" font-weight=\"650\" fill=\"#64748B\">ou do motor do atuador!</text>\n<rect x=\"544.0\" y=\"282.0\" width=\"196.0\" height=\"130.0\" rx=\"9\" fill=\"#FEF2F2\" stroke=\"#B91C1C\" stroke-width=\"1.35\"/>\n<text x=\"642.0\" y=\"300.0\" text-anchor=\"middle\" font-size=\"9.5\" font-weight=\"800\" fill=\"#B91C1C\">⚠ K ≠ CONSERVADO!</text>\n<text x=\"642.0\" y=\"316.0\" text-anchor=\"middle\" font-size=\"8.4\" font-weight=\"600\" fill=\"#1E293B\">Forças internas têm τ<tspan baseline-shift=\"sub\" font-size=\"72%\">ext</tspan> = 0</text>\n<text x=\"642.0\" y=\"330.5\" text-anchor=\"middle\" font-size=\"8.4\" font-weight=\"600\" fill=\"#1E293B\">(logo L se conserva!), MAS</text>\n<text x=\"642.0\" y=\"345.0\" text-anchor=\"middle\" font-size=\"8.4\" font-weight=\"600\" fill=\"#1E293B\">podem realizar TRABALHO</text>\n<text x=\"642.0\" y=\"359.5\" text-anchor=\"middle\" font-size=\"8.4\" font-weight=\"800\" fill=\"#B91C1C\">se houver deslocamento</text>\n<text x=\"642.0\" y=\"374.0\" text-anchor=\"middle\" font-size=\"8.4\" font-weight=\"800\" fill=\"#B91C1C\" font-family='ui-monospace,SFMono-Regular,Menlo,Consolas,monospace'>radial Δr ≠ 0!</text></svg>",
      "legendaSvg": "Curva hiperbólica K<sub>rot</sub>(I) = 32/I para L = 8 kg·m²/s: ao reduzir I de 4 para 1 kg·m², K quadruplica (8 → 32 J) exigindo +24 J de trabalho interno radial.",
      "deducao": {
        "titulo": "Dedução passo a passo: o trabalho puxando uma massa em rotação iguala ΔK",
        "condicao": "Partícula de massa m em mesa lisa presa por fio passando por furo O, puxada de r₁ até r₂.",
        "passos": [
          {
            "titulo": "Tensão radial em função de L constante",
            "eq": "$$T(r) = m\\omega^2 r = m\\left(\\frac{L}{mr^2}\\right)^2 r = \\frac{L^2}{m\\,r^3}$$",
            "explicacao": "Como a tensão é puramente central ($\\tau = 0$), $L = mr^2\\omega$ conserva-se durante todo o puxão!"
          },
          {
            "titulo": "Integral do trabalho realizado pelo operador",
            "eq": "$$W = \\int_{r_1}^{r_2} (-T)\\,dr = -\\frac{L^2}{m}\\int_{r_1}^{r_2} r^{-3}\\,dr = \\frac{L^2}{2m}\\left(\\frac{1}{r_2^2} - \\frac{1}{r_1^2}\\right)$$",
            "explicacao": "O sinal menos indica que puxamos para dentro ($dr < 0$ e $T$ para dentro): logo $W > 0$!"
          },
          {
            "titulo": "Reconhecendo I₁ = mr₁² e I₂ = mr₂²",
            "eq": "$$W = \\frac{L^2}{2I_2} - \\frac{L^2}{2I_1} = K_2 - K_1 = \\Delta K$$",
            "explicacao": "O trabalho muscular/mecânico realizado no cabo vira 100% energia cinética extra!"
          },
          {
            "titulo": "Verificação numérica no patinador (I: 4 → 1, L = 8)",
            "eq": "$$K_1 = \\frac{64}{8} = 8\\,\\text{J}, \\quad K_2 = \\frac{64}{2} = 32\\,\\text{J} \\implies W_{\\text{int}} = +24\\,\\text{J}$$",
            "explicacao": "Conservar energia não significa que $K$ é constante — significa que $\\Delta K = W$!"
          }
        ]
      },
      "exemploResolvido": {
        "enunciado": "<strong>(Massa em Mesa Lisa)</strong> Uma bola de $m = 0{,}50\\,\\text{kg}$ gira em $r_1 = 0{,}80\\,\\text{m}$ com $v_1 = 2{,}0\\,\\text{m/s}$. Puxa-se o fio por baixo até $r_2 = 0{,}40\\,\\text{m}$. Calcule: (a) $v_2$ e (b) o trabalho $W$ feito ao puxar o fio.",
        "solucao": "<ol style='margin-left:1.2rem;display:flex;flex-direction:column;gap:0.25rem;'><li><strong>Conservação de $L$:</strong> $m v_1 r_1 = m v_2 r_2 \\implies v_2 = 2{,}0 \\times \\frac{0{,}80}{0{,}40} = \\mathbf{4{,}0\\,\\text{m/s}}$ ($2\\times$!).</li><li><strong>Energias cinéticas:</strong> $K_1 = \\frac{1}{2}(0{,}5)(2^2) = 1{,}0\\,\\text{J}$; $K_2 = \\frac{1}{2}(0{,}5)(4^2) = \\mathbf{4{,}0\\,\\text{J}}$ ($4\\times$!).</li><li><strong>Trabalho realizado:</strong> $W = K_2 - K_1 = 4{,}0 - 1{,}0 = \\mathbf{+3{,}0\\,\\text{J}}$.</li></ol>",
        "verificacao": "Razão $I_1/I_2 = (0{,}8/0{,}4)^2 = 4$. Logo $K_2 = 4\\,K_1 = 4{,}0\\,\\text{J}$ e $W = 3{,}0\\,\\text{J}$ ✓."
      },
      "simbolos": [
        {
          "simbolo": "$K = L^2/2I$",
          "nome": "Energia rotacional",
          "detalhe": "J — inversamente proporcional a I"
        },
        {
          "simbolo": "$W_{\\text{int}}$",
          "nome": "Trabalho interno radial",
          "detalhe": "J — positivo quando puxa p/ dentro"
        },
        {
          "simbolo": "$I_1/I_2$",
          "nome": "Fator de amplificação",
          "detalhe": "igual a K₂/K₁ e ω₂/ω₁"
        },
        {
          "simbolo": "$\\tau = 0$",
          "nome": "Força central",
          "detalhe": "conserva L mas realiza trabalho!"
        }
      ],
      "aplicacoes": [
        {
          "titulo": "Atuadores Telescópicos e Centrífugas Variáveis",
          "texto": "Ao retrair braços rotativos de alta velocidade sob carga, o motor do atuador linear precisa vencer uma força radial imensa ($L^2/(mr^3)$) — gerando um pico de potência!",
          "metrica": "Pico de força radial escala com $1/r^3$ quando $L$ se conserva (ODS 9)."
        },
        {
          "titulo": "Formação de Tornados e Furacões",
          "texto": "À medida que o ar é sugado para o centro de baixa pressão ($r$ cai), a conservação de $L$ dispara a velocidade tangencial e a energia cinética dos ventos!",
          "metrica": "Física fundamental de vórtices atmosféricos e hidráulicos."
        }
      ],
      "historia": "O entendimento claro de que forças centrais podem conservar $L$ enquanto alteram drasticamente a energia cinética consolidou-se no século XVIII durante os estudos de <strong>Euler</strong>, <strong>d'Alembert</strong> e <strong>Lagrange</strong> sobre mecânica analítica.",
      "errosComuns": [
        {
          "titulo": "Achar que o patinador conserva K<sub>rot</sub> ao recolher os braços",
          "armadilha": "Escrever $\\frac{1}{2}I_1\\omega_1^2 = \\frac{1}{2}I_2\\omega_2^2$ (obtendo $\\omega_2 = 4$ em vez de $8\\,\\text{rad/s}$!).",
          "exemploCorreto": "Há trabalho muscular radial! Conserve sempre $L$: $I_1\\omega_1 = I_2\\omega_2 \\implies \\omega_2 = \\mathbf{8\\,\\text{rad/s}}$!",
          "comoEvitar": "Pergunte: <em>“existem torques externos?”</em> Não $\\to$ conserve $L$ (não $K$!)."
        },
        {
          "titulo": "Dizer que 'como L conserva, W = 0'",
          "armadilha": "Concluir que força radial não pode realizar trabalho porque $\\tau = 0$.",
          "exemploCorreto": "Torque nulo implica $\\Delta L = 0$; mas como há deslocamento <em>na direção da força radial</em>, $W = \\int (-T)\\,dr \\neq 0$!",
          "comoEvitar": "Separe sempre $\\tau = rF\\sin\\theta$ (exige $\\perp$) de $W = F\\,dr\\cos\\phi$ (exige $\\parallel$)."
        },
        {
          "titulo": "Achar que W<sub>int</sub> é sempre positivo quando I muda",
          "armadilha": "Se o patinador <em>abre</em> os braços ($I$ cresce), dizer que $K$ aumentou.",
          "exemploCorreto": "Quando $I$ aumenta com $L$ fixo, $K = L^2/(2I)$ <strong>diminui</strong> ($W_{\\text{int}} < 0$).",
          "comoEvitar": "Olhe o denominador: $I\\downarrow \\Rightarrow K\\uparrow$; $I\\uparrow \\Rightarrow K\\downarrow$."
        },
        {
          "titulo": "Confundir redução linear de r com redução de I",
          "armadilha": "Ao reduzir $r$ pela metade, achar que $I$ cai pela metade (e $K$ dobra).",
          "exemploCorreto": "Como $I = mr^2$, cortar $r$ pela metade divide $I$ por <strong>4</strong> e <em>quadruplica</em> $K$!",
          "comoEvitar": "Sempre eleve a razão de raios ao quadrado."
        }
      ]
    }
  ],
  "paraIrAlem": {
    "titulo": "Para ir Além — Precessão Giroscópica & Rodas de Reação Espaciais",
    "subtitulo": "Por que um pião não cai de lado — e como o Telescópio Hubble aponta para estrelas sem gastar combustível.",
    "ondeQuebra": {
      "resumo": "No caso escalar ($L = I\\omega$), um torque paralelo ao eixo apenas acelera ou freia o giro. Quando o torque é <strong>perpendicular</strong> ao momento angular $\\vec{L}$, ele muda a <em>direção</em> de $\\vec{L}$ — nascendo a <strong>precessão giroscópica</strong>:",
      "eq": "$$\\vec{\\tau} = \\frac{d\\vec{L}}{dt} = \\vec{\\Omega}_p \\times \\vec{L} \\implies \\Omega_p \\approx \\frac{\\tau}{I\\omega}$$",
      "pontos": [
        "<strong>Regra contra-intuitiva:</strong> empurrar o eixo de um giroscópio rápido para a frente faz o eixo virar <em>de lado</em> (perpendicular ao torque aplicado!).",
        "<strong>Satélites e telescópios espaciais:</strong> usam <em>rodas de reação</em> (reaction wheels) — para girar a nave para a direita, basta acelerar uma roda interna para a esquerda ($\\Delta L_{\\text{total}} = 0$!).",
        "<strong>Dessaturação:</strong> ao absorver torques externos pequenos (vento solar), a roda chega perto do limite de RPM e precisa ser descarregada com propulsores ou magnetorquers."
      ]
    },
    "conexoes": [
      {
        "disciplina": "Astrodinâmica & Controle de Atitude",
        "texto": "Rodas de reação, CMGs (Control Moment Gyroscopes) na Estação Espacial e pontaria de alta precisão."
      },
      {
        "disciplina": "Dinâmica de Motocicletas & Bicicletas",
        "texto": "Contra-esterço (counter-steering) e efeito giroscópico somado à geometria de cáster/trail."
      },
      {
        "disciplina": "Mecânica Quântica",
        "texto": "Precessão de Larmor de spins nucleares — princípio físico da ressonância magnética médica (RM)!"
      }
    ],
    "desafio": {
      "titulo": "Como girar um satélite em órbita sem nenhuma gota de propelente?",
      "enunciado": "Um satélite de $500\\,\\mathrm{kg}$ ($I_{\\text{sat}} = 200\\,\\mathrm{kg\\cdot m^2}$) carrega uma roda de reação de $I_r = 0{,}2\\,\\mathrm{kg\\cdot m^2}$ no seu centro. Para apontar o satélite $90^\\circ$ para o lado, o computador gira a roda até $3000\\,\\mathrm{RPM}$ e depois a freia. <strong>Em que sentido o satélite gira</strong> — e qual ordem de grandeza da velocidade angular do satélite enquanto a roda está em $3000\\,\\mathrm{RPM}$?",
      "criterios": [
        "Aplicar conservação do momento angular total ($I_{\\text{sat}}\\omega_{\\text{sat}} + I_r\\omega_r = 0$) no sentido <em>oposto</em> ao da roda.",
        "Converter $3000\\,\\mathrm{RPM} \\approx 314\\,\\mathrm{rad/s}$ e achar $|\\omega_{\\text{sat}}| \\approx 0{,}314\\,\\mathrm{rad/s}$ (~$18^\\circ/\\mathrm{s}$, portanto ~5 s para girar $90^\\circ$!).",
        "Lembrar de incluir a fase de <em>frenagem</em> da roda para parar o satélite exatamente no ângulo desejado."
      ],
      "promptGuru": "Estou no desafio aberto 'Para ir Além' de Momento Angular (M10 - CDIN): usar uma roda de reação (I_r = 0,2 kg·m² a 3000 RPM) para apontar um satélite (I_sat = 200 kg·m²) em 90°. Me guie com perguntas socráticas!"
    },
    "leiturasEProjetos": [
      {
        "tipo": "Leitura",
        "titulo": "Feynman Lectures Vol. 1 — Cap. 20 (Rotação no Espaço)",
        "texto": "Explicação inesquecível de precessão, nutação e estabilização giroscópica."
      },
      {
        "tipo": "Leitura",
        "titulo": "Hibbeler — Cap. 19.3 e 21.6",
        "texto": "Conservação de momento angular e movimento giroscópico estacionário."
      },
      {
        "tipo": "Projeto",
        "titulo": "Cadeira giratória + halteres (Phyphox)",
        "texto": "Filme/grave $\\omega(t)$ abrindo e fechando os braços numa cadeira giratória e confira se $I\\omega$ se mantém aproximadamente constante apesar do atrito."
      }
    ]
  },
  "referencias": [
    {
      "autor": "AWANO, C. M.",
      "obra": "Dinâmica Aplicada à Engenharia. FHO/CEMAD, 2019.",
      "onde": "Capítulo 6.1–6.2 — Momento Angular e Conservação."
    },
    {
      "autor": "HIBBELER, R. C.",
      "obra": "Dinâmica: Mecânica para Engenharia. 14ª ed., Pearson, 2017.",
      "onde": "Seções 15.5–15.7 e 19.3 — Momento Angular e Conservação."
    },
    {
      "autor": "BEER, F. P.; JOHNSTON, E. R. et al.",
      "obra": "Mecânica Vetorial para Engenheiros: Dinâmica. 11ª ed., McGraw-Hill, 2019.",
      "onde": "Seções 12.7 e 17.8–17.10 — Conservação da Quantidade de Movimento Angular."
    }
  ]
};
})();
