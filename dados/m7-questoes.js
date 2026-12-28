/* =========================================================================
   CDIN — Módulo M7 • Momento de Inércia de Massa & Raio de Giração
   Fonte: LISTAS.pdf (Momento de Inércia) & Awano Cap. 5.1.1–5.1.2 & Aula #8
   ========================================================================= */
(function () {
  'use strict';

  window.M7_QUESTOES = {
  "professor": [
    {
      "id": "m7p1",
      "origem": "Situação Proposta (M7EP1)",
      "enunciado": "Quatro partículas ($m_1=1{,}5$, $m_2=1{,}0$, $m_3=3{,}5$, $m_4=2{,}0\\,\\text{kg}$) estão nos vértices de um quadrado de lado $0{,}40\\,\\text{m}$ ($a=0{,}20\\,\\text{m}$). Calcule $I$ em relação a um eixo que passa (a) pelo lado ou (b) pelo centro paralelo aos lados (usando $r=0{,}20\\,\\text{m}$).",
      "gab": "(b) $I = 0{,}32\\,\\text{kg}\\cdot\\text{m}^2$",
      "res": "$I = (1{,}5+1{,}0+3{,}5+2{,}0)(0{,}20)^2 = 8{,}0 \\times 0{,}04 = 0{,}32\\,\\text{kg}\\cdot\\text{m}^2$!",
      "diagrama": "<svg viewBox=\"0 0 380 120\" class=\"ex-svg-diag\" role=\"img\" aria-label=\"Cilindro vazado com R1 e R2\" style=\"width:100%;max-width:440px;height:auto;display:block;margin:0.45rem auto;\"><style>.d-line{stroke:var(--text-sec,#475569);stroke-width:1.8;fill:none;}.d-axis{stroke:var(--text-main,#1e293b);stroke-width:2;fill:none;}.d-pri{stroke:var(--primary,#9A3412);stroke-width:2.5;fill:none;}.d-amb{stroke:var(--amber,#D97706);stroke-width:2.2;fill:none;}.d-grn{stroke:var(--green,#15803D);stroke-width:2.2;fill:none;}.d-box{fill:var(--primary-soft,#FFF7ED);stroke:var(--primary,#9A3412);stroke-width:2;}.d-card{fill:var(--bg-page,#F8FAFC);stroke:var(--border-strong,#CBD5E1);stroke-width:1.6;}.d-txt{fill:var(--text-main,#1e293b);font:700 11.5px system-ui,-apple-system,sans-serif;}.d-sub{fill:var(--text-sec,#475569);font:600 10px system-ui,-apple-system,sans-serif;}.d-ptxt{fill:var(--primary,#9A3412);font:800 11.5px ui-monospace,monospace;}.d-fill{fill:var(--primary-soft,#FFF7ED);}</style><circle cx=\"110\" cy=\"60\" r=\"44\" fill=\"var(--primary,#9A3412)\" opacity=\"0.35\" stroke=\"var(--primary,#9A3412)\" stroke-width=\"2\"/><circle cx=\"110\" cy=\"60\" r=\"22\" fill=\"var(--bg-card,#FFFFFF)\" stroke=\"var(--text-sec,#475569)\" stroke-width=\"2\"/><line x1=\"110\" y1=\"60\" x2=\"132\" y2=\"60\" class=\"d-axis\"/><line x1=\"110\" y1=\"60\" x2=\"110\" y2=\"16\" class=\"d-pri\"/><text x=\"122\" y=\"54\" class=\"d-sub\">R₁</text><text x=\"93\" y=\"34\" class=\"d-ptxt\">R₂</text><text x=\"275\" y=\"52\" text-anchor=\"middle\" class=\"d-txt\">Cilindro oco</text><text x=\"275\" y=\"74\" text-anchor=\"middle\" class=\"d-ptxt\">I = ½M(R₁² + R₂²)</text></svg>"
    },
    {
      "id": "m7p2",
      "origem": "Awano Cap. 5 (M7EP2)",
      "enunciado": "Determine o momento de inércia de um disco homogêneo de massa $10\\,\\text{kg}$ e raio $0{,}40\\,\\text{m}$ e seu raio de giração $k$.",
      "gab": "$I = 0{,}80\\,\\text{kg}\\cdot\\text{m}^2$; $k = 0{,}283\\,\\text{m}$",
      "res": "$I = \\frac{1}{2}MR^2 = 0{,}5(10)(0{,}16) = 0{,}80$; $k = R/\\sqrt{2} = 0{,}283\\,\\text{m}$."
    },
    {
      "id": "m7p3",
      "origem": "Integral Barra (M7EP3)",
      "enunciado": "Demonstre por integração que o momento de inércia de uma barra homogênea de massa $M$ e comprimento $L$ em torno de uma extremidade é $\\frac{1}{3}ML^2$.",
      "gab": "$I = \\frac{1}{3}ML^2$",
      "res": "$I = \\int_0^L x^2 \\frac{M}{L}\\,dx = \\frac{M}{L}\\left[\\frac{x^3}{3}\\right]_0^L = \\frac{1}{3}ML^2$."
    },
    {
      "id": "m7p4",
      "origem": "Raio de Giração (M7EP4)",
      "enunciado": "Uma roda de $85\\,\\text{kg}$ tem raio de giração $k_0 = 250\\,\\text{mm}$. Determine seu momento de inércia $I_0$.",
      "gab": "$I_0 = 5{,}31\\,\\text{kg}\\cdot\\text{m}^2$",
      "res": "$I_0 = mk_0^2 = 85(0{,}25)^2 = 5{,}3125\\,\\text{kg}\\cdot\\text{m}^2$."
    },
    {
      "id": "m7p5",
      "origem": "Aula #8 • Tambor (M7EP5)",
      "enunciado": "Compare $I$ para três roletes de mesma massa $20\\,\\text{kg}$ e $R=0{,}30\\,\\text{m}$: disco maciço, esfera maciça e anel fino.",
      "gab": "Esfera $0{,}72$; Disco $0{,}90$; Anel $1{,}80\\,\\text{kg}\\cdot\\text{m}^2$",
      "res": "$MR^2 = 1{,}80$. Fatores: $2/5$, $1/2$, $1$."
    }
  ],
  "aluno": [
    {
      "id": "m7a1",
      "origem": "Partículas (M7EA1)",
      "enunciado": "Duas esferas de $8\\,\\text{kg}$ cada giram a $0{,}5\\,\\text{m}$ de um eixo central. Ache $I$.",
      "gab": "$4{,}0\\,\\text{kg}\\cdot\\text{m}^2$",
      "res": "$I = 2(8)(0{,}5^2) = 4{,}0\\,\\text{kg}\\cdot\\text{m}^2$."
    },
    {
      "id": "m7a2",
      "origem": "Barra pelo CM (M7EA2)",
      "enunciado": "Uma barra uniforme de $6\\,\\text{kg}$ e $2\\,\\text{m}$ gira em torno do seu centro. Calcule $I$.",
      "gab": "$2{,}0\\,\\text{kg}\\cdot\\text{m}^2$",
      "res": "$I = \\frac{1}{12}(6)(2^2) = 2{,}0\\,\\text{kg}\\cdot\\text{m}^2$."
    },
    {
      "id": "m7a3",
      "origem": "Anel Fino (M7EA3)",
      "enunciado": "Qual o momento de inércia de um aro de $3\\,\\text{kg}$ e raio $0{,}5\\,\\text{m}$?",
      "gab": "$0{,}75\\,\\text{kg}\\cdot\\text{m}^2$",
      "res": "$I = MR^2 = 3(0{,}25) = 0{,}75\\,\\text{kg}\\cdot\\text{m}^2$."
    },
    {
      "id": "m7a4",
      "origem": "Esfera Maciça (M7EA4)",
      "enunciado": "Calcule $I$ de uma esfera maciça de $5\\,\\text{kg}$ e raio $0{,}2\\,\\text{m}$.",
      "gab": "$0{,}08\\,\\text{kg}\\cdot\\text{m}^2$",
      "res": "$I = \\frac{2}{5}(5)(0{,}04) = 0{,}08\\,\\text{kg}\\cdot\\text{m}^2$."
    },
    {
      "id": "m7a5",
      "origem": "Raio de Giração (M7EA5)",
      "enunciado": "Se $I = 2\\,\\text{kg}\\cdot\\text{m}^2$ e $m = 8\\,\\text{kg}$, quanto vale o raio de giração $k$?",
      "gab": "$0{,}5\\,\\text{m}$",
      "res": "$k = \\sqrt{I/m} = \\sqrt{2/8} = 0{,}5\\,\\text{m}$."
    }
  ],
  "situacoesProblema": [
    {
      "id": "m7sp1",
      "tag": "SP1 • Tambor Transportador (Aula #8)",
      "titulo": "Geometria Ideal para Reduzir Consumo Energético",
      "bloom": "Avaliação & Projeto",
      "texto": "Um rolete industrial ($M=20\\,\\text{kg}$, $R=0{,}30\\,\\text{m}$) sofre milhares de partidas/paradas por dia até $\\omega = 20\\,\\text{rad/s}$. Compare a energia cinética $K = \\frac{1}{2}I\\omega^2$ entre um cilindro maciço ($\\frac{1}{2}MR^2$) e um anel fino ($MR^2$).",
      "parecer": "<strong>Disco maciço:</strong> $I=0{,}90 \\implies K = 180\\,\\text{J}$ por partida.<br><strong>Anel fino:</strong> $I=1{,}80 \\implies K = 360\\,\\text{J}$ por partida (<strong>dobro do consumo energético e torque!</strong>). Para economia energética em partidas frequentes prefira menor $I$; já para volantes armazenadores de energia prefira maior $I$ (massa na borda!).",
      "diagrama": "<svg viewBox=\"0 0 420 125\" class=\"ex-svg-diag\" role=\"img\" aria-label=\"Comparação de momento de inércia\" style=\"width:100%;max-width:440px;height:auto;display:block;margin:0.45rem auto;\"><style>.d-line{stroke:var(--text-sec,#475569);stroke-width:1.8;fill:none;}.d-axis{stroke:var(--text-main,#1e293b);stroke-width:2;fill:none;}.d-pri{stroke:var(--primary,#9A3412);stroke-width:2.5;fill:none;}.d-amb{stroke:var(--amber,#D97706);stroke-width:2.2;fill:none;}.d-grn{stroke:var(--green,#15803D);stroke-width:2.2;fill:none;}.d-box{fill:var(--primary-soft,#FFF7ED);stroke:var(--primary,#9A3412);stroke-width:2;}.d-card{fill:var(--bg-page,#F8FAFC);stroke:var(--border-strong,#CBD5E1);stroke-width:1.6;}.d-txt{fill:var(--text-main,#1e293b);font:700 11.5px system-ui,-apple-system,sans-serif;}.d-sub{fill:var(--text-sec,#475569);font:600 10px system-ui,-apple-system,sans-serif;}.d-ptxt{fill:var(--primary,#9A3412);font:800 11.5px ui-monospace,monospace;}.d-fill{fill:var(--primary-soft,#FFF7ED);}</style><text x=\"65\" y=\"112\" text-anchor=\"middle\" class=\"d-sub\">Anel: mR²</text><circle cx=\"65\" cy=\"56\" r=\"32\" fill=\"none\" stroke=\"var(--primary,#9A3412)\" stroke-width=\"8\"/><text x=\"165\" y=\"112\" text-anchor=\"middle\" class=\"d-sub\">Disco: ½mR²</text><circle cx=\"165\" cy=\"56\" r=\"32\" class=\"d-box\"/><text x=\"265\" y=\"112\" text-anchor=\"middle\" class=\"d-sub\">Esfera: ⅖mR²</text><circle cx=\"265\" cy=\"56\" r=\"32\" fill=\"var(--amber-soft,#FFFBEB)\" stroke=\"var(--amber,#D97706)\" stroke-width=\"2.5\"/><ellipse cx=\"265\" cy=\"56\" rx=\"32\" ry=\"10\" class=\"d-amb\" opacity=\"0.6\"/><text x=\"365\" y=\"112\" text-anchor=\"middle\" class=\"d-sub\">Barra CM: 1/12 mL²</text><rect x=\"330\" y=\"50\" width=\"70\" height=\"12\" rx=\"4\" class=\"d-box\"/><line x1=\"365\" y1=\"22\" x2=\"365\" y2=\"90\" stroke=\"var(--text-main,#1e293b)\" stroke-dasharray=\"4 3\" stroke-width=\"1.6\"/></svg>"
    },
    {
      "id": "m7sp2",
      "tag": "SP2 • Corrida no Plano Inclinado",
      "titulo": "Quem Chega Primeiro: Esfera, Disco ou Anel?",
      "bloom": "Análise & Síntese",
      "texto": "Soltos simultaneamente do repouso em uma rampa sem deslizar, uma esfera maciça ($c=2/5$), um disco ($c=1/2$) e um anel ($c=1$) disputam uma corrida. Demonstre a ordem de chegada independente de $M$ e $R$.",
      "parecer": "A aceleração do CM é $a = \\frac{g\\sin\\theta}{1 + c}$. Logo: 1º <strong>Esfera</strong> ($a = \\frac{5}{7}g\\sin\\theta$), 2º <strong>Disco</strong> ($\\frac{2}{3}g\\sin\\theta$), 3º <strong>Anel</strong> ($\\frac{1}{2}g\\sin\\theta$). Nem a massa nem o raio alteram o resultado!",
      "diagrama": "<svg viewBox=\"0 0 380 115\" class=\"ex-svg-diag\" role=\"img\" aria-label=\"Raio de giração k\" style=\"width:100%;max-width:440px;height:auto;display:block;margin:0.45rem auto;\"><style>.d-line{stroke:var(--text-sec,#475569);stroke-width:1.8;fill:none;}.d-axis{stroke:var(--text-main,#1e293b);stroke-width:2;fill:none;}.d-pri{stroke:var(--primary,#9A3412);stroke-width:2.5;fill:none;}.d-amb{stroke:var(--amber,#D97706);stroke-width:2.2;fill:none;}.d-grn{stroke:var(--green,#15803D);stroke-width:2.2;fill:none;}.d-box{fill:var(--primary-soft,#FFF7ED);stroke:var(--primary,#9A3412);stroke-width:2;}.d-card{fill:var(--bg-page,#F8FAFC);stroke:var(--border-strong,#CBD5E1);stroke-width:1.6;}.d-txt{fill:var(--text-main,#1e293b);font:700 11.5px system-ui,-apple-system,sans-serif;}.d-sub{fill:var(--text-sec,#475569);font:600 10px system-ui,-apple-system,sans-serif;}.d-ptxt{fill:var(--primary,#9A3412);font:800 11.5px ui-monospace,monospace;}.d-fill{fill:var(--primary-soft,#FFF7ED);}</style><circle cx=\"115\" cy=\"58\" r=\"40\" class=\"d-card\"/><circle cx=\"115\" cy=\"58\" r=\"28\" fill=\"none\" stroke=\"var(--primary,#9A3412)\" stroke-dasharray=\"5 3\" stroke-width=\"2.5\"/><line x1=\"115\" y1=\"58\" x2=\"143\" y2=\"58\" class=\"d-pri\"/><text x=\"129\" y=\"51\" text-anchor=\"middle\" class=\"d-ptxt\">k</text><text x=\"270\" y=\"50\" text-anchor=\"middle\" class=\"d-txt\">Raio de giração</text><text x=\"270\" y=\"72\" text-anchor=\"middle\" class=\"d-ptxt\">I = M·k² ⇒ k = √(I/M)</text></svg>"
    }
  ],
  "banco": [
    {
      "id": "m7b1",
      "nivel": "basico",
      "q": "Qual a unidade de momento de inércia $I$ no SI?",
      "alternativas": [
        "$\\text{kg}\\cdot\\text{m}^2$",
        "$\\text{N}\\cdot\\text{m}$",
        "$\\text{kg}/\\text{m}^2$",
        "$\\text{kg}\\cdot\\text{m}$"
      ],
      "correta": 0,
      "gab": "$\\text{kg}\\cdot\\text{m}^2$",
      "res": "Massa $\\times$ distância ao quadrado."
    },
    {
      "id": "m7b2",
      "nivel": "basico",
      "q": "Fórmula de $I$ para uma partícula de massa $m$ à distância $r$ do eixo:",
      "alternativas": [
        "$I = m r^2$",
        "$\\frac{1}{2}mR^2$",
        "$mR$",
        "$\\frac{2}{5}mR^2$"
      ],
      "correta": 0,
      "gab": "$I = m r^2$",
      "res": "Cresce quadraticamente com $r$."
    },
    {
      "id": "m7b3",
      "nivel": "basico",
      "q": "Fórmula de $I$ de um disco maciço pelo centro:",
      "alternativas": [
        "$mR^2$",
        "$\\frac{1}{2}MR^2$",
        "$\\frac{1}{4}mR^2$",
        "$\\frac{2}{5}mR^2$"
      ],
      "correta": 1,
      "gab": "$\\frac{1}{2}MR^2$",
      "res": "Valor clássico."
    },
    {
      "id": "m7b4",
      "nivel": "basico",
      "q": "Fórmula de $I$ de um anel fino pelo centro:",
      "alternativas": [
        "$\\frac{2}{3}mR^2$",
        "$\\frac{1}{2}mR^2$",
        "$MR^2$",
        "$mR^2$"
      ],
      "correta": 2,
      "gab": "$MR^2$",
      "res": "Toda massa a raio $R$."
    },
    {
      "id": "m7b5",
      "nivel": "basico",
      "q": "Fórmula de $I$ de uma esfera maciça pelo centro:",
      "alternativas": [
        "$\\frac{2}{5}MR^2$",
        "$\\frac{1}{2}mL^2$",
        "$\\frac{1}{3}mL^2$",
        "$mL^2$"
      ],
      "correta": 0,
      "gab": "$\\frac{2}{5}MR^2$",
      "res": "0,4 MR²."
    },
    {
      "id": "m7b6",
      "nivel": "basico",
      "q": "Fórmula de $I$ de uma barra fina pelo centro:",
      "alternativas": [
        "$\\frac{2}{3}mL^2$",
        "$\\frac{1}{12}mL^2$",
        "$\\frac{1}{12}ML^2$",
        "$\\frac{1}{2}mL^2$"
      ],
      "correta": 2,
      "gab": "$\\frac{1}{12}ML^2$",
      "res": "Perpendicular à barra."
    },
    {
      "id": "m7b7",
      "nivel": "basico",
      "q": "Fórmula de $I$ de uma barra fina pela ponta:",
      "alternativas": [
        "$k = m/I$",
        "$\\frac{1}{3}ML^2$",
        "$k = I/m$",
        "$k = I\\cdot m$"
      ],
      "correta": 1,
      "gab": "$\\frac{1}{3}ML^2$",
      "res": "4× maior que pelo centro!"
    },
    {
      "id": "m7b8",
      "nivel": "basico",
      "q": "O que representa o raio de giração $k$?",
      "alternativas": [
        "Negativo",
        "Distância equivalente onde toda massa geraria o mesmo $I$",
        "Menor",
        "Igual"
      ],
      "correta": 1,
      "gab": "Distância equivalente onde toda massa geraria o mesmo $I$",
      "res": "$I = m k^2$."
    },
    {
      "id": "m7b9",
      "nivel": "basico",
      "q": "Dobrar a distância $r$ de uma partícula multiplica $I$ por quanto?",
      "alternativas": [
        "$4$",
        "$5\\,\\text{kg}\\cdot\\text{m}^2$",
        "$20\\,\\text{kg}\\cdot\\text{m}^2$",
        "$10\\,\\text{kg}\\cdot\\text{m}^2$"
      ],
      "correta": 0,
      "gab": "$4$",
      "res": "Dependência em $r^2$."
    },
    {
      "id": "m7b10",
      "nivel": "basico",
      "q": "O momento de inércia depende da velocidade angular $\\omega$?",
      "gab": "Não",
      "res": "É propriedade geométrica e de distribuição de massa."
    },
    {
      "id": "m7b11",
      "nivel": "basico",
      "q": "Entre disco e anel de mesma massa e raio, qual é mais difícil de acelerar angularmente?",
      "gab": "O anel",
      "res": "Possui maior $I$."
    },
    {
      "id": "m7i1",
      "nivel": "intermediario",
      "q": "Cilindro vazado ($R_1=0{,}2$, $R_2=0{,}4\\,\\text{m}$, $M=10\\,\\text{kg}$): ache $I$.",
      "gab": "$1{,}0\\,\\text{kg}\\cdot\\text{m}^2$",
      "res": "$I = \\frac{1}{2}M(R_1^2 + R_2^2) = 5(0{,}04+0{,}16)=1{,}0$."
    },
    {
      "id": "m7i2",
      "nivel": "intermediario",
      "q": "Qual o raio de giração de um disco maciço de raio $R$?",
      "gab": "$R/\\sqrt{2} \\approx 0{,}707 R$",
      "res": "$mk^2 = \\frac{1}{2}mR^2$."
    },
    {
      "id": "m7i3",
      "nivel": "intermediario",
      "q": "Qual o raio de giração de uma esfera maciça de raio $R$?",
      "gab": "$\\sqrt{2/5}\\,R \\approx 0{,}632 R$",
      "res": "$mk^2 = \\frac{2}{5}mR^2$."
    },
    {
      "id": "m7i4",
      "nivel": "intermediario",
      "q": "Uma barra de $3\\,\\text{kg}$ e $0{,}9\\,\\text{m}$ gira pela extremidade. Ache $I$.",
      "gab": "$0{,}81\\,\\text{kg}\\cdot\\text{m}^2$",
      "res": "$I = \\frac{1}{3}(3)(0{,}81) = 0{,}81\\,\\text{kg}\\cdot\\text{m}^2$."
    },
    {
      "id": "m7i5",
      "nivel": "intermediario",
      "q": "Três massas de $2\\,\\text{kg}$ nos pontos $x=1, 2, 3\\,\\text{m}$: ache $I$ em torno de $x=0$.",
      "gab": "$28\\,\\text{kg}\\cdot\\text{m}^2$",
      "res": "$2(1^2+2^2+3^2) = 2(14) = 28$."
    },
    {
      "id": "m7i6",
      "nivel": "intermediario",
      "q": "Placa retangular ($M=12\\,\\text{kg}$, $1\\,\\text{m}\\times 0{,}5\\,\\text{m}$): ache $I_{\\text{cm}}$ perpendicular à placa.",
      "gab": "$1{,}25\\,\\text{kg}\\cdot\\text{m}^2$",
      "res": "$\\frac{1}{12}(12)(1+0{,}25) = 1{,}25$."
    },
    {
      "id": "m7d1",
      "nivel": "desafiador",
      "q": "Uma barra não uniforme tem densidade linear $\\lambda(x)=kx$ ($0\\le x\\le L$). Ache $I$ em $x=0$ em função de $M$ e $L$.",
      "gab": "$\\frac{1}{2}ML^2$",
      "res": "$M=kL^2/2$; $I=\\int_0^L kx^3 dx = kL^4/4 = \\frac{1}{2}ML^2$."
    },
    {
      "id": "m7d2",
      "nivel": "desafiador",
      "q": "Qual a razão $I_{\\text{casca}}/I_{\\text{maciça}}$ para esferas de mesma massa e raio?",
      "gab": "$5/3 \\approx 1{,}67$",
      "res": "$(2/3) / (2/5) = 5/3$."
    },
    {
      "id": "m7d3",
      "nivel": "desafiador",
      "q": "Um disco de $4\\,\\text{kg}$ e $R=0{,}5\\,\\text{m}$ tem duas massas de $1\\,\\text{kg}$ na borda. Ache $I$ e $k$.",
      "gab": "$I=1{,}0\\,\\text{kg}\\cdot\\text{m}^2$; $k=0{,}408\\,\\text{m}$",
      "res": "$I = 0{,}5 + 2(1)(0{,}25) = 1{,}0$; $k = \\sqrt{1/6} = 0{,}408\\,\\text{m}$."
    },
    {
      "id": "m7d4",
      "nivel": "desafiador",
      "q": "No rolamento puro, qual fração da energia total é rotacional para um anel?",
      "gab": "$50\\%$",
      "res": "$K_{\\text{rot}}=K_{\\text{trans}}=\\frac{1}{2}Mv^2$."
    },
    {
      "id": "m7n1",
      "nivel": "basico",
      "q": "Um anel fino de $2\\,\\text{kg}$ e raio $0{,}5\\,\\text{m}$ tem qual $I_{\\text{cm}}$?",
      "alternativas": [
        "$1{,}0\\,\\text{kg}\\cdot\\text{m}^2$",
        "$0{,}5\\,\\text{kg}\\cdot\\text{m}^2$",
        "$0{,}25\\,\\text{kg}\\cdot\\text{m}^2$",
        "$0{,}2\\,\\text{kg}\\cdot\\text{m}^2$"
      ],
      "correta": 1,
      "gab": "$0{,}5\\,\\text{kg}\\cdot\\text{m}^2$",
      "res": "$I = MR^2 = 2(0{,}25) = 0{,}5\\,\\text{kg}\\cdot\\text{m}^2$."
    },
    {
      "id": "m7n2",
      "nivel": "basico",
      "q": "Um disco maciço de $4\\,\\text{kg}$ e raio $0{,}5\\,\\text{m}$ tem qual $I_{\\text{cm}}$?",
      "alternativas": [
        "$0{,}4\\,\\text{kg}\\cdot\\text{m}^2$",
        "$1{,}0\\,\\text{kg}\\cdot\\text{m}^2$",
        "$0{,}25\\,\\text{kg}\\cdot\\text{m}^2$",
        "$0{,}5\\,\\text{kg}\\cdot\\text{m}^2$"
      ],
      "correta": 3,
      "gab": "$0{,}5\\,\\text{kg}\\cdot\\text{m}^2$",
      "res": "$I = \\frac{1}{2}(4)(0{,}25) = 0{,}5\\,\\text{kg}\\cdot\\text{m}^2$."
    },
    {
      "id": "m7n3",
      "nivel": "basico",
      "q": "Uma esfera maciça de $5\\,\\text{kg}$ e raio $1\\,\\text{m}$ tem qual $I_{\\text{cm}}$?",
      "alternativas": [
        "$2\\,\\text{kg}\\cdot\\text{m}^2$",
        "$2{,}5\\,\\text{kg}\\cdot\\text{m}^2$",
        "$5\\,\\text{kg}\\cdot\\text{m}^2$",
        "$3{,}33\\,\\text{kg}\\cdot\\text{m}^2$"
      ],
      "correta": 0,
      "gab": "$2\\,\\text{kg}\\cdot\\text{m}^2$",
      "res": "$I = \\frac{2}{5}(5)(1^2) = 2\\,\\text{kg}\\cdot\\text{m}^2$."
    },
    {
      "id": "m7n4",
      "nivel": "basico",
      "q": "Uma barra delgada de $6\\,\\text{kg}$ e $2\\,\\text{m}$ gira pelo CM. Qual $I_{\\text{cm}}$?",
      "alternativas": [
        "$8\\,\\text{kg}\\cdot\\text{m}^2$",
        "$1\\,\\text{kg}\\cdot\\text{m}^2$",
        "$2\\,\\text{kg}\\cdot\\text{m}^2$",
        "$4\\,\\text{kg}\\cdot\\text{m}^2$"
      ],
      "correta": 2,
      "gab": "$2\\,\\text{kg}\\cdot\\text{m}^2$",
      "res": "$I = \\frac{1}{12}(6)(4) = 2\\,\\text{kg}\\cdot\\text{m}^2$."
    },
    {
      "id": "m7n5",
      "nivel": "basico",
      "q": "A mesma barra ($6\\,\\text{kg}$, $2\\,\\text{m}$) girando pela ponta tem qual $I$?",
      "alternativas": [
        "$2\\,\\text{kg}\\cdot\\text{m}^2$",
        "$8\\,\\text{kg}\\cdot\\text{m}^2$",
        "$4\\,\\text{kg}\\cdot\\text{m}^2$",
        "$12\\,\\text{kg}\\cdot\\text{m}^2$"
      ],
      "correta": 1,
      "gab": "$8\\,\\text{kg}\\cdot\\text{m}^2$",
      "res": "$I = \\frac{1}{3}(6)(4) = 8\\,\\text{kg}\\cdot\\text{m}^2$."
    },
    {
      "id": "m7n6",
      "nivel": "basico",
      "q": "Se $I = 18\\,\\text{kg}\\cdot\\text{m}^2$ e $M = 2\\,\\text{kg}$, qual o raio de giração $k$?",
      "alternativas": [
        "$36\\,\\text{m}$",
        "$6\\,\\text{m}$",
        "$9\\,\\text{m}$",
        "$3\\,\\text{m}$"
      ],
      "correta": 3,
      "gab": "$3\\,\\text{m}$",
      "res": "$k = \\sqrt{18/2} = \\sqrt{9} = 3\\,\\text{m}$."
    },
    {
      "id": "m7n7",
      "nivel": "basico",
      "q": "Entre um anel, disco e esfera maciça de mesmos $M$ e $R$, qual tem o **menor** $I$?",
      "alternativas": [
        "Anel ($MR^2$)",
        "Disco ($\\frac{1}{2}MR^2$)",
        "Todos têm o mesmo $I$",
        "Esfera maciça ($\\frac{2}{5}MR^2$)"
      ],
      "correta": 3,
      "gab": "Esfera maciça ($\\frac{2}{5}MR^2$)",
      "res": "$0{,}4 < 0{,}5 < 1{,}0$."
    },
    {
      "id": "m7n8",
      "nivel": "basico",
      "q": "Se o raio de um disco maciço dobra mantendo a massa $M$, seu momento de inércia:",
      "alternativas": [
        "Cai pela metade",
        "Quadruplica ($4\\times$)",
        "Não muda",
        "Dobra ($2\\times$)"
      ],
      "correta": 1,
      "gab": "Quadruplica ($4\\times$)",
      "res": "$I = \\frac{1}{2}MR^2 \\propto R^2$."
    },
    {
      "id": "m7n9",
      "nivel": "basico",
      "q": "Qual o momento de inércia de uma casca esférica fina pelo CM?",
      "alternativas": [
        "$\\frac{2}{3}MR^2$",
        "$\\frac{2}{5}MR^2$",
        "$MR^2$",
        "$\\frac{1}{2}MR^2$"
      ],
      "correta": 0,
      "gab": "$\\frac{2}{3}MR^2$",
      "res": "Fórmula clássica de casca esférica fina."
    },
    {
      "id": "m7n10",
      "nivel": "basico",
      "q": "Duas massas de $1\\,\\text{kg}$ a $2\\,\\text{m}$ cada do eixo têm qual $I$ total?",
      "alternativas": [
        "$8\\,\\text{kg}\\cdot\\text{m}^2$",
        "$4\\,\\text{kg}\\cdot\\text{m}^2$",
        "$16\\,\\text{kg}\\cdot\\text{m}^2$",
        "$2\\,\\text{kg}\\cdot\\text{m}^2$"
      ],
      "correta": 0,
      "gab": "$8\\,\\text{kg}\\cdot\\text{m}^2$",
      "res": "$I = 1(2^2) + 1(2^2) = 8\\,\\text{kg}\\cdot\\text{m}^2$."
    },
    {
      "id": "m7n11",
      "nivel": "basico",
      "q": "O raio de giração de um anel fino de raio $R$ vale:",
      "alternativas": [
        "$R$",
        "$2R$",
        "$0{,}5R$",
        "$0{,}707R$"
      ],
      "correta": 0,
      "gab": "$R$",
      "res": "$I=MR^2=Mk^2 \\implies k=R$."
    },
    {
      "id": "m7n12",
      "nivel": "basico",
      "q": "O raio de giração de um disco maciço de raio $R$ vale:",
      "alternativas": [
        "$R/\\sqrt{2} \\approx 0{,}707R$",
        "$R$",
        "$0{,}5R$",
        "$0{,}632R$"
      ],
      "correta": 0,
      "gab": "$R/\\sqrt{2} \\approx 0{,}707R$",
      "res": "$\\frac{1}{2}MR^2 = Mk^2 \\implies k = R/\\sqrt{2}$."
    },
    {
      "id": "m7n13",
      "nivel": "basico",
      "q": "Para reduzir $I$ de um volante mantendo a massa, devemos:",
      "alternativas": [
        "Trocar disco por anel",
        "Afastar massa para a borda",
        "Concentrar massa perto do eixo",
        "Aumentar o raio externo"
      ],
      "correta": 2,
      "gab": "Concentrar massa perto do eixo",
      "res": "Menor $r$ médio reduz $\\int r^2\\,dm$."
    },
    {
      "id": "m7n14",
      "nivel": "intermediario",
      "q": "Um cilindro oco ($M=8\\,\\text{kg}$, $R_1=0{,}3\\,\\text{m}$, $R_2=0{,}4\\,\\text{m}$) tem qual $I$ pelo eixo central?",
      "alternativas": [
        "$2{,}0\\,\\text{kg}\\cdot\\text{m}^2$",
        "$0{,}64\\,\\text{kg}\\cdot\\text{m}^2$",
        "$1{,}0\\,\\text{kg}\\cdot\\text{m}^2$",
        "$0{,}28\\,\\text{kg}\\cdot\\text{m}^2$"
      ],
      "correta": 2,
      "gab": "$1{,}0\\,\\text{kg}\\cdot\\text{m}^2$",
      "res": "$I = \\frac{1}{2}(8)(0{,}09 + 0{,}16) = 4(0{,}25) = 1{,}0\\,\\text{kg}\\cdot\\text{m}^2$."
    },
    {
      "id": "m7n15",
      "nivel": "intermediario",
      "q": "Três partículas: $1\\,\\text{kg}$ em $r=1\\,\\text{m}$, $2\\,\\text{kg}$ em $r=2\\,\\text{m}$ e $1\\,\\text{kg}$ em $r=3\\,\\text{m}$. Qual $I$?",
      "alternativas": [
        "$24\\,\\text{kg}\\cdot\\text{m}^2$",
        "$18\\,\\text{kg}\\cdot\\text{m}^2$",
        "$14\\,\\text{kg}\\cdot\\text{m}^2$",
        "$12\\,\\text{kg}\\cdot\\text{m}^2$"
      ],
      "correta": 1,
      "gab": "$18\\,\\text{kg}\\cdot\\text{m}^2$",
      "res": "$I = 1(1)+2(4)+1(9)=18\\,\\text{kg}\\cdot\\text{m}^2$."
    },
    {
      "id": "m7n16",
      "nivel": "intermediario",
      "q": "Numa rampa sem deslizamento, largados do repouso juntos, quem chega primeiro ao pé?",
      "alternativas": [
        "Disco maciço",
        "Anel fino",
        "Chegam juntos",
        "Esfera maciça"
      ],
      "correta": 3,
      "gab": "Esfera maciça",
      "res": "Menor fator $c = I/(MR^2)$ dá maior aceleração $a = g\\sin\\theta/(1+c)$."
    },
    {
      "id": "m7n17",
      "nivel": "intermediario",
      "q": "Um rotor de $10\\,\\text{kg}$ tem raio de giração $k = 0{,}6\\,\\text{m}$. Qual seu momento de inércia?",
      "alternativas": [
        "$6{,}0\\,\\text{kg}\\cdot\\text{m}^2$",
        "$7{,}2\\,\\text{kg}\\cdot\\text{m}^2$",
        "$1{,}8\\,\\text{kg}\\cdot\\text{m}^2$",
        "$3{,}6\\,\\text{kg}\\cdot\\text{m}^2$"
      ],
      "correta": 3,
      "gab": "$3{,}6\\,\\text{kg}\\cdot\\text{m}^2$",
      "res": "$I = Mk^2 = 10(0{,}36) = 3{,}6\\,\\text{kg}\\cdot\\text{m}^2$."
    },
    {
      "id": "m7n18",
      "nivel": "intermediario",
      "q": "Uma barra ($M=3\\,\\text{kg}$, $L=2\\,\\text{m}$) mais uma esfera puntiforme de $1\\,\\text{kg}$ na ponta oposta ao pivô (na extremidade da barra). Qual $I$?",
      "alternativas": [
        "$6\\,\\text{kg}\\cdot\\text{m}^2$",
        "$4\\,\\text{kg}\\cdot\\text{m}^2$",
        "$10\\,\\text{kg}\\cdot\\text{m}^2$",
        "$8\\,\\text{kg}\\cdot\\text{m}^2$"
      ],
      "correta": 3,
      "gab": "$8\\,\\text{kg}\\cdot\\text{m}^2$",
      "res": "$I = \\frac{1}{3}(3)(4) + 1(4) = 4 + 4 = 8\\,\\text{kg}\\cdot\\text{m}^2$."
    },
    {
      "id": "m7n19",
      "nivel": "intermediario",
      "q": "Qual a razão $I_{\\text{ponta}} / I_{\\text{cm}}$ para uma barra homogênea?",
      "alternativas": [
        "$4$",
        "$12$",
        "$3$",
        "$2$"
      ],
      "correta": 0,
      "gab": "$4$",
      "res": "$(1/3)/(1/12) = 4$."
    },
    {
      "id": "m7n20",
      "nivel": "intermediario",
      "q": "Uma placa retangular fina ($M=12\\,\\text{kg}$, lados $a=1\\,\\text{m}$, $b=2\\,\\text{m}$) gira em torno do eixo perpendicular ao centro. Qual $I$?",
      "alternativas": [
        "$5\\,\\text{kg}\\cdot\\text{m}^2$",
        "$6\\,\\text{kg}\\cdot\\text{m}^2$",
        "$10\\,\\text{kg}\\cdot\\text{m}^2$",
        "$4\\,\\text{kg}\\cdot\\text{m}^2$"
      ],
      "correta": 0,
      "gab": "$5\\,\\text{kg}\\cdot\\text{m}^2$",
      "res": "$I = \\frac{1}{12}M(a^2+b^2) = \\frac{12}{12}(1+4) = 5\\,\\text{kg}\\cdot\\text{m}^2$."
    },
    {
      "id": "m7n21",
      "nivel": "desafiador",
      "q": "Um disco homogêneo de densidade $\\rho$ e espessura fixa tem seu raio **dobrado**. Por qual fator seu momento de inércia $I$ é multiplicado?",
      "alternativas": [
        "$8\\times$",
        "$4\\times$",
        "$16\\times$",
        "$2\\times$"
      ],
      "correta": 2,
      "gab": "$16\\times$",
      "res": "$M \\propto R^2$ e $I = \\frac{1}{2}MR^2 \\propto R^4 \\implies 2^4 = 16\\times$."
    }
  ]
};
})();
