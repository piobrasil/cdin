/* =========================================================================
   CDIN — Saiba Mais Completo & Ilustrado das 37 Bancadas Virtuais (M0–M11)
   Injetado no toggle expansível ao final do modal "ⓘ Sobre" de cada lab.
   Contém, para CADA uma das 37 bancadas:
     • equacoes     — Banner com o modelo matemático central (KaTeX)
     • svg          — Esquema técnico vetorial SVG exclusivo (claro/escuro)
     • svgLegenda   — Legenda técnica conectando o diagrama ao canvas real
     • teoria       — Dedução passo a passo e significado físico dos termos
     • simulacao    — Minúcias numéricas, escalas, hipóteses e idealizações
     • exemplo      — Cálculo numérico resolvido (valores padrão do lab!)
     • armadilhas   — Erros clássicos de Engenharia e como evitá-los
     • experimentos — Roteiro de 3 experimentos guiados na bancada
     • aplicacoes   — Aplicações reais em Engenharia
   Nota: a tabela de Controles, KPIs, Perfis e Ferramentas é gerada ao vivo
   em assets/js/cdin-lab-extras.js diretamente do DOM real da bancada.
   ========================================================================= */
(function () {
  'use strict';

  /* ----- Primitivas SVG compactas (100% compatíveis com modo claro/escuro) ----- */
  var C = {
    ink: 'var(--sm-ink,#0F172A)',
    sec: 'var(--sm-sec,#475569)',
    grid: 'var(--sm-grid,#CBD5E1)',
    card: 'var(--sm-card,#FFFFFF)',
    pri: 'var(--sm-pri,#9A3412)',
    acc: 'var(--sm-acc,#D97706)',
    ok: 'var(--sm-ok,#059669)',
    bad: 'var(--sm-bad,#DC2626)',
    blu: 'var(--sm-blu,#2563EB)'
  };
  var FNT = 'ui-sans-serif,-apple-system,Segoe UI,sans-serif';
  var MONO = 'ui-monospace,SFMono-Regular,Menlo,monospace';

  function S(w, h, inner, alt) {
    return '<svg viewBox="0 0 ' + w + ' ' + h + '" role="img" aria-label="' + (alt || 'Esquema técnico') + '" xmlns="http://www.w3.org/2000/svg">' + inner + '</svg>';
  }
  function ln(x1, y1, x2, y2, col, sw, dsh) {
    return '<line x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '" stroke="' + (col || C.ink) + '" stroke-width="' + (sw || 1.8) + '"' + (dsh ? ' stroke-dasharray="' + dsh + '"' : '') + ' stroke-linecap="round"/>';
  }
  function arr(x1, y1, x2, y2, col, sw, lbl, lx, ly, anc) {
    col = col || C.pri; sw = sw || 2.2;
    var dx = x2 - x1, dy = y2 - y1, L = Math.hypot(dx, dy) || 1;
    var ux = dx / L, uy = dy / L, hs = Math.min(8, Math.max(5.5, sw * 3.1));
    var px = x2 - ux * hs, py = y2 - uy * hs, wx = -uy * (hs * 0.48), wy = ux * (hs * 0.48);
    var out = '<line x1="' + x1 + '" y1="' + y1 + '" x2="' + (x2 - ux * hs * 0.7).toFixed(1) + '" y2="' + (y2 - uy * hs * 0.7).toFixed(1) + '" stroke="' + col + '" stroke-width="' + sw + '" stroke-linecap="round"/>' +
      '<polygon points="' + x2 + ',' + y2 + ' ' + (px + wx).toFixed(1) + ',' + (py + wy).toFixed(1) + ' ' + (px - wx).toFixed(1) + ',' + (py - wy).toFixed(1) + '" fill="' + col + '"/>';
    if (lbl) out += txt(lx != null ? lx : x2, ly != null ? ly : y2 - 6, lbl, col, 10.5, anc || 'middle', 700, MONO);
    return out;
  }
  function fmtSvgSub(s) {
    var str = String(s == null ? '' : s);
    if (str.indexOf('_') === -1) return str;
    var re = /([A-Za-zΑ-Ωα-ωΔθμσωρλτΦη]+)_([A-Za-z0-9áéíóúâêôãõçÁÉÍÓÚÂÊÔÃÕÇτ⊥∥]+)/g;
    var out = '', pos = 0, needUp = false, m;
    while ((m = re.exec(str)) !== null) {
      var prefix = str.slice(pos, m.index);
      var base = m[1], sub = m[2];
      if (needUp) {
        out += '<tspan dy="-2.4">' + prefix + base + '</tspan>';
        needUp = false;
      } else {
        out += prefix + base;
      }
      out += '<tspan dy="2.4" font-size="74%">' + sub + '</tspan>';
      needUp = true;
      pos = re.lastIndex;
    }
    var tail = str.slice(pos);
    if (tail) out += needUp ? ('<tspan dy="-2.4">' + tail + '</tspan>') : tail;
    return out;
  }
  function txt(x, y, s, col, sz, anc, wt, fnt) {
    return '<text x="' + x + '" y="' + y + '" fill="' + (col || C.ink) + '" font-size="' + (sz || 10.5) + '" text-anchor="' + (anc || 'middle') + '" font-weight="' + (wt || 600) + '" font-family="' + (fnt || FNT) + '">' + fmtSvgSub(s) + '</text>';
  }
  function rect(x, y, w, h, fill, stroke, sw, rx) {
    return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (rx || 4) + '" fill="' + (fill || 'none') + '" stroke="' + (stroke || 'none') + '" stroke-width="' + (sw || 1.5) + '"/>';
  }
  function circ(cx, cy, r, fill, stroke, sw, dsh) {
    return '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="' + (fill || 'none') + '" stroke="' + (stroke || C.ink) + '" stroke-width="' + (sw || 1.8) + '"' + (dsh ? ' stroke-dasharray="' + dsh + '"' : '') + '/>';
  }
  function path(d, fill, stroke, sw, dsh) {
    return '<path d="' + d + '" fill="' + (fill || 'none') + '" stroke="' + (stroke || C.ink) + '" stroke-width="' + (sw || 2) + '"' + (dsh ? ' stroke-dasharray="' + dsh + '"' : '') + ' stroke-linejoin="round" stroke-linecap="round"/>';
  }
  function dim(x1, y1, x2, y2, lbl, col, offY) {
    col = col || C.sec;
    var mx = (x1 + x2) / 2, my = (y1 + y2) / 2 + (offY != null ? offY : -5);
    return arr(mx, (y1 + y2) / 2, x1, y1, col, 1.2) + arr(mx, (y1 + y2) / 2, x2, y2, col, 1.2) +
      ln(x1, y1 - 4, x1, y1 + 4, col, 1.1) + ln(x2, y2 - 4, x2, y2 + 4, col, 1.1) +
      txt(mx, my, lbl, col, 9.5, 'middle', 700, MONO);
  }
  function hatchV(x, y, w, h) {
    var s = rect(x, y, w, h, 'rgba(148,163,184,0.22)', C.sec, 1.4, 0);
    for (var i = 0; i < h; i += 9) s += ln(x, y + i, x + w, y + Math.min(h, i + 7), C.sec, 1);
    return s;
  }
  function hatchH(x, y, w, h) {
    var s = rect(x, y, w, h, 'rgba(148,163,184,0.20)', C.sec, 1.4, 0);
    for (var i = 0; i < w; i += 10) s += ln(x + i, y + h, Math.min(x + w, x + i + 8), y, C.sec, 1);
    return s;
  }

  function sm(o) { return o; }

  window.CDIN_BANCADAS_SM = {
    /* ==================== M0 — REVISÃO DE CINEMÁTICA & DCL ==================== */
    m0: {
      frenagem: sm({
        equacoes: '$\\Delta s_r = v_0\\,t_r \\qquad \\Delta s_f = \\dfrac{v_0^2}{2|a|} \\qquad \\Delta s_{\\text{total}} = v_0 t_r + \\dfrac{v_0^2}{2|a|} \\qquad a_{\\text{nec}} = \\dfrac{v_0^2}{2(d - \\Delta s_r)}$',
        svg: S(580, 175,
          rect(16, 18, 286, 138, C.card, C.grid, 1, 8) +
          arr(34, 130, 290, 130, C.sec, 1.4, 't (s)', 282, 145, 'end') +
          arr(44, 140, 44, 30, C.sec, 1.4, 'v(t)', 56, 36, 'start') +
          rect(44, 58, 76, 72, 'rgba(217,119,6,0.18)', C.acc, 1.5, 0) +
          path('M120,58 L258,130 L120,130 Z', 'rgba(154,52,18,0.18)', C.pri, 1.5) +
          ln(44, 58, 120, 58, C.acc, 2.8) + ln(120, 58, 258, 130, C.pri, 2.8) +
          ln(120, 58, 120, 130, C.sec, 1.2, '4,3') +
          txt(38, 62, 'v₀', C.ink, 10, 'end', 700, MONO) +
          txt(82, 96, 'Δs_r', C.acc, 10.5, 'middle', 800, MONO) +
          txt(82, 109, '(MRU)', C.acc, 8.5) +
          txt(166, 106, 'Δs_f', C.pri, 10.5, 'middle', 800, MONO) +
          txt(166, 119, '(MRUV)', C.pri, 8.5) +
          txt(120, 144, 't_r', C.acc, 9.5, 'middle', 700, MONO) +
          txt(258, 144, 't_r+t_f', C.pri, 9.5, 'middle', 700, MONO) +
          txt(159, 32, 'Área sob v(t) = Deslocamento', C.ink, 10, 'middle', 800) +
          // Pista à direita
          rect(318, 18, 246, 138, C.card, C.grid, 1, 8) +
          txt(441, 34, 'Esquema na Pista Horizontal', C.ink, 10, 'middle', 800) +
          rect(334, 96, 214, 18, 'rgba(100,116,139,0.22)', C.sec, 1.2, 3) +
          rect(342, 82, 36, 16, C.acc, C.ink, 1.1, 4) +
          txt(360, 93, 'v₀', '#FFF', 9, 'middle', 800, MONO) +
          arr(380, 90, 412, 90, C.acc, 2) +
          ln(418, 70, 418, 120, C.acc, 1.5, '3,3') +
          txt(418, 64, 'Freia!', C.acc, 8.5, 'middle', 700) +
          rect(522, 56, 8, 58, C.bad, C.ink, 1, 2) +
          circ(526, 62, 5, C.bad, '#FFF', 0.8) +
          txt(526, 128, 'd', C.bad, 9.5, 'middle', 800, MONO) +
          dim(342, 126, 418, 126, 'v₀·t_r', C.acc, 13) +
          dim(418, 126, 514, 126, 'v₀²/(2|a|)', C.pri, 13) +
          arr(492, 82, 460, 82, C.pri, 2, 'a < 0', 476, 75),
          'Diagrama v(t) e pista de frenagem em dois estágios'
        ),
        svgLegenda: 'Esquerda: decomposição geométrica da área sob $v(t)$ em retângulo de reação (MRU) e triângulo de frenagem (MRUV). Direita: mesma divisão projetada na pista até o semáforo fixo em $d$.',
        teoria: [
          '<strong>Fase 1 — Percepção e reação ($0 \\le t \\le t_r$):</strong> enquanto o condutor percebe o perigo e aciona o pedal, a velocidade permanece constante em $v_0$ ($a = 0$). Logo $\\Delta s_r = v_0\\,t_r$.',
          '<strong>Fase 2 — Frenagem efetiva ($t_r < t \\le t_r + t_f$):</strong> com desaceleração constante $a < 0$, $v(t) = v_0 - |a|(t-t_r)$. A parada ($v=0$) leva $t_f = v_0/|a|$.',
          '<strong>Equação de Torricelli:</strong> eliminando o tempo entre $v$ e $\\Delta s_f$, obtemos $0 = v_0^2 - 2|a|\\Delta s_f \\implies \\Delta s_f = v_0^2/(2|a|)$. Note a <em>dependência quadrática</em>: dobrar $v_0$ <strong>quadruplica</strong> a distância de frenagem!',
          '<strong>Desaceleração mínima necessária:</strong> impondo $\\Delta s_r + \\Delta s_f = d$, resulta $a_{\\text{nec}} = v_0^2/[2(d - \\Delta s_r)]$. Se $\\Delta s_r \\ge d$, não há frenagem possível (colisão inevitável!).'
        ],
        simulacao: [
          'A animação integra $s(t)$ e $v(t)$ exatamente em SI ($v_0 = v_{\\text{km/h}}/3{,}6$), com marcas de pneu surgindo no instante $t > t_r$ e luz de freio acesa durante toda a Fase 2.',
          '<strong>Hipóteses adotadas:</strong> piso horizontal plano, coeficiente de atrito constante durante toda a frenagem, ausência de arrasto aerodinâmico e transição instantânea (degrau ideal) de $a=0$ para $a=-|a|$ em $t=t_r$.',
          '<strong>Critério de segurança na pista:</strong> semáforo verde quando $\\Delta s_{\\text{total}} \\le d$; vermelho quando ultrapassa $d$.'
        ],
        exemplo: [
          'Dados padrão da bancada: $v_0 = 96\\,\\text{km/h} = 26{,}67\\,\\text{m/s}$, $|a| = 2{,}37\\,\\text{m/s}^2$, $t_r = 0{,}80\\,\\text{s}$ e $d = 150\\,\\text{m}$.',
          'Distância de reação: $\\Delta s_r = 26{,}67 \\times 0{,}80 = \\mathbf{21{,}33\\,\\text{m}}$.',
          'Distância de frenagem: $\\Delta s_f = 26{,}67^2 / (2 \\times 2{,}37) = 711{,}11 / 4{,}74 = \\mathbf{150{,}02\\,\\text{m}}$.',
          'Total: $\\Delta s_{\\text{total}} = 21{,}33 + 150{,}02 = \\mathbf{171{,}36\\,\\text{m}}$ (ultrapassa o semáforo em $21{,}4\\,\\text{m}$!).',
          'Desaceleração necessária para parar em $150\\,\\text{m}$: $a_{\\text{nec}} = 26{,}67^2 / [2(150 - 21{,}33)] = \\mathbf{2{,}76\\,\\text{m/s}^2}$.'
        ],
        armadilhas: [
          'Esquecer de converter $\\text{km/h} \\div 3{,}6 \\to \\text{m/s}$ antes de elevar $v_0$ ao quadrado.',
          'Aplicar Torricelli em $d = 150\\,\\text{m}$ diretamente sem descontar $\\Delta s_r = 21{,}3\\,\\text{m}$.',
          'Ignorar limites físicos de aderência: conforto urbano $\\approx 2{,}5\\text{–}3{,}0\\,\\text{m/s}^2$; pneu seco com ABS $\\approx 7\\text{–}9\\,\\text{m/s}^2$; pista molhada $\\approx 4\\text{–}5\\,\\text{m/s}^2$.'
        ],
        experimentos: [
          'Mantendo $v_0 = 96\\,\\text{km/h}$ e $t_r = 0{,}8\\,\\text{s}$, ajuste $|a|$ até o semáforo ficar verde exatamente no limite ($\\approx 2{,}76\\,\\text{m/s}^2$).',
          'Dobre $t_r$ para $1{,}60\\,\\text{s}$ (condutor distraído ao celular!) e compare quanto dispara $a_{\\text{nec}}$.',
          'Reduza $v_0$ de $120\\,\\text{km/h}$ para $60\\,\\text{km/h}$ e confirme que $\\Delta s_f$ cai por um fator exatamente igual a $4\\times$.'
        ],
        aplicacoes: [
          'Projeto de tempo de sinal amarelo em cruzamentos urbanos e sinalização de rodovias (normas DNIT / AASHTO).',
          'Calibração de sistemas ADAS/AEB (frenagem autônoma de emergência) e controle de distância em ACC (piloto automático adaptativo).'
        ]
      }),

      agv: sm({
        equacoes: '$s_A(t)=\\begin{cases}\\frac{1}{2}a_A t^2, & t\\le t_1\\\\ s_1+v_{A,\\max}(t-t_1), & t>t_1\\end{cases} \\qquad s_B(t)=D-v_B t \\qquad s_A(t_e)=s_B(t_e)$',
        svg: S(580, 175,
          rect(16, 18, 286, 138, C.card, C.grid, 1, 8) +
          arr(38, 134, 288, 134, C.sec, 1.4, 't (s)', 282, 149, 'end') +
          arr(44, 140, 44, 30, C.sec, 1.4, 's (m)', 52, 36, 'start') +
          path('M44,134 Q78,130 112,96 L270,38', 'none', C.pri, 2.5) +
          ln(44, 42, 270, 122, C.acc, 2.3, '6,4') +
          ln(112, 34, 112, 134, C.blu, 1.4, '4,3') +
          txt(112, 147, 't₁', C.blu, 9.5, 'middle', 800, MONO) +
          circ(198, 96, 5, C.ok, '#FFF', 1.2) +
          ln(198, 96, 198, 134, C.ok, 1.2, '3,3') +
          txt(198, 147, 't_e', C.ok, 9.5, 'middle', 800, MONO) +
          txt(222, 52, 's_A(t)', C.pri, 9.5, 'start', 800, MONO) +
          txt(78, 60, 's_B(t)', C.acc, 9.5, 'start', 800, MONO) +
          txt(162, 31, 'Encontro C¹ (MRUV → MRU)', C.ink, 10, 'middle', 800) +
          rect(318, 18, 246, 138, C.card, C.grid, 1, 8) +
          txt(441, 34, 'Corredor Logístico (D = 2500 m)', C.ink, 10, 'middle', 800) +
          rect(334, 72, 214, 42, 'rgba(100,116,139,0.16)', C.sec, 1.2, 4) +
          rect(344, 77, 30, 14, C.pri, '#FFF', 0.8, 3) + txt(359, 87, 'A', '#FFF', 8.5, 'middle', 800) +
          arr(376, 84, 412, 84, C.pri, 2) +
          rect(506, 95, 30, 14, C.acc, '#FFF', 0.8, 3) + txt(521, 105, 'B', '#FFF', 8.5, 'middle', 800) +
          arr(504, 102, 468, 102, C.acc, 2) +
          ln(466, 62, 466, 126, C.ok, 1.5, '4,3') +
          txt(466, 56, 'Encontro', C.ok, 8.5, 'middle', 800) +
          dim(374, 128, 506, 128, 'Δ(t) = s_B − s_A', C.blu, 14),
          'Gráfico s(t) e corredor de encontro de AGVs'
        ),
        svgLegenda: 'A curva cobre $s_A(t)$ liga a parábola (MRUV) à reta (MRU) em $t_1$ com inclinação contínua ($C^1$). O cruzamento com $s_B(t)$ determina o instante e a posição exata de encontro.',
        teoria: [
          '<strong>Tempo e posição de transição:</strong> o AGV A acelera do repouso até $v_{A,\\max}$ em $t_1 = v_{A,\\max}/a_A$, percorrendo $s_1 = \\frac{1}{2}a_A t_1^2$.',
          '<strong>Diagnóstico do regime de encontro:</strong> comparando $s_1$ com $s_B(t_1) = D - v_B t_1$, sabe-se se o encontro ocorre <em>antes</em> de $t_1$ (ainda em MRUV) ou <em>depois</em> de $t_1$ (já em cruzeiro).',
          '<strong>Caso MRUV ($s_1 \\ge D - v_B t_1$):</strong> $\\frac{1}{2}a_A t_e^2 + v_B t_e - D = 0 \\implies t_e = \\frac{-v_B + \\sqrt{v_B^2 + 2a_A D}}{a_A}$.',
          '<strong>Caso MRU ($s_1 < D - v_B t_1$):</strong> $s_1 + v_{A,\\max}(t_e - t_1) = D - v_B t_e \\implies t_e = t_1 + \\frac{D - s_1 - v_B t_1}{v_{A,\\max} + v_B}$.'
        ],
        simulacao: [
          'As posições de A e B são avaliadas pelas equações analíticas exatas por partes, com 120 amostras no gráfico $s(t)$ e linha vertical azul marcando $t_1$.',
          'A cota dinâmica azul entre os veículos mostra a separação $\\Delta(t) = s_B(t) - s_A(t)$ diminuindo até zero no ponto de encontro.',
          '<strong>Hipótese:</strong> veículos puntiformes na linha de centro do corredor (comprimento físico dos AGVs desprezado para cálculo do encontro).'
        ],
        exemplo: [
          'Padrão: $a_A = 2{,}5\\,\\text{m/s}^2$, $v_{A,\\max} = 32\\,\\text{m/s}$, $v_B = 18\\,\\text{m/s}$ e $D = 2500\\,\\text{m}$.',
          'Transição: $t_1 = 32 / 2{,}5 = \\mathbf{12{,}8\\,\\text{s}}$ e $s_1 = \\frac{1}{2}(2{,}5)(12{,}8)^2 = \\mathbf{204{,}8\\,\\text{m}}$.',
          'Em $t_1$, B está em $s_B(12{,}8) = 2500 - 18(12{,}8) = 2269{,}6\\,\\text{m} > 204{,}8\\,\\text{m}$ ⇒ encontro ocorre em <strong>MRU</strong>.',
          'Tempo restante: $(2269{,}6 - 204{,}8)/(32 + 18) = 2064{,}8/50 = 41{,}30\\,\\text{s}$ ⇒ $t_e = 12{,}8 + 41{,}30 = \\mathbf{54{,}10\\,\\text{s}}$.',
          'Posição de encontro: $s_e = 2500 - 18(54{,}10) = \\mathbf{1526{,}2\\,\\text{m}}$.'
        ],
        armadilhas: [
          'Somar $v_{A,\\max} + v_B$ desde $t=0$ ignorando o período inicial de aceleração de A.',
          'Usar a equação quadrática sem verificar se $t_e \\le t_1$ (geraria solução com $v_A > v_{A,\\max}$ impossível).',
          'Esquecer o sinal negativo na velocidade de B (ele se aproxima de $s=0$, logo $ds_B/dt = -v_B$).'
        ],
        experimentos: [
          'Reduza $a_A$ para $0{,}5\\,\\text{m/s}^2$ e eleve $v_{A,\\max}$ para $45\\,\\text{m/s}$: observe o regime mudar para <strong>Encontro em MRUV</strong>.',
          'Igualando $v_B$ ao valor mínimo e $v_{A,\\max}$ ao máximo, verifique quão rápido cai $t_e$ em comparação ao caso simétrico.',
          'Use o modo <strong>Desafio</strong> para praticar a identificação prévia do regime antes de resolver a equação.'
        ],
        aplicacoes: [
          'Coordenação de frotas de robôs AGV/AMR em armazéns automatizados (prevenção de colisão em corredores de mão única/dupla).',
          'Sinalização ferroviária de encontro e planejamento de interceptação/rendezvous em sistemas autônomos.'
        ]
      }),

      dcl: sm({
        equacoes: '$P_x = mg\\sin\\theta \\qquad N = P_y = mg\\cos\\theta \\qquad f_{e,\\max} = \\mu N \\qquad a = \\max\\!\\big(0,\\; g(\\sin\\theta - \\mu\\cos\\theta)\\big)$',
        svg: S(580, 175,
          rect(16, 18, 300, 138, C.card, C.grid, 1, 8) +
          path('M48,140 L276,140 L276,42 Z', 'rgba(148,163,184,0.18)', C.sec, 1.6) +
          path('M96,140 A48,48 0 0,0 88,123', 'none', C.blu, 1.5) +
          txt(106, 133, 'θ', C.blu, 10.5, 'start', 800, MONO) +
          // Bloco rotacionado na rampa
          '<g transform="translate(174,86) rotate(-23.2)">' +
            rect(-22, -26, 44, 26, 'rgba(154,52,18,0.85)', C.ink, 1.4, 4) +
            txt(0, -10, 'm', '#FFF', 10.5, 'middle', 800) +
            arr(0, -13, 0, -60, C.blu, 2.2, 'N', 10, -56, 'start') +
            arr(0, -13, 46, -13, C.bad, 2.2, 'f_at', 48, -22, 'middle') +
          '</g>' +
          // Peso vertical e componentes no referencial inclinado
          arr(169, 74, 169, 132, C.pri, 2.4, 'P=mg', 180, 130, 'start') +
          ln(169, 132, 146, 122, C.sec, 1.1, '3,2') +
          ln(169, 132, 192, 84, C.sec, 1.1, '3,2') +
          arr(169, 74, 146, 122, C.ok, 2, 'P_y', 132, 114, 'end') +
          arr(169, 74, 122, 54, C.acc, 2.2, 'P_x', 112, 50, 'end') +
          // Painel equilíbrio à direita
          rect(332, 18, 232, 138, C.card, C.grid, 1, 8) +
          txt(448, 36, 'Limiar de Deslizamento', C.ink, 10, 'middle', 800) +
          txt(348, 60, 'P_x = mg sen θ', C.acc, 9.5, 'start', 700, MONO) +
          rect(348, 66, 196, 14, 'rgba(148,163,184,0.2)', C.grid, 1, 3) +
          rect(348, 66, 148, 14, C.acc, 'none', 0, 3) +
          txt(348, 100, 'f_máx = μ mg cos θ', C.bad, 9.5, 'start', 700, MONO) +
          rect(348, 106, 196, 14, 'rgba(148,163,184,0.2)', C.grid, 1, 3) +
          rect(348, 106, 98, 14, C.bad, 'none', 0, 3) +
          txt(448, 140, 'θ_lim = arctan(μ)', C.pri, 10.5, 'middle', 800, MONO),
          'Diagrama de corpo livre no plano inclinado com eixos rotacionados'
        ),
        svgLegenda: 'Todos os vetores são projetados nos eixos $(x,y)$ solidários à rampa: $P_y$ equilibra $N$ e $P_x$ disputa diretamente com o atrito $f_{\\text{at}}$ para definir repouso ou aceleração.',
        teoria: [
          '<strong>Escolha do referencial:</strong> alinhar $+x$ descendo a rampa e $+y$ perpendicular à superfície anula $a_y$, simplificando imediatamente o problema para duas equações escalares.',
          '<strong>Equilíbrio normal ($y$):</strong> $\\sum F_y = 0 \\implies N - mg\\cos\\theta = 0 \\implies N = mg\\cos\\theta$ (sempre menor que $mg$ para $\\theta > 0$).',
          '<strong>Critério de iminência:</strong> o bloco permanece em repouso enquanto $P_x \\le \\mu N$, caso em que o atrito vale exatamente $f_{\\text{at}} = P_x$ (força passiva). No limiar, $\\tan\\theta_{\\lim} = \\mu$.',
          '<strong>Dinâmica ($P_x > \\mu N$):</strong> $mg\\sin\\theta - \\mu mg\\cos\\theta = ma \\implies a = g(\\sin\\theta - \\mu\\cos\\theta)$ — <em>independente da massa $m$!</em>'
        ],
        simulacao: [
          'Vetores desenhados na mesma escala proporcional a $P = mg$ ($g = 9{,}81\\,\\text{m/s}^2$), garantindo fidelidade geométrica imediata ao inclinar a rampa.',
          'O botão <strong>▶ Deslizar</strong> integra a posição real $s(t) = \\frac{1}{2}at^2$ ao longo da rampa; se $P_x \\le \\mu N$, o bloco fica travado.',
          '<strong>Idealização:</strong> adota-se um único coeficiente $\\mu$ (sem distinguir $\\mu_e > \\mu_c$ na partida), evitando salto descontínuo no início do deslizamento.'
        ],
        exemplo: [
          'Padrão: $m = 10\\,\\text{kg}$, $\\theta = 30^\\circ$, $\\mu = 0{,}20$.',
          'Peso: $P = 10 \\times 9{,}81 = 98{,}1\\,\\text{N}$. Componentes: $P_x = 98{,}1\\sin 30^\\circ = \\mathbf{49{,}05\\,\\text{N}}$ e $N = P_y = 98{,}1\\cos 30^\\circ = \\mathbf{84{,}96\\,\\text{N}}$.',
          'Atrito máximo: $f_{\\text{máx}} = 0{,}20 \\times 84{,}96 = \\mathbf{16{,}99\\,\\text{N}} < P_x$ ⇒ desliza!',
          'Aceleração: $a = (49{,}05 - 16{,}99)/10 = \\mathbf{3{,}21\\,\\text{m/s}^2}$. Ângulo crítico: $\\theta_{\\lim} = \\arctan(0{,}20) = \\mathbf{11{,}3^\\circ}$.'
        ],
        armadilhas: [
          'Escrever $N = mg$ no plano inclinado (erro grave quando $\\theta > 0$).',
          'Aplicar $f_{\\text{at}} = \\mu N$ mesmo com o bloco em repouso sob $P_x < \\mu N$ (isso geraria uma força fantasma subindo a rampa!).',
          'Esquecer que dobrar a massa dobra $P_x$, $N$ e $f_{\\text{at}}$ na mesma razão, deixando $a$ inalterada.'
        ],
        experimentos: [
          'Fixe $\\mu = 0{,}50$ ($\\theta_{\\lim} \\approx 26{,}6^\\circ$); teste $25^\\circ$ e $28^\\circ$ clicando em <strong>▶ Deslizar</strong>.',
          'Em $\\theta = 30^\\circ$ e $\\mu = 0{,}20$, varie a massa $m$ de $5$ a $25\\,\\text{kg}$ e confirme que $a$ permanece fixa em $3{,}21\\,\\text{m/s}^2$.',
          'Zere $\\mu = 0$ e confira $a = g\\sin 30^\\circ = 4{,}91\\,\\text{m/s}^2$.'
        ],
        aplicacoes: [
          'Dimensionamento de rampas industriais, esteiras inclinadas e calhas de gravidade para escoamento de peças.',
          'Análise de segurança de estacionamento em ladeiras e cálculo do ângulo de talude/repouso de grãos e solos.'
        ]
      })
    },

    /* ==================== M1 — CINEMÁTICA COM CÁLCULO ==================== */
    m1: {
      deriv: sm({
        equacoes: '$s(t)=c_3 t^3 + c_2 t^2 + c_1 t \\qquad v(t)=\\dfrac{ds}{dt}=3c_3 t^2 + 2c_2 t + c_1 \\qquad a(t)=\\dfrac{dv}{dt}=6c_3 t + 2c_2$',
        svg: S(580, 175,
          rect(16, 18, 172, 138, C.card, C.grid, 1, 8) +
          txt(102, 34, 's(t) — Posição', C.pri, 10, 'middle', 800) +
          ln(32, 126, 174, 126, C.sec, 1.2) + ln(38, 138, 38, 42, C.sec, 1.2) +
          path('M38,124 Q60,82 80,82 T124,116 Q152,126 170,50', 'none', C.pri, 2.3) +
          ln(76, 44, 76, 136, C.bad, 1.1, '3,3') + ln(130, 44, 130, 136, C.bad, 1.1, '3,3') +
          circ(76, 83, 4, C.bad, '#FFF', 1) + circ(130, 118, 4, C.bad, '#FFF', 1) +
          txt(102, 148, 'Extremos: v = 0', C.bad, 8.8, 'middle', 700) +
          arr(190, 88, 203, 88, C.sec, 1.8, 'd/dt', 196, 78) +
          rect(204, 18, 172, 138, C.card, C.grid, 1, 8) +
          txt(290, 34, 'v(t) = ds/dt', C.acc, 10, 'middle', 800) +
          ln(220, 96, 362, 96, C.sec, 1.2) + ln(226, 138, 226, 42, C.sec, 1.2) +
          path('M226,64 Q290,146 356,48', 'none', C.acc, 2.3) +
          ln(264, 44, 264, 136, C.bad, 1.1, '3,3') + ln(318, 44, 318, 136, C.bad, 1.1, '3,3') +
          circ(264, 96, 4, C.bad, '#FFF', 1) + circ(318, 96, 4, C.bad, '#FFF', 1) +
          txt(290, 148, 'Raízes: v(t) = 0', C.bad, 8.8, 'middle', 700) +
          arr(378, 88, 391, 88, C.sec, 1.8, 'd/dt', 384, 78) +
          rect(392, 18, 172, 138, C.card, C.grid, 1, 8) +
          txt(478, 34, 'a(t) = dv/dt', C.ok, 10, 'middle', 800) +
          ln(408, 96, 550, 96, C.sec, 1.2) + ln(414, 138, 414, 42, C.sec, 1.2) +
          ln(414, 126, 544, 52, C.ok, 2.4) +
          circ(473, 96, 4, C.blu, '#FFF', 1) +
          txt(478, 148, 'a = 0 → inflexão em s', C.blu, 8.8, 'middle', 700),
          'Cadeia diferencial entre posição, velocidade e aceleração'
        ),
        svgLegenda: 'Alinhamento temporal das derivadas: toda raiz de $v(t)=0$ (vermelho) corresponde a um ponto de inversão (tangente horizontal) em $s(t)$; $a(t)=0$ marca o ponto de inflexão.',
        teoria: [
          '<strong>Cadeia diferencial:</strong> quando a posição é dada explicitamente em função do tempo $s(t)$, derivar uma vez fornece a taxa instantânea de variação espacial $v(t) = ds/dt$; derivar novamente fornece $a(t) = d^2s/dt^2$.',
          '<strong>Inversões de sentido:</strong> resolvem-se via fórmula quadrática $3c_3 t^2 + 2c_2 t + c_1 = 0$. Cada raiz real no intervalo $(0, t_{\\max})$ indica parada instantânea e inversão de sentido.',
          '<strong>Deslocamento vs. distância:</strong> $\\Delta s = s(t_{\\max}) - s(0)$ pode ser pequeno ou nulo, mas a distância percorrida $d = \\int_0^{t_{\\max}} |v(t)|\\,dt$ soma cada trecho ida e volta em módulo!'
        ],
        simulacao: [
          'O trilho 1D superior executa o movimento exato $s(t)$ com partícula e rastro recente, sincronizado com cursores verticais nos três gráficos (cards separados com 14 px de vão livre).',
          'A distância total é calculada sobre $N = 240$ subintervalos como $\\sum |s(t_i) - s(t_{i-1})|$, capturando fielmente as inversões.',
          'As linhas tracejadas vermelhas destacam simultaneamente cada raiz real encontrada por Bhaskara.'
        ],
        exemplo: [
          'Padrão: $s(t) = t^3 - 4t^2 + 3t$ no intervalo $[0,\\;5]\\,\\text{s}$.',
          'Derivadas: $v(t) = 3t^2 - 8t + 3$ e $a(t) = 6t - 8$.',
          'Inversões ($v=0$): $t = (8 \\pm \\sqrt{64 - 36})/6 \\implies t_1 \\approx \\mathbf{0{,}45\\,\\text{s}}$ e $t_2 \\approx \\mathbf{2{,}22\\,\\text{s}}$.',
          'Em $t = 5\\,\\text{s}$: $s(5) = 125 - 100 + 15 = \\mathbf{40{,}0\\,\\text{m}}$, $v(5) = \\mathbf{38{,}0\\,\\text{m/s}}$ e $a(5) = \\mathbf{22{,}0\\,\\text{m/s}^2}$.',
          'Como o objeto volta entre $t_1$ e $t_2$ (de $s \\approx +0{,}63$ a $s \\approx -2{,}11\\,\\text{m}$), $d_{\\text{total}} = 0{,}63 + 2{,}74 + 42{,}11 \\approx \\mathbf{45{,}48\\,\\text{m}} > \\Delta s$.'
        ],
        armadilhas: [
          'Confundir deslocamento líquido $\\Delta s$ com distância total $d$ quando há inversões de sentido.',
          'Interpretar $a(t) = 0$ como repouso (na verdade é velocidade extrema — mínima em $t = 4/3\\,\\text{s}$ no exemplo acima!).',
          'Esquecer de testar se $t_1$ e $t_2$ estão dentro do intervalo $[0, t_{\\max}]$.'
        ],
        experimentos: [
          'Com os coeficientes padrão, observe a bolinha inverter de sentido duas vezes no trilho exatamente nos instantes $0{,}45\\,\\text{s}$ e $2{,}22\\,\\text{s}$.',
          'Zere $c_3 = 0$ para transformar o problema em MRUV clássico e veja $a(t)$ tornar-se horizontal constante.',
          'Inverta o sinal de $c_1$ e observe como a partícula passa a partir para a esquerda ($v(0) < 0$).'
        ],
        aplicacoes: [
          'Síntese de perfis de movimento cúbico (splines) para braços robóticos e câmeras estabilizadas com aceleração suave.',
          'Extração de velocidade e aceleração a partir de encoders de posição em CNC e servomecanismos.'
        ]
      }),

      integ: sm({
        equacoes: '$v(t) = v_0 + \\int_0^t a(\\tau)\\,d\\tau \\qquad s(t) = s_0 + \\int_0^t v(\\tau)\\,d\\tau \\qquad a(t) = c_2 t^2 + c_1 t + c_0$',
        svg: S(580, 175,
          rect(16, 18, 172, 138, C.card, C.grid, 1, 8) +
          txt(102, 34, '1. a(t) [m/s²]', C.ok, 10, 'middle', 800) +
          ln(32, 126, 172, 126, C.sec, 1.2) + ln(38, 136, 38, 44, C.sec, 1.2) +
          path('M38,60 Q102,138 166,60 L166,126 L38,126 Z', 'rgba(5,150,105,0.18)', 'none', 0) +
          path('M38,60 Q102,138 166,60', 'none', C.ok, 2.3) +
          txt(102, 114, 'Área = Δv', C.ok, 9, 'middle', 800, MONO) +
          arr(189, 88, 203, 88, C.pri, 1.8, '∫dt', 196, 78) +
          rect(204, 18, 172, 138, C.card, C.grid, 1, 8) +
          txt(290, 34, '2. v(t) = v₀ + ∫a dt', C.acc, 10, 'middle', 800) +
          ln(220, 126, 360, 126, C.sec, 1.2) + ln(226, 136, 226, 44, C.sec, 1.2) +
          ln(220, 62, 360, 62, C.bad, 1.2, '4,3') + txt(354, 57, '20 m/s', C.bad, 8, 'end', 700, MONO) +
          path('M226,112 C258,72 308,82 354,54 L354,126 L226,126 Z', 'rgba(217,119,6,0.18)', 'none', 0) +
          path('M226,112 C258,72 308,82 354,54', 'none', C.acc, 2.3) +
          txt(224, 115, 'v₀', C.acc, 8.5, 'end', 800, MONO) +
          txt(296, 114, 'Área = Δs', C.acc, 9, 'middle', 800, MONO) +
          arr(377, 88, 391, 88, C.pri, 1.8, '∫dt', 384, 78) +
          rect(392, 18, 172, 138, C.card, C.grid, 1, 8) +
          txt(478, 34, '3. s(t) = s₀ + ∫v dt', C.pri, 10, 'middle', 800) +
          ln(408, 126, 548, 126, C.sec, 1.2) + ln(414, 136, 414, 44, C.sec, 1.2) +
          path('M414,116 Q476,104 544,48', 'none', C.pri, 2.4) +
          txt(412, 118, 's₀', C.pri, 8.5, 'end', 800, MONO) +
          txt(478, 148, 'Somar sempre v₀ e s₀!', C.pri, 8.5, 'middle', 700),
          'Cadeia integral a(t) -> v(t) -> s(t) com condições iniciais'
        ),
        svgLegenda: 'Cada integral definida fornece apenas o <em>incremento</em> ($\\Delta v$ ou $\\Delta s$). As condições iniciais $v_0$ e $s_0$ ancoram verticalmente as curvas $v(t)$ e $s(t)$.',
        teoria: [
          '<strong>Integração de $a(t)$:</strong> $v(t) = v_0 + \\frac{c_2}{3}t^3 + \\frac{c_1}{2}t^2 + c_0 t$.',
          '<strong>Integração de $v(t)$:</strong> $s(t) = s_0 + v_0 t + \\frac{c_2}{12}t^4 + \\frac{c_1}{6}t^3 + \\frac{c_0}{2}t^2$. Note o fator $1/12 = (1/3)\\times(1/4)$ no termo quártico.',
          '<strong>Papel físico das constantes:</strong> alterar $v_0$ desloca $v(t)$ verticalmente sem mudar sua forma e adiciona uma rampa linear $+v_0 t$ em $s(t)$. Alterar $s_0$ apenas translada $s(t)$.'
        ],
        simulacao: [
          'A bancada avalia as <strong>fórmulas analíticas exatas</strong> (erro de truncamento zero), varrendo $t$ continuamente com cursores sincronizados nos 3 gráficos.',
          'Os 3 cards estão dispostos com margem livre de $14\\,\\text{px}$ e selo central <code>∫</code> exatamente no vão entre os cards.',
          'A linha horizontal vermelha em $v = 20\\,\\text{m/s}$ verifica conformidade operacional de velocidade máxima no instante final.'
        ],
        exemplo: [
          'Padrão (SP1): $a(t) = t^2 - 8t + 16 = (t-4)^2$, $v_0 = 3\\,\\text{m/s}$, $s_0 = 7{,}5\\,\\text{m}$, $t = 4\\,\\text{s}$.',
          'Incremento de velocidade: $\\Delta v = \\frac{4^3}{3} - 4(4^2) + 16(4) = 21{,}33 - 64 + 64 = \\mathbf{21{,}33\\,\\text{m/s}}$.',
          'Velocidade final: $v(4) = 3 + 21{,}33 = \\mathbf{24{,}33\\,\\text{m/s}}$ (excede limite de $20\\,\\text{m/s}$!).',
          'Posição final: $s(4) = 7{,}5 + 3(4) + \\frac{4^4}{12} - \\frac{8(4^3)}{6} + \\frac{16(4^2)}{2} = 7{,}5 + 12 + 21{,}33 - 85{,}33 + 128 = \\mathbf{83{,}50\\,\\text{m}}$.'
        ],
        armadilhas: [
          'Esquecer de somar $v_0$ e $s_0$ após integrar (erro mais comum em provas de Dinâmica!).',
          'Esquecer o termo $+v_0 t$ dentro de $s(t)$ quando se integra $v_0$ em relação ao tempo.',
          'Aplicar $s = s_0 + v_0 t + \\frac{1}{2}at^2$ quando $a$ varia com $t$.'
        ],
        experimentos: [
          'Com $c_2 = 1$, reduza $v_0$ até $v(4) \\le 20\\,\\text{m/s}$ e veja o status passar para <strong>CONFORME</strong>.',
          'Altere apenas $s_0$ e confirme que $a(t)$ e $v(t)$ ficam intactos enquanto $s(t)$ sobe/desce paralelamente.',
          'Reduza $c_2$ para $0$ e observe como $a(t)$ vira reta, $v(t)$ parábola e $s(t)$ cúbica.'
        ],
        aplicacoes: [
          'Navegação inercial (IMUs): estimativa de velocidade e posição a partir de acelerômetros embarcados em foguetes, drones e veículos.',
          'Análise de conforto (jerk limitado) em elevadores de alta velocidade e trens-bala.'
        ]
      }),

      freio: sm({
        equacoes: '$a(t) = -k\\,t \\qquad v(t) = v_0 - \\dfrac{1}{2}kt^2 \\qquad t_p = \\sqrt{\\dfrac{2v_0}{k}} \\qquad s_p = \\dfrac{2}{3}v_0\\,t_p = \\dfrac{2}{3}\\sqrt{\\dfrac{2v_0^3}{k}}$',
        svg: S(580, 175,
          rect(16, 18, 286, 138, C.card, C.grid, 1, 8) +
          txt(159, 34, 'Frenagem com Jerk Constante (−k)', C.ink, 10, 'middle', 800) +
          ln(40, 128, 282, 128, C.sec, 1.3) + ln(46, 136, 46, 46, C.sec, 1.3) +
          path('M46,56 Q164,56 244,128 L46,128 Z', 'rgba(154,52,18,0.16)', 'none', 0) +
          path('M46,56 Q164,56 244,128', 'none', C.pri, 2.5) +
          ln(46, 56, 244, 128, C.sec, 1.2, '4,3') +
          txt(40, 60, 'v₀', C.ink, 9.5, 'end', 800, MONO) +
          txt(130, 106, 'Área = ⅔·v₀·t_p', C.pri, 10, 'middle', 800, MONO) +
          txt(244, 142, 't_p', C.pri, 9.5, 'middle', 800, MONO) +
          txt(208, 70, 'parábola', C.pri, 8.5, 'middle', 700) +
          rect(318, 18, 246, 138, C.card, C.grid, 1, 8) +
          txt(441, 34, 'Trilho Maglev & Barreira 100 m', C.ink, 10, 'middle', 800) +
          rect(334, 96, 214, 16, 'rgba(37,99,235,0.15)', C.blu, 1.2, 3) +
          rect(344, 100, 18, 8, C.blu, 'none', 0, 2) + rect(372, 100, 18, 8, C.blu, 'none', 0, 2) +
          rect(400, 100, 18, 8, C.blu, 'none', 0, 2) + rect(428, 100, 18, 8, C.grid, 'none', 0, 2) +
          rect(456, 100, 18, 8, C.grid, 'none', 0, 2) +
          rect(384, 72, 42, 22, C.pri, '#FFF', 1, 6) + txt(405, 86, 'MAG', '#FFF', 8.5, 'middle', 800, MONO) +
          arr(428, 83, 460, 83, C.acc, 2, 'v', 446, 75) +
          arr(382, 83, 350, 83, C.blu, 2, '−kt', 364, 75) +
          hatchV(512, 54, 14, 62) +
          txt(519, 132, '100 m', C.bad, 9.5, 'middle', 800, MONO),
          'Curva parabólica de velocidade v(t) e trilho de frenagem magnética'
        ),
        svgLegenda: 'Como $v(t) = v_0 - \\frac{1}{2}kt^2$ é côncava para baixo, sua área até parar vale $\\frac{2}{3}v_0 t_p$ (maior que o triângulo $\\frac{1}{2}v_0 t_p$ de frenagem constante!).',
        teoria: [
          '<strong>Integração dupla:</strong> de $a(t) = -kt$ ($k$ em $\\text{m/s}^3$), obtemos $v(t) = v_0 - \\frac{1}{2}kt^2$ e $s(t) = v_0 t - \\frac{1}{6}kt^3$.',
          '<strong>Instante de parada:</strong> $v(t_p) = 0 \\implies t_p = \\sqrt{2v_0/k}$.',
          '<strong>Distância de parada elegante:</strong> substituindo $kt_p^2 = 2v_0$ em $s(t_p) = v_0 t_p - \\frac{1}{6}(kt_p^2)t_p = v_0 t_p - \\frac{1}{3}v_0 t_p = \\mathbf{\\frac{2}{3}v_0 t_p}$.'
        ],
        simulacao: [
          'As bobinas eletromagnéticas ao longo da pista acendem em azul à medida que a cápsula avança, enquanto a seta de desaceleração $-kt$ cresce linearmente.',
          'A escala horizontal do trilho expande automaticamente se $s_p$ ultrapassar $100\\,\\text{m}$ para manter a barreira visível.',
          '<strong>Hipótese:</strong> freio por corrente parasita/eletromagnético ideal sem saturação de campo até a parada completa.'
        ],
        exemplo: [
          'Padrão (SP2): $v_0 = 70\\,\\text{m/s}$ ($252\\,\\text{km/h}$) e $k = 2{,}0\\,\\text{m/s}^3$.',
          'Tempo de parada: $t_p = \\sqrt{2(70)/2} = \\sqrt{70} = \\mathbf{8{,}37\\,\\text{s}}$.',
          'Distância de parada: $s_p = \\frac{2}{3}(70)(8{,}367) = \\mathbf{390{,}4\\,\\text{m}} \\gg 100\\,\\text{m}$ (colide com a barreira!).',
          'Para parar exatamente em $100\\,\\text{m}$: $k_{\\min} = \\frac{8v_0^3}{9s_p^2} = \\frac{8(70^3)}{9(100^2)} \\approx \\mathbf{30{,}5\\,\\text{m/s}^3}$.'
        ],
        armadilhas: [
          'Usar $v_0^2/(2a)$ quando $a(t)$ cresce linearmente no tempo.',
          'Esquecer o fator $\\frac{2}{3}$ (ou usar $\\frac{1}{2}$ como se $v(t)$ fosse reta).',
          'Errar a unidade de $k$: como $a = -kt$, obrigatoriamente $[k] = \\text{m/s}^3$.'
        ],
        experimentos: [
          'Com $v_0 = 70\\,\\text{m/s}$, eleve $k$ até o máximo do slider e compare $s_p$ com o valor mínimo teórico $30{,}5\\,\\text{m/s}^3$.',
          'Compare o perfil parabólico de $v(t)$ com a reta tracejada: note a barriga extra que gera o fator $\\frac{2}{3}$ vs. $\\frac{1}{2}$.',
          'Use o modo <strong>Desafio</strong> para estimar $s_p$ de cabeça via $\\frac{2}{3}v_0\\sqrt{2v_0/k}$.'
        ],
        aplicacoes: [
          'Freios magnéticos de montanhas-russas, trens Maglev e dinamômetros de bancada.',
          'Sistemas de parada suave (limitação de jerk) em máquinas de teste e plataformas espaciais.'
        ]
      })
    },

    /* ==================== M2 — ANÁLISE GRÁFICA ==================== */
    m2: {
      partes: sm({
        equacoes: '$\\Delta v = \\int a(t)\\,dt = \\text{Área}_{a\\times t} \\qquad \\Delta s = \\int v(t)\\,dt = \\text{Área}_{v\\times t} \\qquad d_{\\text{total}} = \\int |v(t)|\\,dt$',
        svg: S(580, 175,
          rect(16, 18, 172, 138, C.card, C.grid, 1, 8) +
          txt(102, 34, 'a(t) — Degraus', C.ok, 10, 'middle', 800) +
          ln(32, 92, 172, 92, C.sec, 1.2) +
          rect(36, 56, 44, 36, 'rgba(5,150,105,0.22)', C.ok, 1.6, 0) +
          rect(80, 92, 44, 0, 'none', C.sec, 1.4, 0) + ln(80, 92, 124, 92, C.acc, 2.2) +
          rect(124, 92, 44, 42, 'rgba(220,38,38,0.22)', C.bad, 1.6, 0) +
          txt(58, 78, '+Δv₁', C.ok, 8.5, 'middle', 800, MONO) +
          txt(102, 86, 'Δv₂=0', C.acc, 8.5, 'middle', 800, MONO) +
          txt(146, 116, '−Δv₃', C.bad, 8.5, 'middle', 800, MONO) +
          txt(102, 148, '[0–5] [5–10] [10–15]s', C.sec, 8, 'middle', 600, MONO) +
          arr(189, 88, 203, 88, C.sec, 1.8) +
          rect(204, 18, 172, 138, C.card, C.grid, 1, 8) +
          txt(290, 34, 'v(t) — Segmentos', C.acc, 10, 'middle', 800) +
          ln(220, 108, 360, 108, C.sec, 1.2) +
          path('M224,90 L268,54 L312,54 L356,122', 'none', C.acc, 2.4) +
          circ(347, 108, 3.8, C.bad, '#FFF', 1) +
          txt(347, 126, 'inv.', C.bad, 8, 'middle', 700) +
          txt(290, 148, 'Trapézios e triângulos', C.sec, 8.2, 'middle', 600) +
          arr(377, 88, 391, 88, C.sec, 1.8) +
          rect(392, 18, 172, 138, C.card, C.grid, 1, 8) +
          txt(478, 34, 's(t) — Parábolas C¹', C.pri, 10, 'middle', 800) +
          ln(408, 126, 548, 126, C.sec, 1.2) +
          path('M412,124 Q438,118 456,92 L500,56 Q526,40 538,52', 'none', C.pri, 2.4) +
          txt(478, 148, 'Sem quinas vivas!', C.pri, 8.5, 'middle', 700),
          'Integração gráfica em 3 estágios constantes'
        ),
        svgLegenda: 'Aceleração em degraus ($a$) gera segmentos lineares contínuos em $v(t)$ e arcos parabólicos suaves ($C^1$) em $s(t)$. A área líquida negativa ocorre quando $v(t) < 0$.',
        teoria: [
          '<strong>Regra dos degraus:</strong> em cada faixa de $5\\,\\text{s}$ com $a$ constante, $\\Delta v_i = a_i\\cdot 5$ e $v$ varia linearmente.',
          '<strong>Área sob $v(t)$:</strong> sem inversão, cada faixa é um trapézio $\\Delta s_i = \\frac{v_{\\text{ini}}+v_{\\text{fim}}}{2}\\cdot 5$. Se $v$ cruza zero, divida em dois triângulos (positivo e negativo!).',
          '<strong>Continuidade $C^1$:</strong> mesmo com saltos bruscos em $a(t)$, tanto $v(t)$ quanto a inclinação de $s(t)$ permanecem <em>sempre contínuas</em>.'
        ],
        simulacao: [
          'Integração numérica fina em 240 passos sobre $[0, 15]\\,\\text{s}$ com selos $\\Delta v_I, \\Delta v_{II}, \\Delta v_{III}$ desenhados diretamente sobre cada estágio.',
          'Calcula simultaneamente o deslocamento líquido $\\Delta s$ e a distância total $d_{\\text{total}} = \\sum |\\Delta s_k|$.'
        ],
        exemplo: [
          'Padrão: $v_0 = 10\\,\\text{m/s}$, $a_1 = +4$, $a_2 = 0$, $a_3 = -6\\,\\text{m/s}^2$.',
          'Estágio 1 ($0\\text{–}5\\,\\text{s}$): $v(5) = 10 + 20 = 30\\,\\text{m/s}$, $\\Delta s_1 = \\frac{10+30}{2}\\times 5 = \\mathbf{100\\,\\text{m}}$.',
          'Estágio 2 ($5\\text{–}10\\,\\text{s}$): $v(10) = 30\\,\\text{m/s}$, $\\Delta s_2 = 30 \\times 5 = \\mathbf{150\\,\\text{m}}$.',
          'Estágio 3 ($10\\text{–}15\\,\\text{s}$): $v(15) = 30 - 30 = \\mathbf{0\\,\\text{m/s}}$, $\\Delta s_3 = \\frac{30+0}{2}\\times 5 = \\mathbf{75\\,\\text{m}}$.',
          'Total: $\\Delta s = d_{\\text{total}} = 100 + 150 + 75 = \\mathbf{325\\,\\text{m}}$.'
        ],
        armadilhas: [
          'Somar áreas negativas e positivas ao calcular distância total $d_{\\text{total}}$.',
          'Desenhar quinas pontiagudas em $s(t)$ nas fronteiras $t=5$ e $t=10\\,\\text{s}$.',
          'Calcular área de trapézio atravessando $v=0$ sem separar a parte positiva da negativa.'
        ],
        experimentos: [
          'Abaixe $a_3$ para $-10\\,\\text{m/s}^2$: veja $v(t)$ cruzar o eixo zero e $d_{\\text{total}}$ superar $\\Delta s$.',
          'Deixe $a_1 = +4, a_2 = -4, a_3 = 0$ e confira se o corpo retorna exatamente a $v_0 = 10\\,\\text{m/s}$.',
          'No modo <strong>Desafio</strong>, resolva mentalmente pelas áreas dos trapézios antes de checar.'
        ],
        aplicacoes: [
          'Perfis trapezoidais de velocidade usados em controladores de motores de passo, elevadores e esteiras industriais.',
          'Leitura rápida de telemetria de aceleração em ensaios veiculares e ferroviários.'
        ]
      }),

      aviao: sm({
        equacoes: '$v_5 = \\max(5,\\; v_0 + a_1 t_1) \\qquad s_1 = \\dfrac{v_0 + v_5}{2}\\,t_1 \\qquad s_2 = \\dfrac{v_5 + 5}{2}\\,t_2 \\qquad s_{\\text{pista}} = s_1 + s_2$',
        svg: S(580, 175,
          rect(16, 18, 286, 138, C.card, C.grid, 1, 8) +
          txt(159, 34, 'Perfil v(t) do Pouso em 2 Estágios', C.ink, 10, 'middle', 800) +
          ln(42, 128, 284, 128, C.sec, 1.3) + ln(46, 136, 46, 46, C.sec, 1.3) +
          path('M46,52 L116,96 L116,128 L46,128 Z', 'rgba(154,52,18,0.18)', 'none', 0) +
          path('M116,96 L248,121 L248,128 L116,128 Z', 'rgba(37,99,235,0.18)', 'none', 0) +
          ln(46, 52, 116, 96, C.pri, 2.5) + ln(116, 96, 248, 121, C.blu, 2.5) +
          ln(46, 121, 274, 121, C.ok, 1.1, '3,3') +
          txt(41, 56, 'v₀', C.pri, 9, 'end', 800, MONO) +
          txt(41, 123, '5', C.ok, 8.5, 'end', 800, MONO) +
          txt(81, 108, 's₁ (rev.)', C.pri, 8.5, 'middle', 800) +
          txt(176, 118, 's₂ (freio)', C.blu, 8.5, 'middle', 800) +
          txt(116, 142, '5 s', C.sec, 8.8, 'middle', 700, MONO) +
          txt(248, 142, 't_total', C.blu, 8.8, 'middle', 700, MONO) +
          rect(318, 18, 246, 138, C.card, C.grid, 1, 8) +
          txt(441, 34, 'Pista de Homologação (400 m)', C.ink, 10, 'middle', 800) +
          rect(332, 82, 218, 34, 'rgba(71,85,105,0.22)', C.sec, 1.2, 3) +
          ln(338, 99, 542, 99, C.card, 1.8, '10,8') +
          // Silhueta avião simples
          path('M352,96 L388,96 L396,99 L388,102 L352,102 L346,94 Z', C.pri, C.ink, 1) +
          ln(508, 66, 508, 128, C.bad, 2, '4,3') +
          txt(508, 60, '400 m', C.bad, 9, 'middle', 800, MONO) +
          dim(348, 130, 444, 130, 'Estágio 1', C.pri, 13) +
          dim(444, 130, 504, 130, 'Estágio 2', C.blu, 13),
          'Pouso em dois estágios com reversor e freios das rodas'
        ),
        svgLegenda: 'Dois trapézios consecutivos sob $v(t)$ fornecem exatamente $s_1$ (reversor + spoilers até $5\\,\\text{s}$) e $s_2$ (freios até $v_{\\text{taxi}} = 5\\,\\text{m/s}$).',
        teoria: [
          '<strong>Estágio 1 (reversor + spoilers):</strong> dura até $5\\,\\text{s}$ com $a_1 < 0$. Se atingir $5\\,\\text{m/s}$ antes, encerra-se em $t_1 = (v_0 - 5)/|a_1|$.',
          '<strong>Estágio 2 (freios nas rodas):</strong> parte de $v_5$ até $v_{\\text{taxi}} = 5\\,\\text{m/s}$ com $a_2 < 0$, durando $t_2 = (v_5 - 5)/|a_2|$.',
          '<strong>Comprimento total:</strong> $s_{\\text{pista}} = s_1 + s_2 = \\frac{v_0+v_5}{2}t_1 + \\frac{v_5+5}{2}t_2$. Note que <em>não</em> se pode usar uma única aceleração média $(a_1+a_2)/2$!'
        ],
        simulacao: [
          'A pista superior respeita a escala real até o limite de homologação de $400\\,\\text{m}$ (linha vermelha).',
          'O algoritmo bloqueia automaticamente velocidades abaixo de $5\\,\\text{m/s}$ para evitar recuo fictício da aeronave quando $|a_1|$ é muito elevado.'
        ],
        exemplo: [
          'Padrão: $v_0 = 70\\,\\text{m/s}$ ($252\\,\\text{km/h}$), $a_1 = -10\\,\\text{m/s}^2$, $a_2 = -4\\,\\text{m/s}^2$.',
          'Estágio 1 ($t_1 = 5\\,\\text{s}$): $v_5 = 70 - 50 = \\mathbf{20\\,\\text{m/s}}$ e $s_1 = \\frac{70+20}{2}\\times 5 = \\mathbf{225\\,\\text{m}}$.',
          'Estágio 2: $t_2 = (20 - 5)/4 = \\mathbf{3{,}75\\,\\text{s}}$ e $s_2 = \\frac{20+5}{2}\\times 3{,}75 = \\mathbf{46{,}88\\,\\text{m}}$.',
          'Pista consumida: $s_{\\text{pista}} = 225 + 46{,}88 = \\mathbf{271{,}88\\,\\text{m}}$ (<strong>APROVADA</strong> $\\le 400\\,\\text{m}$!).'
        ],
        armadilhas: [
          'Frenar até $v=0$ em vez de $v_{\\text{taxi}} = 5\\,\\text{m/s}$.',
          'Fazer média aritmética $(a_1+a_2)/2$ quando $t_1 \\neq t_2$.',
          'Esquecer que $a_1$ reduz fortemente $s_2$ porque diminui o quadrado da velocidade restante.'
        ],
        experimentos: [
          'Com $v_0 = 70\\,\\text{m/s}$ e $a_2 = -4\\,\\text{m/s}^2$, reduza $|a_1|$ (falha parcial no reversor!) e veja quando $s_{\\text{pista}}$ estoura $400\\,\\text{m}$.',
          'Simule pista molhada reduzindo $a_2$ para $-2\\,\\text{m/s}^2$ mantendo o reversor ativo.',
          'Eleve $|a_1|$ até $14\\,\\text{m/s}^2$ e confirme que o estágio 1 encerra antes de $5\\,\\text{s}$.'
        ],
        aplicacoes: [
          'Certificação aeronáutica de distância de pouso (LDR — Landing Distance Required) em pistas secas e contaminadas.',
          'Dimensionamento de comprimento de pista em aeroportos regionais e porta-aviões.'
        ]
      }),

      concav: sm({
        equacoes: '$s(t)=-t^3+12t^2-24t+40 \\qquad v(t)=s\'(t)=-3t^2+24t-24 \\qquad a(t)=s\'\'(t)=-6t+24$',
        svg: S(580, 175,
          rect(16, 18, 300, 138, C.card, C.grid, 1, 8) +
          rect(38, 42, 128, 92, 'rgba(5,150,105,0.08)', 'none', 0, 0) +
          rect(166, 42, 128, 92, 'rgba(220,38,38,0.08)', 'none', 0, 0) +
          txt(102, 54, 'a > 0 (∪)', C.ok, 9, 'middle', 800, MONO) +
          txt(230, 54, 'a < 0 (∩)', C.bad, 9, 'middle', 800, MONO) +
          path('M38,116 Q76,126 166,88 T294,64', 'none', C.pri, 2.5) +
          // Reta tangente + triângulo rise/run em t=4
          ln(120, 114, 212, 62, C.acc, 2.2) +
          ln(148, 98, 184, 98, C.blu, 1.3, '3,2') +
          ln(184, 98, 184, 78, C.blu, 1.3, '3,2') +
          txt(166, 110, 'Δt=1', C.blu, 8.2, 'middle', 700, MONO) +
          txt(190, 91, 'Δs=v', C.blu, 8.2, 'start', 700, MONO) +
          circ(166, 88, 4.5, C.blu, '#FFF', 1.2) +
          ln(166, 42, 166, 134, C.blu, 1.1, '4,3') +
          txt(166, 146, 'Inflexão t = 4 s', C.blu, 8.5, 'middle', 800) +
          rect(332, 18, 232, 138, C.card, C.grid, 1, 8) +
          txt(448, 35, 'Leitura Rápida dos Sinais', C.ink, 10, 'middle', 800) +
          txt(350, 62, 'v > 0 : sobe (avança)', C.ok, 9.2, 'start', 700, MONO) +
          txt(350, 82, 'v < 0 : desce (recua)', C.bad, 9.2, 'start', 700, MONO) +
          txt(350, 102, 'v = 0 : tang. horizontal', C.acc, 9.2, 'start', 700, MONO) +
          txt(350, 122, 'a > 0 : curva p/ cima (∪)', C.ok, 9.2, 'start', 700, MONO) +
          txt(350, 142, 'a < 0 : curva p/ baixo (∩)', C.bad, 9.2, 'start', 700, MONO),
          'Concavidade, ponto de inflexão e triângulo rise/run em s(t)'
        ),
        svgLegenda: 'A inclinação da tangente ($\Delta s/\Delta t$) dá o valor instantâneo de $v(t)$, enquanto a curvatura ($\cup$ ou $\cap$) revela o sinal de $a(t)$. Em $t=4\\,\\text{s}$, $a=0$ e $v$ é máximo.',
        teoria: [
          '<strong>1ª derivada ($v$):</strong> mede o coeficiente angular da reta tangente a $s(t)$. As raízes de $-3t^2+24t-24=0$ ($t = 4 \\pm 2\\sqrt{2} \\approx 1{,}17\\,\\text{s}$ e $6{,}83\\,\\text{s}$) são os extremos locais.',
          '<strong>2ª derivada ($a$):</strong> determina a concavidade: $a>0$ em $t<4\\,\\text{s}$ (curva voltada para cima, acelerando no sentido positivo) e $a<0$ em $t>4\\,\\text{s}$ (curva voltada para baixo).',
          '<strong>Ponto de inflexão ($a=0$):</strong> em $t=4\\,\\text{s}$ a curva troca de curvatura e $v(t)$ atinge seu máximo absoluto ($+24\\,\\text{m/s}$).'
        ],
        simulacao: [
          'O triângulo <em>rise/run</em> usa base fixa $\\Delta t = 1{,}0\\,\\text{s}$ para que a altura vertical corresponda numericamente ao valor de $v(t)$.',
          'As faixas sombreadas verde/vermelha separam automaticamente os regimes $a>0$ e $a<0$, sincronizadas aos mini-gráficos $v(t)$ e $a(t)$.'
        ],
        exemplo: [
          'No instante padrão $t = 4{,}0\\,\\text{s}$ (ponto de inflexão):',
          'Posição: $s(4) = -64 + 192 - 96 + 40 = \\mathbf{72{,}0\\,\\text{m}}$.',
          'Velocidade (máxima!): $v(4) = -48 + 96 - 24 = \\mathbf{+24{,}0\\,\\text{m/s}}$.',
          'Aceleração: $a(4) = -24 + 24 = \\mathbf{0{,}0\\,\\text{m/s}^2}$.'
        ],
        armadilhas: [
          'Achar que $a < 0$ significa sempre andar para trás: entre $4{,}0$ e $6{,}83\\,\\text{s}$, $a < 0$, mas o corpo ainda avança ($v > 0$), apenas freiando!',
          'Confundir inversão de sentido ($v=0$) com ponto de inflexão ($a=0$).',
          'Estimar a inclinação usando uma secante larga em vez da reta tangente local.'
        ],
        experimentos: [
          'Posicione $t$ em $1{,}17\\,\\text{s}$ e $6{,}83\\,\\text{s}$ e veja a tangente ficar perfeitamente horizontal ($v = 0$).',
          'Compare $t = 2\\,\\text{s}$ ($v=12, a=+12$, ganhando velocidade) com $t = 6\\,\\text{s}$ ($v=12, a=-12$, perdendo velocidade) — mesma inclinação, curvaturas opostas!',
          'Observe em $t = 4\\,\\text{s}$ o pico da parábola $v(t)$ coincidir com o cruzamento zero de $a(t)$.'
        ],
        aplicacoes: [
          'Interpretação visual de ensaios dinâmicos, curvas de deslocamento de seguidores de came e gráficos de desempenho de atuadores.',
          'Diagnóstico rápido de aceleração/frenagem a partir de registros de GPS ou câmeras de alta velocidade.'
        ]
      })
    },

    /* ==================== M3 — COLISÕES & RESTITUIÇÃO ==================== */
    m3: {
      col1d: sm({
        equacoes: '$m_1 v_1 + m_2 v_2 = m_1 v_1\' + m_2 v_2\' \\qquad e = \\dfrac{v_2\' - v_1\'}{v_1 - v_2} \\in [0,1]$',
        svg: S(580, 175,
          rect(16, 18, 286, 138, C.card, C.grid, 1, 8) +
          txt(159, 34, 'Antes vs. Depois do Choque 1D', C.ink, 10, 'middle', 800) +
          ln(32, 82, 286, 82, C.sec, 1.3) +
          rect(54, 56, 36, 26, C.pri, '#FFF', 1, 4) + txt(72, 72, 'm₁', '#FFF', 9.5, 'middle', 800) +
          arr(92, 69, 134, 69, C.pri, 2.2, 'v₁', 114, 61) +
          rect(206, 56, 36, 26, C.acc, '#FFF', 1, 4) + txt(224, 72, 'm₂', '#FFF', 9.5, 'middle', 800) +
          arr(204, 69, 168, 69, C.acc, 2.2, 'v₂', 186, 61) +
          txt(159, 98, 'Impacto (e ∈ [0,1])', C.bad, 8.5, 'middle', 800) +
          ln(32, 132, 286, 132, C.sec, 1.3) +
          rect(108, 106, 36, 26, C.pri, '#FFF', 1, 4) + txt(126, 122, 'm₁', '#FFF', 9.5, 'middle', 800) +
          arr(106, 119, 80, 119, C.pri, 2, "v₁'", 92, 112) +
          rect(176, 106, 36, 26, C.acc, '#FFF', 1, 4) + txt(194, 122, 'm₂', '#FFF', 9.5, 'middle', 800) +
          arr(214, 119, 258, 119, C.acc, 2.2, "v₂'", 238, 112) +
          rect(318, 18, 246, 138, C.card, C.grid, 1, 8) +
          txt(441, 34, 'Balanço de p e Energia K', C.ink, 10, 'middle', 800) +
          txt(334, 58, 'p_antes = p_depois', C.ok, 9, 'start', 800, MONO) +
          rect(334, 64, 174, 14, C.ok, 'none', 0, 3) +
          rect(334, 82, 174, 14, C.ok, 'none', 0, 3) +
          txt(334, 115, 'K_antes = K_depois + ΔK_diss', C.pri, 8.8, 'start', 800, MONO) +
          rect(334, 122, 198, 14, C.pri, 'none', 0, 3) +
          rect(334, 140, 128, 14, C.blu, 'none', 0, 3) +
          rect(462, 140, 70, 14, C.bad, 'none', 0, 3) +
          txt(497, 150, 'calor', '#FFF', 7.5, 'middle', 800),
          'Colisão frontal 1D com conservação de p e partição de energia'
        ),
        svgLegenda: 'A quantidade de movimento $p$ conserva-se exatamente para qualquer $e \\in [0,1]$, enquanto a perda energética $\\Delta K_{\\text{diss}}$ cresce quando $e$ se afasta de $1$.',
        teoria: [
          '<strong>Conservação de $p$:</strong> na ausência de impulsos externos horizontais, $p_i = p_f$ vale <em>sempre</em> (elástica, parcialmente elástica ou inelástica).',
          '<strong>Solução fechada do sistema:</strong> combinando com $v_2\' - v_1\' = e(v_1 - v_2)$, resulta $v_1\' = \\frac{m_1 v_1 + m_2 v_2 - m_2 e(v_1 - v_2)}{m_1 + m_2}$ e $v_2\' = v_1\' + e(v_1 - v_2)$.',
          '<strong>Energia dissipada:</strong> $\\Delta K = K_i - K_f = \\frac{1}{2}\\mu_{\\text{red}}(1 - e^2)(v_1 - v_2)^2$, onde $\\mu_{\\text{red}} = \\frac{m_1 m_2}{m_1 + m_2}$ é a massa reduzida.'
        ],
        simulacao: [
          'A mola entre os carrinhos comprime suavemente no instante de contato para representar a fase elástica de deformação e restituição.',
          'Posições são limitadas contra sobreposição e contra atravessamento das paredes laterais; as barras inferiores comparam $p$ e $K$ ao vivo.'
        ],
        exemplo: [
          'Padrão: $m_1 = 4\\,\\text{kg}, v_1 = +6\\,\\text{m/s}$, $m_2 = 2\\,\\text{kg}, v_2 = -2\\,\\text{m/s}$, $e = 0{,}5$.',
          'Momento linear: $p_i = 4(6) + 2(-2) = \\mathbf{+20\\,\\text{kg}\\cdot\\text{m/s}}$; velocidade relativa: $v_1 - v_2 = 8\\,\\text{m/s}$.',
          'Velocidades finais: $v_1\' = [20 - 2(0{,}5)(8)]/6 = \\mathbf{+2{,}0\\,\\text{m/s}}$ e $v_2\' = 2{,}0 + 0{,}5(8) = \\mathbf{+6{,}0\\,\\text{m/s}}$.',
          'Energias: $K_i = 72 + 4 = 76\\,\\text{J}$, $K_f = 8 + 36 = 44\\,\\text{J}$, logo $\\Delta K_{\\text{diss}} = \\mathbf{32\\,\\text{J}}$ ($42{,}1\\%$ perdida).'
        ],
        armadilhas: [
          'Esquecer o sinal negativo em $v_2$ em choques frontais (tratar $v_1 - v_2$ como $6 - 2 = 4$ em vez de $6 - (-2) = 8$!).',
          'Supor conservação de $K$ quando $e < 1$.',
          'Inverter a ordem dos índices no numerador e denominador da definição de $e$.'
        ],
        experimentos: [
          'Faça $m_1 = m_2 = 4\\,\\text{kg}$ e $e = 1{,}0$: observe a troca perfeita de velocidades ($v_1\' = v_2$, $v_2\' = v_1$).',
          'Zere $e = 0$: os dois carrinhos seguem acoplados em $v_f = p_i/(m_1+m_2)$ com perda energética máxima.',
          'Teste $m_2 \\gg m_1$ e $e = 1$: note o carrinho leve rebater quase como contra uma parede rígida.'
        ],
        aplicacoes: [
          'Projeto de para-choques automotivos e dispositivos de absorção de impacto (<em>crash boxes</em>).',
          'Ensaios de bolas esportivas (FIFA/ITF/FIBA) definidos por coeficiente de restituição mínimo.'
        ]
      }),

      rebote: sm({
        equacoes: '$h_n = e^{2n}\\,h_0 \\qquad \\dfrac{E_n}{E_0} = e^{2n} \\qquad t_n = e^n\\sqrt{\\dfrac{2h_0}{g}} \\qquad d_{\\text{total}} = h_0\\dfrac{1+e^2}{1-e^2}$',
        svg: S(580, 175,
          rect(16, 18, 126, 138, C.card, C.grid, 1, 8) +
          txt(79, 34, 'Vista Frontal', C.ink, 9.5, 'middle', 800) +
          ln(79, 44, 79, 134, C.grid, 6) +
          ln(66, 48, 92, 48, C.pri, 1.8) + txt(96, 51, 'h₀', C.pri, 8.5, 'start', 800, MONO) +
          ln(66, 78, 92, 78, C.acc, 1.8) + txt(96, 81, 'h₁', C.acc, 8.5, 'start', 800, MONO) +
          ln(66, 98, 92, 98, C.ok, 1.8) + txt(96, 101, 'h₂', C.ok, 8.5, 'start', 800, MONO) +
          circ(79, 78, 7, C.pri, '#FFF', 1.2) +
          hatchH(34, 134, 90, 10) +
          rect(158, 18, 406, 138, C.card, C.grid, 1, 8) +
          txt(361, 34, 'Envelope Exponencial dos Picos y(t) — h_n = e²ⁿ·h₀', C.ink, 10, 'middle', 800) +
          ln(180, 134, 544, 134, C.sec, 1.3) +
          path('M190,48 Q226,48 252,134 Q278,78 302,78 Q326,78 348,134 Q368,98 386,98 Q404,98 420,134 Q434,111 446,111 Q458,111 468,134', 'none', C.pri, 2.3) +
          path('M190,48 Q318,76 470,124', 'none', C.bad, 1.3, '4,3') +
          circ(190, 48, 3.6, C.pri, '#FFF', 1) + circ(302, 78, 3.6, C.acc, '#FFF', 1) + circ(386, 98, 3.6, C.ok, '#FFF', 1) +
          txt(302, 70, 'e²h₀', C.acc, 8.8, 'middle', 800, MONO) +
          txt(386, 90, 'e⁴h₀', C.ok, 8.8, 'middle', 800, MONO) +
          txt(446, 103, 'e⁶h₀', C.blu, 8.8, 'middle', 800, MONO) +
          txt(495, 146, 't (s)', C.sec, 9, 'middle', 700, MONO),
          'Vista frontal sincronizada aos arcos parabólicos de quique'
        ),
        svgLegenda: 'A barra vertical à esquerda reproduz o quique puramente vertical (sem deslocamento horizontal fictício!) sincronizado altura a altura com os arcos parabólicos $y(t)$.',
        teoria: [
          '<strong>Velocidade no impacto:</strong> $v_0 = \\sqrt{2gh_0}$. Contra piso rígido imóvel, $v_1 = e\\,v_0$.',
          '<strong>Queda quadrática na altura:</strong> $h_1 = \\frac{v_1^2}{2g} = e^2 h_0$. Por indução, $h_n = e^{2n} h_0$ e a energia mecânica segue $E_n = mgh_n = e^{2n} E_0$.',
          '<strong>Série geométrica total:</strong> $d_{\\text{total}} = h_0 + 2\\sum_{n=1}^{\\infty} e^{2n} h_0 = h_0\\frac{1+e^2}{1-e^2}$, e tempo total $T_{\\text{total}} = \\sqrt{\\frac{2h_0}{g}}\\cdot\\frac{1+e}{1-e}$.'
        ],
        simulacao: [
          'A vista frontal e os arcos parabólicos usam $g = 9{,}81\\,\\text{m/s}^2$ exatos, com leve achatamento elástico da esfera no contato com o solo hachurado.',
          'A tabela lista os valores exatos de $h_n$ e da fração de energia remanescente $e^{2n}$ até o 5º rebote.'
        ],
        exemplo: [
          'Padrão: $h_0 = 4{,}0\\,\\text{m}$ e $e = 0{,}80$ ($e^2 = 0{,}64$).',
          '1º rebote: $h_1 = 0{,}64 \\times 4{,}0 = \\mathbf{2{,}56\\,\\text{m}}$ ($64\\%$ da energia mantida).',
          '2º rebote: $h_2 = 0{,}64^2 \\times 4{,}0 = \\mathbf{1{,}64\\,\\text{m}}$ ($41\\%$).',
          'Distância total até parar: $d_{\\text{total}} = 4{,}0\\times\\frac{1+0{,}64}{1-0{,}64} = \\mathbf{18{,}22\\,\\text{m}}$.'
        ],
        armadilhas: [
          'Escrever $h_1 = e\\,h_0$ em vez de $e^2 h_0$ (a velocidade cai por $e$; altura e energia caem por $e^2$!).',
          'Multiplicar $h_0$ por $2$ na série da distância total (o corpo só <em>desce</em> de $h_0$, mas sobe e desce em cada rebote $h_1, h_2,\\dots$).',
          'Achar que o tempo de cada arco é igual (ele cai por fator $e$ a cada quique!).'
        ],
        experimentos: [
          'Ajuste $e = 0{,}50$ e confira que cada quique perde $75\\%$ da energia restante ($h_1 = h_0/4$).',
          'Suba $e$ para $0{,}95$ e observe como o envelope vermelho fica quase horizontal e $d_{\\text{total}}$ explode.',
          'Compare a vista frontal vertical com o gráfico $y(t)$ para reforçar que o eixo $x$ é <em>tempo</em>, não espaço.'
        ],
        aplicacoes: [
          'Ensaio de dureza por rebote (esclerômetro de Shore / Leeb) em metais e concreto.',
          'Caracterização de elastômeros, amortecedores de impacto e pisos esportivos.'
        ]
      }),

      engate: sm({
        equacoes: '$v_f = \\dfrac{m_A}{m_A + m_B}\\,v_A \\qquad \\dfrac{|\\Delta K|}{K_i} = \\dfrac{m_B}{m_A + m_B} \\qquad p_f = p_i = m_A v_A$',
        svg: S(580, 175,
          rect(16, 18, 290, 138, C.card, C.grid, 1, 8) +
          txt(161, 34, 'Acoplamento Inelástico (e = 0)', C.ink, 10, 'middle', 800) +
          ln(32, 82, 290, 82, C.sec, 1.5) +
          rect(52, 54, 48, 26, C.pri, '#FFF', 1, 4) + txt(76, 70, 'm_A', '#FFF', 9.5, 'middle', 800, MONO) +
          arr(102, 67, 146, 67, C.pri, 2.2, 'v_A', 124, 59) +
          rect(198, 54, 44, 26, C.acc, '#FFF', 1, 4) + txt(220, 70, 'm_B', '#FFF', 9.5, 'middle', 800, MONO) +
          txt(220, 48, 'v_B = 0', C.sec, 8.5, 'middle', 700, MONO) +
          ln(32, 134, 290, 134, C.sec, 1.5) +
          rect(112, 106, 48, 26, C.pri, '#FFF', 1, 4) + rect(162, 106, 44, 26, C.acc, '#FFF', 1, 4) +
          rect(158, 114, 6, 10, C.ok, '#FFF', 0.8, 1) +
          txt(136, 122, 'm_A', '#FFF', 9, 'middle', 800, MONO) + txt(184, 122, 'm_B', '#FFF', 9, 'middle', 800, MONO) +
          arr(208, 119, 248, 119, C.ok, 2.2, 'v_f', 230, 111) +
          rect(322, 18, 242, 138, C.card, C.grid, 1, 8) +
          txt(443, 34, 'Fração Dissipada Independe de v_A!', C.ink, 9.5, 'middle', 800) +
          rect(346, 64, 194, 22, C.pri, 'none', 0, 4) + txt(443, 79, 'K_i = ½ m_A v_A² (100%)', '#FFF', 9, 'middle', 800, MONO) +
          rect(346, 98, 116, 22, C.ok, 'none', 0, 4) + txt(404, 113, 'K_f = m_A/(m_A+m_B)', '#FFF', 8.3, 'middle', 800, MONO) +
          rect(462, 98, 78, 22, C.bad, 'none', 0, 4) + txt(501, 113, 'ΔK', '#FFF', 8.3, 'middle', 800, MONO) +
          txt(443, 140, '|ΔK|/K_i = m_B / (m_A + m_B)', C.bad, 9.8, 'middle', 800, MONO),
          'Engate ferroviário perfeitamente inelástico'
        ),
        svgLegenda: 'Após a trava mecânica fechar, os dois veículos seguem juntos com $v_f$. A razão de energia dissipada depende exclusivamente da proporção das massas!',
        teoria: [
          '<strong>Velocidade comum:</strong> como $v_1\' = v_2\' = v_f$, $m_A v_A = (m_A + m_B)v_f \\implies v_f = \\frac{m_A}{m_A+m_B}v_A$.',
          '<strong>Demonstração da perda energética:</strong> $K_f = \\frac{1}{2}(m_A+m_B)\\left(\\frac{m_A v_A}{m_A+m_B}\\right)^2 = \\frac{m_A}{m_A+m_B} K_i$. Logo, $|\\Delta K|/K_i = 1 - \\frac{m_A}{m_A+m_B} = \\mathbf{\\frac{m_B}{m_A+m_B}}$.',
          '<strong>Limite físico:</strong> se $m_B \\gg m_A$ (choque contra vagão imenso parado), quase $100\\%$ da energia vira calor/deformação.'
        ],
        simulacao: [
          'A trava verde acopla os dois blocos no encontro e ambos seguem solidários em $v_f$ ao longo do restante da animação.',
          'As barras inferiores comparam $p$ (invariante) e a fração exata $K_f$ vs. $\\Delta K_{\\text{diss}}$ em porcentagem.'
        ],
        exemplo: [
          'Padrão: $m_A = 420\\,\\text{kg}, v_A = 1{,}8\\,\\text{m/s}, m_B = 280\\,\\text{kg}$.',
          'Velocidade pós-engate: $v_f = \\frac{420}{420+280}(1{,}8) = 0{,}60 \\times 1{,}8 = \\mathbf{1{,}08\\,\\text{m/s}}$.',
          'Energia inicial: $K_i = \\frac{1}{2}(420)(1{,}8)^2 = \\mathbf{680{,}4\\,\\text{J}}$. Final: $K_f = \\frac{1}{2}(700)(1{,}08)^2 = \\mathbf{408{,}2\\,\\text{J}}$.',
          'Dissipação: $|\\Delta K| = 272{,}2\\,\\text{J} = \\frac{280}{700} = \\mathbf{40{,}0\\%}$ da energia inicial.'
        ],
        armadilhas: [
          'Supor que sempre se perde $50\\%$ da energia (isso só ocorre quando $m_A = m_B$!).',
          'Tentar calcular $v_f$ igualando $\\frac{1}{2}m_A v_A^2 = \\frac{1}{2}(m_A+m_B)v_f^2$ (errado!).'
        ],
        experimentos: [
          'Mude apenas $v_A$ de $1{,}0$ para $3{,}0\\,\\text{m/s}$ e comprove que o percentual dissipado continua travado em $40\\%$.',
          'Ajuste $m_B = m_A = 420\\,\\text{kg}$ para obter exatamente $50\\%$ de perda energética.',
          'Suba $m_B$ para o máximo e observe o aumento drástico da parcela vermelha de dissipação.'
        ],
        aplicacoes: [
          'Engates de vagões ferroviários e pátios de manobra com amortecedores de impacto.',
          'Acoplamento mecânico de módulos espaciais e engates de carretas/reboques.'
        ]
      })
    },

    /* ==================== M4 — IMPULSO & QUANTIDADE DE MOVIMENTO ==================== */
    m4: {
      pulso: sm({
        equacoes: '$J = \\int_0^{\\Delta t} F(t)\\,dt = m(v_f - v_i) \\qquad F_m = \\dfrac{J}{\\Delta t} \\qquad F_{\\text{pico}} = \\begin{cases}1\\,F_m & \\text{(ret.)}\\\\ \\frac{\\pi}{2}\\,F_m & \\text{(sen.)}\\\\ 2\\,F_m & \\text{(tri.)}\\end{cases}$',
        svg: S(580, 175,
          rect(16, 18, 172, 138, C.card, C.grid, 1, 8) +
          txt(102, 34, 'Retangular', C.blu, 10, 'middle', 800) +
          ln(34, 130, 172, 130, C.sec, 1.2) +
          rect(52, 86, 100, 44, 'rgba(37,99,235,0.2)', C.blu, 2, 0) +
          txt(102, 112, 'J = F_m·Δt', C.blu, 8.5, 'middle', 800, MONO) +
          txt(102, 76, 'F_pico = 1,00·F_m', C.ink, 8.8, 'middle', 700, MONO) +
          txt(102, 146, 'ideal / teórico', C.sec, 8, 'middle') +
          rect(204, 18, 172, 138, C.card, C.grid, 1, 8) +
          txt(290, 34, 'Meio-Senoide', C.ok, 10, 'middle', 800) +
          ln(222, 130, 360, 130, C.sec, 1.2) +
          path('M240,130 Q290,-8 340,130 Z', 'rgba(5,150,105,0.2)', C.ok, 2) +
          rect(240, 86, 100, 44, 'none', C.sec, 1.2, 0) +
          txt(290, 56, 'F_pico = 1,57·F_m', C.ok, 8.8, 'middle', 800, MONO) +
          txt(290, 146, 'impacto elástico', C.sec, 8, 'middle') +
          rect(392, 18, 172, 138, C.card, C.grid, 1, 8) +
          txt(478, 34, 'Triangular', C.pri, 10, 'middle', 800) +
          ln(410, 130, 548, 130, C.sec, 1.2) +
          path('M428,130 L478,42 L528,130 Z', 'rgba(154,52,18,0.2)', C.pri, 2) +
          rect(428, 86, 100, 44, 'none', C.sec, 1.2, 0) +
          txt(478, 39, '2,00·F_m', C.pri, 8.8, 'middle', 800, MONO) +
          txt(478, 146, 'mesma área J!', C.pri, 8, 'middle', 700),
          'Comparação de 3 formatos de pulso de força com mesmo impulso J'
        ),
        svgLegenda: 'Os três pulsos encerram <strong>exatamente a mesma área $J$</strong> que o retângulo $F_m\\cdot\\Delta t$, mas os picos estruturais sobem de $1{,}00$ até $2{,}00\\,F_m$!',
        teoria: [
          '<strong>Teorema do Impulso:</strong> integrando a 2ª Lei de Newton $\\vec{F} = d\\vec{p}/dt$ de $0$ a $\\Delta t$, obtém-se $\\vec{J} = \\int_0^{\\Delta t} \\vec{F}(t)\\,dt = m(\\vec{v}_f - \\vec{v}_i)$.',
          '<strong>Por que $F_{\\text{pico}}$ muda?</strong> para manter a área fixa: retângulo ($F_p\\Delta t = J$), senoide ($\\frac{2}{\\pi}F_p\\Delta t = J \\implies F_p = \\frac{\\pi}{2}F_m$), triângulo ($\\frac{1}{2}F_p\\Delta t = J \\implies F_p = 2F_m$).',
          '<strong>Significado estrutural:</strong> a ruptura/escoamento depende da força de pico $F_{\\text{pico}}$, nunca apenas da média $F_m$!'
        ],
        simulacao: [
          'Exibe sobrepostos o pulso real $F(t)$ preenchido e o retângulo tracejado equivalente $F_m \\cdot \\Delta t$.',
          'Ao clicar em <strong>▶ Animar</strong>, o bloco comprime a mola amortecedora segundo a força instantânea $F(t)$ enquanto sua velocidade evolui pela integral parcial acumulada.'
        ],
        exemplo: [
          'Padrão: $m = 12\\,\\text{kg}, v_i = 4{,}5\\,\\text{m/s}, v_f = 0, \\Delta t = 0{,}18\\,\\text{s}$, perfil <strong>triangular</strong>.',
          'Impulso: $|J| = 12 \\times 4{,}5 = \\mathbf{54{,}0\\,\\text{N}\\cdot\\text{s}}$.',
          'Força média: $F_m = 54{,}0 / 0{,}18 = \\mathbf{300\\,\\text{N}}$.',
          'Força de pico (triângulo): $F_{\\text{pico}} = 2 \\times 300 = \\mathbf{600\\,\\text{N}}$ (contra $471\\,\\text{N}$ senoidal e $300\\,\\text{N}$ retangular).'
        ],
        armadilhas: [
          'Dimensionar parafusos/batentes apenas por $F_m$ ignorando o fator de pico ($1{,}57\\times$ ou $2\\times$).',
          'Confundir altura do gráfico $F(t)$ com impulso (o impulso é a <em>área</em>!).'
        ],
        experimentos: [
          'Alterne o seletor de formato mantendo todos os sliders parados e confirme que $J$ e $F_m$ não mudam enquanto $F_{\\text{pico}}$ salta de $300$ para $600\\,\\text{N}$.',
          'Dobre $\\Delta t$ de $0{,}18$ para $0{,}36\\,\\text{s}$ e observe $F_m$ e $F_{\\text{pico}}$ caírem exatamente à metade.',
          'Ajuste $v_f < 0$ para incluir rebote e veja $J$ ultrapassar $mv_i$.'
        ],
        aplicacoes: [
          'Projeto de martelos pneumáticos, prensas de estampagem e coxins antivibratórios.',
          'Ensaios de impacto Charpy/Izod e dimensionamento de batentes de fim-de-curso.'
        ]
      }),

      airbag: sm({
        equacoes: '$J = -m\\,v_0 = \\text{cte} \\qquad F_m = \\dfrac{m\\,v_0}{\\Delta t} \\qquad \\dfrac{F_{\\text{ríg}}}{F_{\\text{air}}} = \\dfrac{\\Delta t_{\\text{air}}}{\\Delta t_{\\text{ríg}}} \\qquad g = \\dfrac{F_m}{m\\cdot 9{,}81}$',
        svg: S(580, 175,
          rect(16, 18, 286, 138, C.card, C.grid, 1, 8) +
          txt(159, 34, 'Mesma Área J, Picos Drasticamente Distintos', C.ink, 9.6, 'middle', 800) +
          ln(36, 132, 284, 132, C.sec, 1.3) + ln(42, 138, 42, 42, C.sec, 1.3) +
          path('M42,132 L64,46 L86,132 Z', 'rgba(220,38,38,0.22)', C.bad, 2.3) +
          path('M42,132 Q150,96 266,132 Z', 'rgba(5,150,105,0.24)', C.ok, 2.4) +
          txt(86, 52, 'Rígido (0,02 s)', C.bad, 8.8, 'start', 800, MONO) +
          txt(172, 108, 'Airbag (Δt↑)', C.ok, 8.8, 'middle', 800, MONO) +
          txt(159, 147, 'Impacto vermelho ≈ 7× mais rápido!', C.bad, 8.3, 'middle', 700) +
          rect(318, 18, 246, 138, C.card, C.grid, 1, 8) +
          txt(441, 34, 'Airbag na Cabine do Motorista', C.ink, 9.8, 'middle', 800) +
          hatchV(520, 48, 22, 82) +
          rect(366, 86, 152, 24, C.ok, C.ink, 1.2, 6) +
          path('M392,86 L408,62 L464,62 L486,86 Z', C.ok, C.ink, 1.1) +
          path('M444,85 L444,67 L462,67 L474,85 Z', 'rgba(224,242,254,0.9)', C.sec, 0.9) +
          '<ellipse cx="457" cy="76" rx="10" ry="7.5" fill="rgba(5,150,105,0.55)" stroke="' + C.ok + '" stroke-width="1.8"/>' +
          circ(402, 112, 10, '#1E293B', '#CBD5E1', 2) + circ(484, 112, 10, '#1E293B', '#CBD5E1', 2) +
          ln(457, 68, 434, 52, C.ok, 1.2) + txt(430, 50, 'Airbag interno', C.ok, 8.2, 'end', 800) +
          txt(441, 143, 'Ambos os carros colidem na parede!', C.sec, 8.3, 'middle', 700),
          'Curvas F(t) comparativas e posicionamento real do airbag na cabine'
        ),
        svgLegenda: 'O pulso vermelho (rígido, $\\Delta t=0{,}02\\,\\text{s}$) sobe e desce em um piscar de olhos, enquanto o verde (airbag interno à cabine) estende o tempo de contato e derruba o pico de desaceleração.',
        teoria: [
          '<strong>Invariância do impulso:</strong> um ocupante de massa $m$ parado de $v_0$ até $0$ sofre exatamente $J = -mv_0$ com ou sem airbag!',
          '<strong>Ganho real do airbag:</strong> aumentar $\\Delta t$ de $20\\,\\text{ms}$ para $120\\,\\text{ms}$ (fator $6\\times$) divide por $6$ tanto a força média $F_m$ quanto o pico $F_{\\text{pico}}$ e a desaceleração em múltiplos de $g$.',
          '<strong>Referência biomecânica:</strong> o limiar típico de lesão severa no tórax/cabeça em impactos frontais gira em torno de $\\sim 40\\,g$ (linha tracejada âmbar).'
        ],
        simulacao: [
          '<strong>Fase 1 (vermelha — rígida):</strong> a varredura sobre $F(t)$ dura apenas $\\sim 143\\,\\text{ms}$ (<strong>até $7\\times$ mais rápida</strong> que o airbag!) com flash, linhas radiais de choque, rastro luminoso na curva e tremor amortecido pós-choque.',
          '<strong>Fase 2 (verde — airbag):</strong> ambos os carros colidem fisicamente na parede; a <strong>elipse verde do airbag infla dentro da cabine do motorista</strong> (janela dianteira) enquanto o cursor percorre suavemente o pulso largo verde.',
          'Atenção: o cursor em $F(t)$ só aparece durante o contato real (aproximação livre não exibe cursor na curva).'
        ],
        exemplo: [
          'Padrão: $m = 70\\,\\text{kg}$, $v_0 = 54\\,\\text{km/h} = 15\\,\\text{m/s}$, $\\Delta t_{\\text{ríg}} = 0{,}02\\,\\text{s}$, $\\Delta t_{\\text{air}} = 0{,}12\\,\\text{s}$.',
          'Impulso: $|J| = 70 \\times 15 = \\mathbf{1050\\,\\text{N}\\cdot\\text{s}}$.',
          'Sem airbag: $F_{m,\\text{ríg}} = 1050/0{,}02 = \\mathbf{52{,}5\\,\\text{kN}}$ ($\\mathbf{76{,}5\\,g}$ — crítico!).',
          'Com airbag: $F_{m,\\text{air}} = 1050/0{,}12 = \\mathbf{8{,}75\\,\\text{kN}}$ ($\\mathbf{12{,}7\\,g}$ — $6{,}0\\times$ menor!).'
        ],
        armadilhas: [
          'Dizer que o airbag “diminui o impulso” — errado! Ele mantém $J$ constante e aumenta $\\Delta t$.',
          'Esquecer de converter $v_0$ de $\\text{km/h}$ para $\\text{m/s}$ antes de calcular $J$ e $g$.'
        ],
        experimentos: [
          'Suba $v_0$ para $90\\,\\text{km/h}$ e determine qual $\\Delta t_{\\text{air}}$ mantém a desaceleração abaixo de $40\\,g$.',
          'Observe o contraste de velocidade entre o impacto súbito vermelho e o amortecido verde.',
          'Reduza $\\Delta t_{\\text{air}}$ para $0{,}04\\,\\text{s}$ e note o fator de redução cair para apenas $2\\times$.'
        ],
        aplicacoes: [
          'Segurança veicular passiva (airbags frontais/cortina, zonas de deformação programada e pré-tensionadores de cinto).',
          'Embalagens de proteção (EPS/espumas), capacetes ciclísticos/moto e barreiras <em>SAFER</em> em autódromos.'
        ]
      }),

      parede: sm({
        equacoes: '$\\vec{J} = \\vec{p}_f - \\vec{p}_i = m(v_f - v_i)\\,\\hat{i} \\qquad |J_{\\text{par}}| = m v_i \\qquad |J_{\\text{reb}}| = m(|v_f| + v_i) \\le 2\\,m v_i$',
        svg: S(580, 175,
          rect(16, 18, 286, 138, C.card, C.grid, 1, 8) +
          txt(159, 34, 'Ida & Volta na Mesma Reta', C.ink, 10, 'middle', 800) +
          hatchV(260, 48, 20, 94) +
          ln(36, 95, 260, 95, C.sec, 1.5, '5,4') +
          arr(68, 72, 168, 72, C.pri, 2.5, 'p_i = +m·v_i (ida)', 120, 62) +
          circ(200, 95, 13, C.pri, '#FFF', 1.4) +
          arr(180, 118, 96, 118, C.ok, 2.5, 'p_f = m·v_f (volta)', 138, 136) +
          circ(246, 95, 11, C.ok, '#FFF', 1.2, '3,2') +
          txt(159, 150, 'Troca de cor no contato com a parede', C.sec, 8, 'middle') +
          rect(318, 18, 246, 138, C.card, C.grid, 1, 8) +
          txt(441, 34, 'Subtração Vetorial: J = p_f + (−p_i)', C.ink, 9.6, 'middle', 800) +
          arr(530, 66, 444, 66, C.ok, 3, 'p_f', 488, 57) +
          arr(530, 98, 412, 98, C.pri, 3, '−p_i', 470, 89) +
          arr(530, 132, 336, 132, C.bad, 4, 'J = p_f − p_i', 432, 123) +
          txt(441, 149, 'Rebote elástico ⇒ |J| = 2·m·v_i!', C.bad, 8.6, 'middle', 800),
          'Trajetória colinear e subtração vetorial do impulso na parede'
        ),
        svgLegenda: 'A esfera vai (cobre) e volta (verde) sobre a mesma linha horizontal sem pausa artificial. No painel direito, os vetores $p_f$ e $-p_i$ <strong>somam-se</strong> no mesmo sentido!',
        teoria: [
          '<strong>Caráter vetorial obrigatório:</strong> adotando $+\\hat{i}$ em direção à parede, $v_i > 0$ e no rebote $v_f < 0$. Logo $J = m(v_f - v_i) = -m(|v_f| + v_i)$.',
          '<strong>Por que o rebote dobra o esforço?</strong> a parede primeiro precisa <em>anular</em> $+mv_i$ (parada) e depois <em>criar</em> $-m|v_f|$ (lançamento oposto).',
          '<strong>Força média:</strong> $F_m = |J|/\\Delta t$. Um choque perfeitamente elástico aplica até $2\\times$ a força de uma colisão plástica!'
        ],
        simulacao: [
          'Animação contínua ida/volta sobre a mesma reta com achatamento elástico momentâneo no contato em $p = 0{,}5$.',
          'O painel direito desenha os três vetores empilhados ($p_f$, $-p_i$ e $J$) em escala proporcional a $|J_{\\text{reb}}|$ sem sobreposição de rótulos.'
        ],
        exemplo: [
          'Padrão: $m = 0{,}50\\,\\text{kg}, v_i = +20\\,\\text{m/s}, v_f = -15\\,\\text{m/s}, \\Delta t = 0{,}02\\,\\text{s}$.',
          'Parada simples: $|J_{\\text{par}}| = 0{,}50 \\times 20 = \\mathbf{10{,}0\\,\\text{N}\\cdot\\text{s}}$.',
          'Com rebote: $J = 0{,}50(-15 - 20) = \\mathbf{-17{,}5\\,\\text{N}\\cdot\\text{s}}$ ($1{,}75\\times$ parada!).',
          'Força média na parede: $F_m = 17{,}5 / 0{,}02 = \\mathbf{875\\,\\text{N}}$.'
        ],
        armadilhas: [
          'Subtrair módulos ($20 - 15 = 5$) em vez de usar sinais algébricos ($-15 - 20 = -35$).',
          'Desconsiderar que jatos d’água desviados a $180^\\circ$ geram o dobro do empuxo de um jato que apenas para na placa (princípio da turbina Pelton!).'
        ],
        experimentos: [
          'Ajuste $v_f = 0$ e verifique a razão $|J_{\\text{reb}}/J_{\\text{par}}| = 1{,}00\\times$.',
          'Ajuste $v_f = -20\\,\\text{m/s}$ (elástico perfeito) e confirme $2{,}00\\times$ ($F_m = 1000\\,\\text{N}$).',
          'Observe na animação o achatamento no impacto e a cor mudar de cobre para verde instantaneamente.'
        ],
        aplicacoes: [
          'Turbinas hidráulicas Pelton (as conchas duplas invertem o jato em quase $180^\\circ$ para maximizar o impulso!).',
          'Choque de veículos contra barreiras rígidas e ensaios balísticos de blindagem.'
        ]
      })
    },

    /* ==================== M5 — ROTAÇÃO DE PARTÍCULAS ==================== */
    m5: {
      centrif: sm({
        equacoes: '$\\omega = \\dfrac{2\\pi N}{60} \\qquad v = \\omega r \\qquad a_c = \\omega^2 r = \\dfrac{v^2}{r} \\qquad a_t = \\alpha r \\qquad a_{\\text{res}} = \\sqrt{a_c^2 + a_t^2}$',
        svg: S(580, 175,
          rect(16, 18, 286, 138, C.card, C.grid, 1, 8) +
          circ(146, 92, 54, 'none', C.grid, 1.8, '5,4') +
          ln(146, 92, 188, 58, C.sec, 2.8) + circ(146, 92, 5, C.pri, '#FFF', 1.2) +
          circ(188, 58, 7, C.pri, '#FFF', 1.2) +
          arr(188, 58, 152, 87, C.ok, 2.4, 'a_c', 150, 72) +
          arr(188, 58, 224, 102, C.pri, 2.2, 'v', 226, 104, 'start') +
          arr(192, 55, 214, 83, C.acc, 2.4, 'a_t', 220, 72, 'start') +
          arr(188, 58, 178, 112, C.bad, 2.4, 'a_res', 176, 124) +
          path('M152,87 L178,112 L214,83', 'none', C.bad, 1.1, '3,2') +
          txt(146, 150, 'Paralelogramo ortogonal: a_c ⊥ a_t', C.ink, 8.6, 'middle', 700) +
          rect(318, 18, 246, 138, C.card, C.grid, 1, 8) +
          txt(441, 35, 'Papel Físico de Cada Vetor', C.ink, 9.8, 'middle', 800) +
          txt(334, 60, 'v = ω·r   → tangente (módulo)', C.pri, 9, 'start', 700, MONO) +
          txt(334, 82, 'a_c = ω²r → p/ centro (curva)', C.ok, 9, 'start', 700, MONO) +
          txt(334, 104, 'a_t = α·r → tangente (acelera)', C.acc, 9, 'start', 700, MONO) +
          txt(334, 126, 'φ = arctan(|a_t| / a_c)', C.blu, 9, 'start', 700, MONO) +
          txt(334, 146, 'Força g = a_c / 9,81', C.bad, 9, 'start', 800, MONO),
          'Decomposição vetorial no movimento circular'
        ),
        svgLegenda: 'A aceleração resultante $\\vec{a}_{\\text{res}}$ fecha o retângulo entre $a_c$ (radial p/ dentro) e $a_t$ (tangencial). O vetor $a_t$ recebe pequeno deslocamento radial externo no canvas para nunca se esconder sob $v$.',
        teoria: [
          '<strong>Velocidade linear:</strong> sempre tangente ao círculo, com módulo $v = \\omega r$.',
          '<strong>Componentes intrínsecas:</strong> $\\vec{a}_c$ altera a <em>direção</em> de $\\vec{v}$ ($a_c = \\omega^2 r$); $\\vec{a}_t$ altera o <em>módulo</em> de $\\vec{v}$ ($a_t = \\alpha r$).',
          '<strong>Módulo e ângulo:</strong> como $\\vec{a}_c \\perp \\vec{a}_t$, vale Pitágoras $a_{\\text{res}} = \\sqrt{a_c^2 + a_t^2}$ e $\\phi = \\arctan(|a_t|/a_c)$.'
        ],
        simulacao: [
          'Os vetores têm comprimentos escalados com limites mínimos/máximos para permanecerem legíveis em toda a faixa de RPM, enquanto os KPIs e tabela exibem valores exatos no SI.',
          'O vetor $a_t$ é deslocado em $4\\,\\text{px}$ na direção radial externa em relação a $v$ para manter ambos 100% visíveis ao mesmo tempo.'
        ],
        exemplo: [
          'Padrão: $r = 0{,}18\\,\\text{m}$, $N = 60\\,\\text{rpm}$, $\\alpha = 2{,}0\\,\\text{rad/s}^2$.',
          'Conversão: $\\omega = 2\\pi(60)/60 = 2\\pi \\approx \\mathbf{6{,}28\\,\\text{rad/s}}$ ($f = 1{,}00\\,\\text{Hz}$).',
          'Velocidade: $v = 6{,}283 \\times 0{,}18 = \\mathbf{1{,}13\\,\\text{m/s}}$.',
          'Acelerações: $a_c = 6{,}283^2(0{,}18) = \\mathbf{7{,}11\\,\\text{m/s}^2}$ ($0{,}72\\,g$), $a_t = 2(0{,}18) = \\mathbf{0{,}36\\,\\text{m/s}^2}$.',
          'Resultante: $a_{\\text{res}} = \\sqrt{7{,}11^2 + 0{,}36^2} = \\mathbf{7{,}12\\,\\text{m/s}^2}$, $\\phi = \\arctan(0{,}36/7{,}11) = \\mathbf{2{,}9^\\circ}$.'
        ],
        armadilhas: [
          'Dizer que em MCU ($\\alpha = 0$) a aceleração é zero ($a_t = 0$, mas $a_c = \\omega^2 r \\neq 0$!).',
          'Inserir RPM diretamente em $v = \\omega r$ sem multiplicar por $2\\pi/60$.'
        ],
        experimentos: [
          'Zere $\\alpha$ para observar $a_t$ sumir e $a_{\\text{res}}$ coincidir exatamente com $a_c$.',
          'Suba $\\alpha$ mantendo RPM baixo para ver $a_{\\text{res}}$ inclinar-se bastante à frente do raio ($\\phi$ grande).',
          'Dobre a rotação para $120\\,\\text{rpm}$ e confirme que $v$ dobra ($2\\times$) e $a_c$ quadruplica ($4\\times$).'
        ],
        aplicacoes: [
          'Centrífugas laboratoriais e industriais (especificadas em RCF / força $g$).',
          'Curvas rodoviárias/ferroviárias com superelevação e ensaios de resistência em rotores.'
        ]
      }),

      taco: sm({
        equacoes: '$f = \\dfrac{N_{\\text{rpm}}}{60}\\;(\\text{Hz}) \\qquad T = \\dfrac{1}{f}\\;(\\text{s}) \\qquad \\omega = 2\\pi f = \\dfrac{2\\pi N_{\\text{rpm}}}{60}\\;(\\text{rad/s}) \\qquad y(t) = R\\sin(\\omega t)$',
        svg: S(580, 175,
          rect(16, 18, 226, 138, C.card, C.grid, 1, 8) +
          path('M56,120 A72,72 0 0,1 138,48', 'none', C.ok, 11) +
          path('M138,48 A72,72 0 0,1 186,78', 'none', C.acc, 11) +
          path('M186,78 A72,72 0 0,1 200,120', 'none', C.bad, 11) +
          ln(128, 120, 158, 60, C.pri, 3.2) + circ(128, 120, 7, C.ink, '#FFF', 1.2) +
          txt(128, 144, 'RPM ↔ Hz ↔ rad/s', C.pri, 9.5, 'middle', 800, MONO) +
          rect(258, 18, 306, 138, C.card, C.grid, 1, 8) +
          circ(316, 90, 38, 'rgba(154,52,18,0.1)', C.pri, 2.2) +
          ln(316, 90, 344, 65, C.pri, 2) + circ(344, 65, 4.5, C.acc, '#FFF', 1) +
          ln(344, 65, 378, 65, C.acc, 1.3, '3,2') +
          ln(378, 90, 546, 90, C.sec, 1.2) +
          path('M378,90 Q398,44 418,90 T458,90 T498,90 T538,90', 'none', C.pri, 2.2) +
          dim(378, 134, 458, 134, '1 período T = 1/f', C.blu, 12) +
          txt(411, 34, 'Projeção Harmônica y(t) = R sen(ωt)', C.ink, 9.6, 'middle', 800),
          'Tacômetro graduado e projeção senoidal de um ciclo T'
        ),
        svgLegenda: 'O ponteiro converte a leitura industrial em RPM para SI ($f$ e $\\omega$), enquanto a projeção vertical do ponto girante traça uma senoide de período $T = 1/f$.',
        teoria: [
          '<strong>Fatores exatos:</strong> $1\\,\\text{volta} = 2\\pi\\,\\text{rad}$ e $1\\,\\text{min} = 60\\,\\text{s}$, logo $\\omega = \\frac{2\\pi}{60}N \\approx 0{,}10472\\,N$.',
          '<strong>Frequência e período:</strong> $f = N/60$ conta ciclos por segundo (Hz) e $T = 1/f$ é o tempo de 1 volta completa.'
        ],
        simulacao: [
          'O mostrador analógico vai de $0$ a $6000\\,\\text{rpm}$ com faixas verde (nominal), âmbar (alerta) e vermelha (alta rotação).',
          'A velocidade visual do rotor é suavemente limitada em altas rotações para manter leitura clara sem aliasing.'
        ],
        exemplo: [
          'Padrão (motores elétricos 4 polos em rede 60 Hz): $N = 1800\\,\\text{rpm}$.',
          'Frequência: $f = 1800/60 = \\mathbf{30{,}0\\,\\text{Hz}}$.',
          'Período: $T = 1/30 = \\mathbf{0{,}0333\\,\\text{s}}$ ($33{,}3\\,\\text{ms}$ por volta).',
          'Velocidade angular: $\\omega = 2\\pi(30) = \\mathbf{188{,}5\\,\\text{rad/s}}$.'
        ],
        armadilhas: [
          'Confundir $f$ (Hz) com $\\omega$ (rad/s) omitindo o fator $2\\pi \\approx 6{,}283$.',
          'Esquecer que $T$ é inversamente proporcional à RPM (dobrar RPM corta $T$ pela metade).'
        ],
        experimentos: [
          'Compare $60$, $600$ e $1800\\,\\text{rpm}$ e observe os múltiplos exatos em $f$, $\\omega$ e $T$.',
          'Teste $3600\\,\\text{rpm}$ (motor 2 polos em 60 Hz) e confira $f = 60\\,\\text{Hz}$ exatos.'
        ],
        aplicacoes: [
          'Seleção de motores de indução (2, 4, 6 polos) e inversores de frequência (VFD).',
          'Análise de vibração em máquinas rotativas (picos 1×RPM, 2×RPM).'
        ]
      }),

      raios: sm({
        equacoes: '$\\omega = \\text{cte} \\implies v(r) = \\omega\\,r \\qquad a_c(r) = \\omega^2\\,r \\qquad \\dfrac{v_2}{v_1} = \\dfrac{a_{c2}}{a_{c1}} = \\dfrac{r_2}{r_1}$',
        svg: S(580, 175,
          rect(16, 18, 226, 138, C.card, C.grid, 1, 8) +
          circ(128, 92, 54, 'rgba(154,52,18,0.08)', C.pri, 2) +
          ln(128, 92, 182, 92, C.sec, 1.8) +
          circ(150, 92, 5, C.ok, '#FFF', 1) + txt(150, 108, 'r₁', C.ok, 8.8, 'middle', 800, MONO) +
          circ(182, 92, 5, C.acc, '#FFF', 1) + txt(182, 108, 'r₂', C.acc, 8.8, 'middle', 800, MONO) +
          arr(150, 88, 150, 70, C.ok, 2, 'v₁', 138, 72, 'end') +
          arr(182, 88, 182, 46, C.acc, 2.2, 'v₂', 190, 56, 'start') +
          txt(128, 34, 'Corpo Rígido (ω comum)', C.ink, 9.6, 'middle', 800) +
          rect(258, 18, 306, 138, C.card, C.grid, 1, 8) +
          txt(411, 34, 'Crescimento Linear com r!', C.ink, 9.8, 'middle', 800) +
          ln(286, 130, 540, 130, C.sec, 1.2) + ln(292, 136, 292, 48, C.sec, 1.2) +
          ln(292, 130, 520, 72, C.pri, 2.3) + txt(524, 75, 'v(r)', C.pri, 9, 'start', 800, MONO) +
          ln(292, 130, 520, 48, C.blu, 2.3, '5,3') + txt(524, 52, 'a_c(r)', C.blu, 9, 'start', 800, MONO) +
          circ(368, 111, 4, C.ok, '#FFF', 1) + circ(474, 84, 4, C.acc, '#FFF', 1) +
          txt(368, 144, 'r₁', C.ok, 9, 'middle', 800, MONO) + txt(474, 144, 'r₂', C.acc, 9, 'middle', 800, MONO),
          'Pontos r1 e r2 solidários em plataforma giratória e retas v(r), ac(r)'
        ),
        svgLegenda: 'Como todos os pontos do disco compartilham a mesma velocidade angular $\\omega$, tanto $v(r)$ quanto $a_c(r)$ são retas passando pela origem com inclinações $\\omega$ e $\\omega^2$.',
        teoria: [
          '<strong>Vínculo rígido:</strong> dois pontos no mesmo rotor giram o mesmo ângulo $\\Delta\\theta$ no mesmo $\\Delta t$, logo $\\omega_1 = \\omega_2 = \\omega$.',
          '<strong>Linearidade em $r$:</strong> $v(r) = \\omega r$ e $a_c(r) = \\omega^2 r$. Dobrar o raio dobra $v$ <em>e</em> dobra $a_c$ (se $\\omega$ for mantida fixa!).',
          '<strong>Contraste essencial:</strong> a fórmula $a_c = v^2/r$ só sugere queda com $1/r$ quando $v$ é fixo (ex.: carro numa curva em velocidade constante).'
        ],
        simulacao: [
          'Os marcadores verde ($r_1$) e âmbar ($r_2$) giram presos ao mesmo raio geométrico, acompanhados de cursores sincronizados nos gráficos lineares $v(r)$ e $a_c(r)$.'
        ],
        exemplo: [
          'Padrão: $\\omega = 40\\,\\text{rad/s}$, $r_1 = 0{,}10\\,\\text{m}$, $r_2 = 0{,}25\\,\\text{m}$ (razão $2{,}5\\times$).',
          'Ponto 1: $v_1 = 4{,}0\\,\\text{m/s}$, $a_{c1} = 1600 \\times 0{,}10 = \\mathbf{160\\,\\text{m/s}^2}$ ($16{,}3\\,g$).',
          'Ponto 2: $v_2 = 10{,}0\\,\\text{m/s}$ ($2{,}5\\times$), $a_{c2} = 1600 \\times 0{,}25 = \\mathbf{400\\,\\text{m/s}^2}$ ($40{,}8\\,g$, também $2{,}5\\times$!).'
        ],
        armadilhas: [
          'Dizer que $a_c$ diminui ao afastar do centro de um disco rígido (erro por usar $v^2/r$ ignorando que $v$ cresce com $r$!).'
        ],
        experimentos: [
          'Dobre $\\omega$ de $20$ para $40\\,\\text{rad/s}$ e observe $v$ dobrar enquanto $a_c$ quadruplica.',
          'Posicione $r_2 = 2r_1$ e confirme que a razão $v_2/v_1 = a_{c2}/a_{c1} = 2{,}00$.'
        ],
        aplicacoes: [
          'Cálculo de tensões centrífugas em pás de turbinas, hélices e discos de serra.',
          'Gradiente de gravidade artificial em estações espaciais rotativas.'
        ]
      })
    },

    /* ==================== M6 — TRANSMISSÃO POR POLIAS & ENGRENAGENS ==================== */
    m6: {
      correia: sm({
        equacoes: '$v = \\omega_1 r_1 = \\omega_2 r_2 \\qquad i = \\dfrac{\\omega_1}{\\omega_2} = \\dfrac{r_2}{r_1} = \\dfrac{\\tau_2}{\\tau_1} \\;(\\text{ideal})$',
        svg: S(580, 175,
          rect(16, 18, 286, 138, C.card, C.grid, 1, 8) +
          txt(159, 34, 'Correia Aberta (mesmo sentido)', C.ink, 9.8, 'middle', 800) +
          circ(92, 92, 22, 'rgba(154,52,18,0.12)', C.pri, 2.2) + txt(92, 95, 'r₁', C.pri, 9.5, 'middle', 800, MONO) +
          circ(218, 92, 42, 'rgba(37,99,235,0.12)', C.blu, 2.2) + txt(218, 95, 'r₂', C.blu, 10, 'middle', 800, MONO) +
          ln(92, 70, 218, 50, C.ink, 2.4) + ln(92, 114, 218, 134, C.ink, 2.4) +
          arr(142, 62, 174, 57, C.acc, 2.2, 'v comum', 156, 51) +
          txt(92, 146, 'ω₁ maior', C.pri, 8.5, 'middle', 700, MONO) + txt(218, 148, 'ω₂ menor', C.blu, 8.5, 'middle', 700, MONO) +
          rect(318, 18, 246, 138, C.card, C.grid, 1, 8) +
          txt(441, 34, 'Correia Cruzada (inverte sentido)', C.ink, 9.8, 'middle', 800) +
          circ(376, 92, 20, 'rgba(154,52,18,0.12)', C.pri, 2.2) +
          circ(492, 92, 38, 'rgba(37,99,235,0.12)', C.blu, 2.2) +
          ln(376, 72, 492, 130, C.ink, 2.2) + ln(376, 112, 492, 54, C.ink, 2.2) +
          circ(426, 96, 4.5, C.bad, '#FFF', 1) + txt(426, 113, 'desgaste', C.bad, 7.8, 'middle', 700) +
          txt(376, 145, 'ω₁ (+)', C.pri, 8.8, 'middle', 800, MONO) + txt(492, 145, 'ω₂ (−)', C.bad, 8.8, 'middle', 800, MONO),
          'Transmissão por correia aberta e cruzada'
        ),
        svgLegenda: 'Sem escorregamento, a velocidade tangencial $v$ é idêntica na periferia das duas polias. A correia cruzada inverte o sentido de rotação da movida e adiciona atrito no ponto de cruzamento.',
        teoria: [
          '<strong>Vínculo periférico:</strong> pontos da correia não escorregam nas gargantas, logo $v = \\omega_1 r_1 = \\omega_2 r_2$.',
          '<strong>Relação de transmissão:</strong> $i = \\omega_1/\\omega_2 = r_2/r_1$. Como a potência ideal conserva-se ($P = \\tau_1\\omega_1 = \\tau_2\\omega_2$), o torque multiplica-se por $i$!',
          '<strong>Aberta vs. cruzada:</strong> correia aberta preserva sentido e minimiza desgaste; cruzada aumenta ângulo de abraçamento e inverte $\\omega_2$, porém sofre abrasão no cruzamento.'
        ],
        simulacao: [
          'Os traços móveis sobre a correia deslocam-se exatamente com a velocidade linear periférica $v$, travados às rotações angulares $\\omega_1$ e $\\omega_2$ das duas polias.',
          'Alternar <em>Correia cruzada</em> inverte instantaneamente o sinal de $\\omega_2$ preservando o módulo de $v$.'
        ],
        exemplo: [
          'Padrão: $r_1 = 0{,}10\\,\\text{m}$, $r_2 = 0{,}25\\,\\text{m}$, $\\omega_1 = 12\\,\\text{rad/s}$.',
          'Velocidade da correia: $v = 12 \\times 0{,}10 = \\mathbf{1{,}20\\,\\text{m/s}}$.',
          'Razão de transmissão: $i = 0{,}25/0{,}10 = \\mathbf{2{,}50:1}$ (redutora).',
          'Saída: $\\omega_2 = 12 / 2{,}50 = \\mathbf{4{,}80\\,\\text{rad/s}}$ (torque ideal $2{,}50\\times$ maior!).'
        ],
        armadilhas: [
          'Inverter a razão ($r_1/r_2$ em vez de $r_2/r_1$): lembre que a polia <em>maior</em> sempre gira mais devagar!',
          'Ignorar o deslizamento real (<em>creep</em> elástico de $\\sim 1\\text{–}3\\%$) em correias trapezoidais sob carga.'
        ],
        experimentos: [
          'Marque <strong>Correia cruzada</strong> e observe o sentido de giro inverter mantendo exatamente $v = 1{,}20\\,\\text{m/s}$.',
          'Faça $r_1 > r_2$ (multiplicadora) e confirme $\\omega_2 > \\omega_1$ com redução de torque.'
        ],
        aplicacoes: [
          'Compressores, furadeiras de bancada, ventiladores industriais e acionamento de acessórios automotivos.'
        ]
      }),

      eng: sm({
        equacoes: '$m = \\dfrac{d_p}{Z} \\qquad v_P = \\omega_1 r_{p1} = \\omega_2 r_{p2} \\qquad \\dfrac{\\omega_2}{\\omega_1} = -\\dfrac{Z_1}{Z_2} \\qquad i = \\dfrac{Z_2}{Z_1}$',
        svg: S(580, 175,
          rect(16, 18, 300, 138, C.card, C.grid, 1, 8) +
          txt(166, 34, 'Círculos Primitivos Tangentes em P', C.ink, 9.8, 'middle', 800) +
          circ(116, 94, 34, 'rgba(154,52,18,0.12)', C.pri, 2, '5,3') +
          circ(208, 94, 58, 'rgba(37,99,235,0.1)', C.blu, 2, '5,3') +
          circ(150, 94, 4.8, C.bad, '#FFF', 1.2) +
          txt(150, 79, 'P (contato)', C.bad, 8.2, 'middle', 800) +
          txt(116, 98, 'Z₁', C.pri, 10.5, 'middle', 800, MONO) +
          txt(208, 98, 'Z₂', C.blu, 11.5, 'middle', 800, MONO) +
          arr(150, 94, 150, 136, C.ok, 2.2, 'v_P', 162, 132, 'start') +
          dim(116, 146, 208, 146, 'a = m(Z₁+Z₂)/2', C.sec, 10) +
          rect(332, 18, 232, 138, C.card, C.grid, 1, 8) +
          txt(448, 34, 'Condição de Engrenamento', C.ink, 9.8, 'middle', 800) +
          txt(348, 62, '• Mesmo módulo m = d_p / Z', C.pri, 9, 'start', 700, MONO) +
          txt(348, 84, '• Rolamento puro em P', C.ok, 9, 'start', 700, MONO) +
          txt(348, 106, '• Sentido SEMPRE invertido', C.bad, 9, 'start', 700, MONO) +
          txt(348, 128, '• τ₂/τ₁ = Z₂/Z₁ (ideal)', C.blu, 9, 'start', 700, MONO),
          'Par de engrenagens externas com círculos primitivos tangentes'
        ),
        svgLegenda: 'Os dentes engrenam mantendo tangência exata no ponto primitivo $P$, onde ambas as rodas compartilham a velocidade $v_P$ e invertem obrigatoriamente o sentido de giro.',
        teoria: [
          '<strong>Módulo normalizado:</strong> duas rodas só engrenam se tiverem o mesmo módulo $m = d_p/Z$ (mesmo passo circular $p = \\pi m$).',
          '<strong>Cinemática sem escorregamento:</strong> no ponto $P$, $v_P = \\omega_1 (mZ_1/2) = -\\omega_2 (mZ_2/2) \\implies \\omega_2/\\omega_1 = -Z_1/Z_2$.',
          '<strong>Distância entre centros:</strong> $a = r_{p1} + r_{p2} = \\frac{m(Z_1 + Z_2)}{2}$.'
        ],
        simulacao: [
          'Os perfis de dentes são traçados em geometria trapezoidal/involutiva sincronizada com fase exata no ponto $P$ (dente ↔ vão).',
          'Ative <em>Primitivos &amp; contatos</em> para evidenciar os círculos tracejados e o vetor velocidade $v_P$.'
        ],
        exemplo: [
          'Padrão: $Z_1 = 20$ dentes, $Z_2 = 60$ dentes, $\\omega_1 = 12\\,\\text{rad/s}$.',
          'Relação: $i = Z_2/Z_1 = 60/20 = \\mathbf{3{,}00:1}$.',
          'Saída: $\\omega_2 = -12 / 3 = \\mathbf{-4{,}00\\,\\text{rad/s}}$ (sentido oposto, torque ideal $3\\times$ maior).'
        ],
        armadilhas: [
          'Esquecer o sinal negativo na transmissão externa (inversão de sentido!).',
          'Tentar montar rodas de módulos diferentes (dentes travam ou não alcançam!).'
        ],
        experimentos: [
          'Com $Z_1 = 20$ e $Z_2 = 60$, acompanhe a marca de fase da coroa completar exatamente 1 volta a cada 3 voltas do pinhão.',
          'Ative/desative a sobreposição dos primitivos para inspecionar o encaixe no ponto $P$.'
        ],
        aplicacoes: [
          'Caixas de câmbio automotivas, redutores industriais helicoidais e relojoaria de precisão.'
        ]
      }),

      redutor: sm({
        equacoes: '$\\omega_B = \\omega_C \\;\\text{(mesmo eixo)} \\qquad i_{\\text{total}} = i_1 \\cdot i_2 = \\dfrac{Z_B}{Z_A}\\cdot\\dfrac{Z_D}{Z_C} \\qquad N_{\\text{out}} = +\\dfrac{N_{\\text{in}}}{i_{\\text{total}}}$',
        svg: S(580, 175,
          rect(16, 18, 548, 138, C.card, C.grid, 1, 8) +
          txt(290, 34, 'Corte Axial — Trem Composto de 2 Estágios (B e C solidários!)', C.ink, 9.8, 'middle', 800) +
          // Eixo entrada A
          ln(66, 62, 160, 62, C.sec, 4) + rect(116, 46, 16, 32, C.pri, C.ink, 1.2, 2) + txt(124, 42, 'A (in)', C.pri, 8.5, 'middle', 800, MONO) +
          // Eixo intermediário B-C
          ln(116, 102, 410, 102, C.sec, 4.5) +
          rect(116, 78, 16, 48, C.blu, C.ink, 1.2, 2) + txt(124, 140, 'B', C.blu, 9, 'middle', 800, MONO) +
          rect(326, 86, 16, 32, C.acc, C.ink, 1.2, 2) + txt(334, 140, 'C', C.acc, 9, 'middle', 800, MONO) +
          txt(228, 95, 'ω_B = ω_C (eixo comum)', C.ink, 8.6, 'middle', 800, MONO) +
          // Eixo saída D
          ln(326, 134, 492, 134, C.sec, 4) + rect(326, 118, 16, 32, C.ok, C.ink, 1.2, 2) + txt(354, 146, 'D (out)', C.ok, 8.5, 'start', 800, MONO) +
          txt(486, 76, 'Plano 1: A ↔ B (i₁)', C.pri, 9, 'middle', 700, MONO) +
          txt(486, 98, 'Plano 2: C ↔ D (i₂)', C.ok, 9, 'middle', 700, MONO) +
          txt(486, 120, 'i_tot = i₁ · i₂', C.blu, 10, 'middle', 800, MONO),
          'Corte axial de redutor composto de 2 estágios'
        ),
        svgLegenda: 'A redução é compactada usando dois planos axiais distintos: B e C compartilham o mesmo eixo intermediário ($\\omega_B = \\omega_C$), multiplicando as razões $i_1$ e $i_2$.',
        teoria: [
          '<strong>Vínculo coaxial:</strong> como B e C estão chavetadas ao mesmo eixo, giram juntas ($\\omega_B = \\omega_C$) e transmitem o mesmo torque.',
          '<strong>Produto das razões:</strong> $i_{\\text{total}} = i_1\\cdot i_2$. Com 2 engrenamentos externos (número par), a saída D gira no <strong>mesmo sentido</strong> da entrada A!'
        ],
        simulacao: [
          'Permite alternar entre <em>Vista Frontal + Corte Axial</em> (evidenciando os planos paralelos) e estágios separados.',
          'Todos os 4 dentes/rodas giram sincronizados às rotações $N_{\\text{in}}$, $N_{\\text{int}} = N_{\\text{in}}/i_1$ e $N_{\\text{out}} = N_{\\text{in}}/(i_1 i_2)$.'
        ],
        exemplo: [
          'Padrão: $i_1 = 3$, $i_2 = 4$, $N_{\\text{in}} = 1800\\,\\text{rpm}$.',
          'Eixo intermediário: $N_{\\text{int}} = 1800/3 = \\mathbf{600\\,\\text{rpm}}$ (sentido inverso).',
          'Razão total: $i_{\\text{total}} = 3 \\times 4 = \\mathbf{12:1}$.',
          'Saída: $N_{\\text{out}} = 1800/12 = \\mathbf{+150\\,\\text{rpm}}$ (mesmo sentido da entrada!).'
        ],
        armadilhas: [
          'Somar $i_1 + i_2$ em vez de multiplicar $i_1 \\cdot i_2$.',
          'Aplicar relação de engrenamento entre B e C (elas não se tocam — compartilham o eixo!).'
        ],
        experimentos: [
          'Alterne entre corte axial e vista de estágios para fixar que A↔B e C↔D ficam em planos distintos.',
          'Ajuste $i_1 = 4, i_2 = 5$ ($20:1$) e compare com a dificuldade física de fazer $20:1$ num único par.'
        ],
        aplicacoes: [
          'Redutores industriais de eixos paralelos, talhas elétricas, betoneiras e transmissões automotivas.'
        ]
      }),

      caixas: sm({
        equacoes: '$\\tau_{\\text{out}} = \\tau_{\\text{in}}\\,|i_{\\text{total}}|\\,\\eta^n \\qquad \\text{Willis:}\\;\\omega_R Z_R + \\omega_S Z_S = \\omega_C(Z_S + Z_R)$',
        svg: S(580, 175,
          rect(16, 18, 268, 138, C.card, C.grid, 1, 8) +
          txt(150, 34, 'Trem Planetário (Sol, Planetas, Anel)', C.ink, 9.6, 'middle', 800) +
          circ(150, 94, 48, 'rgba(37,99,235,0.08)', C.blu, 2.5, '6,3') +
          circ(150, 94, 15, C.pri, '#FFF', 1.2) + txt(150, 97, 'S', '#FFF', 8.5, 'middle', 800) +
          circ(150, 62, 13, C.acc, '#FFF', 1.2) + txt(150, 65, 'P', '#FFF', 8, 'middle', 800) +
          circ(122, 110, 13, C.acc, '#FFF', 1.2) + txt(122, 113, 'P', '#FFF', 8, 'middle', 800) +
          circ(178, 110, 13, C.acc, '#FFF', 1.2) + txt(178, 113, 'P', '#FFF', 8, 'middle', 800) +
          txt(206, 62, 'Anel (R)', C.blu, 8.2, 'start', 800) +
          txt(150, 150, 'Portador (C) une os 3 planetas', C.sec, 8, 'middle') +
          rect(300, 18, 264, 138, C.card, C.grid, 1, 8) +
          txt(432, 34, '6 Arquiteturas do Atlas', C.ink, 9.8, 'middle', 800) +
          txt(316, 58, '1. Par Simples        i = Z₂/Z₁', C.ink, 8.8, 'start', 700, MONO) +
          txt(316, 76, '2. Roda Louca         mesmo sentido', C.ink, 8.8, 'start', 700, MONO) +
          txt(316, 94, '3. Coaxial 2 Est.     Z_A+Z_B=Z_C+Z_D', C.blu, 8.8, 'start', 700, MONO) +
          txt(316, 112, '4. 3 Estágios         inverte sentido', C.ink, 8.8, 'start', 700, MONO) +
          txt(316, 130, '5. Sem-Fim (90°)      η menor (atrito)', C.bad, 8.8, 'start', 700, MONO) +
          txt(316, 148, '6. Planetário         3 modos Willis', C.ok, 8.8, 'start', 700, MONO),
          'Esquema planetário e resumo das 6 arquiteturas de caixas de redução'
        ),
        svgLegenda: 'O Atlas compara em um único painel as seis topologias clássicas de engenharia mecânica — incluindo a inversão de modo do trem epicicloidal (Willis).',
        teoria: [
          '<strong>Rendimento em série:</strong> perdas multiplicam-se ($\\eta_{\\text{total}} = \\eta^n$). Na rosca sem-fim, o deslizamento helicoidal derruba $\\eta$ mas pode gerar <em>autotravamento</em>.',
          '<strong>Equação de Willis (planetário):</strong> travando o Anel ($\\omega_R=0$), obtém-se redução forte no mesmo sentido ($i = 1 + Z_R/Z_S$); travando o Portador ($\\omega_C=0$), inverte-se o sentido ($i = -Z_R/Z_S$).'
        ],
        simulacao: [
          'Renderiza geometricamente cada uma das 6 arquiteturas com rotação real proporcional a $N_{\\text{in}}$ e cálculo instantâneo de $N_{\\text{out}}$ e ganho de torque com rendimento $\\eta$.'
        ],
        exemplo: [
          'No <strong>Par Simples</strong> padrão ($Z_1=14, Z_2=42, N_{\\text{in}}=1800\\,\\text{rpm}, \\eta=96\\%$): $i = 3{,}00:1$, $N_{\\text{out}} = -600\\,\\text{rpm}$ e ganho de torque $= 3 \\times 0{,}96 = \\mathbf{2{,}88\\times}$.'
        ],
        armadilhas: [
          'Desconsiderar perdas por atrito (crítico em rosca sem-fim e trens de vários estágios).',
          'Esquecer a restrição de concentricidade $Z_A + Z_B = Z_C + Z_D$ em redutores coaxiais.'
        ],
        experimentos: [
          'Selecione <strong>Planetário</strong> e alterne o elemento fixo entre <em>Anel</em>, <em>Portador</em> e <em>Sol</em>.',
          'Compare o rendimento $\\eta$ e o ganho de torque real da <em>Rosca Sem-Fim</em> contra o <em>Coaxial</em>.'
        ],
        aplicacoes: [
          'Câmbios automáticos epicicloidais, redutores de turbinas eólicas, cubos de bicicletas e robôs colaborativos.'
        ]
      })
    },

    /* ==================== M7 — MOMENTO DE INÉRCIA & ROLAMENTO ==================== */
    m7: {
      geom: sm({
        equacoes: '$I = \\int r^2\\,dm = c\\,M R^2 \\qquad k = \\sqrt{\\dfrac{I}{M}} = \\sqrt{c}\\,R \\qquad \\alpha = \\dfrac{\\tau}{I}$',
        svg: S(580, 175,
          rect(16, 18, 548, 138, C.card, C.grid, 1, 8) +
          txt(290, 34, 'Comparação das 6 Geometrias Clássicas (mesmos M e R)', C.ink, 9.8, 'middle', 800) +
          txt(34, 56, 'Barra (L=2R)', C.ink, 8.8, 'start', 700, MONO) + rect(150, 46, 108, 12, C.ok, 'none', 0, 3) + txt(268, 56, '0,33 MR² (⅓)', C.ok, 8.8, 'start', 800, MONO) +
          txt(34, 74, 'Esfera Maciça', C.ink, 8.8, 'start', 700, MONO) + rect(150, 64, 129, 12, C.blu, 'none', 0, 3) + txt(288, 74, '0,40 MR² (⅖)', C.blu, 8.8, 'start', 800, MONO) +
          txt(34, 92, 'Disco/Cil. Mac.', C.ink, 8.8, 'start', 700, MONO) + rect(150, 82, 162, 12, C.pri, 'none', 0, 3) + txt(322, 92, '0,50 MR² (½)', C.pri, 8.8, 'start', 800, MONO) +
          txt(34, 110, 'Casca Esférica', C.ink, 8.8, 'start', 700, MONO) + rect(150, 100, 215, 12, C.acc, 'none', 0, 3) + txt(374, 110, '0,67 MR² (⅔)', C.acc, 8.8, 'start', 800, MONO) +
          txt(34, 128, 'Cil. Oco (0,6R)', C.ink, 8.8, 'start', 700, MONO) + rect(150, 118, 220, 12, C.bad, 'none', 0, 3) + txt(380, 128, '0,68 MR²', C.bad, 8.8, 'start', 800, MONO) +
          txt(34, 146, 'Anel/Aro Fino', C.ink, 8.8, 'start', 700, MONO) + rect(150, 136, 324, 12, C.bad, 'none', 0, 3) + txt(484, 146, '1,00 MR²', C.bad, 8.8, 'start', 800, MONO),
          'Gráfico comparativo do fator geométrico c nas 6 geometrias clássicas'
        ),
        svgLegenda: 'Quanto mais longe do eixo a massa estiver concentrada, maior é $c = I/(MR^2)$, maior o raio de giração $k$ e menor a aceleração angular $\\alpha = \\tau/I$.',
        teoria: [
          '<strong>Distribuição radial:</strong> $r^2$ pesa quadraticamente a distância ao eixo — deslocar massa para a borda encarece fortemente o giro.',
          '<strong>Raio de giração:</strong> $k = \\sqrt{I/M}$ é o raio de um aro equivalente fino de mesma massa $M$ e mesma inércia $I$.',
          '<strong>Segunda Lei para rotação:</strong> sob mesmo torque $\\tau$, a barra ($c=1/3$) acelera <strong>$3\\times$ mais rápido</strong> que o anel ($c=1$)!'
        ],
        simulacao: [
          'Os 6 sólidos giram simultaneamente lado a lado sob o mesmo torque $\\tau$ selecionado, evidenciando diretamente a hierarquia de $\\alpha = \\tau/I$.'
        ],
        exemplo: [
          'Padrão: $M = 10\\,\\text{kg}, R = 0{,}40\\,\\text{m}, \\tau = 8{,}0\\,\\text{N}\\cdot\\text{m}$ ($MR^2 = 1{,}60\\,\\text{kg}\\cdot\\text{m}^2$).',
          'Disco maciço: $I = 0{,}50(1{,}60) = \\mathbf{0{,}80\\,\\text{kg}\\cdot\\text{m}^2}$, $\\alpha = 8/0{,}80 = \\mathbf{10{,}0\\,\\text{rad/s}^2}$, $k = 0{,}283\\,\\text{m}$.',
          'Anel fino: $I = 1{,}00(1{,}60) = \\mathbf{1{,}60\\,\\text{kg}\\cdot\\text{m}^2}$, $\\alpha = 8/1{,}60 = \\mathbf{5{,}0\\,\\text{rad/s}^2}$, $k = 0{,}400\\,\\text{m}$.'
        ],
        armadilhas: [
          'Confundir inércia de <em>massa</em> ($\\text{kg}\\cdot\\text{m}^2$) com inércia de <em>área</em> ($\\text{m}^4$) de Resistência dos Materiais.',
          'Usar apenas $c$ para comparar corpos com raios $R$ ou massas $M$ distintos.'
        ],
        experimentos: [
          'Dobre $R$ de $0{,}20$ para $0{,}40\\,\\text{m}$ e confirme que $I$ quadruplica ($4\\times$) e $\\alpha$ cai a $1/4$.',
          'Compare a casca esférica ($0{,}67$) com o cilindro oco ($0{,}68$): praticamente idênticos sob o mesmo torque!'
        ],
        aplicacoes: [
          'Projeto de volantes de inércia (maior $c$ armazena mais energia por kg!), rodas automotivas e braços robóticos (menor $c$ acelera mais rápido!).'
        ]
      }),

      rampa: sm({
        equacoes: '$a = \\dfrac{g\\sin\\theta}{1 + c} \\qquad \\dfrac{E_{\\text{rot}}}{E_{\\text{total}}} = \\dfrac{c}{1+c} \\qquad \\mu_{\\min} = \\dfrac{c}{1+c}\\,\\tan\\theta$',
        svg: S(580, 175,
          rect(16, 18, 300, 138, C.card, C.grid, 1, 8) +
          path('M38,142 L286,142 L286,44 Z', 'rgba(148,163,184,0.16)', C.sec, 1.5) +
          circ(114, 100, 14, C.blu, C.ink, 1.2) + txt(114, 80, 'Esfera', C.blu, 8, 'middle', 800) +
          circ(170, 78, 14, C.pri, C.ink, 1.2) + txt(170, 58, 'Disco', C.pri, 8, 'middle', 800) +
          circ(224, 57, 14, 'none', C.bad, 3.5) + txt(224, 38, 'Anel', C.bad, 8, 'middle', 800) +
          txt(84, 134, 'θ', C.sec, 9.5, 'middle', 800, MONO) +
          txt(166, 154, 'Independe de M e R!', C.ok, 8.8, 'middle', 800) +
          rect(332, 18, 232, 138, C.card, C.grid, 1, 8) +
          txt(448, 34, 'Partição E_trans vs. E_rot', C.ink, 9.6, 'middle', 800) +
          txt(348, 60, 'Esfera (c=0,4)', C.blu, 8.5, 'start', 700, MONO) +
          rect(348, 65, 138, 14, C.ok, 'none', 0, 2) + rect(486, 65, 55, 14, C.blu, 'none', 0, 2) +
          txt(348, 96, 'Disco (c=0,5)', C.pri, 8.5, 'start', 700, MONO) +
          rect(348, 101, 129, 14, C.ok, 'none', 0, 2) + rect(477, 101, 64, 14, C.pri, 'none', 0, 2) +
          txt(348, 132, 'Anel (c=1,0)', C.bad, 8.5, 'start', 700, MONO) +
          rect(348, 137, 97, 14, C.ok, 'none', 0, 2) + rect(445, 137, 96, 14, C.bad, 'none', 0, 2),
          'Corrida de rolamento puro na rampa e frações energéticas'
        ),
        svgLegenda: 'A esfera vence sempre porque apenas $28{,}6\\%$ da energia vai para rotação; o anel perde porque $50\\%$ precisa girar sua borda — e ainda exige o maior atrito $\\mu_{\\min}$.',
        teoria: [
          '<strong>Energia no rolamento puro:</strong> com $v = \\omega R$, $mgh = \\frac{1}{2}mv^2(1 + c) \\implies a = \\frac{g\\sin\\theta}{1+c}$.',
          '<strong>Atrito necessário:</strong> $f_e = c\\,ma = \\frac{c}{1+c}mg\\sin\\theta \\le \\mu_e mg\\cos\\theta \\implies \\mu_{\\min} = \\frac{c}{1+c}\\tan\\theta$.'
        ],
        simulacao: [
          'As três seções transversais rolam juntas com ângulo $\\phi = s/R$ travado ao deslocamento na rampa inclinada no ângulo real $\\theta$.'
        ],
        exemplo: [
          'Padrão: $\\theta = 25^\\circ$ ($\\sin 25^\\circ = 0{,}4226$, $\\tan 25^\\circ = 0{,}4663$).',
          'Esfera ($c=0{,}4$): $a = 2{,}96\\,\\text{m/s}^2$, $\\mu_{\\min} = 0{,}133$.',
          'Disco ($c=0{,}5$): $a = 2{,}76\\,\\text{m/s}^2$, $\\mu_{\\min} = 0{,}155$.',
          'Anel ($c=1{,}0$): $a = 2{,}07\\,\\text{m/s}^2$, $\\mu_{\\min} = 0{,}233$.'
        ],
        armadilhas: [
          'Achar que o atrito estático dissipa energia no rolamento puro (ele realiza trabalho <em>nulo</em> pois o ponto de contato não desliza!).'
        ],
        experimentos: [
          'Eleve $\\theta$ para $45^\\circ$ ($\\tan 45^\\circ = 1$) e veja $\\mu_{\\min}$ do anel atingir exatamente $0{,}500$!'
        ],
        aplicacoes: [
          'Rolamentos de esferas/roletes, engenharia automotiva (reduzir massa rotativa nas rodas!) e classificação de peças em rampas.'
        ]
      }),

      part: sm({
        equacoes: '$I = \\sum_i m_i r_i^2 = m_1 r_1^2 + m_2 r_2^2 \\qquad k = \\sqrt{\\dfrac{I}{m_1 + m_2}}$',
        svg: S(580, 175,
          rect(16, 18, 286, 138, C.card, C.grid, 1, 8) +
          ln(159, 36, 159, 146, C.sec, 3) +
          '<ellipse cx="159" cy="96" rx="92" ry="26" fill="none" stroke="' + C.acc + '" stroke-width="1.3" stroke-dasharray="4,3"/>' +
          '<ellipse cx="159" cy="96" rx="48" ry="14" fill="none" stroke="' + C.ok + '" stroke-width="1.3" stroke-dasharray="4,3"/>' +
          ln(159, 96, 207, 96, C.ok, 2.2) + circ(207, 96, 7, C.ok, '#FFF', 1.2) + txt(218, 99, 'm₁', C.ok, 9, 'start', 800, MONO) +
          ln(159, 96, 86, 114, C.acc, 2.2) + circ(86, 114, 10, C.acc, '#FFF', 1.2) + txt(72, 117, 'm₂', C.acc, 9, 'end', 800, MONO) +
          path('M138,52 A28,9 0 1,1 180,52', 'none', C.pri, 2) + txt(159, 46, 'ω', C.pri, 9.5, 'middle', 800, MONO) +
          txt(159, 148, 'Eixo vertical FIXO (órbitas centradas)', C.sec, 8.2, 'middle', 700) +
          rect(318, 18, 246, 138, C.card, C.grid, 1, 8) +
          txt(441, 34, 'Sensibilidade Quadrática em r', C.ink, 9.6, 'middle', 800) +
          txt(334, 62, 'Dobrar m₂  →  I₂ × 2', C.acc, 9.5, 'start', 700, MONO) +
          txt(334, 88, 'Dobrar r₂  →  I₂ × 4  (!)', C.bad, 9.5, 'start', 800, MONO) +
          txt(334, 118, 'I₁ = m₁ r₁²   |   I₂ = m₂ r₂²', C.ink, 8.8, 'start', 700, MONO) +
          txt(334, 142, 'Eixo fixo ⇒ r não muda com m', C.blu, 8.4, 'start', 700, MONO),
          'Sistema discreto de duas partículas em eixo fixo em perspectiva 3D'
        ),
        svgLegenda: 'Perspectiva 3D com ordenação de profundidade (<em>z-sort</em>): as órbitas elípticas e a seta curva de $\\omega$ compartilham exatamente a mesma inclinação visual em torno do eixo fixo.',
        teoria: [
          '<strong>Definição discreta:</strong> $I = \\sum m_i r_i^2$. A distância $r_i$ é medida perpendicularmente ao eixo de rotação fixo.',
          '<strong>Eixo mancalado vs. sistema livre:</strong> como o eixo é rigidamente fixo, variar $m_1$ ou $m_2$ <em>não desloca as órbitas</em> — altera apenas $I$ e $k$.'
        ],
        simulacao: [
          'As esferas e hastes usam <em>z-sort</em>: passam atrás do eixo encolhendo levemente e à frente crescendo com sombra projetada.'
        ],
        exemplo: [
          'Padrão: $m_1 = 2\\,\\text{kg}, r_1 = 0{,}30\\,\\text{m}$ e $m_2 = 4\\,\\text{kg}, r_2 = 0{,}60\\,\\text{m}$.',
          'Parcelas: $I_1 = 2(0{,}09) = \\mathbf{0{,}18\\,\\text{kg}\\cdot\\text{m}^2}$ e $I_2 = 4(0{,}36) = \\mathbf{1{,}44\\,\\text{kg}\\cdot\\text{m}^2}$.',
          'Total: $I = \\mathbf{1{,}62\\,\\text{kg}\\cdot\\text{m}^2}$ e raio de giração $k = \\sqrt{1{,}62/6} = \\mathbf{0{,}520\\,\\text{m}}$.'
        ],
        armadilhas: [
          'Confundir centro de massa (linear em $r$) com raio de giração (quadrático em $r$).',
          'Esquecer de elevar $r_i$ ao quadrado.'
        ],
        experimentos: [
          'Compare dobrar $m_2$ vs. dobrar $r_2$ e veja a fatia de $I_2$ disparar pelo termo $r_2^2$.'
        ],
        aplicacoes: [
          'Balanceamento de rotores, cálculo de inércia de braços articulados e hélices de drones.'
        ]
      })
    },

    /* ==================== M8 — TEOREMA DE STEINER (EIXOS PARALELOS) ==================== */
    m8: {
      placa: sm({
        equacoes: '$I_{\\text{CM}} = \\dfrac{M(a^2 + b^2)}{12} \\qquad I_O = I_{\\text{CM}} + M d^2 \\qquad (I_{\\min} = I_{\\text{CM}}\\text{ em }d=0)$',
        svg: S(580, 175,
          rect(16, 18, 250, 138, C.card, C.grid, 1, 8) +
          rect(82, 58, 128, 56, 'rgba(154,52,18,0.16)', C.pri, 2, 4) +
          circ(146, 86, 4.5, C.ok, '#FFF', 1) + txt(146, 102, 'CM', C.ok, 8.8, 'middle', 800) +
          circ(198, 86, 5, C.bad, '#FFF', 1) + txt(198, 102, 'O', C.bad, 8.8, 'middle', 800) +
          dim(146, 70, 198, 70, 'd', C.acc, -5) +
          dim(82, 128, 210, 128, 'a', C.sec, 12) +
          txt(72, 88, 'b', C.sec, 9, 'end', 800, MONO) +
          rect(282, 18, 282, 138, C.card, C.grid, 1, 8) +
          txt(423, 34, 'Crescimento Parabólico: I_O(d) = I_CM + Md²', C.ink, 9.5, 'middle', 800) +
          ln(306, 134, 544, 134, C.sec, 1.2) + ln(312, 138, 312, 46, C.sec, 1.2) +
          ln(312, 110, 536, 110, C.ok, 1.4, '4,3') + txt(536, 104, 'I_CM', C.ok, 8.5, 'end', 800, MONO) +
          path('M312,110 Q426,108 534,46', 'none', C.pri, 2.5) +
          arr(464, 110, 464, 78, C.acc, 2.2, '+Md²', 474, 98, 'start') +
          txt(426, 148, 'Distância entre eixos d (m)', C.sec, 8.5, 'middle', 700),
          'Placa retangular em torno de eixo excêntrico e parábola de Steiner'
        ),
        svgLegenda: 'A inércia própria $I_{\\text{CM}}$ é o mínimo absoluto ($d=0$). Qualquer eixo paralelo distante $d$ soma exatamente o termo positivo $+Md^2$.',
        teoria: [
          '<strong>Teorema de Steiner:</strong> $I_O = I_{\\text{CM}} + Md^2$ exige que um dos eixos passe obrigatoriamente pelo <em>centro de massa</em>.',
          '<strong>Placa retangular fina:</strong> perpendicular à chapa, $I_{\\text{CM}} = \\frac{M(a^2+b^2)}{12}$.'
        ],
        simulacao: [
          'A placa oscila em torno do pino excêntrico $O$ com frequência reduzida à medida que $I_O$ cresce; o gráfico à direita destaca a parcela vertical $+Md^2$.'
        ],
        exemplo: [
          'Padrão: $M = 8\\,\\text{kg}, a = 1{,}2\\,\\text{m}, b = 0{,}4\\,\\text{m}, d = 0{,}50\\,\\text{m}$.',
          '$I_{\\text{CM}} = 8(1{,}44 + 0{,}16)/12 = \\mathbf{1{,}067\\,\\text{kg}\\cdot\\text{m}^2}$.',
          'Termo de Steiner: $Md^2 = 8(0{,}25) = \\mathbf{2{,}000\\,\\text{kg}\\cdot\\text{m}^2}$.',
          'Total: $I_O = 1{,}067 + 2{,}000 = \\mathbf{3{,}067\\,\\text{kg}\\cdot\\text{m}^2}$.'
        ],
        armadilhas: [
          'Aplicar Steiner diretamente entre dois eixos excêntricos sem passar pelo CM ($I_A \\to I_{\\text{CM}} \\to I_B$!).'
        ],
        experimentos: [
          'Leve $d$ de $0$ a $1{,}0\\,\\text{m}$ e observe o termo $+Md^2$ dominar completamente $I_{\\text{CM}}$.'
        ],
        aplicacoes: [
          'Alavancas, portões pivotados, bielas de motores e perfis estruturais compostos.'
        ]
      }),

      barra: sm({
        equacoes: '$I_O = \\dfrac{ML^2}{12} + M d^2 \\qquad I_{\\text{ext}} = \\dfrac{ML^2}{3} = 4\\,I_{\\text{CM}} \\qquad T = 2\\pi\\sqrt{\\dfrac{I_O}{Mgd}}$',
        svg: S(580, 175,
          rect(16, 18, 226, 138, C.card, C.grid, 1, 8) +
          hatchH(86, 40, 86, 8) +
          '<g transform="translate(129,56) rotate(14)">' +
            rect(-10, -24, 20, 102, 'rgba(154,52,18,0.8)', C.ink, 1.3, 4) +
            circ(0, 27, 4, C.blu, '#FFF', 1) + txt(18, 30, 'CM', C.blu, 8.2, 'start', 800) +
          '</g>' +
          circ(129, 56, 5, C.bad, '#FFF', 1.2) + txt(112, 60, 'O', C.bad, 9, 'end', 800) +
          txt(129, 148, 'Pêndulo Físico: T mín em d ≈ 0,289 L', C.ok, 8.3, 'middle', 800) +
          rect(258, 18, 306, 138, C.card, C.grid, 1, 8) +
          txt(411, 34, 'I_O(d) de CM (ML²/12) até Ponta (ML²/3)', C.ink, 9.4, 'middle', 800) +
          ln(286, 130, 540, 130, C.sec, 1.2) +
          ln(292, 114, 536, 114, C.ok, 1.3, '4,3') + txt(326, 109, 'ML²/12', C.ok, 8, 'start', 800, MONO) +
          ln(292, 54, 536, 54, C.bad, 1.3, '4,3') + txt(326, 49, 'ML²/3 (4×)', C.bad, 8, 'start', 800, MONO) +
          path('M292,114 Q414,114 532,54', 'none', C.pri, 2.5) +
          txt(292, 144, 'd = 0', C.sec, 8.5, 'middle', 700, MONO) + txt(532, 144, 'd = L/2', C.bad, 8.5, 'middle', 700, MONO),
          'Barra pivotada como pêndulo físico e curva de Steiner'
        ),
        svgLegenda: 'Na ponta ($d = L/2$), a inércia quadruplica ($ML^2/3$). Já o período do pêndulo físico atinge mínimo em $d = L/\\sqrt{12} \\approx 0{,}289L$!',
        teoria: [
          '<strong>Quatro vezes maior na ponta:</strong> $\\frac{ML^2}{12} + M\\left(\\frac{L}{2}\\right)^2 = \\frac{ML^2}{12} + \\frac{3ML^2}{12} = \\frac{ML^2}{3}$.',
          '<strong>Período mínimo do pêndulo físico:</strong> derivando $I_O/(Mgd) = \\frac{L^2}{12gd} + \\frac{d}{g}$ em $d$, obtemos $d^* = L/\\sqrt{12}$.'
        ],
        simulacao: [
          'Oscila sob o período físico real $T$ para $d > 0{,}03\\,\\text{m}$ e compara no gráfico as linhas $ML^2/12$ e $ML^2/3$.'
        ],
        exemplo: [
          'Padrão (pino na ponta): $M = 6\\,\\text{kg}, L = 1{,}60\\,\\text{m}, d = 0{,}80\\,\\text{m}$.',
          '$I_{\\text{CM}} = 6(2{,}56)/12 = \\mathbf{1{,}28\\,\\text{kg}\\cdot\\text{m}^2}$.',
          '$I_{\\text{ext}} = 6(2{,}56)/3 = \\mathbf{5{,}12\\,\\text{kg}\\cdot\\text{m}^2}$ ($4{,}0\\times I_{\\text{CM}}$).',
          'Período: $T = 2\\pi\\sqrt{5{,}12/(6 \\cdot 9{,}81 \\cdot 0{,}80)} = \\mathbf{2{,}07\\,\\text{s}}$.'
        ],
        armadilhas: [
          'Achar que o menor período ocorre em $d = 0$ (lá o torque restaurador some e $T \\to \\infty$!).'
        ],
        experimentos: [
          'Ajuste $d \\approx 0{,}46\\,\\text{m}$ ($L/\\sqrt{12}$) e confirme o menor período $T$ possível antes de voltar a crescer.'
        ],
        aplicacoes: [
          'Metrônomos, pêndulos de relógio, ensaios Charpy e análise de vigas basculantes.'
        ]
      }),

      furo: sm({
        equacoes: '$I_{\\text{líq}} = I_1 - \\left(\\tfrac{1}{2}m_f r^2 + m_f d^2\\right) \\qquad m = \\sigma\\pi R^2 \\qquad x_G = \\dfrac{-m_f d}{M_1 - m_f}$',
        svg: S(580, 175,
          rect(16, 18, 250, 138, C.card, C.grid, 1, 8) +
          circ(142, 92, 54, 'rgba(154,52,18,0.16)', C.pri, 2.2) +
          circ(170, 92, 16, C.card, C.bad, 2, '4,3') +
          circ(142, 92, 4, C.pri, '#FFF', 1) + txt(142, 108, 'O', C.pri, 8.8, 'middle', 800) +
          circ(134, 92, 4.5, C.ok, '#FFF', 1) + txt(124, 86, 'G', C.ok, 8.8, 'end', 800) +
          dim(142, 126, 170, 126, 'd', C.bad, 11) +
          txt(142, 34, 'Superposição: Disco − Furo', C.ink, 9.6, 'middle', 800) +
          rect(282, 18, 282, 138, C.card, C.grid, 1, 8) +
          txt(423, 34, 'Não esqueça Steiner no furo!', C.bad, 9.6, 'middle', 800) +
          txt(298, 62, '1. Disco cheio: I₁ = ½ M₁ R²', C.pri, 9, 'start', 700, MONO) +
          txt(298, 86, '2. Furo no CM:  I_f = ½ m_f r²', C.sec, 9, 'start', 700, MONO) +
          txt(298, 110, '3. Steiner:     + m_f d²  (!)', C.acc, 9, 'start', 800, MONO) +
          txt(298, 136, '4. Líquido:     I₁ − (I_f + m_f d²)', C.ok, 9, 'start', 800, MONO),
          'Disco com furo excêntrico por superposição e deslocamento do CM'
        ),
        svgLegenda: 'A remoção de massa em $+d$ exige subtrair <em>tanto</em> a inércia própria do furo quanto seu termo de Steiner $+m_f d^2$, além de deslocar o centro de massa líquido $G$ para $-x_G$.',
        teoria: [
          '<strong>Superposição aditiva:</strong> trata-se o furo como um disco de massa negativa $-m_f = -\\sigma\\pi r^2$.',
          '<strong>Steiner obrigatório:</strong> no eixo $O$, o furo contribui com $-(I_{f,\\text{CM}} + m_f d^2)$. Só se ignora $d$ quando o furo é concêntrico ($d=0$).'
        ],
        simulacao: [
          'Adota densidade superficial $\\sigma = 10\\,\\text{kg/m}^2$ e calcula exatamente $M_1, m_f, I_1, I_{f,\\text{CM}}, m_f d^2, I_{\\text{líq}}$ e o novo CM $G$.'
        ],
        exemplo: [
          'Padrão: $R = 0{,}40\\,\\text{m}$, $r = 0{,}12\\,\\text{m}$, $d = 0{,}20\\,\\text{m}$ ($\\sigma = 10\\,\\text{kg/m}^2$).',
          'Massas: $M_1 = 5{,}027\\,\\text{kg}$, $m_f = 0{,}452\\,\\text{kg}$.',
          'Inércias: $I_1 = 0{,}4021\\,\\text{kg}\\cdot\\text{m}^2$, $I_{f,\\text{CM}} = 0{,}0033$, $m_f d^2 = 0{,}0181$.',
          'Líquida: $I_{\\text{líq}} = 0{,}4021 - (0{,}0033 + 0{,}0181) = \\mathbf{0{,}3808\\,\\text{kg}\\cdot\\text{m}^2}$, $x_G = \\mathbf{-0{,}020\\,\\text{m}}$.'
        ],
        armadilhas: [
          'Subtrair apenas $\\frac{1}{2}m_f r^2$ esquecendo $+m_f d^2$ (note que neste exemplo $m_f d^2$ é $5{,}5\\times$ maior que $\\frac{1}{2}m_f r^2$!).'
        ],
        experimentos: [
          'Aumente $d$ mantendo $r$ constante: veja a parcela de Steiner crescer parabolicamente e $G$ migrar mais para a esquerda.'
        ],
        aplicacoes: [
          'Alívio de massa em discos de freio, flanges perfurados, engrenagens vazadas e cálculo de desbalanceamento.'
        ]
      })
    },

    /* ==================== M9 — TORQUE, POLIA & POTÊNCIA ==================== */
    m9: {
      polia: sm({
        equacoes: '$mg - T = ma \\qquad TR = I\\alpha = \\tfrac{1}{2}M_p R^2\\alpha \\qquad a = \\dfrac{mg}{m + \\frac{1}{2}M_p} \\qquad T = m(g-a)$',
        svg: S(580, 175,
          rect(16, 18, 250, 138, C.card, C.grid, 1, 8) +
          circ(124, 72, 28, 'rgba(154,52,18,0.14)', C.pri, 2.4) + txt(124, 75, 'M_p', C.pri, 9, 'middle', 800, MONO) +
          ln(152, 72, 152, 118, C.ink, 2) +
          rect(136, 118, 32, 24, C.acc, C.ink, 1.2, 4) + txt(152, 133, 'm', '#FFF', 9.5, 'middle', 800) +
          arr(160, 118, 160, 92, C.blu, 2, 'T', 170, 98, 'start') +
          arr(152, 142, 152, 155, C.bad, 2, 'mg', 164, 153, 'start') +
          path('M98,64 A34,34 0 0,1 142,42', 'none', C.ok, 2) + txt(118, 38, 'α', C.ok, 9.5, 'middle', 800, MONO) +
          rect(282, 18, 282, 138, C.card, C.grid, 1, 8) +
          txt(423, 34, 'Efeito da Inércia da Polia (R cancela!)', C.ink, 9.5, 'middle', 800) +
          txt(298, 62, '• M_p = 0  ⇒ a = g = 9,81 m/s²', C.ok, 9, 'start', 700, MONO) +
          txt(298, 86, '• M_p > 0  ⇒ T < mg  e  a < g', C.pri, 9, 'start', 700, MONO) +
          txt(298, 110, '• K_trans / K_rot = m / (½M_p)', C.blu, 9, 'start', 700, MONO) +
          txt(298, 136, '• Raio R some de a, T e v(h)!', C.acc, 9, 'start', 800, MONO),
          'Bloco suspenso por polia massiva com DCL e energia'
        ),
        svgLegenda: 'Como $T$ precisa gerar torque para acelerar a polia ($I = \\frac{1}{2}M_p R^2$), a aceleração linear cai abaixo de $g$ e o raio $R$ cancela-se algebricamente.',
        teoria: [
          '<strong>Sistema acoplado:</strong> $mg - T = ma$, $TR = \\frac{1}{2}M_p R^2 (a/R) \\implies T = \\frac{1}{2}M_p a$.',
          '<strong>Substituição direta:</strong> $a = \\frac{mg}{m + \\frac{1}{2}M_p}$, independente do raio $R$!'
        ],
        simulacao: [
          'O bloco cai acelerado ao longo de $h = 2{,}0\\,\\text{m}$ enquanto a polia gira com $\\theta = \\frac{1}{2}\\alpha t^2$, acompanhados da barra de partição $K_{\\text{trans}}$ vs. $K_{\\text{rot}}$.'
        ],
        exemplo: [
          'Padrão: $m = 4\\,\\text{kg}, M_p = 8\\,\\text{kg}, R = 0{,}30\\,\\text{m}$.',
          'Aceleração: $a = \\frac{4 \\times 9{,}81}{4 + 4} = \\mathbf{4{,}905\\,\\text{m/s}^2}$ ($g/2$!).',
          'Tração: $T = 4(9{,}81 - 4{,}905) = \\mathbf{19{,}62\\,\\text{N}}$ ($mg/2$).',
          'Partição energética: exatamente <strong>$50\\%$ translação / $50\\%$ rotação</strong>!'
        ],
        armadilhas: [
          'Supor $T = mg$ em polia acelerada (só vale em repouso ou velocidade constante!).'
        ],
        experimentos: [
          'Altere apenas $R$ de $0{,}10$ a $0{,}60\\,\\text{m}$ e confirme que $a$, $T$ e $v$ ficam intactos — só $\\alpha = a/R$ muda!'
        ],
        aplicacoes: [
          'Elevadores, guinchos de obra, contrapesos industriais e máquinas de Atwood reais.'
        ]
      }),

      alavanca: sm({
        equacoes: '$\\tau = r\\,F\\sin\\theta = F_\\perp r = F\\,d_\\perp \\qquad F_\\perp = F\\sin\\theta \\qquad F_\\parallel = F\\cos\\theta \\qquad \\alpha = \\dfrac{\\tau}{I}$',
        svg: S(580, 175,
          rect(16, 18, 300, 138, C.card, C.grid, 1, 8) +
          ln(66, 108, 224, 108, C.sec, 9) +
          circ(66, 108, 13, C.ink, '#CBD5E1', 2) + txt(66, 111, 'O', '#FFF', 8.5, 'middle', 800) +
          arr(224, 108, 266, 48, C.bad, 2.5, 'F', 274, 48, 'start') +
          arr(224, 108, 224, 48, C.ok, 2.2, 'F_⊥', 210, 56, 'end') +
          arr(224, 108, 266, 108, C.sec, 1.8, 'F_∥', 272, 111, 'start') +
          path('M246,108 A22,22 0 0,0 236,90', 'none', C.blu, 1.5) + txt(253, 94, 'θ', C.blu, 9, 'start', 800, MONO) +
          dim(66, 134, 224, 134, 'braço r', C.pri, 12) +
          path('M42,92 A28,28 0 0,1 86,86', 'none', C.acc, 2.2) + txt(66, 74, 'τ, α', C.acc, 8.8, 'middle', 800, MONO) +
          rect(332, 18, 232, 138, C.card, C.grid, 1, 8) +
          txt(448, 34, 'Curva τ(θ) = r·F·sen θ', C.ink, 9.6, 'middle', 800) +
          ln(352, 128, 544, 128, C.sec, 1.2) +
          path('M352,128 Q448,18 544,128', 'none', C.pri, 2.4) +
          circ(448, 73, 4, C.ok, '#FFF', 1) + txt(448, 61, 'máx em 90°', C.ok, 8.5, 'middle', 800) +
          txt(354, 144, '0°', C.sec, 8.2, 'middle', 700, MONO) + txt(448, 144, '90°', C.ok, 8.2, 'middle', 800, MONO) + txt(542, 144, '180°', C.sec, 8.2, 'middle', 700, MONO),
          'Decomposição da força na chave sextavada e curva seno de torque'
        ),
        svgLegenda: 'Apenas $F_\\perp = F\\sin\\theta$ gera torque e aceleração angular na chave. A componente radial $F_\\parallel$ apenas empurra/puxa o eixo.',
        teoria: [
          '<strong>Produto vetorial 2D:</strong> $\\tau = |\\vec{r} \\times \\vec{F}| = rF\\sin\\theta$.',
          '<strong>Braço de alavanca:</strong> equivalente a $F\\cdot d_\\perp$, onde $d_\\perp = r\\sin\\theta$ é a distância perpendicular da linha de ação da força ao pivô.'
        ],
        simulacao: [
          'A chave gira sob aceleração angular $\\alpha = \\tau/I_{\\text{chave}}$ (amortecida visualmente para legibilidade) conforme você varia $r$, $F$ e $\\theta$.',
          'Botões <strong>⏸ Pausar</strong> e <strong>↺ Reset</strong> estão disponíveis na toolbar superior para inspecionar os vetores $F_\\perp$ e $F_\\parallel$.'
        ],
        exemplo: [
          'Padrão: $r = 0{,}60\\,\\text{m}$, $F = 80\\,\\text{N}$, $\\theta = 60^\\circ$.',
          'Componente eficaz: $F_\\perp = 80\\sin 60^\\circ = \\mathbf{69{,}28\\,\\text{N}}$.',
          'Torque: $\\tau = 0{,}60 \\times 69{,}28 = \\mathbf{41{,}57\\,\\text{N}\\cdot\\text{m}}$.'
        ],
        armadilhas: [
          'Escrever unidade de torque em Joules (J) — torque é $\\text{N}\\cdot\\text{m}$ (grandeza vetorial, não energia!).'
        ],
        experimentos: [
          'Ajuste $\\theta = 90^\\circ$ (giro máximo) e depois $10^\\circ$ (quase parado enquanto $F_\\parallel$ domina!).'
        ],
        aplicacoes: [
          'Torquímetros mecânicos, chaves de roda, maçanetas, articulações biomecânicas e juntas robóticas.'
        ]
      }),

      motor: sm({
        equacoes: '$P = \\tau\\,\\omega \\qquad \\omega = \\dfrac{2\\pi N_{\\text{rpm}}}{60} \\qquad \\tau(N) = \\dfrac{P}{\\omega} \\qquad 1\\,\\text{cv} = 735{,}5\\,\\text{W}$',
        svg: S(580, 175,
          rect(16, 18, 300, 138, C.card, C.grid, 1, 8) +
          txt(166, 34, 'Hipérbole de Potência Constante: τ(N) = P / ω', C.ink, 9.5, 'middle', 800) +
          ln(44, 130, 294, 130, C.sec, 1.2) + ln(48, 136, 48, 44, C.sec, 1.2) +
          rect(48, 84, 118, 46, 'rgba(217,119,6,0.22)', C.acc, 1.5, 0) +
          path('M64,46 Q104,76 166,84 T288,112', 'none', C.pri, 2.5) +
          circ(166, 84, 4.5, C.bad, '#FFF', 1) +
          txt(107, 112, 'Área ∝ P = cte', C.acc, 8.8, 'middle', 800, MONO) +
          txt(288, 144, 'Rotação N (rpm)', C.sec, 8.4, 'end', 700, MONO) +
          rect(332, 18, 232, 138, C.card, C.grid, 1, 8) +
          txt(448, 34, 'Trade-off Torque × Rotação', C.ink, 9.6, 'middle', 800) +
          txt(348, 66, 'N baixo  ⇒ τ ALTO  (subida)', C.pri, 9, 'start', 700, MONO) +
          txt(348, 92, 'N alto   ⇒ τ baixo (velocidade)', C.blu, 9, 'start', 700, MONO) +
          txt(348, 120, 'N × 2    ⇒ τ ÷ 2   (mesmo P!)', C.ok, 9, 'start', 800, MONO) +
          txt(348, 142, '1 cv = 735,5 W  |  1 HP = 745,7 W', C.sec, 8.2, 'start', 600, MONO),
          'Curva hiperbólica torque x rotação em potência constante'
        ),
        svgLegenda: 'Todo retângulo inscrito sob a hipérbole possui a mesma área proporcional a $P$: dobrar a rotação obriga o torque a cair exatamente pela metade.',
        teoria: [
          '<strong>Equação fundamental:</strong> em rotação estacionária, $P = \\tau\\omega$ (SI: W, $\\text{N}\\cdot\\text{m}$, $\\text{rad/s}$).',
          '<strong>Papel da caixa de marchas:</strong> permite manter o motor próximo da potência máxima enquanto converte alta RPM em alto torque nas rodas.'
        ],
        simulacao: [
          'O retângulo âmbar ajusta-se em tempo real conservando área fixa, sincronizado ao eixo animado à direita.'
        ],
        exemplo: [
          'Padrão: $P = 5000\\,\\text{W}$ ($5\\,\\text{kW} = 6{,}80\\,\\text{cv}$), $N = 1800\\,\\text{rpm}$.',
          '$\\omega = 2\\pi(1800)/60 = \\mathbf{188{,}5\\,\\text{rad/s}}$.',
          'Torque: $\\tau = 5000 / 188{,}5 = \\mathbf{26{,}53\\,\\text{N}\\cdot\\text{m}}$.'
        ],
        armadilhas: [
          'Multiplicar $\\tau \\times \\text{rpm}$ diretamente (erro de fator $2\\pi/60 \\approx 0{,}1047$!).'
        ],
        experimentos: [
          'Compare $N = 600\\,\\text{rpm}$ vs. $2400\\,\\text{rpm}$ ($4\\times$): confirme que o torque cai exatamente a $1/4$.'
        ],
        aplicacoes: [
          'Especificação de motores elétricos industriais, trens de força de veículos elétricos e bombas centrífugas.'
        ]
      })
    },

    /* ==================== M10 — CONSERVAÇÃO DO MOMENTO ANGULAR ==================== */
    m10: {
      volante: sm({
        equacoes: '$L = I_0\\omega_0 = I_f\\omega_f = \\text{cte} \\qquad I(r) = I_p + 2m r^2 \\qquad W_{\\text{int}} = \\Delta K_{\\text{rot}} = K_f - K_0 > 0$',
        svg: S(580, 175,
          rect(16, 18, 250, 138, C.card, C.grid, 1, 8) +
          circ(142, 92, 56, 'none', C.grid, 1.5, '5,4') +
          circ(142, 92, 26, 'rgba(154,52,18,0.16)', C.pri, 2) +
          ln(116, 92, 168, 92, C.sec, 2.2) +
          circ(116, 92, 6, C.pri, '#FFF', 1) + circ(168, 92, 6, C.pri, '#FFF', 1) +
          arr(90, 92, 108, 92, C.ok, 2) + arr(194, 92, 176, 92, C.ok, 2) +
          txt(142, 34, 'r diminui ⇒ I↓ ⇒ ω↑', C.ink, 9.6, 'middle', 800) +
          txt(142, 152, 'Anel tracejado = r₀ inicial', C.sec, 8, 'middle') +
          rect(282, 18, 282, 138, C.card, C.grid, 1, 8) +
          txt(423, 34, 'L conserva-se, K_rot AUMENTA!', C.ink, 9.6, 'middle', 800) +
          txt(300, 62, 'L (N·m·s)', C.ok, 8.6, 'start', 800, MONO) + rect(372, 52, 120, 12, C.ok, 'none', 0, 2) + rect(372, 66, 120, 12, C.ok, 'none', 0, 2) +
          txt(300, 98, 'I (kg·m²)', C.pri, 8.6, 'start', 800, MONO) + rect(372, 88, 150, 10, C.pri, 'none', 0, 2) + rect(372, 100, 68, 10, C.acc, 'none', 0, 2) +
          txt(300, 128, 'K_rot (J)', C.bad, 8.6, 'start', 800, MONO) + rect(372, 118, 60, 10, C.blu, 'none', 0, 2) + rect(372, 130, 150, 10, C.bad, 'none', 0, 2) +
          txt(423, 151, 'Ganho ΔK = trabalho radial interno!', C.bad, 8.2, 'middle', 700),
          'Plataforma rotativa com massas retráteis e barras L, I, K'
        ),
        svgLegenda: 'Como as forças radiais internas não geram torque, $L$ é estritamente invariante. Porém, puxar as massas para dentro realiza trabalho positivo e <strong>aumenta</strong> $K_{\\text{rot}}$!',
        teoria: [
          '<strong>Conservação de $L$:</strong> $\\sum\\tau_{\\text{ext}} = 0 \\implies I_0\\omega_0 = I_f\\omega_f$.',
          '<strong>Aumento paradoxal de energia:</strong> $K_f = \\frac{L^2}{2I_f} > \\frac{L^2}{2I_0} = K_0$ sempre que $I_f < I_0$. O acréscimo vem do trabalho mecânico para vencer a força centrífuga.'
        ],
        simulacao: [
          'Mostra o anel fantasma em $r_0 = 1{,}20\\,\\text{m}$ e gira o rotor na velocidade real $\\omega_f = L/I_f$, comparando barras antes/depois para $I, \\omega, K_{\\text{rot}}$ e $L$.'
        ],
        exemplo: [
          'Padrão: $I_p = 4$, $m = 3\\,\\text{kg}$ (cada), $r_0 = 1{,}2\\,\\text{m}$, $r = 0{,}4\\,\\text{m}$, $\\omega_0 = 2\\,\\text{rad/s}$.',
          'Inércias: $I_0 = 4 + 6(1{,}44) = \\mathbf{12{,}64\\,\\text{kg}\\cdot\\text{m}^2}$, $I_f = 4 + 6(0{,}16) = \\mathbf{4{,}96\\,\\text{kg}\\cdot\\text{m}^2}$.',
          'Momento angular: $L = 12{,}64 \\times 2 = \\mathbf{25{,}28\\,\\text{N}\\cdot\\text{m}\\cdot\\text{s}}$ (constante!).',
          'Velocidade e energia: $\\omega_f = 25{,}28/4{,}96 = \\mathbf{5{,}10\\,\\text{rad/s}}$; $K$ salta de $25{,}3\\,\\text{J}$ para $\\mathbf{64{,}4\\,\\text{J}}$ ($W_{\\text{int}} = +39{,}1\\,\\text{J}$).'
        ],
        armadilhas: [
          'Achar que $K_{\\text{rot}}$ se conserva quando $\\Sigma\\tau_{\\text{ext}} = 0$ (falso!).'
        ],
        experimentos: [
          'Deslize $r$ até o mínimo e observe a barra verde de $L$ permanecer congelada enquanto $\\omega_f$ e $K_{\\text{rot}}$ disparam.'
        ],
        aplicacoes: [
          'Patinadores/saltadores ornamentais, giroscópios, colapso gravitacional de estrelas de nêutrons e satélites.'
        ]
      }),

      embr: sm({
        equacoes: '$\\omega_f = \\dfrac{I_1\\omega_1 + I_2\\omega_2}{I_1 + I_2} \\qquad \\dfrac{|\\Delta K|}{K_i} = \\dfrac{I_2}{I_1+I_2}\\;(\\omega_2=0)$',
        svg: S(580, 175,
          rect(16, 18, 250, 138, C.card, C.grid, 1, 8) +
          txt(141, 34, 'Contato Axial Real dos Discos', C.ink, 9.6, 'middle', 800) +
          ln(46, 92, 236, 92, C.sec, 4) +
          rect(120, 56, 18, 72, C.pri, C.ink, 1.2, 3) + txt(106, 52, 'I₁,ω₁', C.pri, 8.8, 'end', 800, MONO) +
          rect(138, 66, 22, 52, C.acc, C.ink, 1.2, 3) + txt(172, 52, 'I₂,ω₂', C.acc, 8.8, 'start', 800, MONO) +
          ln(138, 56, 138, 128, C.bad, 2.8) +
          txt(141, 146, 'Atrito interno ⇒ ΔK vira calor!', C.bad, 8.3, 'middle', 800) +
          rect(282, 18, 282, 138, C.card, C.grid, 1, 8) +
          txt(423, 34, 'Convergência ω₁(t) e ω₂(t) → ω_f', C.ink, 9.6, 'middle', 800) +
          ln(306, 130, 540, 130, C.sec, 1.2) +
          path('M312,54 Q396,58 456,96 L536,96', 'none', C.pri, 2.4) +
          path('M312,126 Q396,120 456,96 L536,96', 'none', C.acc, 2.4) +
          ln(312, 96, 536, 96, C.ok, 1.3, '4,3') +
          circ(456, 96, 4.5, C.bad, '#FFF', 1) +
          txt(536, 90, 'ω_f', C.ok, 9, 'end', 800, MONO) +
          txt(456, 144, 'engate completo', C.sec, 8.2, 'middle'),
          'Acoplamento axial de discos de embreagem e convergência das velocidades'
        ),
        svgLegenda: 'Os discos encostam fisicamente na interface central de atrito enquanto as duas marcas coloridas convergem juntas para $\\omega_f$ no gráfico direito.',
        teoria: [
          '<strong>Analogia exata com colisão inelástica:</strong> substitua $m \\to I$ e $v \\to \\omega$; o atrito entre faces é força interna, conservando $L$ e dissipando $K$.'
        ],
        simulacao: [
          'Anima o avanço axial até o contato real das faces em $x_{\\text{mid}}$ (com brilho térmico vermelho) sincronizado aos pontos móveis sobre as curvas $\\omega_1(t)$ e $\\omega_2(t)$.'
        ],
        exemplo: [
          'Padrão: $I_1 = 2, \\omega_1 = 10\\,\\text{rad/s}$ e $I_2 = 3, \\omega_2 = 0$.',
          'Velocidade comum: $\\omega_f = \\frac{20}{2+3} = \\mathbf{4{,}0\\,\\text{rad/s}}$.',
          'Energias: $K_i = 100\\,\\text{J}$, $K_f = \\frac{1}{2}(5)(16) = 40\\,\\text{J}$ ⇒ <strong>$60\\,\\text{J}$ ($60\\% = I_2/(I_1+I_2)$) viram calor!</strong>'
        ],
        armadilhas: [
          'Assumir que a embreagem conserva energia cinética (se conservasse, não esquentaria!).'
        ],
        experimentos: [
          'Ajuste $I_2 = 3\\,I_1$ ($\\omega_2 = 0$) e confirme exatamente $75\\%$ de dissipação térmica.'
        ],
        aplicacoes: [
          'Embreagens automotivas, sincronizadores de câmbio, freios industriais e acoplamentos de turbinas.'
        ]
      }),

      partl: sm({
        equacoes: '$L_O = |\\vec{r}\\times m\\vec{v}| = m v r\\sin\\phi = m v\\,d_\\perp = \\text{cte} \\qquad \\dfrac{dA}{dt} = \\dfrac{L_O}{2m} = \\dfrac{v\\,d_\\perp}{2}$',
        svg: S(580, 175,
          rect(16, 18, 548, 138, C.card, C.grid, 1, 8) +
          txt(290, 34, 'Partícula em MRU Tem Momento Angular Constante! (2ª Lei de Kepler)', C.ink, 9.6, 'middle', 800) +
          ln(52, 62, 526, 62, C.sec, 1.8, '5,4') +
          path('M290,136 L112,62 L212,62 Z', 'rgba(37,99,235,0.2)', C.blu, 1.5) +
          path('M290,136 L346,62 L446,62 Z', 'rgba(5,150,105,0.2)', C.ok, 1.5) +
          ln(290, 136, 290, 62, C.bad, 2, '4,3') + txt(300, 102, 'd_⊥', C.bad, 9.5, 'start', 800, MONO) +
          circ(290, 136, 5, C.ink, '#FFF', 1) + txt(290, 150, 'Pivô O', C.ink, 8.8, 'middle', 800) +
          circ(162, 62, 6.5, C.pri, '#FFF', 1.2) + arr(170, 62, 224, 62, C.pri, 2.2, 'v', 202, 53) +
          dim(112, 48, 212, 48, 'Δx = v·Δt', C.blu, -4) + dim(346, 48, 446, 48, 'Δx = v·Δt', C.ok, -4) +
          txt(162, 92, 'A₁', C.blu, 10, 'middle', 800) + txt(396, 92, 'A₂ = A₁', C.ok, 10, 'middle', 800),
          'Áreas iguais varridas por partícula em movimento retilíneo uniforme'
        ),
        svgLegenda: 'Mesmo em linha reta, a distância perpendicular $d_\\perp$ ao pivô $O$ nunca muda — logo $L_O$ e a taxa de área varrida $dA/dt$ são estritamente constantes!',
        teoria: [
          '<strong>Por que $r\\sin\\phi$ não muda?</strong> em qualquer ponto da trajetória reta, $r\\sin\\phi = d_\\perp$ (altura fixa do triângulo!).',
          '<strong>Vínculo com Kepler:</strong> área do triângulo $= \\frac{1}{2}(v\\,\\Delta t)d_\\perp \\implies dA/dt = \\frac{v d_\\perp}{2} = \\frac{L_O}{2m}$.'
        ],
        simulacao: [
          'Os dois triângulos coloridos têm exatamente a mesma base $\\Delta x$ e altura $d_\\perp$, comprovando geometricamente $A_1 = A_2$.'
        ],
        exemplo: [
          'Padrão: $m = 2\\,\\text{kg}, v = 5\\,\\text{m/s}, d_\\perp = 3\\,\\text{m}$.',
          'Momento angular: $L_O = 2 \\times 5 \\times 3 = \\mathbf{30{,}0\\,\\text{N}\\cdot\\text{m}\\cdot\\text{s}}$ (invariante em todo o MRU!).',
          'Taxa areolar: $dA/dt = 30/(2\\times 2) = \\mathbf{7{,}50\\,\\text{m}^2/\\text{s}}$.'
        ],
        armadilhas: [
          'Achar que momento angular só existe em movimento circular.'
        ],
        experimentos: [
          'Zere $d_\\perp$ (reta passando por $O$) e veja $L_O = 0$ e $dA/dt = 0$.'
        ],
        aplicacoes: [
          'Mecânica orbital planetária e análise de impacto excêntrico (base direta da bancada M11 2.3!).'
        ]
      })
    },

    /* ==================== M11 — TEOREMA DO IMPULSO NA ROTAÇÃO ==================== */
    m11: {
      tauvar: sm({
        equacoes: '$J_\\tau = \\int_0^t (a u^2 + b)\\,du = \\dfrac{a t^3}{3} + b t \\qquad \\omega_f = \\omega_0 + \\dfrac{J_\\tau}{I}$',
        svg: S(580, 175,
          rect(16, 18, 206, 138, C.card, C.grid, 1, 8) +
          circ(119, 92, 46, 'rgba(154,52,18,0.12)', C.pri, 2.5) +
          ln(119, 92, 152, 62, C.pri, 2.4) +
          path('M82,58 A48,48 0 0,1 156,58', 'none', C.acc, 2.4) + txt(119, 44, 'τ(t)', C.acc, 9.2, 'middle', 800, MONO) +
          txt(119, 150, 'Volante: ΔL = I(ω_f − ω₀)', C.ink, 8.2, 'middle', 700, MONO) +
          rect(238, 18, 326, 138, C.card, C.grid, 1, 8) +
          txt(401, 34, 'Área sob τ(t) = Impulso Angular J_τ', C.ink, 9.6, 'middle', 800) +
          ln(262, 128, 540, 128, C.sec, 1.2) +
          path('M262,112 Q420,104 522,46 L522,128 L262,128 Z', 'rgba(154,52,18,0.18)', 'none', 0) +
          path('M262,112 Q420,104 522,46', 'none', C.pri, 2.5) +
          txt(394, 108, 'J_τ = ∫τ(t) dt = ΔL', C.pri, 9.5, 'middle', 800, MONO) +
          txt(522, 144, 't_f', C.sec, 8.8, 'middle', 700, MONO),
          'Volante sob torque quadrático e integral do impulso angular'
        ),
        svgLegenda: 'A área acumulada sob $\\tau(t)$ iguala exatamente a variação do momento angular $I(\\omega_f - \\omega_0)$.',
        teoria: [
          '<strong>Integração exata:</strong> para $\\tau(t) = at^2 + b$, $\\int_0^t (au^2+b)\\,du = \\frac{at^3}{3} + bt$.',
          '<strong>Cuidado com $\\omega_0$:</strong> a integral fornece apenas $\\Delta L$; deve-se sempre somar $L_0 = I\\omega_0$!'
        ],
        simulacao: [
          'O volante gira conforme o ângulo integrado exato $\\theta(t)$ até o cursor atual em sincronia com os gráficos $\\tau(t)$ e $\\omega(t)$.'
        ],
        exemplo: [
          'Padrão (SP1): $I = 4\\,\\text{kg}\\cdot\\text{m}^2$, $\\omega_0 = 2{,}5\\,\\text{rad/s}$, $a = 1$, $b = 2$, $t = 5\\,\\text{s}$.',
          'Impulso angular: $J_\\tau = \\frac{125}{3} + 10 = \\mathbf{51{,}67\\,\\text{N}\\cdot\\text{m}\\cdot\\text{s}}$.',
          'Momento inicial: $L_0 = 4(2{,}5) = 10{,}0\\,\\text{N}\\cdot\\text{m}\\cdot\\text{s}$.',
          'Velocidade final: $\\omega_f = 2{,}5 + 51{,}67/4 = \\mathbf{15{,}42\\,\\text{rad/s}}$.'
        ],
        armadilhas: [
          'Esquecer de somar $\\omega_0$ ao calcular $\\omega_f$ (ou confundir $\\int\\tau\\,dt$ com trabalho $\\int\\tau\\,d\\theta$!).'
        ],
        experimentos: [
          'Ajuste $a = 1$ e $b = -4$: veja o volante desacelerar primeiro, atingir $\\omega_{\\min}$ e voltar a acelerar quando $\\tau(t)$ cruza zero.'
        ],
        aplicacoes: [
          'Partida de turbinas, acionamento de volantes industriais e controle de atitude de satélites (rodas de reação).'
        ]
      }),

      frenagem: sm({
        equacoes: '$I = \\tfrac{1}{2}MR^2 = 5\\,\\text{kg}\\cdot\\text{m}^2 \\qquad M(t) = -M_0 + k\\,t \\qquad \\tfrac{1}{2}k t_p^2 - M_0 t_p + I\\omega_0 = 0$',
        svg: S(580, 175,
          rect(16, 18, 224, 138, C.card, C.grid, 1, 8) +
          txt(128, 34, 'Rotor Assimétrico (5× lenta)', C.ink, 9.2, 'middle', 800) +
          circ(128, 92, 46, 'rgba(148,163,184,0.2)', C.pri, 2.5) +
          ln(128, 92, 170, 92, C.pri, 5) + circ(162, 92, 4.5, C.acc, '#FFF', 1) +
          path('M102,52 A46,46 0 0,0 84,84', 'none', C.pri, 3, '3,2') +
          rect(166, 70, 22, 44, C.sec, C.bad, 2, 4) +
          circ(174, 92, 8, 'rgba(220,38,38,0.4)', 'none', 0) +
          ln(174, 114, 177, 128, C.acc, 1.5) + ln(170, 116, 172, 132, C.acc, 1.5) +
          txt(128, 150, 'P_diss = |M(t)|·ω(t) → 0 ao parar', C.bad, 7.8, 'middle', 800, MONO) +
          rect(256, 18, 308, 138, C.card, C.grid, 1, 8) +
          txt(410, 34, 'Parada na Menor Raiz Positiva t_p', C.ink, 9.5, 'middle', 800) +
          ln(282, 124, 538, 124, C.sec, 1.2) +
          path('M286,52 Q364,76 436,124', 'none', C.bad, 2.4) +
          circ(436, 124, 4.5, C.ok, '#FFF', 1) +
          txt(436, 140, 't_p (ω = 0)', C.ok, 8.8, 'middle', 800, MONO) +
          txt(302, 49, 'ω₀ (10–300 rad/s)', C.bad, 8.2, 'start', 700, MONO) +
          txt(490, 90, 'M₀: 200–2000', C.pri, 8.2, 'middle', 700, MONO) +
          txt(490, 104, 'N·m', C.pri, 8.2, 'middle', 700, MONO),
          'Rotor de freio assimétrico com motion blur e curva ω(t) até parada'
        ),
        svgLegenda: 'O rotor assimétrico (período 360°) evita efeito estroboscópico entre 10 e 300 rad/s. Brilho térmico e faíscas acompanham a potência dissipada $P = |M|\\omega$, zerando ao parar.',
        teoria: [
          '<strong>Equação do impulso de frenagem:</strong> $\\int_0^{t_p}(-M_0 + kt)\\,dt = -I\\omega_0 \\implies \\frac{1}{2}kt_p^2 - M_0 t_p + L_0 = 0$.',
          '<strong>Escolha da raiz física:</strong> se $\\Delta = M_0^2 - 2kL_0 \\ge 0$, escolhe-se a <em>menor</em> raiz positiva $t_p = \\frac{M_0 - \\sqrt{M_0^2 - 2kL_0}}{k}$ (antes que $M(t)$ inverta de sinal!).',
          '<strong>Faixa estendida:</strong> $\\omega_0$ vai de $10$ a $300\\,\\text{rad/s}$ ($95$ a $2865\\,\\text{rpm}$), cobrindo desde baixas rotações até freios de alta velocidade.'
        ],
        simulacao: [
          '<strong>Câmera lenta física honesta ($5\\times$):</strong> integra continuamente <code>tSim</code> e <code>b2.ang</code> com pausa visível de $1{,}1\\,\\text{s}$ após atingir parada total (<code>■ PARADO</code>).',
          '<strong>Anti-aliasing + motion blur:</strong> o incremento angular por frame é limitado a $\\le 0{,}45\\,\\text{rad/frame}$ enquanto arcos de <em>motion blur</em> proporcionais a $\\omega(t)$ comunicam alta rotação real sem giro reverso falso.',
          'Alterar qualquer slider reinicia imediatamente o teste em $t=0$ com os novos parâmetros.'
        ],
        exemplo: [
          '<strong>Alta rotação (perfil pronto):</strong> $\\omega_0 = 300\\,\\text{rad/s}$ ($2865\\,\\text{rpm}$), $M_0 = 1600\\,\\text{N}\\cdot\\text{m}$, $I = 5\\,\\text{kg}\\cdot\\text{m}^2$, $k = 200$.',
          'Momento angular: $L_0 = 5 \\times 300 = \\mathbf{1500\\,\\text{N}\\cdot\\text{m}\\cdot\\text{s}}$.',
          'Quadrática: $100t_p^2 - 1600t_p + 1500 = 0 \\implies t_p^2 - 16t_p + 15 = 0 \\implies t_p = \\mathbf{1{,}0000\\,\\text{s}}$ exatos! (Na animação $5\\times$: $5{,}0\\,\\text{s}$ até parar).'
        ],
        armadilhas: [
          'Escolher a raiz maior da quadrática ($t_p = 15\\,\\text{s}$ no exemplo acima — fisicamente absurda, pois $M(t)$ já teria invertido em $t = 8\\,\\text{s}$!).',
          'Esquecer de converter $M$ e $R$ em $I = \\frac{1}{2}MR^2$ antes de multiplicar por $\\omega_0$.'
        ],
        experimentos: [
          'Clique em <strong>Padrão (30 rad/s)</strong> vs. <strong>Alta rotação (300)</strong> e compare os arcos de motion blur, faíscas e o tempo real até parar.',
          'Teste $\\omega_0 = 300\\,\\text{rad/s}$ com $M_0 = 200\\,\\text{N}\\cdot\\text{m}$ para ver o alerta <em>Torque inverte antes!</em> ($\\Delta < 0$).'
        ],
        aplicacoes: [
          'Freios a disco automotivos/ferroviários, dinamômetros de bancada e frenagem regenerativa em turbinas eólicas.'
        ]
      }),

      impacto: sm({
        equacoes: '$\\omega = \\dfrac{m v d (1+e)}{I_A + m d^2} \\qquad v\' = \\omega d - e v \\qquad d_P = \\dfrac{2}{3}L \\implies R_A = 0$',
        svg: S(580, 175,
          rect(16, 18, 250, 138, C.card, C.grid, 1, 8) +
          hatchH(92, 34, 82, 8) +
          rect(123, 46, 20, 100, 'rgba(154,52,18,0.82)', C.ink, 1.3, 3) +
          circ(133, 46, 5, C.ink, '#FFF', 1) + txt(144, 50, 'Pino A', C.ink, 8.2, 'start', 800) +
          arr(133, 46, 178, 46, C.bad, 2.2, 'R_A', 184, 48, 'start') +
          ln(100, 113, 176, 113, C.ok, 1.8, '4,2') + txt(180, 116, '⅔L (d_P)', C.ok, 8.2, 'start', 800, MONO) +
          circ(68, 113, 8, C.acc, '#FFF', 1.2) + arr(78, 113, 119, 113, C.acc, 2.2, 'm,v', 96, 104) +
          dim(84, 46, 84, 113, 'd', C.blu, 0) +
          rect(282, 18, 282, 138, C.card, C.grid, 1, 8) +
          txt(423, 34, 'Centro de Percussão (R_A = 0!)', C.ink, 9.6, 'middle', 800) +
          txt(298, 62, '• Em A: τ(R_A) = 0 ⇒ conserva L_A!', C.ok, 8.8, 'start', 700, MONO) +
          txt(298, 86, '• d < ⅔L ⇒ R_A p/ esquerda', C.bad, 8.8, 'start', 700, MONO) +
          txt(298, 110, '• d = ⅔L ⇒ R_A = 0 (ponto doce!)', C.ok, 8.8, 'start', 800, MONO) +
          txt(298, 134, '• d > ⅔L ⇒ R_A p/ direita', C.bad, 8.8, 'start', 700, MONO),
          'Impacto excêntrico em barra articulada e anulação do impulso no pino'
        ),
        svgLegenda: 'O momento angular conserva-se em torno do pino $A$ porque $R_A$ tem braço nulo ali. Acertar exatamente em $d_P = \\frac{2}{3}L$ elimina o tranco no suporte!',
        teoria: [
          '<strong>Conservação de $L_A$:</strong> $mvd = I_A\\omega + mv\'d$, combinada com restituição $e = (\\omega d - v\')/v$.',
          '<strong>Eliminação de $v\'$:</strong> resulta $\\omega = \\frac{mvd(1+e)}{I_A + md^2}$ e $v\' = \\omega d - ev$.',
          '<strong>Centro de percussão:</strong> igualando $R_A = M\\omega(L/2) - m(v-v\') = 0$ com $I_A = \\frac{1}{3}ML^2$, chega-se a $d_P = \\mathbf{\\frac{2}{3}L}$ (independente de $m, v$ e $e$!).'
        ],
        simulacao: [
          'Clique em <strong>▶ Disparar</strong> para observar o choque e a oscilação pendular pós-impacto; o vetor vermelho $R_A$ atualiza em tempo real e some exatamente em $d = 0{,}60\\,\\text{m}$.'
        ],
        exemplo: [
          'Padrão (SP2): $M = 3\\,\\text{kg}, L = 0{,}90\\,\\text{m}$ ($I_A = 0{,}81\\,\\text{kg}\\cdot\\text{m}^2$), $m = 0{,}5\\,\\text{kg}, v = 15\\,\\text{m/s}, d = 0{,}60\\,\\text{m}, e = 0{,}7$.',
          'Rotação: $\\omega = \\frac{0{,}5(15)(0{,}6)(1{,}7)}{0{,}81 + 0{,}5(0{,}36)} = \\frac{7{,}65}{0{,}99} = \\mathbf{7{,}73\\,\\text{rad/s}}$.',
          'Rebote: $v\' = 7{,}73(0{,}6) - 0{,}7(15) = \\mathbf{-5{,}86\\,\\text{m/s}}$; reação no pino $R_A = \\mathbf{0{,}00\\,\\text{N}\\cdot\\text{s}}$!'
        ],
        armadilhas: [
          'Tentar conservar momento linear horizontal (só vale no caso especial $d = \\frac{2}{3}L$!).'
        ],
        experimentos: [
          'Arraste $d$ de $0{,}20$ a $0{,}90\\,\\text{m}$ observando a seta $R_A$ inverter de lado exatamente ao cruzar $0{,}60\\,\\text{m}$.',
          'Zere $e = 0$ (projétil gruda na barra) e confira que $d_P$ continua em $0{,}60\\,\\text{m}$!'
        ],
        aplicacoes: [
          '“Ponto doce” de raquetes de tênis e tacos de beisebol (sem dor no pulso!), martelos e portas corta-fogo com batente.'
        ]
      })
    }
  };
})();
