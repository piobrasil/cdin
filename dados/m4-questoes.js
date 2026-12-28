/* =========================================================================
   CDIN — Módulo M4 • Teorema do Impulso Linear
   Fonte: LISTAS.pdf (Momento Linear + SP1/SP2) & Awano Cap. 3.2–3.3 & Aula #5
   ========================================================================= */
(function () {
  'use strict';

  window.M4_QUESTOES = {
  "professor": [
    {
      "id": "m4p1",
      "origem": "Aula #5 • Amortecedor (M4EP1)",
      "enunciado": "Uma caixa de $12\\,\\text{kg}$ move-se a $4{,}5\\,\\text{m/s}$ e é freada até o repouso por um amortecedor em $0{,}18\\,\\text{s}$. Determine o impulso recebido e a força média exercida.",
      "gab": "$J = -54\\,\\text{N}\\cdot\\text{s}$; $F_m = -300\\,\\text{N}$",
      "res": "$J = m(v_f-v_i) = 12(0-4{,}5) = -54\\,\\text{N}\\cdot\\text{s}$. Logo $F_m = -54/0{,}18 = -300\\,\\text{N}$.",
      "diagrama": "<svg viewBox=\"0 0 380 115\" class=\"ex-svg-diag\" role=\"img\" aria-label=\"Pulso retangular F(t)\" style=\"width:100%;max-width:440px;height:auto;display:block;margin:0.45rem auto;\"><style>.d-line{stroke:var(--text-sec,#475569);stroke-width:1.8;fill:none;}.d-axis{stroke:var(--text-main,#1e293b);stroke-width:2;fill:none;}.d-pri{stroke:var(--primary,#9A3412);stroke-width:2.5;fill:none;}.d-amb{stroke:var(--amber,#D97706);stroke-width:2.2;fill:none;}.d-grn{stroke:var(--green,#15803D);stroke-width:2.2;fill:none;}.d-box{fill:var(--primary-soft,#FFF7ED);stroke:var(--primary,#9A3412);stroke-width:2;}.d-card{fill:var(--bg-page,#F8FAFC);stroke:var(--border-strong,#CBD5E1);stroke-width:1.6;}.d-txt{fill:var(--text-main,#1e293b);font:700 11.5px system-ui,-apple-system,sans-serif;}.d-sub{fill:var(--text-sec,#475569);font:600 10px system-ui,-apple-system,sans-serif;}.d-ptxt{fill:var(--primary,#9A3412);font:800 11.5px ui-monospace,monospace;}.d-fill{fill:var(--primary-soft,#FFF7ED);}</style><line x1=\"40\" y1=\"90\" x2=\"350\" y2=\"90\" class=\"d-axis\"/><line x1=\"40\" y1=\"90\" x2=\"40\" y2=\"16\" class=\"d-axis\"/><rect x=\"85\" y=\"32\" width=\"200\" height=\"58\" fill=\"var(--amber,#D97706)\" opacity=\"0.24\" stroke=\"var(--amber,#D97706)\" stroke-width=\"2\"/><text x=\"185\" y=\"65\" text-anchor=\"middle\" class=\"d-txt\">J = F·Δt = m(v_f − v_i)</text><text x=\"185\" y=\"106\" text-anchor=\"middle\" class=\"d-sub\">t₁ → t₂  (Δt em segundos)</text></svg>"
    },
    {
      "id": "m4p2",
      "origem": "Situação Proposta (M4EP2)",
      "enunciado": "Uma força variável triangular atua em um bloco de $10\\,\\text{kg}$ subindo de $0$ a $40\\,\\text{N}$ em $1{,}5\\,\\text{s}$, descendo a $0$ em $3\\,\\text{s}$, e indo a $-40\\,\\text{N}$ em $4{,}5\\,\\text{s}$. Calcule o impulso de $0$–$1{,}5$, $0$–$3$, $3$–$4{,}5$ e $1{,}5$–$4{,}5\\,\\text{s}$.",
      "gab": "$30$; $60$; $-30$; $0\\,\\text{N}\\cdot\\text{s}$",
      "res": "Áreas triangulares: $\\frac{1{,}5\\times 40}{2} = 30\\,\\text{N}\\cdot\\text{s}$ cada uma (positiva antes de $3\\,\\text{s}$, negativa depois)."
    },
    {
      "id": "m4p3",
      "origem": "Awano Cap. 3 Ex. 4 (M4EP3)",
      "enunciado": "Uma força $F(t) = (6t^2 + 4)\\,\\text{N}$ atua sobre uma partícula de $5\\,\\text{kg}$ inicialmente em repouso durante $3\\,\\text{s}$. Ache o impulso e a velocidade final.",
      "gab": "$J = 66\\,\\text{N}\\cdot\\text{s}$; $v_f = 13{,}2\\,\\text{m/s}$",
      "res": "$J = \\int_0^3 (6t^2+4)\\,dt = [2t^3+4t]_0^3 = 54+12 = 66\\,\\text{N}\\cdot\\text{s}$. $v_f = 66/5 = 13{,}2\\,\\text{m/s}$."
    },
    {
      "id": "m4p4",
      "origem": "Situação Proposta (M4EP4)",
      "enunciado": "Um bloco de $2\\,\\text{kg}$ desliza a $6\\,\\text{m/s}$ quando sofre um impulso contrário de $-20\\,\\text{N}\\cdot\\text{s}$. Qual sua velocidade final?",
      "gab": "$-4{,}0\\,\\text{m/s}$ (inverteu sentido)",
      "res": "$2v_f - 2(6) = -20 \\implies 2v_f = -8 \\implies v_f = -4\\,\\text{m/s}$."
    },
    {
      "id": "m4p5",
      "origem": "Rebote vs Parada (M4EP5)",
      "enunciado": "Compare o impulso recebido por uma parede quando uma bola de $0{,}5\\,\\text{kg}$ a $20\\,\\text{m/s}$ (a) gruda na parede ou (b) ricocheteia a $-15\\,\\text{m/s}$.",
      "gab": "(a) $10\\,\\text{N}\\cdot\\text{s}$; (b) $17{,}5\\,\\text{N}\\cdot\\text{s}$",
      "res": "(a) $|\\Delta p|=0{,}5(20)=10$; (b) $|\\Delta p|=0{,}5|-15-20|=17{,}5\\,\\text{N}\\cdot\\text{s}$."
    }
  ],
  "aluno": [
    {
      "id": "m4a1",
      "origem": "Impulso Constante (M4EA1)",
      "enunciado": "Uma força constante de $250\\,\\text{N}$ atua por $0{,}4\\,\\text{s}$. Qual é o impulso?",
      "gab": "$100\\,\\text{N}\\cdot\\text{s}$",
      "res": "$J = F\\Delta t = 250 \\times 0{,}4 = 100\\,\\text{N}\\cdot\\text{s}$."
    },
    {
      "id": "m4a2",
      "origem": "Variação de v (M4EA2)",
      "enunciado": "Um corpo de $4\\,\\text{kg}$ recebe impulso de $+24\\,\\text{N}\\cdot\\text{s}$ partindo do repouso. Ache $v_f$.",
      "gab": "$6\\,\\text{m/s}$",
      "res": "$v_f = J/m = 24/4 = 6\\,\\text{m/s}$."
    },
    {
      "id": "m4a3",
      "origem": "Força Média (M4EA3)",
      "enunciado": "Uma bola de tênis ($0{,}06\\,\\text{kg}$) vai de $-25\\,\\text{m/s}$ a $+25\\,\\text{m/s}$ em $0{,}01\\,\\text{s}$ de contato com a raquete. Ache $F_m$.",
      "gab": "$300\\,\\text{N}$",
      "res": "$J = 0{,}06(50)=3\\,\\text{N}\\cdot\\text{s}$; $F_m = 3/0{,}01 = 300\\,\\text{N}$."
    },
    {
      "id": "m4a4",
      "origem": "Ciclista (M4EA4)",
      "enunciado": "Calcule o momento linear de um ciclista de $70\\,\\text{kg}$ se $v$ cai de $15$ a $8{,}75$ a $2{,}5\\,\\text{m/s}$ em $t=10, 15, 20\\,\\text{s}$.",
      "gab": "$1050$; $612{,}5$; $175\\,\\text{kg}\\cdot\\text{m/s}$",
      "res": "$p = mv$ em cada instante."
    },
    {
      "id": "m4a5",
      "origem": "Área F–t (M4EA5)",
      "enunciado": "Um pulso triangular tem pico de $600\\,\\text{N}$ e duração de $0{,}20\\,\\text{s}$. Qual é o impulso total?",
      "gab": "$60\\,\\text{N}\\cdot\\text{s}$",
      "res": "Área $= \\frac{600 \\times 0{,}20}{2} = 60\\,\\text{N}\\cdot\\text{s}$."
    }
  ],
  "situacoesProblema": [
    {
      "id": "m4sp1",
      "tag": "SP1 • Amortecimento Industrial (Aula #5)",
      "titulo": "Limitação de Força de Impacto em Batente",
      "bloom": "Avaliação & Projeto",
      "texto": "A caixa de $12\\,\\text{kg}$ a $4{,}5\\,\\text{m/s}$ para em $0{,}18\\,\\text{s}$ ($F_m = 300\\,\\text{N}$). Como o sensor interno suporta no máximo $150\\,\\text{N}$ médios, reprojete o tempo $\\Delta t$ e explique o efeito se o pulso for triangular.",
      "parecer": "Com $F_m \\le 150\\,\\text{N}$: $\\Delta t \\ge \\frac{54}{150} = \\mathbf{0{,}36\\,\\text{s}}$ (dobro do tempo!). Para um pulso triangular, $F_{\\text{pico}} = 2 F_m$: para manter também o <em>pico</em> abaixo de $150\\,\\text{N}$, seriam necessários $\\mathbf{0{,}72\\,\\text{s}}$!",
      "diagrama": "<svg viewBox=\"0 0 410 130\" class=\"ex-svg-diag\" role=\"img\" aria-label=\"Pulso F(t) triangular e força média\" style=\"width:100%;max-width:440px;height:auto;display:block;margin:0.45rem auto;\"><style>.d-line{stroke:var(--text-sec,#475569);stroke-width:1.8;fill:none;}.d-axis{stroke:var(--text-main,#1e293b);stroke-width:2;fill:none;}.d-pri{stroke:var(--primary,#9A3412);stroke-width:2.5;fill:none;}.d-amb{stroke:var(--amber,#D97706);stroke-width:2.2;fill:none;}.d-grn{stroke:var(--green,#15803D);stroke-width:2.2;fill:none;}.d-box{fill:var(--primary-soft,#FFF7ED);stroke:var(--primary,#9A3412);stroke-width:2;}.d-card{fill:var(--bg-page,#F8FAFC);stroke:var(--border-strong,#CBD5E1);stroke-width:1.6;}.d-txt{fill:var(--text-main,#1e293b);font:700 11.5px system-ui,-apple-system,sans-serif;}.d-sub{fill:var(--text-sec,#475569);font:600 10px system-ui,-apple-system,sans-serif;}.d-ptxt{fill:var(--primary,#9A3412);font:800 11.5px ui-monospace,monospace;}.d-fill{fill:var(--primary-soft,#FFF7ED);}</style><line x1=\"40\" y1=\"100\" x2=\"380\" y2=\"100\" class=\"d-axis\"/><line x1=\"40\" y1=\"100\" x2=\"40\" y2=\"14\" class=\"d-axis\"/><polygon points=\"75,100 205,24 335,100\" fill=\"var(--primary,#9A3412)\" opacity=\"0.22\"/><polyline points=\"75,100 205,24 335,100\" class=\"d-pri\"/><line x1=\"75\" y1=\"62\" x2=\"335\" y2=\"62\" stroke=\"var(--amber,#D97706)\" stroke-dasharray=\"6 4\" stroke-width=\"2\"/><text x=\"205\" y=\"18\" text-anchor=\"middle\" class=\"d-ptxt\">F_máx = 2·F_méd</text><text x=\"342\" y=\"65\" class=\"d-sub\">F_méd</text><text x=\"205\" y=\"88\" text-anchor=\"middle\" class=\"d-txt\">Área = J = Δp</text><text x=\"205\" y=\"119\" text-anchor=\"middle\" class=\"d-sub\">Δt maior (airbag / zona deformável) ⇒ menor F_pico</text></svg>"
    },
    {
      "id": "m4sp2",
      "tag": "SP2 • Segurança Viária (Airbag)",
      "titulo": "Comparação com e sem Airbag em Colisão a 54 km/h",
      "bloom": "Análise & Argumentação",
      "texto": "Um passageiro de $70\\,\\text{kg}$ em colisão a $54\\,\\text{km/h}$ ($15\\,\\text{m/s}$) para em $0{,}02\\,\\text{s}$ sem airbag vs. $0{,}12\\,\\text{s}$ com airbag. Calcule o impulso, a força média e a desaceleração em múltiplos de $g$ nos dois casos.",
      "parecer": "Impulso igual: $|J| = 70\\times 15 = \\mathbf{1050\\,\\text{N}\\cdot\\text{s}}$.<br><strong>Sem airbag:</strong> $F_m = 52{,}5\\,\\text{kN}$ ($\\approx 76\\,g$, fatal!).<br><strong>Com airbag:</strong> $F_m = 8{,}75\\,\\text{kN}$ ($\\approx 12{,}7\\,g$, redução de <strong>6×</strong> na força!).",
      "diagrama": "<svg viewBox=\"0 0 380 120\" class=\"ex-svg-diag\" role=\"img\" aria-label=\"Rebote com inversão de momento\" style=\"width:100%;max-width:440px;height:auto;display:block;margin:0.45rem auto;\"><style>.d-line{stroke:var(--text-sec,#475569);stroke-width:1.8;fill:none;}.d-axis{stroke:var(--text-main,#1e293b);stroke-width:2;fill:none;}.d-pri{stroke:var(--primary,#9A3412);stroke-width:2.5;fill:none;}.d-amb{stroke:var(--amber,#D97706);stroke-width:2.2;fill:none;}.d-grn{stroke:var(--green,#15803D);stroke-width:2.2;fill:none;}.d-box{fill:var(--primary-soft,#FFF7ED);stroke:var(--primary,#9A3412);stroke-width:2;}.d-card{fill:var(--bg-page,#F8FAFC);stroke:var(--border-strong,#CBD5E1);stroke-width:1.6;}.d-txt{fill:var(--text-main,#1e293b);font:700 11.5px system-ui,-apple-system,sans-serif;}.d-sub{fill:var(--text-sec,#475569);font:600 10px system-ui,-apple-system,sans-serif;}.d-ptxt{fill:var(--primary,#9A3412);font:800 11.5px ui-monospace,monospace;}.d-fill{fill:var(--primary-soft,#FFF7ED);}</style><rect x=\"305\" y=\"16\" width=\"16\" height=\"86\" fill=\"var(--text-sec,#475569)\" opacity=\"0.5\"/><circle cx=\"280\" cy=\"44\" r=\"14\" class=\"d-box\"/><line x1=\"120\" y1=\"44\" x2=\"255\" y2=\"44\" class=\"d-grn\"/><polygon points=\"255,44 246,39 246,49\" fill=\"var(--green,#15803D)\"/><text x=\"180\" y=\"34\" text-anchor=\"middle\" class=\"d-sub\">Antes: +vᵢ</text><circle cx=\"280\" cy=\"76\" r=\"14\" class=\"d-box\"/><line x1=\"255\" y1=\"76\" x2=\"120\" y2=\"76\" class=\"d-pri\"/><polygon points=\"120,76 129,71 129,81\" fill=\"var(--primary,#9A3412)\"/><text x=\"180\" y=\"96\" text-anchor=\"middle\" class=\"d-ptxt\">Depois: −v_f  ⇒  |Δp| = m(vᵢ + v_f)</text></svg>"
    }
  ],
  "banco": [
    {
      "id": "m4b1",
      "nivel": "basico",
      "q": "Qual é a definição de impulso constante?",
      "alternativas": [
        "$J = F/\\Delta t$",
        "$J = F\\cdot d$",
        "$J = F\\Delta t$",
        "$J = \\frac{1}{2}mv^2$"
      ],
      "correta": 2,
      "gab": "$J = F\\Delta t$",
      "res": "Produto da força pelo intervalo de atuação."
    },
    {
      "id": "m4b2",
      "nivel": "basico",
      "q": "Qual é o enunciado do Teorema do Impulso?",
      "alternativas": [
        "$\\vec{J} = \\Delta\\vec{p}$",
        "$\\vec{J} = \\Delta K$",
        "$\\vec{J} = m\\vec{a}$",
        "$\\vec{J} = \\vec{F}\\cdot\\Delta\\vec{s}$"
      ],
      "correta": 0,
      "gab": "$\\vec{J} = \\Delta\\vec{p}$",
      "res": "Impulso resultante = variação do momento linear."
    },
    {
      "id": "m4b3",
      "nivel": "basico",
      "q": "Qual a unidade de impulso no SI?",
      "alternativas": [
        "$\\text{N/s}$",
        "$\\text{N}\\cdot\\text{s}$",
        "$\\text{J}$",
        "$\\text{kg}\\cdot\\text{m/s}^2$"
      ],
      "correta": 1,
      "gab": "$\\text{N}\\cdot\\text{s}$",
      "res": "Equivalente a $\\text{kg}\\cdot\\text{m/s}$."
    },
    {
      "id": "m4b4",
      "nivel": "basico",
      "q": "O impulso corresponde à área de qual gráfico?",
      "alternativas": [
        "Massa $\\times$ Aceleração",
        "Força $\\times$ Deslocamento",
        "Força $\\times$ Tempo ($F\\text{–}t$)",
        "Potência $\\times$ Tempo"
      ],
      "correta": 2,
      "gab": "Força $\\times$ Tempo ($F\\text{–}t$)",
      "res": "$J = \\int F(t)\\,dt$."
    },
    {
      "id": "m4b5",
      "nivel": "basico",
      "q": "Aumentando $\\Delta t$ para o mesmo $\\Delta p$, a força média aumenta ou diminui?",
      "alternativas": [
        "Diminui",
        "$60\\,\\text{N}\\cdot\\text{s}$",
        "$7{,}5\\,\\text{N}\\cdot\\text{s}$",
        "$15\\,\\text{N}\\cdot\\text{s}$"
      ],
      "correta": 0,
      "gab": "Diminui",
      "res": "Base do funcionamento de airbags e capacetes."
    },
    {
      "id": "m4b6",
      "nivel": "basico",
      "q": "Uma força de $50\\,\\text{N}$ atua por $3\\,\\text{s}$. Ache $J$.",
      "alternativas": [
        "Quadruplica",
        "$150\\,\\text{N}\\cdot\\text{s}$",
        "Dobra",
        "Permanece igual"
      ],
      "correta": 1,
      "gab": "$150\\,\\text{N}\\cdot\\text{s}$",
      "res": "$50 \\times 3 = 150$."
    },
    {
      "id": "m4b7",
      "nivel": "basico",
      "q": "Qual o impulso necessário para acelerar $2\\,\\text{kg}$ de $0$ a $10\\,\\text{m/s}$?",
      "alternativas": [
        "$0$",
        "$20\\,\\text{N}\\cdot\\text{s}$",
        "$+mv$",
        "$-mv$"
      ],
      "correta": 1,
      "gab": "$20\\,\\text{N}\\cdot\\text{s}$",
      "res": "$\\Delta p = 2(10-0)=20$."
    },
    {
      "id": "m4b8",
      "nivel": "basico",
      "q": "Se $F_{\\text{pico}} = 100\\,\\text{N}$ em pulso triangular de $2\\,\\text{s}$, ache $J$.",
      "alternativas": [
        "$F_m$ não se altera",
        "$100\\,\\text{N}\\cdot\\text{s}$",
        "$F_m$ dobra",
        "$F_m$ cai pela metade"
      ],
      "correta": 1,
      "gab": "$100\\,\\text{N}\\cdot\\text{s}$",
      "res": "$\\frac{100\\times 2}{2} = 100$."
    },
    {
      "id": "m4b9",
      "nivel": "basico",
      "q": "O impulso é grandeza vetorial?",
      "alternativas": [
        "Variação de posição $\\Delta s$",
        "Aceleração $a$",
        "Trabalho $W$",
        "Sim"
      ],
      "correta": 3,
      "gab": "Sim",
      "res": "Mesma direção e sentido de $\\vec{F}$ (ou $\\Delta\\vec{p}$)."
    },
    {
      "id": "m4b10",
      "nivel": "basico",
      "q": "Qual a razão $F_{\\text{pico}}/F_m$ num pulso triangular?",
      "gab": "$2$",
      "res": "Área do triângulo é metade do retângulo envolvente."
    },
    {
      "id": "m4b11",
      "nivel": "basico",
      "q": "Se uma partícula está em MRU, qual é o impulso resultante sobre ela?",
      "gab": "$0$",
      "res": "$\\Delta p = 0 \\implies J = 0$."
    },
    {
      "id": "m4i1",
      "nivel": "intermediario",
      "q": "Uma força $F(t) = 10t\\,\\text{N}$ atua de $t=0$ a $t=4\\,\\text{s}$. Ache $J$.",
      "gab": "$80\\,\\text{N}\\cdot\\text{s}$",
      "res": "$\\int_0^4 10t\\,dt = [5t^2]_0^4 = 80$."
    },
    {
      "id": "m4i2",
      "nivel": "intermediario",
      "q": "Um martelo de $1\\,\\text{kg}$ atinge um prego a $8\\,\\text{m/s}$ e para em $0{,}004\\,\\text{s}$. Ache $F_m$.",
      "gab": "$2000\\,\\text{N}$",
      "res": "$F_m = 8 / 0{,}004 = 2000\\,\\text{N}$."
    },
    {
      "id": "m4i3",
      "nivel": "intermediario",
      "q": "Uma bola de $0{,}2\\,\\text{kg}$ cai e bate no chão a $10\\,\\text{m/s}$, voltando a $8\\,\\text{m/s}$. Qual o módulo de $J$?",
      "gab": "$3{,}6\\,\\text{N}\\cdot\\text{s}$",
      "res": "$0{,}2|8 - (-10)| = 3{,}6\\,\\text{N}\\cdot\\text{s}$."
    },
    {
      "id": "m4i4",
      "nivel": "intermediario",
      "q": "Em um gráfico $F\\text{–}t$, $F=+20\\,\\text{N}$ ($0$–$2\\,\\text{s}$) e $F=-10\\,\\text{N}$ ($2$–$5\\,\\text{s}$). Ache $J$ líquido.",
      "gab": "$+10\\,\\text{N}\\cdot\\text{s}$",
      "res": "$40 - 30 = +10\\,\\text{N}\\cdot\\text{s}$."
    },
    {
      "id": "m4i5",
      "nivel": "intermediario",
      "q": "Qual a razão $F_{\\text{pico}}/F_m$ para um pulso meio-senoide $F_p\\sin(\\pi t/\\Delta t)$?",
      "gab": "$\\pi/2 \\approx 1{,}57$",
      "res": "Média de $\\sin$ em $[0,\\pi]$ vale $2/\\pi$."
    },
    {
      "id": "m4i6",
      "nivel": "intermediario",
      "q": "Um corpo de $5\\,\\text{kg}$ a $3\\,\\text{m/s}$ sofre $F(t)=2t+4$ por $2\\,\\text{s}$. Ache $v_f$.",
      "gab": "$5{,}4\\,\\text{m/s}$",
      "res": "$J = [t^2+4t]_0^2 = 12$; $v_f = 3 + 12/5 = 5{,}4\\,\\text{m/s}$."
    },
    {
      "id": "m4d1",
      "nivel": "desafiador",
      "q": "Uma força $F(t)=120\\sin(10\\pi t)\\,\\text{N}$ atua por $0{,}1\\,\\text{s}$. Calcule $J$.",
      "gab": "$7{,}64\\,\\text{N}\\cdot\\text{s}$",
      "res": "$[-12\\cos(10\\pi t)/\\pi]_0^{0{,}1} = 24/\\pi \\approx 7{,}64\\,\\text{N}\\cdot\\text{s}$."
    },
    {
      "id": "m4d2",
      "nivel": "desafiador",
      "q": "Um carrinho de $10\\,\\text{kg}$ sob $F=100\\,\\text{N}$ e atrito $\\mu_c=0{,}2$ ($g=10$) parte do repouso. Ache $v(5\\,\\text{s})$ por impulso.",
      "gab": "$40\\,\\text{m/s}$",
      "res": "$F_{\\text{liq}} = 100 - 20 = 80\\,\\text{N}$; $J = 400$; $v = 40\\,\\text{m/s}$."
    },
    {
      "id": "m4d3",
      "nivel": "desafiador",
      "q": "Um jato de água de $\\rho=1000\\,\\text{kg/m}^3$, área $0{,}002\\,\\text{m}^2$ e $v=10\\,\\text{m/s}$ atinge parede plana e para ($v_f=0$). Ache a força exercida.",
      "gab": "$200\\,\\text{N}$",
      "res": "$\\dot{m}=\\rho A v = 20\\,\\text{kg/s}$; $F=\\dot{m}v=200\\,\\text{N}$."
    },
    {
      "id": "m4d4",
      "nivel": "desafiador",
      "q": "Para que o jato acima rebata com mesma velocidade ($-10\\,\\text{m/s}$), qual seria a força?",
      "gab": "$400\\,\\text{N}$",
      "res": "Dobra a variação de momento: $2\\dot{m}v = 400\\,\\text{N}$."
    },
    {
      "id": "m4n1",
      "nivel": "basico",
      "q": "Uma força constante de $50\\,\\text{N}$ atua por $0{,}4\\,\\text{s}$. Qual o impulso?",
      "alternativas": [
        "$10\\,\\text{N}\\cdot\\text{s}$",
        "$20\\,\\text{N}\\cdot\\text{s}$",
        "$200\\,\\text{N}\\cdot\\text{s}$",
        "$125\\,\\text{N}\\cdot\\text{s}$"
      ],
      "correta": 1,
      "gab": "$20\\,\\text{N}\\cdot\\text{s}$",
      "res": "$J = 50\\times 0{,}4 = 20\\,\\text{N}\\cdot\\text{s}$."
    },
    {
      "id": "m4n2",
      "nivel": "basico",
      "q": "Um bloco de $3\\,\\text{kg}$ acelera do repouso até $6\\,\\text{m/s}$. Qual o impulso recebido?",
      "alternativas": [
        "$2\\,\\text{N}\\cdot\\text{s}$",
        "$54\\,\\text{N}\\cdot\\text{s}$",
        "$18\\,\\text{N}\\cdot\\text{s}$",
        "$9\\,\\text{N}\\cdot\\text{s}$"
      ],
      "correta": 2,
      "gab": "$18\\,\\text{N}\\cdot\\text{s}$",
      "res": "$J = \\Delta p = 3(6 - 0) = 18\\,\\text{N}\\cdot\\text{s}$."
    },
    {
      "id": "m4n3",
      "nivel": "basico",
      "q": "Um impulso de $30\\,\\text{N}\\cdot\\text{s}$ dura $0{,}05\\,\\text{s}$. Qual a força média?",
      "alternativas": [
        "$60\\,\\text{N}$",
        "$1{,}5\\,\\text{N}$",
        "$600\\,\\text{N}$",
        "$300\\,\\text{N}$"
      ],
      "correta": 2,
      "gab": "$600\\,\\text{N}$",
      "res": "$F_m = 30/0{,}05 = 600\\,\\text{N}$."
    },
    {
      "id": "m4n4",
      "nivel": "basico",
      "q": "Um pulso triangular tem base $0{,}2\\,\\text{s}$ e pico $400\\,\\text{N}$. Qual o impulso?",
      "alternativas": [
        "$40\\,\\text{N}\\cdot\\text{s}$",
        "$20\\,\\text{N}\\cdot\\text{s}$",
        "$2000\\,\\text{N}\\cdot\\text{s}$",
        "$80\\,\\text{N}\\cdot\\text{s}$"
      ],
      "correta": 0,
      "gab": "$40\\,\\text{N}\\cdot\\text{s}$",
      "res": "$J = \\frac{1}{2}(400)(0{,}2) = 40\\,\\text{N}\\cdot\\text{s}$."
    },
    {
      "id": "m4n5",
      "nivel": "basico",
      "q": "Converta $25\\,\\text{ms}$ para segundos.",
      "alternativas": [
        "$2{,}5\\,\\text{s}$",
        "$0{,}025\\,\\text{s}$",
        "$0{,}25\\,\\text{s}$",
        "$0{,}0025\\,\\text{s}$"
      ],
      "correta": 1,
      "gab": "$0{,}025\\,\\text{s}$",
      "res": "$25 \\div 1000 = 0{,}025\\,\\text{s}$."
    },
    {
      "id": "m4n6",
      "nivel": "basico",
      "q": "Para um pulso triangular, qual a razão $F_{\\max}/F_{\\text{méd}}$?",
      "alternativas": [
        "$2$",
        "$4$",
        "$0{,}5$",
        "$1$"
      ],
      "correta": 0,
      "gab": "$2$",
      "res": "$\\frac{1}{2}F_{\\max}\\Delta t = F_m \\Delta t \\implies F_{\\max} = 2F_m$."
    },
    {
      "id": "m4n7",
      "nivel": "basico",
      "q": "Uma bola de $0{,}5\\,\\text{kg}$ bate a $+10\\,\\text{m/s}$ e volta a $-10\\,\\text{m/s}$. Qual $|\\Delta p|$?",
      "alternativas": [
        "$5\\,\\text{N}\\cdot\\text{s}$",
        "$20\\,\\text{N}\\cdot\\text{s}$",
        "$0$",
        "$10\\,\\text{N}\\cdot\\text{s}$"
      ],
      "correta": 3,
      "gab": "$10\\,\\text{N}\\cdot\\text{s}$",
      "res": "$|0{,}5(-10) - 0{,}5(10)| = 10\\,\\text{N}\\cdot\\text{s}$."
    },
    {
      "id": "m4n8",
      "nivel": "basico",
      "q": "O objetivo principal de um airbag num acidente é:",
      "alternativas": [
        "Aumentar $\\Delta p$",
        "Diminuir $\\Delta t$",
        "Zerar o impulso total",
        "Aumentar $\\Delta t$ para reduzir $F_m$"
      ],
      "correta": 3,
      "gab": "Aumentar $\\Delta t$ para reduzir $F_m$",
      "res": "Mesmo $\\Delta p$ em maior $\\Delta t$ diminui a força média."
    },
    {
      "id": "m4n9",
      "nivel": "basico",
      "q": "Se $F = 0$ no intervalo $[t_1,t_2]$, o momento linear:",
      "alternativas": [
        "Mantém-se constante",
        "Zera imediatamente",
        "Oscila",
        "Dobra"
      ],
      "correta": 0,
      "gab": "Mantém-se constante",
      "res": "$J=0 \\implies \\Delta p = 0$."
    },
    {
      "id": "m4n10",
      "nivel": "basico",
      "q": "Um carrinho de $4\\,\\text{kg}$ sofre impulso de $+12\\,\\text{N}\\cdot\\text{s}$ partindo de $v_i = 2\\,\\text{m/s}$. Qual $v_f$?",
      "alternativas": [
        "$3\\,\\text{m/s}$",
        "$5\\,\\text{m/s}$",
        "$14\\,\\text{m/s}$",
        "$6\\,\\text{m/s}$"
      ],
      "correta": 1,
      "gab": "$5\\,\\text{m/s}$",
      "res": "$v_f = 2 + 12/4 = 5\\,\\text{m/s}$."
    },
    {
      "id": "m4n11",
      "nivel": "basico",
      "q": "A unidade $\\text{N}\\cdot\\text{s}$ é equivalente a:",
      "alternativas": [
        "$\\text{kg}\\cdot\\text{m/s}^2$",
        "$\\text{kg}\\cdot\\text{m/s}$",
        "$\\text{J}$",
        "$\\text{W}$"
      ],
      "correta": 1,
      "gab": "$\\text{kg}\\cdot\\text{m/s}$",
      "res": "Como $\\text{N} = \\text{kg}\\cdot\\text{m/s}^2$, multiplicando por $\\text{s}$ dá $\\text{kg}\\cdot\\text{m/s}$."
    },
    {
      "id": "m4n12",
      "nivel": "basico",
      "q": "Um foguete recebe impulso de $1000\\,\\text{N}\\cdot\\text{s}$ por $2\\,\\text{s}$ com força constante. Qual a força?",
      "alternativas": [
        "$500\\,\\text{N}$",
        "$250\\,\\text{N}$",
        "$1000\\,\\text{N}$",
        "$2000\\,\\text{N}$"
      ],
      "correta": 0,
      "gab": "$500\\,\\text{N}$",
      "res": "$F = J/\\Delta t = 1000/2 = 500\\,\\text{N}$."
    },
    {
      "id": "m4n13",
      "nivel": "basico",
      "q": "Se uma força aponta contra a velocidade inicial, o impulso é:",
      "alternativas": [
        "Positivo",
        "Nulo",
        "Negativo (reduz $p$)",
        "Sempre infinito"
      ],
      "correta": 2,
      "gab": "Negativo (reduz $p$)",
      "res": "Reduz o momento linear na direção positiva."
    },
    {
      "id": "m4n14",
      "nivel": "intermediario",
      "q": "Uma força $F(t) = 6t^2\\,\\text{N}$ atua de $t=0$ a $t=2\\,\\text{s}$. Qual o impulso?",
      "alternativas": [
        "$16\\,\\text{N}\\cdot\\text{s}$",
        "$12\\,\\text{N}\\cdot\\text{s}$",
        "$8\\,\\text{N}\\cdot\\text{s}$",
        "$24\\,\\text{N}\\cdot\\text{s}$"
      ],
      "correta": 0,
      "gab": "$16\\,\\text{N}\\cdot\\text{s}$",
      "res": "$J = \\int_0^2 6t^2\\,dt = [2t^3]_0^2 = 16\\,\\text{N}\\cdot\\text{s}$."
    },
    {
      "id": "m4n15",
      "nivel": "intermediario",
      "q": "No caso anterior, se a massa é $4\\,\\text{kg}$ e partiu do repouso, qual $v(2)$?",
      "alternativas": [
        "$2\\,\\text{m/s}$",
        "$8\\,\\text{m/s}$",
        "$16\\,\\text{m/s}$",
        "$4\\,\\text{m/s}$"
      ],
      "correta": 3,
      "gab": "$4\\,\\text{m/s}$",
      "res": "$v = J/m = 16/4 = 4\\,\\text{m/s}$."
    },
    {
      "id": "m4n16",
      "nivel": "intermediario",
      "q": "Um taco atinge uma bola de $0{,}15\\,\\text{kg}$ parada e ela sai a $40\\,\\text{m/s}$ em $10\\,\\text{ms}$. Qual $F_m$?",
      "alternativas": [
        "$300\\,\\text{N}$",
        "$6\\,\\text{N}$",
        "$600\\,\\text{N}$",
        "$60\\,\\text{N}$"
      ],
      "correta": 2,
      "gab": "$600\\,\\text{N}$",
      "res": "$F_m = (0{,}15\\cdot 40)/0{,}01 = 600\\,\\text{N}$."
    },
    {
      "id": "m4n17",
      "nivel": "intermediario",
      "q": "No impacto anterior ($F_m = 600\\,\\text{N}$), supondo pulso triangular, qual a força de pico $F_{\\max}$?",
      "alternativas": [
        "$600\\,\\text{N}$",
        "$1200\\,\\text{N}$",
        "$900\\,\\text{N}$",
        "$300\\,\\text{N}$"
      ],
      "correta": 1,
      "gab": "$1200\\,\\text{N}$",
      "res": "$F_{\\max} = 2F_m = 1200\\,\\text{N}$."
    },
    {
      "id": "m4n18",
      "nivel": "intermediario",
      "q": "Um bloco de $2\\,\\text{kg}$ recebe $F(t) = 10 - 2t$ ($\\text{N}$) de $t=0$ a $t=5\\,\\text{s}$. Qual o impulso?",
      "alternativas": [
        "$20\\,\\text{N}\\cdot\\text{s}$",
        "$50\\,\\text{N}\\cdot\\text{s}$",
        "$12{,}5\\,\\text{N}\\cdot\\text{s}$",
        "$25\\,\\text{N}\\cdot\\text{s}$"
      ],
      "correta": 3,
      "gab": "$25\\,\\text{N}\\cdot\\text{s}$",
      "res": "Triângulo: base $5$, altura $10 \\implies J = 25\\,\\text{N}\\cdot\\text{s}$."
    },
    {
      "id": "m4n19",
      "nivel": "intermediario",
      "q": "Uma força de $800\\,\\text{N}$ freia um bloco de $40\\,\\text{kg}$ de $12\\,\\text{m/s}$ até parar. Quanto tempo durou?",
      "alternativas": [
        "$0{,}3\\,\\text{s}$",
        "$6\\,\\text{s}$",
        "$1{,}2\\,\\text{s}$",
        "$0{,}6\\,\\text{s}$"
      ],
      "correta": 3,
      "gab": "$0{,}6\\,\\text{s}$",
      "res": "$\\Delta t = (40\\cdot 12)/800 = 0{,}6\\,\\text{s}$."
    },
    {
      "id": "m4n20",
      "nivel": "intermediario",
      "q": "Um carro de $1000\\,\\text{kg}$ a $20\\,\\text{m/s}$ para em $0{,}2\\,\\text{s}$ contra um atenuador. Qual a força média em $\\text{kN}$?",
      "alternativas": [
        "$50\\,\\text{kN}$",
        "$200\\,\\text{kN}$",
        "$100\\,\\text{kN}$",
        "$10\\,\\text{kN}$"
      ],
      "correta": 2,
      "gab": "$100\\,\\text{kN}$",
      "res": "$F_m = 20000/0{,}2 = 100000\\,\\text{N} = 100\\,\\text{kN}$."
    },
    {
      "id": "m4n21",
      "nivel": "desafiador",
      "q": "Um pulso trapezoidal em $F\\text{–}t$ sobe linearmente de $0$ a $500\\,\\text{N}$ em $0{,}1\\,\\text{s}$, mantém por $0{,}2\\,\\text{s}$ e desce a $0$ em $0{,}1\\,\\text{s}$. Qual o impulso total?",
      "alternativas": [
        "$200\\,\\text{N}\\cdot\\text{s}$",
        "$125\\,\\text{N}\\cdot\\text{s}$",
        "$100\\,\\text{N}\\cdot\\text{s}$",
        "$150\\,\\text{N}\\cdot\\text{s}$"
      ],
      "correta": 3,
      "gab": "$150\\,\\text{N}\\cdot\\text{s}$",
      "res": "Base maior $0{,}4$, menor $0{,}2$, altura $500$: $J = \\frac{0{,}4+0{,}2}{2}\\cdot 500 = 150\\,\\text{N}\\cdot\\text{s}$."
    }
  ]
};
})();
