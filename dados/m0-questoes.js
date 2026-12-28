/* =========================================================================
   CDIN — Módulo M0 • Introdução e Revisão: MRU, MRUV & Leis de Newton
   Fonte: LISTAS.pdf (Revisão Cinemática + SP1/SP2) & Awano Cap. 1 & Aula #1
   ========================================================================= */
(function () {
  'use strict';

  window.M0_QUESTOES = {
  "professor": [
    {
      "id": "m0p1",
      "origem": "Situação Proposta (M0EP1)",
      "enunciado": "Um carro trafega a $96\\,\\text{km/h}$ quando um semáforo localizado a $150\\,\\text{m}$ à frente acende a luz amarela. Determine a desaceleração constante exigida e o tempo necessário para parar antes do sinal.",
      "gab": "$a = -2{,}37\\,\\text{m/s}^2$; $t = 11{,}25\\,\\text{s}$",
      "res": "$v_0 = 96/3{,}6 = 26{,}67\\,\\text{m/s}$. Por Torricelli: $0 = 26{,}67^2 + 2a(150) \\implies a = -2{,}37\\,\\text{m/s}^2$. Tempo: $t = (0-26{,}67)/(-2{,}37) = 11{,}25\\,\\text{s}$."
    },
    {
      "id": "m0p2",
      "origem": "Situação Proposta (M0EP2)",
      "enunciado": "A velocidade mínima de decolagem de um avião é $75\\,\\text{m/s}$, com aceleração média de $2{,}4\\,\\text{m/s}^2$. Determine o comprimento mínimo da pista e o tempo em solo antes da decolagem.",
      "gab": "$\\Delta s = 1171{,}9\\,\\text{m}$; $t = 31{,}25\\,\\text{s}$",
      "res": "$75^2 = 2(2{,}4)\\Delta s \\implies \\Delta s = 1171{,}875\\,\\text{m}$ e $t = 75/2{,}4 = 31{,}25\\,\\text{s}$."
    },
    {
      "id": "m0p3",
      "origem": "Situação Proposta (M0EP3)",
      "enunciado": "O carro A parte do repouso em $t=0$ com $a=2\\,\\text{m/s}^2$ até $27\\,\\text{m/s}$ e mantém essa velocidade. Em $t=0$, o carro B ($2000\\,\\text{m}$ adiante) vai ao encontro de A a $20\\,\\text{m/s}$ constante. Qual a distância percorrida por A até o encontro?",
      "gab": "$s_A = 1071{,}4\\,\\text{m}$",
      "res": "A acelera por $t_1 = 13{,}5\\,\\text{s}$ percorrendo $s_1 = 182{,}25\\,\\text{m}$. Depois, $182{,}25 + 27(t-13{,}5) + 20t = 2000 \\implies t \\approx 46{,}43\\,\\text{s} \\implies s_A \\approx 1071{,}4\\,\\text{m}$."
    },
    {
      "id": "m0p4",
      "origem": "Situação Proposta (M0EP4)",
      "enunciado": "Dois carros A e B distantes $2500\\,\\text{m}$ partem simultaneamente um ao encontro do outro. A parte do repouso com $a=2{,}5\\,\\text{m/s}^2$ até $32\\,\\text{m/s}$ (depois MRU); B mantém $18\\,\\text{m/s}$ constante. Determine a distância percorrida por A até o encontro.",
      "gab": "$s_A = 1526{,}4\\,\\text{m}$",
      "res": "A acelera por $t_1 = 12{,}8\\,\\text{s}$ percorrendo $204{,}8\\,\\text{m}$. Restam $2295{,}2\\,\\text{m}$: $32(t-12{,}8)+18t=2295{,}2 \\implies t \\approx 54{,}10\\,\\text{s} \\implies s_A \\approx 1526{,}4\\,\\text{m}$."
    },
    {
      "id": "m0p5",
      "origem": "Aula #1 • Newton/DCL (M0EP5)",
      "enunciado": "Um carrinho industrial de $250\\,\\text{kg}$ parte do repouso sob tração horizontal de $600\\,\\text{N}$ e atrito cinético de $100\\,\\text{N}$. Calcule a aceleração e a velocidade após $4\\,\\text{s}$.",
      "gab": "$a = 2{,}0\\,\\text{m/s}^2$; $v(4) = 8{,}0\\,\\text{m/s}$",
      "res": "DCL: $F_R = T - f_{at} = 500\\,\\text{N}$. Logo $a = 500/250 = 2{,}0\\,\\text{m/s}^2$ e $v = 0 + 2(4) = 8{,}0\\,\\text{m/s}$.",
      "diagrama": "<svg viewBox=\"0 0 380 120\" class=\"ex-svg-diag\" role=\"img\" aria-label=\"DCL do carrinho industrial\" style=\"width:100%;max-width:440px;height:auto;display:block;margin:0.45rem auto;\"><style>.d-line{stroke:var(--text-sec,#475569);stroke-width:1.8;fill:none;}.d-axis{stroke:var(--text-main,#1e293b);stroke-width:2;fill:none;}.d-pri{stroke:var(--primary,#9A3412);stroke-width:2.5;fill:none;}.d-amb{stroke:var(--amber,#D97706);stroke-width:2.2;fill:none;}.d-grn{stroke:var(--green,#15803D);stroke-width:2.2;fill:none;}.d-box{fill:var(--primary-soft,#FFF7ED);stroke:var(--primary,#9A3412);stroke-width:2;}.d-card{fill:var(--bg-page,#F8FAFC);stroke:var(--border-strong,#CBD5E1);stroke-width:1.6;}.d-txt{fill:var(--text-main,#1e293b);font:700 11.5px system-ui,-apple-system,sans-serif;}.d-sub{fill:var(--text-sec,#475569);font:600 10px system-ui,-apple-system,sans-serif;}.d-ptxt{fill:var(--primary,#9A3412);font:800 11.5px ui-monospace,monospace;}.d-fill{fill:var(--primary-soft,#FFF7ED);}</style><line x1=\"20\" y1=\"86\" x2=\"360\" y2=\"86\" class=\"d-axis\"/><rect x=\"130\" y=\"42\" width=\"110\" height=\"42\" rx=\"6\" class=\"d-box\"/><text x=\"185\" y=\"67\" text-anchor=\"middle\" class=\"d-txt\">m = 250 kg</text><line x1=\"240\" y1=\"63\" x2=\"335\" y2=\"63\" class=\"d-grn\"/><polygon points=\"335,63 325,58 325,68\" fill=\"var(--green,#15803D)\"/><text x=\"292\" y=\"54\" text-anchor=\"middle\" class=\"d-txt\">T = 600 N</text><line x1=\"130\" y1=\"72\" x2=\"55\" y2=\"72\" class=\"d-pri\"/><polygon points=\"55,72 65,67 65,77\" fill=\"var(--primary,#9A3412)\"/><text x=\"90\" y=\"63\" text-anchor=\"middle\" class=\"d-ptxt\">f = 100 N</text><line x1=\"185\" y1=\"42\" x2=\"185\" y2=\"14\" class=\"d-line\"/><polygon points=\"185,14 180,23 190,23\" fill=\"var(--text-sec,#475569)\"/><text x=\"205\" y=\"22\" class=\"d-sub\">N</text><line x1=\"185\" y1=\"84\" x2=\"185\" y2=\"112\" class=\"d-line\"/><polygon points=\"185,112 180,103 190,103\" fill=\"var(--text-sec,#475569)\"/><text x=\"205\" y=\"110\" class=\"d-sub\">P = mg</text></svg>"
    }
  ],
  "aluno": [
    {
      "id": "m0a1",
      "origem": "Exercício de Aplicação (M0EA1)",
      "enunciado": "Um carro viaja a $15\\,\\text{m/s}$ quando um semáforo $50\\,\\text{m}$ à frente acende a luz amarela. Determine a desaceleração constante exigida e o tempo para parar.",
      "gab": "$a = -2{,}25\\,\\text{m/s}^2$; $t = 6{,}67\\,\\text{s}$",
      "res": "$0 = 15^2 + 2a(50) \\implies a = -2{,}25\\,\\text{m/s}^2$; $t = 15/2{,}25 \\approx 6{,}7\\,\\text{s}$."
    },
    {
      "id": "m0a2",
      "origem": "Exercício de Aplicação (M0EA2)",
      "enunciado": "Um carro tem $v_0 = 25\\,\\text{m/s}$ e desaceleração constante de $3\\,\\text{m/s}^2$. Determine $v$ e $\\Delta s$ em $t=4\\,\\text{s}$ e o tempo até parar.",
      "gab": "$13\\,\\text{m/s}$; $76\\,\\text{m}$; $8{,}33\\,\\text{s}$",
      "res": "$v(4)=25-12=13\\,\\text{m/s}$; $\\Delta s=25(4)-1{,}5(16)=76\\,\\text{m}$; $t_p=25/3\\approx 8{,}3\\,\\text{s}$."
    },
    {
      "id": "m0a3",
      "origem": "Exercício de Aplicação (M0EA3)",
      "enunciado": "Uma moto parte do repouso com aceleração constante, atinge $32\\,\\text{m/s}$ em $300\\,\\text{m}$. Calcule $a$ e $t$.",
      "gab": "$a = 1{,}71\\,\\text{m/s}^2$; $t = 18{,}75\\,\\text{s}$",
      "res": "$32^2 = 2a(300) \\implies a = 1024/600 = 1{,}71\\,\\text{m/s}^2$; $t = 32/1{,}71 \\approx 18{,}75\\,\\text{s}$."
    },
    {
      "id": "m0a4",
      "origem": "Exercício de Aplicação (M0EA4)",
      "enunciado": "Um carro parte do repouso e atinge $15\\,\\text{m/s}$ em $200\\,\\text{m}$. Determine $a$ e o tempo gasto.",
      "gab": "$a = 0{,}5625\\,\\text{m/s}^2$; $t = 26{,}7\\,\\text{s}$",
      "res": "$15^2 = 2a(200) \\implies a = 0{,}5625\\,\\text{m/s}^2$; $t = 15/0{,}5625 = 26{,}7\\,\\text{s}$."
    },
    {
      "id": "m0a5",
      "origem": "Exercício de Aplicação (M0EA5)",
      "enunciado": "Um trem parte do repouso com $a = 1\\,\\text{m/s}^2$. Calcule $v$ e $\\Delta s$ em $t = 30\\,\\text{s}$.",
      "gab": "$30\\,\\text{m/s}$; $450\\,\\text{m}$",
      "res": "$v = 1(30)=30\\,\\text{m/s}$; $\\Delta s = \\frac{1}{2}(1)(30)^2 = 450\\,\\text{m}$."
    }
  ],
  "situacoesProblema": [
    {
      "id": "m0sp1",
      "tag": "SP1 • Assistência à Condução",
      "titulo": "Frenagem Autônoma a 96 km/h com Tempo de Reação",
      "bloom": "Análise & Avaliação",
      "texto": "Um protótipo autônomo trafega a $96\\,\\text{km/h}$ ($26{,}67\\,\\text{m/s}$) quando o semáforo a $150\\,\\text{m}$ fica amarelo. Compare o cenário ideal com o real considerando $0{,}8\\,\\text{s}$ de atraso eletrônico antes da atuação dos freios e julgue a conformidade frente ao limite de conforto de $-3{,}0\\,\\text{m/s}^2$.",
      "parecer": "<strong>Ideal:</strong> $a = -2{,}37\\,\\text{m/s}^2$ ($11{,}25\\,\\text{s}$).<br><strong>Com atraso de $0{,}8\\,\\text{s}$:</strong> percorre $s_r = 26{,}67\\times 0{,}8 = 21{,}33\\,\\text{m}$ em MRU; restam $128{,}67\\,\\text{m}$, exigindo $a_{\\text{real}} = -\\frac{26{,}67^2}{2\\times 128{,}67} = \\mathbf{-2{,}76\\,\\text{m/s}^2}$ (dentro do limite de $-3{,}0\\,\\text{m/s}^2$, mas com margem estreita!). Em pista úmida ou atraso maior, a lógica decisória deve comparar $d_{\\text{parada}}(v, t_r, a_{\\max})$ com a distância até a linha de retenção.",
      "diagrama": "<svg viewBox=\"0 0 420 120\" class=\"ex-svg-diag\" role=\"img\" aria-label=\"Frenagem com tempo de reação\" style=\"width:100%;max-width:440px;height:auto;display:block;margin:0.45rem auto;\"><style>.d-line{stroke:var(--text-sec,#475569);stroke-width:1.8;fill:none;}.d-axis{stroke:var(--text-main,#1e293b);stroke-width:2;fill:none;}.d-pri{stroke:var(--primary,#9A3412);stroke-width:2.5;fill:none;}.d-amb{stroke:var(--amber,#D97706);stroke-width:2.2;fill:none;}.d-grn{stroke:var(--green,#15803D);stroke-width:2.2;fill:none;}.d-box{fill:var(--primary-soft,#FFF7ED);stroke:var(--primary,#9A3412);stroke-width:2;}.d-card{fill:var(--bg-page,#F8FAFC);stroke:var(--border-strong,#CBD5E1);stroke-width:1.6;}.d-txt{fill:var(--text-main,#1e293b);font:700 11.5px system-ui,-apple-system,sans-serif;}.d-sub{fill:var(--text-sec,#475569);font:600 10px system-ui,-apple-system,sans-serif;}.d-ptxt{fill:var(--primary,#9A3412);font:800 11.5px ui-monospace,monospace;}.d-fill{fill:var(--primary-soft,#FFF7ED);}</style><line x1=\"20\" y1=\"82\" x2=\"400\" y2=\"82\" class=\"d-axis\"/><rect x=\"30\" y=\"54\" width=\"54\" height=\"26\" rx=\"6\" class=\"d-box\"/><circle cx=\"44\" cy=\"81\" r=\"6\" fill=\"var(--text-main,#1e293b)\"/><circle cx=\"70\" cy=\"81\" r=\"6\" fill=\"var(--text-main,#1e293b)\"/><line x1=\"88\" y1=\"67\" x2=\"146\" y2=\"67\" class=\"d-pri\"/><polygon points=\"146,67 137,62 137,72\" fill=\"var(--primary,#9A3412)\"/><text x=\"115\" y=\"60\" text-anchor=\"middle\" class=\"d-ptxt\">v₀ = 26,7 m/s</text><rect x=\"84\" y=\"88\" width=\"84\" height=\"10\" rx=\"2\" fill=\"var(--amber,#D97706)\" opacity=\"0.45\"/><text x=\"126\" y=\"112\" text-anchor=\"middle\" class=\"d-sub\">MRU: s_r = v₀·t_r</text><rect x=\"168\" y=\"88\" width=\"192\" height=\"10\" rx=\"2\" fill=\"var(--primary,#9A3412)\" opacity=\"0.35\"/><text x=\"264\" y=\"112\" text-anchor=\"middle\" class=\"d-sub\">Frenagem: v² = v₀² + 2a·Δs</text><line x1=\"360\" y1=\"24\" x2=\"360\" y2=\"82\" class=\"d-axis\"/><rect x=\"351\" y=\"18\" width=\"18\" height=\"36\" rx=\"4\" fill=\"#0F172A\"/><circle cx=\"360\" cy=\"36\" r=\"5\" fill=\"#F59E0B\"/><text x=\"360\" y=\"13\" text-anchor=\"middle\" class=\"d-txt\">150 m</text><line x1=\"168\" y1=\"45\" x2=\"168\" y2=\"86\" stroke=\"var(--amber,#D97706)\" stroke-dasharray=\"4 3\" stroke-width=\"1.5\"/><text x=\"168\" y=\"39\" text-anchor=\"middle\" class=\"d-sub\">t_r = 0,8 s</text></svg>"
    },
    {
      "id": "m0sp2",
      "tag": "SP2 • Logística Industrial",
      "titulo": "Encontro de Veículos Guiados Autônomos (AGVs)",
      "bloom": "Aplicação & Projeto",
      "texto": "No corredor reto de $2500\\,\\text{m}$, o AGV A parte do repouso com $a=2{,}5\\,\\text{m/s}^2$ até $32\\,\\text{m/s}$ e o AGV B parte do extremo oposto a $18\\,\\text{m/s}$. Se A transportar reagentes voláteis e precisar limitar $a$ a $1{,}5\\,\\text{m/s}^2$, calcule o novo ponto de encontro e o atraso $t_B$ de partida de B para que o cruzamento ocorra exatamente em $s = 1200\\,\\text{m}$.",
      "parecer": "Com $a=1{,}5\\,\\text{m/s}^2$, A atinge $32\\,\\text{m/s}$ em $t_1 = 21{,}33\\,\\text{s}$ ($s_1 = 341{,}3\\,\\text{m}$). Para chegar a $1200\\,\\text{m}$: $t_A = 21{,}33 + (1200 - 341{,}3)/32 = \\mathbf{48{,}17\\,\\text{s}}$. B precisa percorrer $1300\\,\\text{m}$ a $18\\,\\text{m/s}$, gastando $t_{B,\\text{mov}} = 72{,}22\\,\\text{s}$ — logo, na prática <em>A</em> é quem precisaria esperar $24{,}05\\,\\text{s}$ (ou reduzir velocidade de B) para que o encontro ocorra em $1200\\,\\text{m}$!",
      "diagrama": "<svg viewBox=\"0 0 420 110\" class=\"ex-svg-diag\" role=\"img\" aria-label=\"Encontro de dois AGVs\" style=\"width:100%;max-width:440px;height:auto;display:block;margin:0.45rem auto;\"><style>.d-line{stroke:var(--text-sec,#475569);stroke-width:1.8;fill:none;}.d-axis{stroke:var(--text-main,#1e293b);stroke-width:2;fill:none;}.d-pri{stroke:var(--primary,#9A3412);stroke-width:2.5;fill:none;}.d-amb{stroke:var(--amber,#D97706);stroke-width:2.2;fill:none;}.d-grn{stroke:var(--green,#15803D);stroke-width:2.2;fill:none;}.d-box{fill:var(--primary-soft,#FFF7ED);stroke:var(--primary,#9A3412);stroke-width:2;}.d-card{fill:var(--bg-page,#F8FAFC);stroke:var(--border-strong,#CBD5E1);stroke-width:1.6;}.d-txt{fill:var(--text-main,#1e293b);font:700 11.5px system-ui,-apple-system,sans-serif;}.d-sub{fill:var(--text-sec,#475569);font:600 10px system-ui,-apple-system,sans-serif;}.d-ptxt{fill:var(--primary,#9A3412);font:800 11.5px ui-monospace,monospace;}.d-fill{fill:var(--primary-soft,#FFF7ED);}</style><line x1=\"25\" y1=\"72\" x2=\"395\" y2=\"72\" class=\"d-axis\"/><rect x=\"30\" y=\"46\" width=\"44\" height=\"24\" rx=\"5\" class=\"d-box\"/><text x=\"52\" y=\"62\" text-anchor=\"middle\" class=\"d-txt\">A</text><line x1=\"76\" y1=\"58\" x2=\"142\" y2=\"58\" class=\"d-pri\"/><polygon points=\"142,58 133,53 133,63\" fill=\"var(--primary,#9A3412)\"/><text x=\"110\" y=\"48\" text-anchor=\"middle\" class=\"d-ptxt\">a_A = 1,5</text><rect x=\"346\" y=\"46\" width=\"44\" height=\"24\" rx=\"5\" fill=\"var(--amber-soft,#FFFBEB)\" stroke=\"var(--amber,#D97706)\" stroke-width=\"2\"/><text x=\"368\" y=\"62\" text-anchor=\"middle\" class=\"d-txt\">B</text><line x1=\"344\" y1=\"58\" x2=\"278\" y2=\"58\" class=\"d-amb\"/><polygon points=\"278,58 287,53 287,63\" fill=\"var(--amber,#D97706)\"/><text x=\"312\" y=\"48\" text-anchor=\"middle\" class=\"d-sub\">v_B = 18 m/s</text><line x1=\"204\" y1=\"30\" x2=\"204\" y2=\"78\" stroke=\"var(--green,#15803D)\" stroke-dasharray=\"4 3\" stroke-width=\"1.8\"/><text x=\"204\" y=\"22\" text-anchor=\"middle\" class=\"d-sub\">Encontro: 1200 m</text><text x=\"210\" y=\"96\" text-anchor=\"middle\" class=\"d-txt\">Corredor Total = 2500 m</text></svg>"
    }
  ],
  "banco": [
    {
      "id": "m0b1",
      "nivel": "basico",
      "q": "Converta $72\\,\\text{km/h}$ para $\\text{m/s}$.",
      "alternativas": [
        "$10\\,\\text{m/s}$",
        "$259\\,\\text{m/s}$",
        "$25{,}9\\,\\text{m/s}$",
        "$20\\,\\text{m/s}$"
      ],
      "correta": 3,
      "gab": "$20\\,\\text{m/s}$",
      "res": "$72 \\div 3{,}6 = 20\\,\\text{m/s}$."
    },
    {
      "id": "m0b2",
      "nivel": "basico",
      "q": "Converta $15\\,\\text{m/s}$ para $\\text{km/h}$.",
      "alternativas": [
        "$36\\,\\text{km/h}$",
        "$54\\,\\text{km/h}$",
        "$4{,}17\\,\\text{km/h}$",
        "$60\\,\\text{km/h}$"
      ],
      "correta": 1,
      "gab": "$54\\,\\text{km/h}$",
      "res": "$15 \\times 3{,}6 = 54\\,\\text{km/h}$."
    },
    {
      "id": "m0b3",
      "nivel": "basico",
      "q": "No MRU, quanto vale a aceleração escalar?",
      "alternativas": [
        "$0$",
        "$9{,}81\\,\\text{m/s}^2$",
        "Constante não nula",
        "Cresce linearmente com $t$"
      ],
      "correta": 0,
      "gab": "$0$",
      "res": "Velocidade constante implica $a = 0$."
    },
    {
      "id": "m0b4",
      "nivel": "basico",
      "q": "Um corpo sai de $s_0=10\\,\\text{m}$ até $s=45\\,\\text{m}$. Qual é $\\Delta s$?",
      "alternativas": [
        "$-35\\,\\text{m}$",
        "$+35\\,\\text{m}$",
        "$+10\\,\\text{m}$",
        "$+55\\,\\text{m}$"
      ],
      "correta": 1,
      "gab": "$+35\\,\\text{m}$",
      "res": "$\\Delta s = s - s_0 = 45 - 10 = 35\\,\\text{m}$."
    },
    {
      "id": "m0b5",
      "nivel": "basico",
      "q": "Um móvel parte do repouso com $a=3\\,\\text{m/s}^2$. Qual é $v$ após $5\\,\\text{s}$?",
      "alternativas": [
        "$37{,}5\\,\\text{m/s}$",
        "$8\\,\\text{m/s}$",
        "$1{,}67\\,\\text{m/s}$",
        "$15\\,\\text{m/s}$"
      ],
      "correta": 3,
      "gab": "$15\\,\\text{m/s}$",
      "res": "$v = v_0 + at = 0 + 3(5) = 15\\,\\text{m/s}$."
    },
    {
      "id": "m0b6",
      "nivel": "basico",
      "q": "Qual é a unidade de aceleração no SI?",
      "alternativas": [
        "$\\text{m/s}^2$",
        "$\\text{kg}\\cdot\\text{m/s}^2$",
        "$\\text{m/s}$",
        "$\\text{N}\\cdot\\text{s}$"
      ],
      "correta": 0,
      "gab": "$\\text{m/s}^2$",
      "res": "Variação de velocidade ($\\text{m/s}$) por segundo."
    },
    {
      "id": "m0b7",
      "nivel": "basico",
      "q": "Um carro a $20\\,\\text{m/s}$ mantém MRU por $12\\,\\text{s}$. Quanto percorre?",
      "alternativas": [
        "$1{,}67\\,\\text{m}$",
        "$480\\,\\text{m}$",
        "$240\\,\\text{m}$",
        "$120\\,\\text{m}$"
      ],
      "correta": 2,
      "gab": "$240\\,\\text{m}$",
      "res": "$\\Delta s = v \\cdot t = 20 \\times 12 = 240\\,\\text{m}$."
    },
    {
      "id": "m0b8",
      "nivel": "basico",
      "q": "Pela 2ª Lei de Newton, qual força acelera $5\\,\\text{kg}$ a $4\\,\\text{m/s}^2$?",
      "alternativas": [
        "$20\\,\\text{N}$",
        "$40\\,\\text{N}$",
        "$1{,}25\\,\\text{N}$",
        "$9\\,\\text{N}$"
      ],
      "correta": 0,
      "gab": "$20\\,\\text{N}$",
      "res": "$F_R = ma = 5 \\times 4 = 20\\,\\text{N}$."
    },
    {
      "id": "m0b9",
      "nivel": "basico",
      "q": "Qual o peso aproximado de um bloco de $10\\,\\text{kg}$ ($g=9{,}81\\,\\text{m/s}^2$)?",
      "alternativas": [
        "$981\\,\\text{N}$",
        "$1{,}02\\,\\text{N}$",
        "$10\\,\\text{N}$",
        "$98{,}1\\,\\text{N}$"
      ],
      "correta": 3,
      "gab": "$98{,}1\\,\\text{N}$",
      "res": "$P = mg = 98{,}1\\,\\text{N}$."
    },
    {
      "id": "m0b10",
      "nivel": "basico",
      "q": "A distância percorrida pode ser negativa?",
      "gab": "Não (sempre $\\ge 0$)",
      "res": "Apenas o deslocamento $\\Delta s$ carrega sinal."
    },
    {
      "id": "m0b11",
      "nivel": "basico",
      "q": "Em qual lei de Newton está o princípio da ação e reação?",
      "gab": "3ª Lei de Newton",
      "res": "Par ação–reação atua em corpos distintos."
    },
    {
      "id": "m0i1",
      "nivel": "intermediario",
      "q": "Um carro parte do repouso com $a=1{,}7\\,\\text{m/s}^2$. Determine $v$ e $\\Delta s$ em $t=45\\,\\text{s}$.",
      "gab": "$76{,}5\\,\\text{m/s}$; $1721{,}25\\,\\text{m}$",
      "res": "$v=1{,}7(45)=76{,}5$; $\\Delta s = 0{,}5(1{,}7)(45^2)=1721{,}25\\,\\text{m}$."
    },
    {
      "id": "m0i2",
      "nivel": "intermediario",
      "q": "Em quanto tempo um corpo a $30\\,\\text{m/s}$ freando a $-5\\,\\text{m/s}^2$ reduz sua velocidade a $10\\,\\text{m/s}$?",
      "gab": "$4\\,\\text{s}$",
      "res": "$10 = 30 - 5t \\implies t = 4\\,\\text{s}$."
    },
    {
      "id": "m0i3",
      "nivel": "intermediario",
      "q": "Qual distância percorre o corpo da questão anterior durante essa desaceleração?",
      "gab": "$80\\,\\text{m}$",
      "res": "$10^2 = 30^2 - 10\\Delta s \\implies \\Delta s = 80\\,\\text{m}$."
    },
    {
      "id": "m0i4",
      "nivel": "intermediario",
      "q": "Um bloco de $8\\,\\text{kg}$ sobe um plano liso inclinado em $30^\\circ$. Qual a componente do peso paralela ao plano ($g=10\\,\\text{m/s}^2$)?",
      "gab": "$40\\,\\text{N}$",
      "res": "$P_x = mg\\sin 30^\\circ = 8(10)(0{,}5) = 40\\,\\text{N}$."
    },
    {
      "id": "m0i5",
      "nivel": "intermediario",
      "q": "Dois ciclistas partem de um mesmo ponto em MRU com $v_1=6\\,\\text{m/s}$ e $v_2=9\\,\\text{m/s}$ no mesmo sentido. Que distância os separa após $20\\,\\text{s}$?",
      "gab": "$60\\,\\text{m}$",
      "res": "$\\Delta s = (9-6)(20) = 60\\,\\text{m}$."
    },
    {
      "id": "m0i6",
      "nivel": "intermediario",
      "q": "Qual força resultante freia um carro de $1200\\,\\text{kg}$ de $20\\,\\text{m/s}$ até parar em $50\\,\\text{m}$?",
      "gab": "$-4800\\,\\text{N}$",
      "res": "$a=-400/100=-4\\,\\text{m/s}^2 \\implies F=ma=-4800\\,\\text{N}$."
    },
    {
      "id": "m0d1",
      "nivel": "desafiador",
      "q": "Um trem a $108\\,\\text{km/h}$ avista obstáculo a $200\\,\\text{m}$. Com atraso de reação de $1{,}0\\,\\text{s}$, qual a desaceleração mínima para parar a tempo?",
      "gab": "$-2{,}65\\,\\text{m/s}^2$",
      "res": "$v_0=30\\,\\text{m/s}$; $s_r=30\\,\\text{m}$; restam $170\\,\\text{m} \\implies a=-900/340=-2{,}65\\,\\text{m/s}^2$."
    },
    {
      "id": "m0d2",
      "nivel": "desafiador",
      "q": "Dois blocos de $3\\,\\text{kg}$ e $5\\,\\text{kg}$ acoplados por cabo sobre mesa lisa são puxados por $32\\,\\text{N}$. Ache $a$ e a tração $T$ no cabo interno (puxando o bloco de $5\\,\\text{kg}$).",
      "gab": "$a = 4\\,\\text{m/s}^2$; $T = 12\\,\\text{N}$",
      "res": "$a=32/8=4\\,\\text{m/s}^2$; bloco de $3\\,\\text{kg}$ atrás: $T=3(4)=12\\,\\text{N}$."
    },
    {
      "id": "m0d3",
      "nivel": "desafiador",
      "q": "Mostre a distância de parada em função de $v_0$, $t_r$ e $|a|$. O que ocorre com a parcela de frenagem se $v_0$ dobra?",
      "gab": "$d = v_0 t_r + \\frac{v_0^2}{2|a|}$ (quadruplica)",
      "res": "A parcela de reação dobra, mas a distância de frenagem cresce com $v_0^2$!"
    },
    {
      "id": "m0d4",
      "nivel": "desafiador",
      "q": "Um objeto percorre os primeiros $50\\,\\text{m}$ em $5\\,\\text{s}$ a partir do repouso com $a$ constante. Que distância percorrerá nos próximos $5\\,\\text{s}$?",
      "gab": "$150\\,\\text{m}$",
      "res": "$50=\\frac{1}{2}a(25)\\implies a=4\\,\\text{m/s}^2$; $s(10)=200\\,\\text{m} \\implies 200-50=150\\,\\text{m}$ (razão 1:3:5 de Galileu)."
    },
    {
      "id": "m0n1",
      "nivel": "basico",
      "q": "Converta $108\\,\\text{km/h}$ para $\\text{m/s}$.",
      "alternativas": [
        "$388{,}8\\,\\text{m/s}$",
        "$18\\,\\text{m/s}$",
        "$28\\,\\text{m/s}$",
        "$30\\,\\text{m/s}$"
      ],
      "correta": 3,
      "gab": "$30\\,\\text{m/s}$",
      "res": "$108 \\div 3{,}6 = 30\\,\\text{m/s}$."
    },
    {
      "id": "m0n2",
      "nivel": "basico",
      "q": "Converta $25\\,\\text{m/s}$ para $\\text{km/h}$.",
      "alternativas": [
        "$75\\,\\text{km/h}$",
        "$100\\,\\text{km/h}$",
        "$6{,}94\\,\\text{km/h}$",
        "$90\\,\\text{km/h}$"
      ],
      "correta": 3,
      "gab": "$90\\,\\text{km/h}$",
      "res": "$25 \\times 3{,}6 = 90\\,\\text{km/h}$."
    },
    {
      "id": "m0n3",
      "nivel": "basico",
      "q": "Um carrinho em MRU a $8\\,\\text{m/s}$ parte de $s_0 = 12\\,\\text{m}$. Qual sua posição em $t = 5\\,\\text{s}$?",
      "alternativas": [
        "$25\\,\\text{m}$",
        "$60\\,\\text{m}$",
        "$40\\,\\text{m}$",
        "$52\\,\\text{m}$"
      ],
      "correta": 3,
      "gab": "$52\\,\\text{m}$",
      "res": "$s = 12 + 8(5) = 52\\,\\text{m}$."
    },
    {
      "id": "m0n4",
      "nivel": "basico",
      "q": "Partindo do repouso com $a = 4\\,\\text{m/s}^2$, quanto um móvel percorre em $t = 3\\,\\text{s}$?",
      "alternativas": [
        "$36\\,\\text{m}$",
        "$12\\,\\text{m}$",
        "$18\\,\\text{m}$",
        "$6\\,\\text{m}$"
      ],
      "correta": 2,
      "gab": "$18\\,\\text{m}$",
      "res": "$\\Delta s = \\frac{1}{2}(4)(3^2) = 18\\,\\text{m}$."
    },
    {
      "id": "m0n5",
      "nivel": "basico",
      "q": "Qual a massa de um bloco acelerado a $2{,}5\\,\\text{m/s}^2$ por uma força resultante de $50\\,\\text{N}$?",
      "alternativas": [
        "$0{,}05\\,\\text{kg}$",
        "$125\\,\\text{kg}$",
        "$20\\,\\text{kg}$",
        "$47{,}5\\,\\text{kg}$"
      ],
      "correta": 2,
      "gab": "$20\\,\\text{kg}$",
      "res": "$m = F_R/a = 50/2{,}5 = 20\\,\\text{kg}$."
    },
    {
      "id": "m0n6",
      "nivel": "basico",
      "q": "Um elevador sobe com velocidade constante de $3\\,\\text{m/s}$. Qual a força resultante sobre um passageiro de $70\\,\\text{kg}$?",
      "alternativas": [
        "$686{,}7\\,\\text{N}$",
        "$210\\,\\text{N}$",
        "$0\\,\\text{N}$",
        "$70\\,\\text{N}$"
      ],
      "correta": 2,
      "gab": "$0\\,\\text{N}$",
      "res": "Velocidade constante implica $a=0 \\implies F_R = 0$."
    },
    {
      "id": "m0n7",
      "nivel": "basico",
      "q": "Um carro a $20\\,\\text{m/s}$ freia com $a = -4\\,\\text{m/s}^2$. Em quanto tempo ele para?",
      "alternativas": [
        "$5\\,\\text{s}$",
        "$80\\,\\text{s}$",
        "$10\\,\\text{s}$",
        "$4\\,\\text{s}$"
      ],
      "correta": 0,
      "gab": "$5\\,\\text{s}$",
      "res": "$0 = 20 - 4t \\implies t = 5\\,\\text{s}$."
    },
    {
      "id": "m0n8",
      "nivel": "basico",
      "q": "Se $v_0 = 0$ e $a = 2\\,\\text{m/s}^2$, qual a velocidade após percorrer $25\\,\\text{m}$?",
      "alternativas": [
        "$100\\,\\text{m/s}$",
        "$12{,}5\\,\\text{m/s}$",
        "$10\\,\\text{m/s}$",
        "$5\\,\\text{m/s}$"
      ],
      "correta": 2,
      "gab": "$10\\,\\text{m/s}$",
      "res": "$v^2 = 2(2)(25) = 100 \\implies v = 10\\,\\text{m/s}$."
    },
    {
      "id": "m0n9",
      "nivel": "basico",
      "q": "Um bloco de $4\\,\\text{kg}$ recebe $F_1 = 20\\,\\text{N}$ para a direita e $F_2 = 8\\,\\text{N}$ para a esquerda. Qual sua aceleração?",
      "alternativas": [
        "$5\\,\\text{m/s}^2$",
        "$12\\,\\text{m/s}^2$",
        "$3\\,\\text{m/s}^2$",
        "$7\\,\\text{m/s}^2$"
      ],
      "correta": 2,
      "gab": "$3\\,\\text{m/s}^2$",
      "res": "$F_R = 20-8 = 12\\,\\text{N} \\implies a = 12/4 = 3\\,\\text{m/s}^2$."
    },
    {
      "id": "m0n10",
      "nivel": "basico",
      "q": "Um drone percorre $180\\,\\text{m}$ em $15\\,\\text{s}$ com velocidade constante. Qual sua velocidade?",
      "alternativas": [
        "$12\\,\\text{m/s}$",
        "$24\\,\\text{m/s}$",
        "$43{,}2\\,\\text{m/s}$",
        "$15\\,\\text{m/s}$"
      ],
      "correta": 0,
      "gab": "$12\\,\\text{m/s}$",
      "res": "$v = 180/15 = 12\\,\\text{m/s}$."
    },
    {
      "id": "m0n11",
      "nivel": "basico",
      "q": "Em queda livre ideal ($g=10\\,\\text{m/s}^2$), qual a velocidade após $3\\,\\text{s}$ a partir do repouso?",
      "alternativas": [
        "$15\\,\\text{m/s}$",
        "$45\\,\\text{m/s}$",
        "$10\\,\\text{m/s}$",
        "$30\\,\\text{m/s}$"
      ],
      "correta": 3,
      "gab": "$30\\,\\text{m/s}$",
      "res": "$v = gt = 10(3) = 30\\,\\text{m/s}$."
    },
    {
      "id": "m0n12",
      "nivel": "basico",
      "q": "Qual a distância percorrida na queda livre da questão anterior ($g=10\\,\\text{m/s}^2$, $t=3\\,\\text{s}$)?",
      "alternativas": [
        "$90\\,\\text{m}$",
        "$15\\,\\text{m}$",
        "$30\\,\\text{m}$",
        "$45\\,\\text{m}$"
      ],
      "correta": 3,
      "gab": "$45\\,\\text{m}$",
      "res": "$\\Delta s = \\frac{1}{2}(10)(3^2) = 45\\,\\text{m}$."
    },
    {
      "id": "m0n13",
      "nivel": "basico",
      "q": "Se um automóvel dobra sua velocidade, o que ocorre com sua distância mínima de frenagem (mesmo $|a|$)?",
      "alternativas": [
        "Permanece igual",
        "Quadruplica ($4\\times$)",
        "Dobra ($2\\times$)",
        "Triplica ($3\\times$)"
      ],
      "correta": 1,
      "gab": "Quadruplica ($4\\times$)",
      "res": "$d_f = v_0^2/(2|a|) \\propto v_0^2$."
    },
    {
      "id": "m0n14",
      "nivel": "intermediario",
      "q": "Um carro a $18\\,\\text{m/s}$ leva $0{,}5\\,\\text{s}$ de tempo de reação e depois freia a $-6\\,\\text{m/s}^2$. Qual a distância total de parada?",
      "alternativas": [
        "$36\\,\\text{m}$",
        "$9\\,\\text{m}$",
        "$63\\,\\text{m}$",
        "$27\\,\\text{m}$"
      ],
      "correta": 0,
      "gab": "$36\\,\\text{m}$",
      "res": "$d = 18(0{,}5) + 18^2/(2\\cdot 6) = 9 + 27 = 36\\,\\text{m}$."
    },
    {
      "id": "m0n15",
      "nivel": "intermediario",
      "q": "Dois trens a $1200\\,\\text{m}$ de distância seguem um ao encontro do outro em MRU com $v_A = 14\\,\\text{m/s}$ e $v_B = 16\\,\\text{m/s}$. Em quanto tempo se cruzam?",
      "alternativas": [
        "$600\\,\\text{s}$",
        "$85{,}7\\,\\text{s}$",
        "$75\\,\\text{s}$",
        "$40\\,\\text{s}$"
      ],
      "correta": 3,
      "gab": "$40\\,\\text{s}$",
      "res": "$t = 1200 / (14+16) = 40\\,\\text{s}$."
    },
    {
      "id": "m0n16",
      "nivel": "intermediario",
      "q": "Um bloco de $10\\,\\text{kg}$ desce sem atrito um plano inclinado de $30^\\circ$ ($g=10\\,\\text{m/s}^2$). Qual sua aceleração?",
      "alternativas": [
        "$10{,}0\\,\\text{m/s}^2$",
        "$8{,}66\\,\\text{m/s}^2$",
        "$2{,}5\\,\\text{m/s}^2$",
        "$5{,}0\\,\\text{m/s}^2$"
      ],
      "correta": 3,
      "gab": "$5{,}0\\,\\text{m/s}^2$",
      "res": "$a = g\\sin 30^\\circ = 5{,}0\\,\\text{m/s}^2$."
    },
    {
      "id": "m0n17",
      "nivel": "intermediario",
      "q": "Um projétil é lançado verticalmente para cima com $v_0 = 20\\,\\text{m/s}$ ($g=10\\,\\text{m/s}^2$). Qual a altura máxima?",
      "alternativas": [
        "$20\\,\\text{m}$",
        "$40\\,\\text{m}$",
        "$10\\,\\text{m}$",
        "$2\\,\\text{m}$"
      ],
      "correta": 0,
      "gab": "$20\\,\\text{m}$",
      "res": "$h = v_0^2/(2g) = 400/20 = 20\\,\\text{m}$."
    },
    {
      "id": "m0n18",
      "nivel": "intermediario",
      "q": "Uma esteira acelera um pacote de $6\\,\\text{kg}$ de $2\\,\\text{m/s}$ para $8\\,\\text{m/s}$ em $4\\,\\text{s}$. Qual a força resultante média?",
      "alternativas": [
        "$3\\,\\text{N}$",
        "$15\\,\\text{N}$",
        "$9\\,\\text{N}$",
        "$12\\,\\text{N}$"
      ],
      "correta": 2,
      "gab": "$9\\,\\text{N}$",
      "res": "$a=(8-2)/4=1{,}5\\,\\text{m/s}^2 \\implies F_R = 6(1{,}5)=9\\,\\text{N}$."
    },
    {
      "id": "m0n19",
      "nivel": "intermediario",
      "q": "Um carro com $v_0 = 10\\,\\text{m/s}$ e $a = 2\\,\\text{m/s}^2$ percorre $4\\,\\text{s}$. Qual sua velocidade média nesse trecho?",
      "alternativas": [
        "$18\\,\\text{m/s}$",
        "$14\\,\\text{m/s}$",
        "$12\\,\\text{m/s}$",
        "$16\\,\\text{m/s}$"
      ],
      "correta": 1,
      "gab": "$14\\,\\text{m/s}$",
      "res": "$v_f = 18\\,\\text{m/s} \\implies v_m = (10+18)/2 = 14\\,\\text{m/s}$."
    },
    {
      "id": "m0n20",
      "nivel": "intermediario",
      "q": "Um bloco de $5\\,\\text{kg}$ é puxado por $F=35\\,\\text{N}$ em piso com atrito cinético $\\mu_c = 0{,}2$ ($g=10\\,\\text{m/s}^2$). Ache $a$.",
      "alternativas": [
        "$7{,}0\\,\\text{m/s}^2$",
        "$5{,}0\\,\\text{m/s}^2$",
        "$2{,}5\\,\\text{m/s}^2$",
        "$6{,}0\\,\\text{m/s}^2$"
      ],
      "correta": 1,
      "gab": "$5{,}0\\,\\text{m/s}^2$",
      "res": "$f_{at} = 0{,}2(50)=10\\,\\text{N}$; $a = (35-10)/5 = 5{,}0\\,\\text{m/s}^2$."
    },
    {
      "id": "m0n21",
      "nivel": "desafiador",
      "q": "Um veículo parte do repouso com $a=2\\,\\text{m/s}^2$ por $10\\,\\text{s}$ e depois freia a $-5\\,\\text{m/s}^2$ até parar. Qual a distância total percorrida?",
      "alternativas": [
        "$100\\,\\text{m}$",
        "$120\\,\\text{m}$",
        "$140\\,\\text{m}$",
        "$180\\,\\text{m}$"
      ],
      "correta": 2,
      "gab": "$140\\,\\text{m}$",
      "res": "Fase 1: $s_1=100\\,\\text{m}$, $v=20\\,\\text{m/s}$. Fase 2: $s_2=20^2/(2\\cdot 5)=40\\,\\text{m}$. Total: $140\\,\\text{m}$."
    }
  ]
};
})();
