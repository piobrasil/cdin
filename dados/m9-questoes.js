/* =========================================================================
   CDIN — Módulo M9 • Torque, 2ª Lei de Newton & Energia na Rotação
   Fonte: LISTAS.pdf (Torque) & Awano Cap. 5.2–5.6 & Aula #10
   ========================================================================= */
(function () {
  'use strict';

  window.M9_QUESTOES = {
  "professor": [
    {
      "id": "m9p1",
      "origem": "Situação Proposta (M9EP1)",
      "enunciado": "Um toca-discos tem energia cinética $K = 0{,}055\\,\\text{J}$ quando gira a $78{,}0\\,\\text{rpm}$. Determine o momento de inércia do prato.",
      "gab": "$I = 1{,}65 \\times 10^{-3}\\,\\text{kg}\\cdot\\text{m}^2$",
      "res": "$\\omega = 2\\pi(78)/60 = 8{,}168\\,\\text{rad/s}$. $I = 2K/\\omega^2 = 0{,}11 / 66{,}72 = 1{,}65\\times 10^{-3}\\,\\text{kg}\\cdot\\text{m}^2$.",
      "diagrama": "<svg viewBox=\"0 0 380 115\" class=\"ex-svg-diag\" role=\"img\" aria-label=\"Braço de alavanca e torque\" style=\"width:100%;max-width:440px;height:auto;display:block;margin:0.45rem auto;\"><style>.d-line{stroke:var(--text-sec,#475569);stroke-width:1.8;fill:none;}.d-axis{stroke:var(--text-main,#1e293b);stroke-width:2;fill:none;}.d-pri{stroke:var(--primary,#9A3412);stroke-width:2.5;fill:none;}.d-amb{stroke:var(--amber,#D97706);stroke-width:2.2;fill:none;}.d-grn{stroke:var(--green,#15803D);stroke-width:2.2;fill:none;}.d-box{fill:var(--primary-soft,#FFF7ED);stroke:var(--primary,#9A3412);stroke-width:2;}.d-card{fill:var(--bg-page,#F8FAFC);stroke:var(--border-strong,#CBD5E1);stroke-width:1.6;}.d-txt{fill:var(--text-main,#1e293b);font:700 11.5px system-ui,-apple-system,sans-serif;}.d-sub{fill:var(--text-sec,#475569);font:600 10px system-ui,-apple-system,sans-serif;}.d-ptxt{fill:var(--primary,#9A3412);font:800 11.5px ui-monospace,monospace;}.d-fill{fill:var(--primary-soft,#FFF7ED);}</style><circle cx=\"65\" cy=\"82\" r=\"6\" fill=\"var(--text-main,#1e293b)\"/><line x1=\"65\" y1=\"82\" x2=\"255\" y2=\"82\" class=\"d-axis\"/><line x1=\"255\" y1=\"82\" x2=\"310\" y2=\"26\" class=\"d-pri\"/><polygon points=\"310,26 300,28 307,36\" fill=\"var(--primary,#9A3412)\"/><text x=\"160\" y=\"99\" text-anchor=\"middle\" class=\"d-txt\">r (braço)</text><text x=\"295\" y=\"24\" class=\"d-ptxt\">F (ângulo θ)</text><text x=\"255\" y=\"102\" text-anchor=\"middle\" class=\"d-sub\">τ = r·F·sen(θ)</text></svg>"
    },
    {
      "id": "m9p2",
      "origem": "Situação Proposta (M9EP2)",
      "enunciado": "Um disco com $K_0 = 750\\,\\text{J}$ desacelera de $900\\,\\text{rpm}$ para $750\\,\\text{rpm}$. Determine o momento de inércia $I$ do disco.",
      "gab": "$I = 0{,}169\\,\\text{kg}\\cdot\\text{m}^2$",
      "res": "$\\omega_0 = 30\\pi = 94{,}25\\,\\text{rad/s}$. $I = 2(750)/(94{,}25)^2 = 0{,}169\\,\\text{kg}\\cdot\\text{m}^2$."
    },
    {
      "id": "m9p3",
      "origem": "Polia Real (M9EP3)",
      "enunciado": "Um bloco de $4\\,\\text{kg}$ pende de uma corda enrolada em uma polia de disco ($M=8\\,\\text{kg}, R=0{,}30\\,\\text{m}$). Determine $a$, $\\alpha$ e a tração $T$ ($g=9{,}81\\,\\text{m/s}^2$).",
      "gab": "$a = 4{,}91\\,\\text{m/s}^2$; $\\alpha = 16{,}4\\,\\text{rad/s}^2$; $T = 19{,}6\\,\\text{N}$",
      "res": "$a = mg / (m + M/2) = 39{,}24 / 8 = 4{,}905\\,\\text{m/s}^2$; $T = m(g-a) = 19{,}62\\,\\text{N}$; $\\alpha = a/R = 16{,}35\\,\\text{rad/s}^2$."
    },
    {
      "id": "m9p4",
      "origem": "Aula #10 • Barra Articulada (M9EP4)",
      "enunciado": "Uma barra uniforme ($M=6\\,\\text{kg}, L=1{,}2\\,\\text{m}$) está articulada numa extremidade e é solta da horizontal. Ache $\\alpha$ inicial.",
      "gab": "$\\alpha = 12{,}3\\,\\text{rad/s}^2$",
      "res": "$\\tau = Mg(L/2) = I\\alpha = (\\frac{1}{3}ML^2)\\alpha \\implies \\alpha = \\frac{3g}{2L} = \\frac{3(9{,}81)}{2{,}4} = 12{,}26\\,\\text{rad/s}^2$."
    },
    {
      "id": "m9p5",
      "origem": "Potência de Eixo (M9EP5)",
      "enunciado": "Um motor entrega torque constante de $45\\,\\text{N}\\cdot\\text{m}$ a $1800\\,\\text{rpm}$. Calcule a potência mecânica em $\\text{kW}$.",
      "gab": "$P = 8{,}48\\,\\text{kW}$",
      "res": "$\\omega = 60\\pi = 188{,}5\\,\\text{rad/s}$; $P = \\tau\\omega = 45 \\times 188{,}5 = 8482\\,\\text{W} = 8{,}48\\,\\text{kW}$."
    }
  ],
  "aluno": [
    {
      "id": "m9a1",
      "origem": "Torque (M9EA1)",
      "enunciado": "Uma força de $80\\,\\text{N}$ perpendicular atua a $0{,}25\\,\\text{m}$ de um parafuso. Qual o torque?",
      "gab": "$20\\,\\text{N}\\cdot\\text{m}$",
      "res": "$\\tau = F d = 80 \\times 0{,}25 = 20\\,\\text{N}\\cdot\\text{m}$."
    },
    {
      "id": "m9a2",
      "origem": "2ª Lei Rotação (M9EA2)",
      "enunciado": "Um volante de $I=4\\,\\text{kg}\\cdot\\text{m}^2$ recebe torque líquido de $12\\,\\text{N}\\cdot\\text{m}$. Qual é $\\alpha$?",
      "gab": "$3\\,\\text{rad/s}^2$",
      "res": "$\\alpha = \\tau/I = 12/4 = 3\\,\\text{rad/s}^2$."
    },
    {
      "id": "m9a3",
      "origem": "Energia Cinética (M9EA3)",
      "enunciado": "Calcule $K_{\\text{rot}}$ de um disco ($I=2\\,\\text{kg}\\cdot\\text{m}^2$) girando a $10\\,\\text{rad/s}$.",
      "gab": "$100\\,\\text{J}$",
      "res": "$K = \\frac{1}{2}(2)(10^2) = 100\\,\\text{J}$."
    },
    {
      "id": "m9a4",
      "origem": "Trabalho (M9EA4)",
      "enunciado": "Um torque constante de $15\\,\\text{N}\\cdot\\text{m}$ gira um eixo em $20\\,\\text{rad}$. Qual o trabalho realizado?",
      "gab": "$300\\,\\text{J}$",
      "res": "$W = \\tau\\Delta\\theta = 15 \\times 20 = 300\\,\\text{J}$."
    },
    {
      "id": "m9a5",
      "origem": "Braço com Ângulo (M9EA5)",
      "enunciado": "Uma força de $50\\,\\text{N}$ atua a $0{,}6\\,\\text{m}$ formando $30^\\circ$ com a barra. Ache $\\tau$.",
      "gab": "$15\\,\\text{N}\\cdot\\text{m}$",
      "res": "$\\tau = 0{,}6(50)\\sin 30^\\circ = 15\\,\\text{N}\\cdot\\text{m}$."
    }
  ],
  "situacoesProblema": [
    {
      "id": "m9sp1",
      "tag": "SP1 • Acionamento Industrial (Aula #10)",
      "titulo": "Comparação Polia Ideal vs. Polia Real",
      "bloom": "Análise & Avaliação",
      "texto": "Um bloco de $4\\,\\text{kg}$ cai preso a um cabo enrolado em uma polia de disco ($M=8\\,\\text{kg}, R=0{,}30\\,\\text{m}$). Compare a aceleração $a$ e a tração $T$ nos modelos ideal ($I=0$) e real ($I=\\frac{1}{2}MR^2$).",
      "parecer": "<strong>Ideal ($I=0$):</strong> queda livre ($a=9{,}81\\,\\text{m/s}^2$, $T=0$).<br><strong>Real:</strong> $a = \\mathbf{4{,}91\\,\\text{m/s}^2}$ (metade!) e $T = \\mathbf{19{,}6\\,\\text{N}}$. Desprezar a inércia do tambor subestima severamente a carga dinâmica no cabo e o tempo de ciclo.",
      "diagrama": "<svg viewBox=\"0 0 390 155\" class=\"ex-svg-diag\" role=\"img\" aria-label=\"Polia real com trações diferentes\" style=\"width:100%;max-width:440px;height:auto;display:block;margin:0.45rem auto;\"><style>.d-line{stroke:var(--text-sec,#475569);stroke-width:1.8;fill:none;}.d-axis{stroke:var(--text-main,#1e293b);stroke-width:2;fill:none;}.d-pri{stroke:var(--primary,#9A3412);stroke-width:2.5;fill:none;}.d-amb{stroke:var(--amber,#D97706);stroke-width:2.2;fill:none;}.d-grn{stroke:var(--green,#15803D);stroke-width:2.2;fill:none;}.d-box{fill:var(--primary-soft,#FFF7ED);stroke:var(--primary,#9A3412);stroke-width:2;}.d-card{fill:var(--bg-page,#F8FAFC);stroke:var(--border-strong,#CBD5E1);stroke-width:1.6;}.d-txt{fill:var(--text-main,#1e293b);font:700 11.5px system-ui,-apple-system,sans-serif;}.d-sub{fill:var(--text-sec,#475569);font:600 10px system-ui,-apple-system,sans-serif;}.d-ptxt{fill:var(--primary,#9A3412);font:800 11.5px ui-monospace,monospace;}.d-fill{fill:var(--primary-soft,#FFF7ED);}</style><circle cx=\"155\" cy=\"58\" r=\"36\" class=\"d-box\"/><circle cx=\"155\" cy=\"58\" r=\"4\" fill=\"var(--text-main,#1e293b)\"/><line x1=\"119\" y1=\"58\" x2=\"119\" y2=\"120\" class=\"d-axis\"/><line x1=\"191\" y1=\"58\" x2=\"191\" y2=\"132\" class=\"d-axis\"/><rect x=\"104\" y=\"114\" width=\"30\" height=\"24\" rx=\"4\" class=\"d-card\"/><text x=\"119\" y=\"130\" text-anchor=\"middle\" class=\"d-sub\">m₁</text><rect x=\"176\" y=\"122\" width=\"30\" height=\"26\" rx=\"4\" class=\"d-card\"/><text x=\"191\" y=\"139\" text-anchor=\"middle\" class=\"d-sub\">m₂</text><text x=\"102\" y=\"88\" text-anchor=\"end\" class=\"d-sub\">T₁</text><text x=\"208\" y=\"88\" class=\"d-sub\">T₂</text><text x=\"305\" y=\"54\" text-anchor=\"middle\" class=\"d-txt\">Polia real (I &gt; 0)</text><text x=\"305\" y=\"76\" text-anchor=\"middle\" class=\"d-ptxt\">(T₂ − T₁)·R = I·α</text><text x=\"305\" y=\"96\" text-anchor=\"middle\" class=\"d-sub\">Logo T₂ ≠ T₁!</text></svg>"
    },
    {
      "id": "m9sp2",
      "tag": "SP2 • Dimensionamento de Motor",
      "titulo": "Torque e Potência para Tambor de Elevação",
      "bloom": "Projeto & Síntese",
      "texto": "Um motor precisa acelerar um volante ($I = 12\\,\\text{kg}\\cdot\\text{m}^2$) do repouso a $30\\,\\text{rad/s}$ em $6\\,\\text{s}$, vencendo um atrito constante de $10\\,\\text{N}\\cdot\\text{m}$. Calcule o torque do motor e a potência máxima no final da rampa.",
      "parecer": "$\\alpha = 30/6 = 5\\,\\text{rad/s}^2$. $\\tau_{\\text{motor}} = I\\alpha + \\tau_{\\text{at}} = 12(5) + 10 = \\mathbf{70\\,\\text{N}\\cdot\\text{m}}$. Potência máxima em $\\omega=30\\,\\text{rad/s}$: $P = 70 \\times 30 = \\mathbf{2{,}1\\,\\text{kW}}$.",
      "diagrama": "<svg viewBox=\"0 0 380 115\" class=\"ex-svg-diag\" role=\"img\" aria-label=\"Rolamento puro sem deslizamento\" style=\"width:100%;max-width:440px;height:auto;display:block;margin:0.45rem auto;\"><style>.d-line{stroke:var(--text-sec,#475569);stroke-width:1.8;fill:none;}.d-axis{stroke:var(--text-main,#1e293b);stroke-width:2;fill:none;}.d-pri{stroke:var(--primary,#9A3412);stroke-width:2.5;fill:none;}.d-amb{stroke:var(--amber,#D97706);stroke-width:2.2;fill:none;}.d-grn{stroke:var(--green,#15803D);stroke-width:2.2;fill:none;}.d-box{fill:var(--primary-soft,#FFF7ED);stroke:var(--primary,#9A3412);stroke-width:2;}.d-card{fill:var(--bg-page,#F8FAFC);stroke:var(--border-strong,#CBD5E1);stroke-width:1.6;}.d-txt{fill:var(--text-main,#1e293b);font:700 11.5px system-ui,-apple-system,sans-serif;}.d-sub{fill:var(--text-sec,#475569);font:600 10px system-ui,-apple-system,sans-serif;}.d-ptxt{fill:var(--primary,#9A3412);font:800 11.5px ui-monospace,monospace;}.d-fill{fill:var(--primary-soft,#FFF7ED);}</style><line x1=\"20\" y1=\"86\" x2=\"360\" y2=\"86\" class=\"d-axis\"/><circle cx=\"130\" cy=\"56\" r=\"30\" class=\"d-box\"/><line x1=\"130\" y1=\"56\" x2=\"188\" y2=\"56\" class=\"d-grn\"/><polygon points=\"188,56 179,51 179,61\" fill=\"var(--green,#15803D)\"/><text x=\"162\" y=\"47\" class=\"d-sub\">v = ωR</text><text x=\"285\" y=\"48\" text-anchor=\"middle\" class=\"d-txt\">Energia total</text><text x=\"285\" y=\"70\" text-anchor=\"middle\" class=\"d-ptxt\">K = ½mv² + ½I_cmω²</text></svg>"
    }
  ],
  "banco": [
    {
      "id": "m9b1",
      "nivel": "basico",
      "q": "Qual a fórmula escalar do torque?",
      "alternativas": [
        "$\\tau = m\\alpha$",
        "$\\tau = F/r$",
        "$\\tau = rF\\cos\\theta$",
        "$\\tau = rF\\sin\\theta$"
      ],
      "correta": 3,
      "gab": "$\\tau = rF\\sin\\theta$",
      "res": "Ou $F\\,d_\\perp$."
    },
    {
      "id": "m9b2",
      "nivel": "basico",
      "q": "Qual a unidade de torque no SI?",
      "alternativas": [
        "$\\text{W}$",
        "$\\text{N}/\\text{m}$",
        "$\\text{N}\\cdot\\text{m}$",
        "$\\text{kg}\\cdot\\text{m/s}$"
      ],
      "correta": 2,
      "gab": "$\\text{N}\\cdot\\text{m}$",
      "res": "Não confundir com Joule (trabalho)."
    },
    {
      "id": "m9b3",
      "nivel": "basico",
      "q": "Para que ângulo $\\theta$ o torque é máximo?",
      "alternativas": [
        "$180^\\circ$",
        "$0^\\circ$",
        "$45^\\circ$",
        "$90^\\circ$"
      ],
      "correta": 3,
      "gab": "$90^\\circ$",
      "res": "$\\sin 90^\\circ = 1$."
    },
    {
      "id": "m9b4",
      "nivel": "basico",
      "q": "Escreva a 2ª Lei de Newton para rotação.",
      "alternativas": [
        "$\\sum \\tau = m\\alpha$",
        "$\\sum \\tau = I\\omega$",
        "$\\sum \\tau = \\frac{1}{2}I\\omega^2$",
        "$\\sum \\tau = I\\alpha$"
      ],
      "correta": 3,
      "gab": "$\\sum \\tau = I\\alpha$",
      "res": "Análoga a $\\sum F = ma$."
    },
    {
      "id": "m9b5",
      "nivel": "basico",
      "q": "Fórmula da energia cinética rotacional:",
      "alternativas": [
        "$K = I\\omega^2$",
        "$K = I\\omega$",
        "$K = \\frac{1}{2}I\\alpha^2$",
        "$K = \\frac{1}{2}I\\omega^2$"
      ],
      "correta": 3,
      "gab": "$K = \\frac{1}{2}I\\omega^2$",
      "res": "Em Joules."
    },
    {
      "id": "m9b6",
      "nivel": "basico",
      "q": "Fórmula do trabalho de um torque constante:",
      "alternativas": [
        "$W = \\tau\\Delta\\theta$",
        "$W = \\tau/\\Delta\\theta$",
        "$W = \\tau\\omega$",
        "$W = I\\Delta\\theta$"
      ],
      "correta": 0,
      "gab": "$W = \\tau\\Delta\\theta$",
      "res": "Com $\\Delta\\theta$ em radianos."
    },
    {
      "id": "m9b7",
      "nivel": "basico",
      "q": "Fórmula da potência rotacional:",
      "alternativas": [
        "$P = \\tau/\\omega$",
        "$P = I\\omega$",
        "$P = \\tau\\alpha$",
        "$P = \\tau\\omega$"
      ],
      "correta": 3,
      "gab": "$P = \\tau\\omega$",
      "res": "Em Watts."
    },
    {
      "id": "m9b8",
      "nivel": "basico",
      "q": "Quando uma força aponta diretamente para o pivô, seu torque vale:",
      "alternativas": [
        "$rF$",
        "$0$",
        "$\\infty$",
        "$-rF$"
      ],
      "correta": 1,
      "gab": "$0$",
      "res": "Braço de alavanca nulo."
    },
    {
      "id": "m9b9",
      "nivel": "basico",
      "q": "Se $\\tau = 20\\,\\text{N}\\cdot\\text{m}$ e $\\alpha = 4\\,\\text{rad/s}^2$, ache $I$.",
      "alternativas": [
        "$5\\,\\text{kg}\\cdot\\text{m}^2$",
        "$16\\,\\text{kg}\\cdot\\text{m}^2$",
        "$0{,}2\\,\\text{kg}\\cdot\\text{m}^2$",
        "$80\\,\\text{kg}\\cdot\\text{m}^2$"
      ],
      "correta": 0,
      "gab": "$5\\,\\text{kg}\\cdot\\text{m}^2$",
      "res": "$I = \\tau/\\alpha$."
    },
    {
      "id": "m9b10",
      "nivel": "basico",
      "q": "Em equilíbrio rotacional estático, $\\sum \\tau$ vale:",
      "gab": "$0$",
      "res": "$\\alpha = 0$."
    },
    {
      "id": "m9b11",
      "nivel": "basico",
      "q": "Qual o trabalho de $10\\,\\text{N}\\cdot\\text{m}$ em $1$ volta completa?",
      "gab": "$20\\pi \\approx 62{,}8\\,\\text{J}$",
      "res": "$\\Delta\\theta = 2\\pi\\,\\text{rad}$."
    },
    {
      "id": "m9i1",
      "nivel": "intermediario",
      "q": "Motor entrega $5\\,\\text{kW}$ a $100\\,\\text{rad/s}$. Qual o torque no eixo?",
      "gab": "$50\\,\\text{N}\\cdot\\text{m}$",
      "res": "$\\tau = P/\\omega = 5000/100$."
    },
    {
      "id": "m9i2",
      "nivel": "intermediario",
      "q": "Disco ($I=2\\,\\text{kg}\\cdot\\text{m}^2$) gira a $20\\,\\text{rad/s}$. Qual torque constante o para em $4\\,\\text{s}$?",
      "gab": "$-10\\,\\text{N}\\cdot\\text{m}$",
      "res": "$\\alpha=-5 \\implies \\tau = 2(-5)=-10$."
    },
    {
      "id": "m9i3",
      "nivel": "intermediario",
      "q": "Pelo teorema trabalho-energia, qual trabalho para o disco acima?",
      "gab": "$-400\\,\\text{J}$",
      "res": "$W = -K_0 = -0{,}5(2)(400) = -400\\,\\text{J}$."
    },
    {
      "id": "m9i4",
      "nivel": "intermediario",
      "q": "Em polia real com dois blocos $m_1 > m_2$ (Atwood), qual tração é maior?",
      "gab": "$T_1 > T_2$",
      "res": "Pois $(T_1 - T_2)R = I\\alpha > 0$."
    },
    {
      "id": "m9i5",
      "nivel": "intermediario",
      "q": "Se $\\tau(t) = 6t$ e $I=3$, ache $\\alpha(4)$ e $\\omega(4)$ (repouso).",
      "gab": "$8\\,\\text{rad/s}^2$; $16\\,\\text{rad/s}$",
      "res": "$\\alpha=2t \\implies \\omega=t^2$."
    },
    {
      "id": "m9i6",
      "nivel": "intermediario",
      "q": "Um disco ($K_0=200\\,\\text{J}$) reduz $\\omega$ à metade. Quanta energia foi dissipada?",
      "gab": "$150\\,\\text{J}$",
      "res": "$K_f = K_0/4 = 50\\,\\text{J}$."
    },
    {
      "id": "m9d1",
      "nivel": "desafiador",
      "q": "Barra ($L=1\\,\\text{m}$) solta da horizontal: ache a velocidade angular ao passar pela vertical ($g=9{,}81$).",
      "gab": "$5{,}42\\,\\text{rad/s}$",
      "res": "$mg(L/2) = \\frac{1}{2}(\\frac{1}{3}mL^2)\\omega^2 \\implies \\omega = \\sqrt{3g/L}$."
    },
    {
      "id": "m9d2",
      "nivel": "desafiador",
      "q": "No instante inicial da questão anterior, qual a aceleração tangencial da ponta livre?",
      "gab": "$\\frac{3}{2}g = 14{,}7\\,\\text{m/s}^2$ (maior que $g$!)",
      "res": "$a_t = \\alpha L = \\frac{3g}{2L} L = 1{,}5g$."
    },
    {
      "id": "m9d3",
      "nivel": "desafiador",
      "q": "Qual o trabalho de um torque variável $\\tau(\\theta) = 10 + 4\\theta$ entre $0$ e $5\\,\\text{rad}$?",
      "gab": "$100\\,\\text{J}$",
      "res": "$[10\\theta + 2\\theta^2]_0^5 = 50 + 50 = 100\\,\\text{J}$."
    },
    {
      "id": "m9d4",
      "nivel": "desafiador",
      "q": "Em Atwood com polia de disco ($m_1=6, m_2=4, M_p=4\\,\\text{kg}, g=10$), ache $a$.",
      "gab": "$1{,}67\\,\\text{m/s}^2$",
      "res": "$a = (6-4)(10) / (6+4+2) = 20/12 = 1{,}67\\,\\text{m/s}^2$."
    },
    {
      "id": "m9n1",
      "nivel": "basico",
      "q": "Uma força perpendicular de $40\\,\\text{N}$ atua a $0{,}5\\,\\text{m}$ do eixo. Qual o torque?",
      "alternativas": [
        "$10\\,\\text{N}\\cdot\\text{m}$",
        "$80\\,\\text{N}\\cdot\\text{m}$",
        "$40\\,\\text{N}\\cdot\\text{m}$",
        "$20\\,\\text{N}\\cdot\\text{m}$"
      ],
      "correta": 3,
      "gab": "$20\\,\\text{N}\\cdot\\text{m}$",
      "res": "$\\tau = rF = 0{,}5(40) = 20\\,\\text{N}\\cdot\\text{m}$."
    },
    {
      "id": "m9n2",
      "nivel": "basico",
      "q": "Se a força de $40\\,\\text{N}$ em $r=0{,}5\\,\\text{m}$ faz $30^\\circ$ com a barra, qual o torque?",
      "alternativas": [
        "$20\\,\\text{N}\\cdot\\text{m}$",
        "$10\\,\\text{N}\\cdot\\text{m}$",
        "$17{,}3\\,\\text{N}\\cdot\\text{m}$",
        "$5\\,\\text{N}\\cdot\\text{m}$"
      ],
      "correta": 1,
      "gab": "$10\\,\\text{N}\\cdot\\text{m}$",
      "res": "$\\tau = 0{,}5(40)\\sin 30^\\circ = 10\\,\\text{N}\\cdot\\text{m}$."
    },
    {
      "id": "m9n3",
      "nivel": "basico",
      "q": "Um rotor de $I = 4\\,\\text{kg}\\cdot\\text{m}^2$ recebe torque líquido de $12\\,\\text{N}\\cdot\\text{m}$. Qual $\\alpha$?",
      "alternativas": [
        "$3\\,\\text{rad/s}^2$",
        "$48\\,\\text{rad/s}^2$",
        "$0{,}33\\,\\text{rad/s}^2$",
        "$8\\,\\text{rad/s}^2$"
      ],
      "correta": 0,
      "gab": "$3\\,\\text{rad/s}^2$",
      "res": "$\\alpha = \\tau/I = 12/4 = 3\\,\\text{rad/s}^2$."
    },
    {
      "id": "m9n4",
      "nivel": "basico",
      "q": "Um volante de $I = 2\\,\\text{kg}\\cdot\\text{m}^2$ gira a $\\omega = 10\\,\\text{rad/s}$. Qual $K_{\\text{rot}}$?",
      "alternativas": [
        "$100\\,\\text{J}$",
        "$20\\,\\text{J}$",
        "$200\\,\\text{J}$",
        "$10\\,\\text{J}$"
      ],
      "correta": 0,
      "gab": "$100\\,\\text{J}$",
      "res": "$K = \\frac{1}{2}(2)(100) = 100\\,\\text{J}$."
    },
    {
      "id": "m9n5",
      "nivel": "basico",
      "q": "Se a velocidade angular $\\omega$ dobra, a energia cinética rotacional $K_{\\text{rot}}$:",
      "alternativas": [
        "Dobra ($2\\times$)",
        "Quadruplica ($4\\times$)",
        "Cai pela metade",
        "Não muda"
      ],
      "correta": 1,
      "gab": "Quadruplica ($4\\times$)",
      "res": "$K = \\frac{1}{2}I\\omega^2 \\propto \\omega^2$."
    },
    {
      "id": "m9n6",
      "nivel": "basico",
      "q": "Um eixo transmite torque de $25\\,\\text{N}\\cdot\\text{m}$ a $\\omega = 40\\,\\text{rad/s}$. Qual a potência?",
      "alternativas": [
        "$625\\,\\text{W}$",
        "$1{,}6\\,\\text{W}$",
        "$65\\,\\text{W}$",
        "$1000\\,\\text{W}$"
      ],
      "correta": 3,
      "gab": "$1000\\,\\text{W}$",
      "res": "$P = \\tau\\omega = 25(40) = 1000\\,\\text{W}$."
    },
    {
      "id": "m9n7",
      "nivel": "basico",
      "q": "Qual o trabalho realizado por um torque constante de $15\\,\\text{N}\\cdot\\text{m}$ em $4\\,\\text{rad}$?",
      "alternativas": [
        "$19\\,\\text{J}$",
        "$60\\,\\text{J}$",
        "$30\\,\\text{J}$",
        "$3{,}75\\,\\text{J}$"
      ],
      "correta": 1,
      "gab": "$60\\,\\text{J}$",
      "res": "$W = \\tau\\Delta\\theta = 15(4) = 60\\,\\text{J}$."
    },
    {
      "id": "m9n8",
      "nivel": "basico",
      "q": "Se uma força passa pelo centro de giro ($d_\\perp = 0$), seu torque é:",
      "alternativas": [
        "$0$",
        "$F$",
        "Máximo",
        "Infinito"
      ],
      "correta": 0,
      "gab": "$0$",
      "res": "Braço nulo implica torque nulo."
    },
    {
      "id": "m9n9",
      "nivel": "basico",
      "q": "Em uma polia **ideal** (sem massa, $I=0$), as trações $T_1$ e $T_2$ nos dois ramos são:",
      "alternativas": [
        "Sempre diferentes",
        "Iguais ($T_1 = T_2$)",
        "$T_1 = 2T_2$",
        "Nulas"
      ],
      "correta": 1,
      "gab": "Iguais ($T_1 = T_2$)",
      "res": "Sem inércia, $(T_1-T_2)R = 0 \\implies T_1 = T_2$."
    },
    {
      "id": "m9n10",
      "nivel": "basico",
      "q": "Em uma polia **real** ($I > 0$) acelerando com $\\alpha > 0$, as trações são:",
      "alternativas": [
        "Inversamente proporcionais a $m$",
        "Diferentes ($T_1 \\neq T_2$)",
        "Nulas",
        "Sempre iguais"
      ],
      "correta": 1,
      "gab": "Diferentes ($T_1 \\neq T_2$)",
      "res": "A diferença gera o torque líquido $I\\alpha$."
    },
    {
      "id": "m9n11",
      "nivel": "basico",
      "q": "Na convenção padrão de engenharia, torque anti-horário é:",
      "alternativas": [
        "Positivo ($+$)",
        "Complexo",
        "Negativo ($-$)",
        "Nulo"
      ],
      "correta": 0,
      "gab": "Positivo ($+$)",
      "res": "Regra da mão direita saindo do plano."
    },
    {
      "id": "m9n12",
      "nivel": "basico",
      "q": "Qual o análogo rotacional da força resultante $F_R$?",
      "alternativas": [
        "Potência $P$",
        "Momento de inércia $I$",
        "Velocidade angular $\\omega$",
        "Torque resultante $\\tau_R$"
      ],
      "correta": 3,
      "gab": "Torque resultante $\\tau_R$",
      "res": "$F = ma \\leftrightarrow \\tau = I\\alpha$."
    },
    {
      "id": "m9n13",
      "nivel": "basico",
      "q": "Se um motor mantém potência constante $P$ e a rotação $\\omega$ cai pela metade, o torque $\\tau$:",
      "alternativas": [
        "Zera",
        "Cai pela metade",
        "Não muda",
        "Dobra ($2\\times$)"
      ],
      "correta": 3,
      "gab": "Dobra ($2\\times$)",
      "res": "$\\tau = P/\\omega$."
    },
    {
      "id": "m9n14",
      "nivel": "intermediario",
      "q": "Um motor de $3{,}14\\,\\text{kW}$ gira a $600\\,\\text{rpm}$ ($\\omega \\approx 62{,}8\\,\\text{rad/s}$). Qual o torque aproximado?",
      "alternativas": [
        "$5{,}2\\,\\text{N}\\cdot\\text{m}$",
        "$25\\,\\text{N}\\cdot\\text{m}$",
        "$100\\,\\text{N}\\cdot\\text{m}$",
        "$50\\,\\text{N}\\cdot\\text{m}$"
      ],
      "correta": 3,
      "gab": "$50\\,\\text{N}\\cdot\\text{m}$",
      "res": "$\\tau = 3140/62{,}8 = 50\\,\\text{N}\\cdot\\text{m}$."
    },
    {
      "id": "m9n15",
      "nivel": "intermediario",
      "q": "Uma polia ($I=0{,}5\\,\\text{kg}\\cdot\\text{m}^2$, $R=0{,}2\\,\\text{m}$) tem trações $T_2=50\\,\\text{N}$ e $T_1=40\\,\\text{N}$. Qual $\\alpha$?",
      "alternativas": [
        "$4\\,\\text{rad/s}^2$",
        "$1\\,\\text{rad/s}^2$",
        "$2\\,\\text{rad/s}^2$",
        "$20\\,\\text{rad/s}^2$"
      ],
      "correta": 0,
      "gab": "$4\\,\\text{rad/s}^2$",
      "res": "$\\alpha = (50-40)(0{,}2)/0{,}5 = 2/0{,}5 = 4\\,\\text{rad/s}^2$."
    },
    {
      "id": "m9n16",
      "nivel": "intermediario",
      "q": "Um disco maciço ($M=4\\,\\text{kg}$, $R=0{,}5\\,\\text{m}$) rola sem deslizar a $v_{\\text{cm}} = 2\\,\\text{m/s}$. Qual sua energia cinética total?",
      "alternativas": [
        "$4\\,\\text{J}$",
        "$16\\,\\text{J}$",
        "$8\\,\\text{J}$",
        "$12\\,\\text{J}$"
      ],
      "correta": 3,
      "gab": "$12\\,\\text{J}$",
      "res": "$K = \\frac{1}{2}mv^2 + \\frac{1}{2}(\\frac{1}{2}mR^2)(v/R)^2 = \\frac{3}{4}mv^2 = 0{,}75(4)(4) = 12\\,\\text{J}$."
    },
    {
      "id": "m9n17",
      "nivel": "intermediario",
      "q": "Um volante ($I=5\\,\\text{kg}\\cdot\\text{m}^2$) é acelerado do repouso a $\\omega = 8\\,\\text{rad/s}$. Qual o trabalho líquido realizado?",
      "alternativas": [
        "$160\\,\\text{J}$",
        "$320\\,\\text{J}$",
        "$20\\,\\text{J}$",
        "$40\\,\\text{J}$"
      ],
      "correta": 0,
      "gab": "$160\\,\\text{J}$",
      "res": "$W = \\Delta K = \\frac{1}{2}(5)(64) = 160\\,\\text{J}$."
    },
    {
      "id": "m9n18",
      "nivel": "intermediario",
      "q": "Uma barra ($M=3\\,\\text{kg}$, $L=2\\,\\text{m}$) pivotada na ponta é solta da horizontal ($g=10\\,\\text{m/s}^2$). Qual $\\alpha$ inicial?",
      "alternativas": [
        "$7{,}5\\,\\text{rad/s}^2$",
        "$15\\,\\text{rad/s}^2$",
        "$10\\,\\text{rad/s}^2$",
        "$5{,}0\\,\\text{rad/s}^2$"
      ],
      "correta": 0,
      "gab": "$7{,}5\\,\\text{rad/s}^2$",
      "res": "$\\tau = mg(L/2) = 30\\,\\text{N}\\cdot\\text{m}$; $I = \\frac{1}{3}(3)(4) = 4$; $\\alpha = 30/4 = 7{,}5\\,\\text{rad/s}^2$."
    },
    {
      "id": "m9n19",
      "nivel": "intermediario",
      "q": "Uma força tangencial de $30\\,\\text{N}$ atua na borda de um disco ($M=6\\,\\text{kg}$, $R=0{,}5\\,\\text{m}$). Qual $\\alpha$?",
      "alternativas": [
        "$5\\,\\text{rad/s}^2$",
        "$40\\,\\text{rad/s}^2$",
        "$10\\,\\text{rad/s}^2$",
        "$20\\,\\text{rad/s}^2$"
      ],
      "correta": 3,
      "gab": "$20\\,\\text{rad/s}^2$",
      "res": "$\\tau = 15$, $I = 0{,}5(6)(0{,}25) = 0{,}75 \\implies \\alpha = 15/0{,}75 = 20\\,\\text{rad/s}^2$."
    },
    {
      "id": "m9n20",
      "nivel": "intermediario",
      "q": "Um bloco de $4\\,\\text{kg}$ desce preso a um fio enrolado em tambor maciço de $4\\,\\text{kg}$ ($R=0{,}5\\,\\text{m}$, $g=10\\,\\text{m/s}^2$). Qual a aceleração $a$?",
      "alternativas": [
        "$3{,}33\\,\\text{m/s}^2$",
        "$10\\,\\text{m/s}^2$",
        "$6{,}67\\,\\text{m/s}^2$",
        "$5{,}0\\,\\text{m/s}^2$"
      ],
      "correta": 2,
      "gab": "$6{,}67\\,\\text{m/s}^2$",
      "res": "$a = mg/(m + I/R^2) = 40/(4 + 2) = 6{,}67\\,\\text{m/s}^2$."
    },
    {
      "id": "m9n21",
      "nivel": "desafiador",
      "q": "Na máquina de Atwood com $m_1=2\\,\\text{kg}$, $m_2=4\\,\\text{kg}$ e polia-disco de $M=4\\,\\text{kg}$ ($g=10\\,\\text{m/s}^2$), qual a aceleração linear $a$?",
      "alternativas": [
        "$3{,}33\\,\\text{m/s}^2$",
        "$2{,}0\\,\\text{m/s}^2$",
        "$2{,}5\\,\\text{m/s}^2$",
        "$5{,}0\\,\\text{m/s}^2$"
      ],
      "correta": 2,
      "gab": "$2{,}5\\,\\text{m/s}^2$",
      "res": "$a = (m_2-m_1)g / (m_1+m_2+M/2) = 20/(2+4+2) = 2{,}5\\,\\text{m/s}^2$."
    }
  ]
};
})();
