/* =========================================================================
   CDIN — Módulo M3 • Momento Linear, Conservação & Colisões
   Fonte: LISTAS.pdf (Colisões + SP1/SP2) & Awano Cap. 3.1, 3.4 & Aula #4
   ========================================================================= */
(function () {
  'use strict';

  window.M3_QUESTOES = {
  "professor": [
    {
      "id": "m3p1",
      "origem": "Situação Proposta (M3EP1)",
      "enunciado": "O carro A ($2250\\,\\text{kg}$) vai para a direita a $10\\,\\text{m/s}$ e o carro B ($1500\\,\\text{kg}$) vai para a esquerda a $20\\,\\text{m/s}$. Eles colidem e ficam grudados. Determine a velocidade comum após o choque.",
      "gab": "$v_f = -2{,}0\\,\\text{m/s}$ (esquerda)",
      "res": "$2250(10) + 1500(-20) = (2250+1500)v_f \\implies -7500 = 3750 v_f \\implies v_f = -2\\,\\text{m/s}$.",
      "diagrama": "<svg viewBox=\"0 0 380 110\" class=\"ex-svg-diag\" role=\"img\" aria-label=\"Acoplamento perfeitamente inelástico\" style=\"width:100%;max-width:440px;height:auto;display:block;margin:0.45rem auto;\"><style>.d-line{stroke:var(--text-sec,#475569);stroke-width:1.8;fill:none;}.d-axis{stroke:var(--text-main,#1e293b);stroke-width:2;fill:none;}.d-pri{stroke:var(--primary,#9A3412);stroke-width:2.5;fill:none;}.d-amb{stroke:var(--amber,#D97706);stroke-width:2.2;fill:none;}.d-grn{stroke:var(--green,#15803D);stroke-width:2.2;fill:none;}.d-box{fill:var(--primary-soft,#FFF7ED);stroke:var(--primary,#9A3412);stroke-width:2;}.d-card{fill:var(--bg-page,#F8FAFC);stroke:var(--border-strong,#CBD5E1);stroke-width:1.6;}.d-txt{fill:var(--text-main,#1e293b);font:700 11.5px system-ui,-apple-system,sans-serif;}.d-sub{fill:var(--text-sec,#475569);font:600 10px system-ui,-apple-system,sans-serif;}.d-ptxt{fill:var(--primary,#9A3412);font:800 11.5px ui-monospace,monospace;}.d-fill{fill:var(--primary-soft,#FFF7ED);}</style><rect x=\"35\" y=\"34\" width=\"60\" height=\"36\" rx=\"5\" class=\"d-box\"/><text x=\"65\" y=\"57\" text-anchor=\"middle\" class=\"d-txt\">m₁</text><line x1=\"97\" y1=\"52\" x2=\"137\" y2=\"52\" class=\"d-pri\"/><polygon points=\"137,52 129,47 129,57\" fill=\"var(--primary,#9A3412)\"/><text x=\"166\" y=\"56\" text-anchor=\"middle\" class=\"d-txt\">+</text><rect x=\"184\" y=\"34\" width=\"60\" height=\"36\" rx=\"5\" class=\"d-card\"/><text x=\"214\" y=\"57\" text-anchor=\"middle\" class=\"d-txt\">m₂</text><text x=\"262\" y=\"56\" text-anchor=\"middle\" class=\"d-txt\">→</text><rect x=\"280\" y=\"32\" width=\"76\" height=\"40\" rx=\"6\" class=\"d-box\"/><text x=\"318\" y=\"57\" text-anchor=\"middle\" class=\"d-ptxt\">m₁+m₂</text><text x=\"190\" y=\"96\" text-anchor=\"middle\" class=\"d-sub\">e = 0  •  v_f = (m₁v₁ + m₂v₂)/(m₁ + m₂)</text></svg>"
    },
    {
      "id": "m3p2",
      "origem": "Aula #4 • Contenção (M3EP2)",
      "enunciado": "Um carro industrial de $420\\,\\text{kg}$ a $1{,}8\\,\\text{m/s}$ acopla-se a um módulo móvel de $280\\,\\text{kg}$ em repouso. Ache $v_f$ e a energia cinética dissipada.",
      "gab": "$v_f = 1{,}08\\,\\text{m/s}$; $\\Delta K = -272{,}2\\,\\text{J}$ (40%)",
      "res": "$v_f = 756/700 = 1{,}08\\,\\text{m/s}$. $K_i = 680{,}4\\,\\text{J}$, $K_f = 408{,}2\\,\\text{J}$."
    },
    {
      "id": "m3p3",
      "origem": "Situação Proposta (M3EP3)",
      "enunciado": "Um corpo de $0{,}4\\,\\text{kg}$ a $4{,}2\\,\\text{m/s}$ colide de forma perfeitamente inelástica com outro de $0{,}25\\,\\text{kg}$ a $1{,}8\\,\\text{m/s}$ no mesmo sentido. Determine $v_f$.",
      "gab": "$v_f = 3{,}28\\,\\text{m/s}$",
      "res": "$p = 0{,}4(4{,}2) + 0{,}25(1{,}8) = 1{,}68 + 0{,}45 = 2{,}13$; $v_f = 2{,}13/0{,}65 = 3{,}28\\,\\text{m/s}$."
    },
    {
      "id": "m3p4",
      "origem": "Awano Ex. Col. 5 (M3EP4)",
      "enunciado": "Um disco A de $4\\,\\text{kg}$ a $+6\\,\\text{m/s}$ colide frontalmente com disco B de $2\\,\\text{kg}$ a $-2\\,\\text{m/s}$ com $e = 0{,}5$. Determine $v_A'$ e $v_B'$.",
      "gab": "$v_A' = 2{,}0\\,\\text{m/s}$; $v_B' = 6{,}0\\,\\text{m/s}$",
      "res": "Conservação: $4(6)+2(-2)=20 = 4v_A'+2v_B'$. Restituição: $0{,}5 = (v_B'-v_A')/(6-(-2)) \\implies v_B'-v_A'=4$. Resolvendo: $v_A'=2$, $v_B'=6\\,\\text{m/s}$."
    },
    {
      "id": "m3p5",
      "origem": "Situação Proposta (M3EP5)",
      "enunciado": "Um carro de $1{,}7\\,\\text{toneladas}$ a $120\\,\\text{km/h}$ possui qual momento linear?",
      "gab": "$p = 5{,}67 \\times 10^4\\,\\text{kg}\\cdot\\text{m/s}$",
      "res": "$v = 120/3{,}6 = 33{,}33\\,\\text{m/s}$; $p = 1700 \\times 33{,}33 = 56.667\\,\\text{kg}\\cdot\\text{m/s}$."
    }
  ],
  "aluno": [
    {
      "id": "m3a1",
      "origem": "Conceitual • Momento (M3EA1)",
      "enunciado": "Qual o momento linear de um ciclista de $70\\,\\text{kg}$ a $15\\,\\text{m/s}$?",
      "gab": "$1050\\,\\text{kg}\\cdot\\text{m/s}$",
      "res": "$p = mv = 70 \\times 15 = 1050\\,\\text{kg}\\cdot\\text{m/s}$."
    },
    {
      "id": "m3a2",
      "origem": "Colisão Elástica (M3EA2)",
      "enunciado": "Duas esferas de massas iguais sofrem colisão elástica frontal ($e=1$): A a $+8\\,\\text{m/s}$ e B em repouso. Quais as velocidades finais?",
      "gab": "$v_A'=0$; $v_B'=+8\\,\\text{m/s}$",
      "res": "Em massas iguais e $e=1$, elas trocam completamente as velocidades."
    },
    {
      "id": "m3a3",
      "origem": "Coef. Restituição (M3EA3)",
      "enunciado": "Uma bola é solta de $h_0 = 2{,}0\\,\\text{m}$ e repica até $h_1 = 1{,}28\\,\\text{m}$. Calcule $e$.",
      "gab": "$e = 0{,}80$",
      "res": "$e = \\sqrt{h_1/h_0} = \\sqrt{1{,}28/2} = \\sqrt{0{,}64} = 0{,}80$."
    },
    {
      "id": "m3a4",
      "origem": "Pêndulo Balístico (M3EA4)",
      "enunciado": "Um projétil de $20\\,\\text{g}$ a $300\\,\\text{m/s}$ crava-se em um bloco de madeira de $2{,}98\\,\\text{kg}$ em repouso. Ache $v_f$.",
      "gab": "$v_f = 2{,}0\\,\\text{m/s}$",
      "res": "$0{,}02(300) = 3{,}00 v_f \\implies v_f = 2\\,\\text{m/s}$."
    },
    {
      "id": "m3a5",
      "origem": "Conservação (M3EA5)",
      "enunciado": "Em um sistema isolado, se a velocidade de uma partícula dobra numa explosão interna, o que acontece com o momento linear TOTAL?",
      "gab": "Permanece constante",
      "res": "Forças internas não alteram o momento linear total do sistema."
    }
  ],
  "situacoesProblema": [
    {
      "id": "m3sp1",
      "tag": "SP1 • Segurança Veicular (Aula #4)",
      "titulo": "Engate e Dissipação em Contenção Industrial",
      "bloom": "Avaliação & Projeto",
      "texto": "Um carro de carga de $420\\,\\text{kg}$ a $1{,}8\\,\\text{m/s}$ acopla-se a um módulo de $280\\,\\text{kg}$ em repouso ($e=0$). Calcule $v_f$, a energia dissipada e compare com uma colisão elástica ($e=1$).",
      "parecer": "<strong>Inelástica ($e=0$):</strong> $v_f = 1{,}08\\,\\text{m/s}$; dissipa $272{,}2\\,\\text{J}$ (40% de $K_i$).<br><strong>Elástica ($e=1$):</strong> $v_A' = 0{,}36\\,\\text{m/s}$ e $v_B' = 2{,}16\\,\\text{m/s}$ (0% dissipada, gerando rebote indesejado!). Portanto, zonas de deformação e travas com baixo $e$ reduzem choques secundários.",
      "diagrama": "<svg viewBox=\"0 0 420 120\" class=\"ex-svg-diag\" role=\"img\" aria-label=\"Colisão 1D entre dois veículos\" style=\"width:100%;max-width:440px;height:auto;display:block;margin:0.45rem auto;\"><style>.d-line{stroke:var(--text-sec,#475569);stroke-width:1.8;fill:none;}.d-axis{stroke:var(--text-main,#1e293b);stroke-width:2;fill:none;}.d-pri{stroke:var(--primary,#9A3412);stroke-width:2.5;fill:none;}.d-amb{stroke:var(--amber,#D97706);stroke-width:2.2;fill:none;}.d-grn{stroke:var(--green,#15803D);stroke-width:2.2;fill:none;}.d-box{fill:var(--primary-soft,#FFF7ED);stroke:var(--primary,#9A3412);stroke-width:2;}.d-card{fill:var(--bg-page,#F8FAFC);stroke:var(--border-strong,#CBD5E1);stroke-width:1.6;}.d-txt{fill:var(--text-main,#1e293b);font:700 11.5px system-ui,-apple-system,sans-serif;}.d-sub{fill:var(--text-sec,#475569);font:600 10px system-ui,-apple-system,sans-serif;}.d-ptxt{fill:var(--primary,#9A3412);font:800 11.5px ui-monospace,monospace;}.d-fill{fill:var(--primary-soft,#FFF7ED);}</style><line x1=\"20\" y1=\"88\" x2=\"400\" y2=\"88\" class=\"d-axis\"/><text x=\"210\" y=\"18\" text-anchor=\"middle\" class=\"d-sub\">Antes da colisão (m_A v_A1 + m_B v_B1 = const.)</text><rect x=\"52\" y=\"48\" width=\"66\" height=\"38\" rx=\"6\" class=\"d-box\"/><text x=\"85\" y=\"72\" text-anchor=\"middle\" class=\"d-txt\">A (m_A)</text><line x1=\"120\" y1=\"67\" x2=\"180\" y2=\"67\" class=\"d-grn\"/><polygon points=\"180,67 171,62 171,72\" fill=\"var(--green,#15803D)\"/><text x=\"150\" y=\"57\" text-anchor=\"middle\" class=\"d-sub\">v_A1 (+)</text><rect x=\"275\" y=\"42\" width=\"84\" height=\"44\" rx=\"6\" class=\"d-card\"/><text x=\"317\" y=\"69\" text-anchor=\"middle\" class=\"d-txt\">B (m_B)</text><line x1=\"273\" y1=\"64\" x2=\"215\" y2=\"64\" class=\"d-pri\"/><polygon points=\"215,64 224,59 224,69\" fill=\"var(--primary,#9A3412)\"/><text x=\"245\" y=\"54\" text-anchor=\"middle\" class=\"d-ptxt\">v_B1 (−)</text><text x=\"210\" y=\"108\" text-anchor=\"middle\" class=\"d-sub\">Restituição: e = (v_B2 − v_A2) / (v_A1 − v_B1)</text></svg>"
    },
    {
      "id": "m3sp2",
      "tag": "SP2 • Perícia Técnica",
      "titulo": "Reconstrução de Colisão Frontal de Veículos",
      "bloom": "Análise & Síntese",
      "texto": "Um carro A ($2250\\,\\text{kg}$) e um carro B ($1500\\,\\text{kg}$) chocam-se frontalmente e permanecem engatados deslizando para o lado de B a $2\\,\\text{m/s}$. Se A vinha a $10\\,\\text{m/s}$, reconstrua a velocidade de B imediatamente antes do choque.",
      "parecer": "$2250(10) + 1500 v_B = (2250+1500)(-2) = -7500 \\implies 1500 v_B = -30.000 \\implies v_B = \\mathbf{-20\\,\\text{m/s}}$ ($72\\,\\text{km/h}$ no sentido contrário!).",
      "diagrama": "<svg viewBox=\"0 0 380 110\" class=\"ex-svg-diag\" role=\"img\" aria-label=\"Recuo de sistema isolado\" style=\"width:100%;max-width:440px;height:auto;display:block;margin:0.45rem auto;\"><style>.d-line{stroke:var(--text-sec,#475569);stroke-width:1.8;fill:none;}.d-axis{stroke:var(--text-main,#1e293b);stroke-width:2;fill:none;}.d-pri{stroke:var(--primary,#9A3412);stroke-width:2.5;fill:none;}.d-amb{stroke:var(--amber,#D97706);stroke-width:2.2;fill:none;}.d-grn{stroke:var(--green,#15803D);stroke-width:2.2;fill:none;}.d-box{fill:var(--primary-soft,#FFF7ED);stroke:var(--primary,#9A3412);stroke-width:2;}.d-card{fill:var(--bg-page,#F8FAFC);stroke:var(--border-strong,#CBD5E1);stroke-width:1.6;}.d-txt{fill:var(--text-main,#1e293b);font:700 11.5px system-ui,-apple-system,sans-serif;}.d-sub{fill:var(--text-sec,#475569);font:600 10px system-ui,-apple-system,sans-serif;}.d-ptxt{fill:var(--primary,#9A3412);font:800 11.5px ui-monospace,monospace;}.d-fill{fill:var(--primary-soft,#FFF7ED);}</style><line x1=\"25\" y1=\"76\" x2=\"355\" y2=\"76\" class=\"d-axis\"/><rect x=\"135\" y=\"38\" width=\"90\" height=\"36\" rx=\"5\" class=\"d-card\"/><text x=\"180\" y=\"60\" text-anchor=\"middle\" class=\"d-txt\">M</text><line x1=\"133\" y1=\"56\" x2=\"72\" y2=\"56\" class=\"d-pri\"/><polygon points=\"72,56 81,51 81,61\" fill=\"var(--primary,#9A3412)\"/><text x=\"102\" y=\"47\" text-anchor=\"middle\" class=\"d-ptxt\">v_recuo (−)</text><circle cx=\"268\" cy=\"56\" r=\"10\" class=\"d-box\"/><line x1=\"280\" y1=\"56\" x2=\"342\" y2=\"56\" class=\"d-grn\"/><polygon points=\"342,56 333,51 333,61\" fill=\"var(--green,#15803D)\"/><text x=\"310\" y=\"45\" text-anchor=\"middle\" class=\"d-sub\">m, v (+)</text><text x=\"190\" y=\"98\" text-anchor=\"middle\" class=\"d-sub\">p_antes = 0 ⇒ M·v_recuo + m·v = 0</text></svg>"
    }
  ],
  "banco": [
    {
      "id": "m3b1",
      "nivel": "basico",
      "q": "Qual é a fórmula do momento linear $\\vec{p}$?",
      "alternativas": [
        "$\\vec{p} = m\\vec{a}$",
        "$\\vec{p} = m\\vec{v}$",
        "$\\vec{p} = \\vec{v}/m$",
        "$\\vec{p} = \\frac{1}{2}m\\vec{v}^2$"
      ],
      "correta": 1,
      "gab": "$\\vec{p} = m\\vec{v}$",
      "res": "Produto da massa pela velocidade."
    },
    {
      "id": "m3b2",
      "nivel": "basico",
      "q": "O momento linear é escalar ou vetorial?",
      "alternativas": [
        "Escalar com sinal fixo",
        "Escalar sempre positivo",
        "Adimensional",
        "Vetorial"
      ],
      "correta": 3,
      "gab": "Vetorial",
      "res": "Possui direção e sentido de $\\vec{v}$."
    },
    {
      "id": "m3b3",
      "nivel": "basico",
      "q": "Qual a unidade de $p$ no SI?",
      "alternativas": [
        "$\\text{J}$",
        "$\\text{kg}\\cdot\\text{m/s}$",
        "$\\text{N/s}$",
        "$\\text{kg}\\cdot\\text{m/s}^2$"
      ],
      "correta": 1,
      "gab": "$\\text{kg}\\cdot\\text{m/s}$",
      "res": "Equivalente a $\\text{N}\\cdot\\text{s}$."
    },
    {
      "id": "m3b4",
      "nivel": "basico",
      "q": "Qual o valor de $e$ numa colisão perfeitamente elástica?",
      "alternativas": [
        "$e = 0$",
        "$e = 1$",
        "$e = 0{,}5$",
        "$e = 2$"
      ],
      "correta": 1,
      "gab": "$e = 1$",
      "res": "Conserva energia cinética."
    },
    {
      "id": "m3b5",
      "nivel": "basico",
      "q": "Qual o valor de $e$ numa colisão perfeitamente inelástica?",
      "alternativas": [
        "$e = 0$",
        "$e = -1$",
        "$e = 0{,}5$",
        "$e = 1$"
      ],
      "correta": 0,
      "gab": "$e = 0$",
      "res": "Corpos seguem juntos após o choque."
    },
    {
      "id": "m3b6",
      "nivel": "basico",
      "q": "O que significa $0 < e < 1$?",
      "alternativas": [
        "Colisão com explosão",
        "Corpos permanecem unidos",
        "Colisão parcialmente inelástica",
        "Colisão elástica"
      ],
      "correta": 2,
      "gab": "Colisão parcialmente inelástica",
      "res": "Parte da energia cinética é dissipada."
    },
    {
      "id": "m3b7",
      "nivel": "basico",
      "q": "Um objeto de $3\\,\\text{kg}$ a $4\\,\\text{m/s}$ tem qual momento linear?",
      "alternativas": [
        "$7\\,\\text{kg}\\cdot\\text{m/s}$",
        "$12\\,\\text{kg}\\cdot\\text{m/s}$",
        "$0{,}75\\,\\text{kg}\\cdot\\text{m/s}$",
        "$24\\,\\text{kg}\\cdot\\text{m/s}$"
      ],
      "correta": 1,
      "gab": "$12\\,\\text{kg}\\cdot\\text{m/s}$",
      "res": "$p = 3 \\times 4 = 12$."
    },
    {
      "id": "m3b8",
      "nivel": "basico",
      "q": "Em toda colisão isolada, conserva-se a energia cinética?",
      "gab": "Não (só se $e=1$)",
      "res": "Apenas o momento linear conserva-se sempre."
    },
    {
      "id": "m3b9",
      "nivel": "basico",
      "q": "Um corpo parado possui momento linear igual a:",
      "alternativas": [
        "$0$",
        "$mg$",
        "$m$",
        "$\\infty$"
      ],
      "correta": 0,
      "gab": "$0$",
      "res": "$v=0 \\implies p=0$."
    },
    {
      "id": "m3b10",
      "nivel": "basico",
      "q": "Dois corpos iguais vêm com $+v$ e $-v$ e grudam. Qual a velocidade final?",
      "alternativas": [
        "$-v$",
        "$0$",
        "$+v$",
        "$2v$"
      ],
      "correta": 1,
      "gab": "$0$",
      "res": "$mv - mv = 0$."
    },
    {
      "id": "m3b11",
      "nivel": "basico",
      "q": "Quais grandezas influenciam no momento linear?",
      "gab": "Massa e velocidade",
      "res": "Pela definição $\\vec{p} = m\\vec{v}$, dependem da massa e da velocidade."
    },
    {
      "id": "m3i1",
      "nivel": "intermediario",
      "q": "Um canhão de $500\\,\\text{kg}$ dispara projétil de $5\\,\\text{kg}$ a $200\\,\\text{m/s}$. Ache o recuo do canhão.",
      "gab": "$-2{,}0\\,\\text{m/s}$",
      "res": "$500v_c + 5(200) = 0 \\implies v_c = -2\\,\\text{m/s}$."
    },
    {
      "id": "m3i2",
      "nivel": "intermediario",
      "q": "Uma bola de $2\\,\\text{kg}$ a $+5\\,\\text{m/s}$ choca-se com outra de $3\\,\\text{kg}$ parada ($e=0$). Ache $v_f$.",
      "gab": "$2{,}0\\,\\text{m/s}$",
      "res": "$10 = 5v_f \\implies v_f=2\\,\\text{m/s}$."
    },
    {
      "id": "m3i3",
      "nivel": "intermediario",
      "q": "Na questão anterior, quanta energia cinética foi perdida?",
      "gab": "$15\\,\\text{J}$ (60%)",
      "res": "$K_i = 25\\,\\text{J}$; $K_f = 0{,}5(5)(4)=10\\,\\text{J}$."
    },
    {
      "id": "m3i4",
      "nivel": "intermediario",
      "q": "Uma bola cai de $4\\,\\text{m}$ sobre piso rígido ($e=0{,}5$). Qual altura atinge após o 1º rebote?",
      "gab": "$1{,}0\\,\\text{m}$",
      "res": "$h_1 = e^2 h_0 = 0{,}25 \\times 4 = 1\\,\\text{m}$."
    },
    {
      "id": "m3i5",
      "nivel": "intermediario",
      "q": "Dois vagões ($20\\,\\text{t}$ a $4\\,\\text{m/s}$ e $30\\,\\text{t}$ parado) acoplam-se. Ache $v_f$.",
      "gab": "$1{,}6\\,\\text{m/s}$",
      "res": "$80/50 = 1{,}6\\,\\text{m/s}$."
    },
    {
      "id": "m3i6",
      "nivel": "intermediario",
      "q": "Se $v_{A1}=+10$, $v_{B1}=-5$, $v_{A2}=-2$ e $v_{B2}=+7\\,\\text{m/s}$, calcule $e$.",
      "gab": "$e = 0{,}60$",
      "res": "$e = (7-(-2))/(10-(-5)) = 9/15 = 0{,}60$."
    },
    {
      "id": "m3d1",
      "nivel": "desafiador",
      "q": "A ($1\\,\\text{kg}, +10\\,\\text{m/s}$) bate elasticamente em B ($3\\,\\text{kg}, 0$). Calcule $v_A'$ e $v_B'$.",
      "gab": "$v_A' = -5\\,\\text{m/s}$; $v_B' = +5\\,\\text{m/s}$",
      "res": "$10 = v_A'+3v_B'$ e $v_B'-v_A'=10 \\implies 4v_B'=20$."
    },
    {
      "id": "m3d2",
      "nivel": "desafiador",
      "q": "Uma bola solta de $h_0$ bate $n$ vezes com coef. $e$. Qual a altura após o $n$-ésimo rebote?",
      "gab": "$h_n = e^{2n} h_0$",
      "res": "Cada impacto reduz a velocidade por $e$ e a altura por $e^2$."
    },
    {
      "id": "m3d3",
      "nivel": "desafiador",
      "q": "Em uma colisão oblíqua lisa 2D, qual componente do momento conserva-se em cada corpo?",
      "gab": "A componente tangencial ao plano de contato",
      "res": "A força impulsiva age apenas na linha de impacto (normal)."
    },
    {
      "id": "m3d4",
      "nivel": "desafiador",
      "q": "Mostre a fração perdida de $K$ quando A em movimento bate em B em repouso com $e=0$.",
      "gab": "$\\frac{\\Delta K}{K_i} = \\frac{m_B}{m_A + m_B}$",
      "res": "$K_f/K_i = m_A/(m_A+m_B) \\implies$ perda $= m_B/(m_A+m_B)$."
    },
    {
      "id": "m3n1",
      "nivel": "basico",
      "q": "Um carrinho de $4\\,\\text{kg}$ a $5\\,\\text{m/s}$ tem qual momento linear?",
      "alternativas": [
        "$50\\,\\text{kg}\\cdot\\text{m/s}$",
        "$9\\,\\text{kg}\\cdot\\text{m/s}$",
        "$1{,}25\\,\\text{kg}\\cdot\\text{m/s}$",
        "$20\\,\\text{kg}\\cdot\\text{m/s}$"
      ],
      "correta": 3,
      "gab": "$20\\,\\text{kg}\\cdot\\text{m/s}$",
      "res": "$p = mv = 4\\times 5 = 20\\,\\text{kg}\\cdot\\text{m/s}$."
    },
    {
      "id": "m3n2",
      "nivel": "basico",
      "q": "Se a massa dobra e a velocidade cai pela metade, o momento linear:",
      "alternativas": [
        "Cai pela metade",
        "Quadruplica",
        "Permanece igual",
        "Dobra"
      ],
      "correta": 2,
      "gab": "Permanece igual",
      "res": "$(2m)(v/2) = mv$."
    },
    {
      "id": "m3n3",
      "nivel": "basico",
      "q": "Dois blocos iguais ($2\\,\\text{kg}$): A vai a $+6\\,\\text{m/s}$ e B está parado. Qual $p_{\\text{total}}$ antes da colisão?",
      "alternativas": [
        "$24\\,\\text{kg}\\cdot\\text{m/s}$",
        "$0$",
        "$6\\,\\text{kg}\\cdot\\text{m/s}$",
        "$12\\,\\text{kg}\\cdot\\text{m/s}$"
      ],
      "correta": 3,
      "gab": "$12\\,\\text{kg}\\cdot\\text{m/s}$",
      "res": "$P = 2(6) + 2(0) = 12\\,\\text{kg}\\cdot\\text{m/s}$."
    },
    {
      "id": "m3n4",
      "nivel": "basico",
      "q": "Se os dois blocos acima ($2\\,\\text{kg}$ cada) grudam ($e=0$), qual a velocidade final?",
      "alternativas": [
        "$6\\,\\text{m/s}$",
        "$3\\,\\text{m/s}$",
        "$1{,}5\\,\\text{m/s}$",
        "$0\\,\\text{m/s}$"
      ],
      "correta": 1,
      "gab": "$3\\,\\text{m/s}$",
      "res": "$v_f = 12/(2+2) = 3\\,\\text{m/s}$."
    },
    {
      "id": "m3n5",
      "nivel": "basico",
      "q": "Em uma colisão perfeitamente elástica ($e=1$) frontal de duas massas iguais, ocorre:",
      "alternativas": [
        "Ambas param",
        "Grudam com mesma $v$",
        "Troca de velocidades",
        "Energia cinética cai pela metade"
      ],
      "correta": 2,
      "gab": "Troca de velocidades",
      "res": "Conservando $p$ e $K$ com $m_A=m_B$, elas trocam velocidades."
    },
    {
      "id": "m3n6",
      "nivel": "basico",
      "q": "Em qual tipo de colisão há a maior perda de energia cinética?",
      "alternativas": [
        "Elástica ($e=1$)",
        "Perfeitamente inelástica ($e=0$)",
        "Parcialmente inelástica ($e=0{,}8$)",
        "Todas perdem igual"
      ],
      "correta": 1,
      "gab": "Perfeitamente inelástica ($e=0$)",
      "res": "Quanto menor $e$, maior a dissipação."
    },
    {
      "id": "m3n7",
      "nivel": "basico",
      "q": "Um objeto de $2\\,\\text{kg}$ tem $p = -14\\,\\text{kg}\\cdot\\text{m/s}$. Qual sua velocidade?",
      "alternativas": [
        "$-7\\,\\text{m/s}$",
        "$-12\\,\\text{m/s}$",
        "$+7\\,\\text{m/s}$",
        "$-28\\,\\text{m/s}$"
      ],
      "correta": 0,
      "gab": "$-7\\,\\text{m/s}$",
      "res": "$v = p/m = -14/2 = -7\\,\\text{m/s}$."
    },
    {
      "id": "m3n8",
      "nivel": "basico",
      "q": "Para que o momento linear total de um sistema se conserve, exige-se:",
      "alternativas": [
        "$\\sum \\vec{F}_{\\text{ext}} = 0$",
        "Massas iguais",
        "Energia cinética constante",
        "$e = 1$"
      ],
      "correta": 0,
      "gab": "$\\sum \\vec{F}_{\\text{ext}} = 0$",
      "res": "Forças internas cancelam-se por ação e reação."
    },
    {
      "id": "m3n9",
      "nivel": "basico",
      "q": "Qual a energia cinética de um bloco de $2\\,\\text{kg}$ com $p = 8\\,\\text{kg}\\cdot\\text{m/s}$?",
      "alternativas": [
        "$4\\,\\text{J}$",
        "$8\\,\\text{J}$",
        "$32\\,\\text{J}$",
        "$16\\,\\text{J}$"
      ],
      "correta": 3,
      "gab": "$16\\,\\text{J}$",
      "res": "$K = p^2/(2m) = 64/4 = 16\\,\\text{J}$."
    },
    {
      "id": "m3n10",
      "nivel": "basico",
      "q": "Um vagão de $10\\,\\text{t}$ a $2\\,\\text{m/s}$ acopla em outro parado de $10\\,\\text{t}$. Qual a velocidade final?",
      "alternativas": [
        "$4\\,\\text{m/s}$",
        "$2\\,\\text{m/s}$",
        "$1\\,\\text{m/s}$",
        "$0{,}5\\,\\text{m/s}$"
      ],
      "correta": 2,
      "gab": "$1\\,\\text{m/s}$",
      "res": "$v_f = 10(2)/20 = 1\\,\\text{m/s}$."
    },
    {
      "id": "m3n11",
      "nivel": "basico",
      "q": "Uma bola cai de $1\\,\\text{m}$ e quica até $0{,}25\\,\\text{m}$ no solo fixo. Qual $e$?",
      "alternativas": [
        "$1{,}0$",
        "$0{,}75$",
        "$0{,}25$",
        "$0{,}5$"
      ],
      "correta": 3,
      "gab": "$0{,}5$",
      "res": "$e = \\sqrt{h_2/h_1} = \\sqrt{0{,}25} = 0{,}5$."
    },
    {
      "id": "m3n12",
      "nivel": "basico",
      "q": "Qual grandeza vetorial é sempre conservada em colisões isoladas?",
      "alternativas": [
        "Momento linear $\\vec{p}$",
        "Energia cinética $K$",
        "Velocidade relativa",
        "Aceleração média"
      ],
      "correta": 0,
      "gab": "Momento linear $\\vec{p}$",
      "res": "Conserva-se para qualquer $e$."
    },
    {
      "id": "m3n13",
      "nivel": "basico",
      "q": "Duas partículas de $3\\,\\text{kg}$ ($+4\\,\\text{m/s}$) e $1\\,\\text{kg}$ ($-4\\,\\text{m/s}$). Qual $P_{\\text{total}}$?",
      "alternativas": [
        "$-8\\,\\text{kg}\\cdot\\text{m/s}$",
        "$+8\\,\\text{kg}\\cdot\\text{m/s}$",
        "$0$",
        "$+16\\,\\text{kg}\\cdot\\text{m/s}$"
      ],
      "correta": 1,
      "gab": "$+8\\,\\text{kg}\\cdot\\text{m/s}$",
      "res": "$3(4) + 1(-4) = 12 - 4 = +8\\,\\text{kg}\\cdot\\text{m/s}$."
    },
    {
      "id": "m3n14",
      "nivel": "intermediario",
      "q": "Um carro de $1000\\,\\text{kg}$ a $15\\,\\text{m/s}$ bate e engata em um parado de $500\\,\\text{kg}$. Qual $v_f$?",
      "alternativas": [
        "$5\\,\\text{m/s}$",
        "$10\\,\\text{m/s}$",
        "$12\\,\\text{m/s}$",
        "$7{,}5\\,\\text{m/s}$"
      ],
      "correta": 1,
      "gab": "$10\\,\\text{m/s}$",
      "res": "$v_f = 15000/1500 = 10\\,\\text{m/s}$."
    },
    {
      "id": "m3n15",
      "nivel": "intermediario",
      "q": "Na colisão anterior ($1000\\,\\text{kg}$ a $15\\,\\text{m/s}$ + $500\\,\\text{kg}$ parado), qual a energia cinética dissipada?",
      "alternativas": [
        "$75\\,\\text{kJ}$",
        "$0\\,\\text{kJ}$",
        "$112{,}5\\,\\text{kJ}$",
        "$37{,}5\\,\\text{kJ}$"
      ],
      "correta": 3,
      "gab": "$37{,}5\\,\\text{kJ}$",
      "res": "$K_i = 112{,}5\\,\\text{kJ}$; $K_f = 0{,}5(1500)(10^2) = 75\\,\\text{kJ}$; perda $= 37{,}5\\,\\text{kJ}$."
    },
    {
      "id": "m3n16",
      "nivel": "intermediario",
      "q": "Um projétil de $0{,}02\\,\\text{kg}$ a $400\\,\\text{m/s}$ encrava num bloco de $1{,}98\\,\\text{kg}$ em repouso. Qual $v_f$?",
      "alternativas": [
        "$4\\,\\text{m/s}$",
        "$40\\,\\text{m/s}$",
        "$2\\,\\text{m/s}$",
        "$8\\,\\text{m/s}$"
      ],
      "correta": 0,
      "gab": "$4\\,\\text{m/s}$",
      "res": "$v_f = (0{,}02\\cdot 400)/2{,}0 = 4\\,\\text{m/s}$."
    },
    {
      "id": "m3n17",
      "nivel": "intermediario",
      "q": "Em uma colisão 1D, $v_{A1}=10$, $v_{B1}=2$, $v_{A2}=4$ e $v_{B2}=8\\,\\text{m/s}$. Qual o coeficiente $e$?",
      "alternativas": [
        "$1{,}0$",
        "$0{,}25$",
        "$0{,}5$",
        "$0{,}75$"
      ],
      "correta": 2,
      "gab": "$0{,}5$",
      "res": "$e = (8-4)/(10-2) = 4/8 = 0{,}5$."
    },
    {
      "id": "m3n18",
      "nivel": "intermediario",
      "q": "Um barco de $200\\,\\text{kg}$ está parado com uma pessoa de $50\\,\\text{kg}$ que salta a $+4\\,\\text{m/s}$. Qual a velocidade de recuo do barco?",
      "alternativas": [
        "$-0{,}8\\,\\text{m/s}$",
        "$+1{,}0\\,\\text{m/s}$",
        "$-1{,}0\\,\\text{m/s}$",
        "$-4{,}0\\,\\text{m/s}$"
      ],
      "correta": 2,
      "gab": "$-1{,}0\\,\\text{m/s}$",
      "res": "$200 v_b + 50(4) = 0 \\implies v_b = -1{,}0\\,\\text{m/s}$."
    },
    {
      "id": "m3n19",
      "nivel": "intermediario",
      "q": "Uma bola de $1\\,\\text{kg}$ a $+6\\,\\text{m/s}$ colide elasticamente ($e=1$) com outra de $2\\,\\text{kg}$ parada. Qual $v_{B2}$?",
      "alternativas": [
        "$+6\\,\\text{m/s}$",
        "$+4\\,\\text{m/s}$",
        "$+3\\,\\text{m/s}$",
        "$+2\\,\\text{m/s}$"
      ],
      "correta": 1,
      "gab": "$+4\\,\\text{m/s}$",
      "res": "$v_{B2} = \\frac{2m_A}{m_A+m_B}v_{A1} = \\frac{2}{3}(6) = 4\\,\\text{m/s}$."
    },
    {
      "id": "m3n20",
      "nivel": "intermediario",
      "q": "No caso anterior, qual a velocidade final $v_{A2}$ da bola de $1\\,\\text{kg}$?",
      "alternativas": [
        "$-2\\,\\text{m/s}$",
        "$0\\,\\text{m/s}$",
        "$+2\\,\\text{m/s}$",
        "$-4\\,\\text{m/s}$"
      ],
      "correta": 0,
      "gab": "$-2\\,\\text{m/s}$",
      "res": "$v_{A2} = \\frac{m_A-m_B}{m_A+m_B}v_{A1} = \\frac{-1}{3}(6) = -2\\,\\text{m/s}$."
    },
    {
      "id": "m3n21",
      "nivel": "desafiador",
      "q": "Um bloco de $2\\,\\text{kg}$ a $+10\\,\\text{m/s}$ colide com outro de $2\\,\\text{kg}$ parado com $e = 0{,}6$. Quais as velocidades finais $v_{A2}$ e $v_{B2}$?",
      "alternativas": [
        "$0$ e $10\\,\\text{m/s}$",
        "$3$ e $7\\,\\text{m/s}$",
        "$5$ e $5\\,\\text{m/s}$",
        "$2\\,\\text{m/s}$ e $8\\,\\text{m/s}$"
      ],
      "correta": 3,
      "gab": "$2\\,\\text{m/s}$ e $8\\,\\text{m/s}$",
      "res": "$v_{A2}+v_{B2}=10$ e $v_{B2}-v_{A2}=6 \\implies v_{B2}=8$, $v_{A2}=2\\,\\text{m/s}$."
    }
  ]
};
})();
