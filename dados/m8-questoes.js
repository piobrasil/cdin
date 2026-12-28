/* =========================================================================
   CDIN — Módulo M8 • Teorema dos Eixos Paralelos (Steiner)
   Fonte: LISTAS.pdf (Momento de Inércia) & Awano Cap. 5.1.3 & Aula #9
   ========================================================================= */
(function () {
  'use strict';

  window.M8_QUESTOES = {
  "professor": [
    {
      "id": "m8p1",
      "origem": "Aula #9 • Placa Excêntrica (M8EP1)",
      "enunciado": "Uma placa retangular metálica ($M=8\\,\\text{kg}$, $1{,}20\\,\\text{m}\\times 0{,}40\\,\\text{m}$) gira em torno de eixo paralelo ao centroidal, deslocado $d=0{,}50\\,\\text{m}$ do CM. Calcule $I_{\\text{cm}}$ e $I$.",
      "gab": "$I_{\\text{cm}}=1{,}067\\,\\text{kg}\\cdot\\text{m}^2$; $I=3{,}067\\,\\text{kg}\\cdot\\text{m}^2$",
      "res": "$I_{\\text{cm}}=\\frac{8(1{,}44+0{,}16)}{12}=1{,}067$. Steiner: $I = 1{,}067 + 8(0{,}25) = 3{,}067\\,\\text{kg}\\cdot\\text{m}^2$.",
      "diagrama": "<svg viewBox=\"0 0 380 120\" class=\"ex-svg-diag\" role=\"img\" aria-label=\"Disco com furo excêntrico\" style=\"width:100%;max-width:440px;height:auto;display:block;margin:0.45rem auto;\"><style>.d-line{stroke:var(--text-sec,#475569);stroke-width:1.8;fill:none;}.d-axis{stroke:var(--text-main,#1e293b);stroke-width:2;fill:none;}.d-pri{stroke:var(--primary,#9A3412);stroke-width:2.5;fill:none;}.d-amb{stroke:var(--amber,#D97706);stroke-width:2.2;fill:none;}.d-grn{stroke:var(--green,#15803D);stroke-width:2.2;fill:none;}.d-box{fill:var(--primary-soft,#FFF7ED);stroke:var(--primary,#9A3412);stroke-width:2;}.d-card{fill:var(--bg-page,#F8FAFC);stroke:var(--border-strong,#CBD5E1);stroke-width:1.6;}.d-txt{fill:var(--text-main,#1e293b);font:700 11.5px system-ui,-apple-system,sans-serif;}.d-sub{fill:var(--text-sec,#475569);font:600 10px system-ui,-apple-system,sans-serif;}.d-ptxt{fill:var(--primary,#9A3412);font:800 11.5px ui-monospace,monospace;}.d-fill{fill:var(--primary-soft,#FFF7ED);}</style><circle cx=\"110\" cy=\"60\" r=\"44\" class=\"d-box\"/><circle cx=\"132\" cy=\"60\" r=\"14\" fill=\"var(--bg-card,#FFFFFF)\" stroke=\"var(--amber,#D97706)\" stroke-width=\"2\"/><line x1=\"110\" y1=\"60\" x2=\"132\" y2=\"60\" class=\"d-amb\"/><text x=\"121\" y=\"53\" text-anchor=\"middle\" class=\"d-sub\">d</text><text x=\"275\" y=\"48\" text-anchor=\"middle\" class=\"d-txt\">Subtração por Steiner</text><text x=\"275\" y=\"72\" text-anchor=\"middle\" class=\"d-ptxt\">I_tot = I_cheio − I_furo,O</text></svg>"
    },
    {
      "id": "m8p2",
      "origem": "Situação Proposta (M8EP2)",
      "enunciado": "Uma barra BCA de $2{,}5\\,\\text{kg}$ e comprimento $L$ suporta dois discos de $5\\,\\text{kg}$ cada em suas extremidades. Explique como aplicar Steiner para achar $I_C$ ($11{,}15\\,\\text{kg}\\cdot\\text{m}^2$).",
      "gab": "$I_C = I_{\\text{barra,C}} + 2(I_{\\text{disco,cm}} + m_d d^2)$",
      "res": "Cada disco contribui com seu momento próprio $\\frac{1}{2}mr^2$ somado ao termo de translação $md^2$ até o pino C!"
    },
    {
      "id": "m8p3",
      "origem": "Disco pela Borda (M8EP3)",
      "enunciado": "Determine o momento de inércia de um disco homogêneo ($M$, $R$) em torno de um eixo perpendicular passando pela sua borda.",
      "gab": "$I = \\frac{3}{2}MR^2$",
      "res": "$I = \\frac{1}{2}MR^2 + MR^2 = \\frac{3}{2}MR^2$."
    },
    {
      "id": "m8p4",
      "origem": "Esfera Tangente (M8EP4)",
      "enunciado": "Ache $I$ de uma esfera maciça ($M=5\\,\\text{kg}$, $R=0{,}2\\,\\text{m}$) em torno de um eixo tangente à sua superfície.",
      "gab": "$I = \\frac{7}{5}MR^2 = 0{,}28\\,\\text{kg}\\cdot\\text{m}^2$",
      "res": "$I = \\frac{2}{5}MR^2 + MR^2 = \\frac{7}{5}(5)(0{,}04) = 0{,}28\\,\\text{kg}\\cdot\\text{m}^2$."
    },
    {
      "id": "m8p5",
      "origem": "Pêndulo Composto (M8EP5)",
      "enunciado": "Um pêndulo tem barra fina ($3\\,\\text{kg}, 1\\,\\text{m}$) articulada na ponta e disco ($5\\,\\text{kg}, R=0{,}2\\,\\text{m}$) soldado na outra extremidade. Ache $I$ no pivô.",
      "gab": "$I = 6{,}10\\,\\text{kg}\\cdot\\text{m}^2$",
      "res": "Barra: $\\frac{1}{3}(3)(1)=1{,}0$. Disco: $\\frac{1}{2}(5)(0{,}04) + 5(1^2) = 0{,}1+5{,}0=5{,}1$. Total: $6{,}10\\,\\text{kg}\\cdot\\text{m}^2$."
    }
  ],
  "aluno": [
    {
      "id": "m8a1",
      "origem": "Steiner Barra (M8EA1)",
      "enunciado": "Uma barra ($M=4\\,\\text{kg}, L=2\\,\\text{m}$) tem $I_{\\text{cm}}=1{,}33\\,\\text{kg}\\cdot\\text{m}^2$. Ache $I$ a $d=0{,}5\\,\\text{m}$ do centro.",
      "gab": "$2{,}33\\,\\text{kg}\\cdot\\text{m}^2$",
      "res": "$I = 1{,}33 + 4(0{,}25) = 2{,}33$."
    },
    {
      "id": "m8a2",
      "origem": "Anel pela Borda (M8EA2)",
      "enunciado": "Calcule $I$ de um anel fino ($M=2\\,\\text{kg}, R=0{,}5\\,\\text{m}$) em torno de um eixo perpendicular passando pela borda.",
      "gab": "$1{,}0\\,\\text{kg}\\cdot\\text{m}^2$",
      "res": "$I = MR^2 + MR^2 = 2MR^2 = 1{,}0$."
    },
    {
      "id": "m8a3",
      "origem": "Inverso de Steiner (M8EA3)",
      "enunciado": "Um corpo de $10\\,\\text{kg}$ tem $I=5{,}0\\,\\text{kg}\\cdot\\text{m}^2$ num eixo a $d=0{,}5\\,\\text{m}$ do CM. Ache $I_{\\text{cm}}$.",
      "gab": "$2{,}5\\,\\text{kg}\\cdot\\text{m}^2$",
      "res": "$I_{\\text{cm}} = I - Md^2 = 5{,}0 - 10(0{,}25) = 2{,}5$."
    },
    {
      "id": "m8a4",
      "origem": "Conceitual (M8EA4)",
      "enunciado": "É possível usar $I_2 = I_1 + Md^2$ entre dois eixos paralelos que NÃO passam pelo CM?",
      "gab": "Não!",
      "res": "Um dos eixos deve obrigatoriamente passar pelo centro de massa."
    },
    {
      "id": "m8a5",
      "nivel": "basico",
      "origem": "Mínimo (M8EA5)",
      "enunciado": "Entre todos os eixos paralelos a uma direção, onde $I$ é mínimo?",
      "gab": "No centro de massa (CM)",
      "res": "Pois $Md^2 \\ge 0$ sempre."
    }
  ],
  "situacoesProblema": [
    {
      "id": "m8sp1",
      "tag": "SP1 • Módulo de Inspeção (Aula #9)",
      "titulo": "Impacto da Excentricidade em Placa Rotativa",
      "bloom": "Análise & Projeto",
      "texto": "Na placa ($1{,}20\\times 0{,}40\\,\\text{m}$, $M=8\\,\\text{kg}$), deslocar o eixo em $0{,}50\\,\\text{m}$ aumentou $I$ de $1{,}067$ para $3{,}067\\,\\text{kg}\\cdot\\text{m}^2$ ($+188\\%$). Calcule o novo torque exigido para $\\alpha=2\\,\\text{rad/s}^2$ e discuta os esforços no mancal.",
      "parecer": "No CM: $\\tau = 2{,}13\\,\\text{N}\\cdot\\text{m}$. Excêntrico: $\\tau = \\mathbf{6{,}13\\,\\text{N}\\cdot\\text{m}}$ (quase $3\\times$ maior!), além de gerar força centrífuga desbalanceada $F = M\\omega^2 d$ sobre o eixo e vibração mecânica.",
      "diagrama": "<svg viewBox=\"0 0 400 130\" class=\"ex-svg-diag\" role=\"img\" aria-label=\"Teorema de Steiner — eixos paralelos\" style=\"width:100%;max-width:440px;height:auto;display:block;margin:0.45rem auto;\"><style>.d-line{stroke:var(--text-sec,#475569);stroke-width:1.8;fill:none;}.d-axis{stroke:var(--text-main,#1e293b);stroke-width:2;fill:none;}.d-pri{stroke:var(--primary,#9A3412);stroke-width:2.5;fill:none;}.d-amb{stroke:var(--amber,#D97706);stroke-width:2.2;fill:none;}.d-grn{stroke:var(--green,#15803D);stroke-width:2.2;fill:none;}.d-box{fill:var(--primary-soft,#FFF7ED);stroke:var(--primary,#9A3412);stroke-width:2;}.d-card{fill:var(--bg-page,#F8FAFC);stroke:var(--border-strong,#CBD5E1);stroke-width:1.6;}.d-txt{fill:var(--text-main,#1e293b);font:700 11.5px system-ui,-apple-system,sans-serif;}.d-sub{fill:var(--text-sec,#475569);font:600 10px system-ui,-apple-system,sans-serif;}.d-ptxt{fill:var(--primary,#9A3412);font:800 11.5px ui-monospace,monospace;}.d-fill{fill:var(--primary-soft,#FFF7ED);}</style><rect x=\"95\" y=\"42\" width=\"160\" height=\"46\" rx=\"18\" class=\"d-card\"/><line x1=\"175\" y1=\"16\" x2=\"175\" y2=\"112\" stroke=\"var(--text-main,#1e293b)\" stroke-dasharray=\"4 3\" stroke-width=\"2\"/><circle cx=\"175\" cy=\"65\" r=\"4.5\" fill=\"var(--text-main,#1e293b)\"/><text x=\"175\" y=\"12\" text-anchor=\"middle\" class=\"d-sub\">CM</text><line x1=\"230\" y1=\"16\" x2=\"230\" y2=\"112\" class=\"d-pri\"/><text x=\"230\" y=\"12\" text-anchor=\"middle\" class=\"d-ptxt\">Eixo O</text><line x1=\"175\" y1=\"65\" x2=\"230\" y2=\"65\" class=\"d-amb\"/><text x=\"202\" y=\"58\" text-anchor=\"middle\" class=\"d-txt\">d</text><text x=\"330\" y=\"60\" text-anchor=\"middle\" class=\"d-ptxt\">I = I_cm + Md²</text><text x=\"330\" y=\"80\" text-anchor=\"middle\" class=\"d-sub\">Parábola mínima em d=0</text></svg>"
    },
    {
      "id": "m8sp2",
      "tag": "SP2 • Corpo com Furo Excêntrico",
      "titulo": "Remoção de Massa e Redução de Inércia",
      "bloom": "Síntese & Modelagem",
      "texto": "Um disco cheio de $R=0{,}4\\,\\text{m}$ e massa superficial $\\sigma=10\\,\\text{kg/m}^2$ recebe um furo circular de raio $r=0{,}1\\,\\text{m}$ centrado a $d=0{,}2\\,\\text{m}$ do centro. Use Steiner + superposição para achar $I$ no centro do disco grande.",
      "parecer": "Disco cheio: $M_1=5{,}03\\,\\text{kg}$, $I_1=0{,}402$. Furo: $M_2=0{,}314\\,\\text{kg}$, $I_{2,\\text{centro}} = \\frac{1}{2}M_2 r^2 + M_2 d^2 = 0{,}00157 + 0{,}01257 = 0{,}0141$. Assim $I_{\\text{liq}} = I_1 - I_2 \\approx \\mathbf{0{,}388\\,\\text{kg}\\cdot\\text{m}^2}$.",
      "diagrama": "<svg viewBox=\"0 0 380 120\" class=\"ex-svg-diag\" role=\"img\" aria-label=\"Linearização I em função de d²\" style=\"width:100%;max-width:440px;height:auto;display:block;margin:0.45rem auto;\"><style>.d-line{stroke:var(--text-sec,#475569);stroke-width:1.8;fill:none;}.d-axis{stroke:var(--text-main,#1e293b);stroke-width:2;fill:none;}.d-pri{stroke:var(--primary,#9A3412);stroke-width:2.5;fill:none;}.d-amb{stroke:var(--amber,#D97706);stroke-width:2.2;fill:none;}.d-grn{stroke:var(--green,#15803D);stroke-width:2.2;fill:none;}.d-box{fill:var(--primary-soft,#FFF7ED);stroke:var(--primary,#9A3412);stroke-width:2;}.d-card{fill:var(--bg-page,#F8FAFC);stroke:var(--border-strong,#CBD5E1);stroke-width:1.6;}.d-txt{fill:var(--text-main,#1e293b);font:700 11.5px system-ui,-apple-system,sans-serif;}.d-sub{fill:var(--text-sec,#475569);font:600 10px system-ui,-apple-system,sans-serif;}.d-ptxt{fill:var(--primary,#9A3412);font:800 11.5px ui-monospace,monospace;}.d-fill{fill:var(--primary-soft,#FFF7ED);}</style><line x1=\"42\" y1=\"95\" x2=\"345\" y2=\"95\" class=\"d-axis\"/><line x1=\"42\" y1=\"95\" x2=\"42\" y2=\"18\" class=\"d-axis\"/><line x1=\"42\" y1=\"74\" x2=\"320\" y2=\"26\" class=\"d-pri\"/><circle cx=\"42\" cy=\"74\" r=\"4\" fill=\"var(--amber,#D97706)\"/><text x=\"88\" y=\"84\" class=\"d-sub\">intercepto = I_cm</text><text x=\"220\" y=\"40\" class=\"d-ptxt\">inclinação = M</text><text x=\"348\" y=\"99\" class=\"d-txt\">d²</text><text x=\"24\" y=\"24\" class=\"d-txt\">I</text></svg>"
    }
  ],
  "banco": [
    {
      "id": "m8b1",
      "nivel": "basico",
      "q": "Escreva a fórmula do Teorema dos Eixos Paralelos (Steiner).",
      "alternativas": [
        "$I = Md^2$",
        "$I = I_{\\text{cm}} + Md$",
        "$I = I_{\\text{cm}} + Md^2$",
        "$I = I_{\\text{cm}} - Md^2$"
      ],
      "correta": 2,
      "gab": "$I = I_{\\text{cm}} + Md^2$",
      "res": "Relaciona eixo no CM com eixo paralelo a distância $d$."
    },
    {
      "id": "m8b2",
      "nivel": "basico",
      "q": "O que representa a variável $d$ em Steiner?",
      "gab": "Distância perpendicular entre os dois eixos",
      "res": "Nunca a distância diagonal."
    },
    {
      "id": "m8b3",
      "nivel": "basico",
      "q": "Steiner serve para eixos perpendiculares entre si?",
      "alternativas": [
        "Apenas para cilindros",
        "Apenas para barras",
        "Sim, sempre",
        "Não (apenas paralelos)"
      ],
      "correta": 3,
      "gab": "Não (apenas paralelos)",
      "res": "Por isso chama-se Teorema dos Eixos Paralelos."
    },
    {
      "id": "m8b4",
      "nivel": "basico",
      "q": "Quando $d = 0$, quanto vale $I$?",
      "alternativas": [
        "$2I_{\\text{cm}}$",
        "$0$",
        "$I_{\\text{cm}}$",
        "$Md^2$"
      ],
      "correta": 2,
      "gab": "$I_{\\text{cm}}$",
      "res": "Valor mínimo possível."
    },
    {
      "id": "m8b5",
      "nivel": "basico",
      "q": "Aumentando $d$, $I$ sempre aumenta ou pode diminuir?",
      "alternativas": [
        "Fica constante",
        "Sempre diminui",
        "Alterna entre subir e descer",
        "Sempre aumenta"
      ],
      "correta": 3,
      "gab": "Sempre aumenta",
      "res": "$Md^2$ é sempre positivo."
    },
    {
      "id": "m8b6",
      "nivel": "basico",
      "q": "Barra ($M, L$): usando Steiner, quanto vale $I$ numa ponta?",
      "alternativas": [
        "$\\frac{1}{3}ML^2$",
        "$\\frac{1}{2}ML^2$",
        "$ML^2$",
        "$\\frac{1}{12}ML^2$"
      ],
      "correta": 0,
      "gab": "$\\frac{1}{3}ML^2$",
      "res": "$\\frac{1}{12} + \\frac{1}{4} = \\frac{1}{3}$."
    },
    {
      "id": "m8b7",
      "nivel": "basico",
      "q": "Disco ($M, R$): usando Steiner, quanto vale $I$ na borda?",
      "alternativas": [
        "$\\frac{1}{2}MR^2$",
        "$\\frac{3}{2}MR^2$",
        "$MR^2$",
        "$2MR^2$"
      ],
      "correta": 1,
      "gab": "$\\frac{3}{2}MR^2$",
      "res": "$\\frac{1}{2} + 1 = \\frac{3}{2}$."
    },
    {
      "id": "m8b8",
      "nivel": "basico",
      "q": "Esfera maciça ($M, R$): $I$ num eixo tangente vale:",
      "alternativas": [
        "$MR^2$",
        "$\\frac{3}{5}MR^2$",
        "$\\frac{7}{5}MR^2$",
        "$\\frac{2}{5}MR^2$"
      ],
      "correta": 2,
      "gab": "$\\frac{7}{5}MR^2$",
      "res": "$\\frac{2}{5} + 1 = \\frac{7}{5}$."
    },
    {
      "id": "m8b9",
      "nivel": "basico",
      "q": "Anel fino ($M, R$): $I$ num eixo perpendicular na borda vale:",
      "alternativas": [
        "$\\frac{3}{2}MR^2$",
        "$MR^2$",
        "$2MR^2$",
        "$\\frac{1}{2}MR^2$"
      ],
      "correta": 2,
      "gab": "$2MR^2$",
      "res": "$1 + 1 = 2$."
    },
    {
      "id": "m8b10",
      "nivel": "basico",
      "q": "Para furos em corpos compostos, o termo $I_{\\text{furo}}$ é somado ou subtraído?",
      "alternativas": [
        "Subtraído",
        "Multiplicado",
        "Somado",
        "Ignorado sempre"
      ],
      "correta": 0,
      "gab": "Subtraído",
      "res": "Princípio da superposição."
    },
    {
      "id": "m8b11",
      "nivel": "basico",
      "q": "Qual a unidade do termo $Md^2$?",
      "gab": "$\\text{kg}\\cdot\\text{m}^2$",
      "res": "Mesma unidade de $I_{\\text{cm}}$."
    },
    {
      "id": "m8i1",
      "nivel": "intermediario",
      "q": "Disco de $6\\,\\text{kg}$ e $R=0{,}3\\,\\text{m}$ gira em eixo a $0{,}2\\,\\text{m}$ do centro. Ache $I$.",
      "gab": "$0{,}51\\,\\text{kg}\\cdot\\text{m}^2$",
      "res": "$0{,}27 + 6(0{,}04) = 0{,}51$."
    },
    {
      "id": "m8i2",
      "nivel": "intermediario",
      "q": "Barra ($2\\,\\text{kg}, 1{,}2\\,\\text{m}$) gira em eixo a $0{,}3\\,\\text{m}$ do CM. Ache $I$.",
      "gab": "$0{,}42\\,\\text{kg}\\cdot\\text{m}^2$",
      "res": "$0{,}24 + 2(0{,}09) = 0{,}42$."
    },
    {
      "id": "m8i3",
      "nivel": "intermediario",
      "q": "Se $I$ na borda de um cilindro é $12\\,\\text{kg}\\cdot\\text{m}^2$, qual é $I_{\\text{cm}}$?",
      "gab": "$4\\,\\text{kg}\\cdot\\text{m}^2$",
      "res": "$I_{\\text{borda}} = 3 I_{\\text{cm}}$."
    },
    {
      "id": "m8i4",
      "nivel": "intermediario",
      "q": "Qual distância $d$ faz $I$ de um disco dobrar em relação a $I_{\\text{cm}}$?",
      "gab": "$d = R/\\sqrt{2}$",
      "res": "$Md^2 = \\frac{1}{2}MR^2 \\implies d = R/\\sqrt{2}$."
    },
    {
      "id": "m8i5",
      "nivel": "intermediario",
      "q": "Se $I_A = 10$ ($d_A=1\\,\\text{m}$ do CM) e $M=4\\,\\text{kg}$, qual $I_B$ ($d_B=2\\,\\text{m}$ do CM)?",
      "gab": "$22\\,\\text{kg}\\cdot\\text{m}^2$",
      "res": "$I_{\\text{cm}}=10-4=6$; $I_B = 6 + 4(4) = 22$."
    },
    {
      "id": "m8i6",
      "nivel": "intermediario",
      "q": "Placa quadrada ($M, a$) gira por um canto perpendicular à placa. Ache $I$.",
      "gab": "$\\frac{2}{3}Ma^2$",
      "res": "$I_{\\text{cm}}=\\frac{1}{6}Ma^2$, $d^2=\\frac{a^2}{2} \\implies \\frac{1}{6}+\\frac{1}{2}=\\frac{2}{3}$."
    },
    {
      "id": "m8d1",
      "nivel": "desafiador",
      "q": "Demonstre por que $\\int r\\,dm = 0$ na dedução do Teorema de Steiner.",
      "gab": "Por definição do Centro de Massa",
      "res": "O eixo inicial passa no CM, logo o primeiro momento de massa se anula."
    },
    {
      "id": "m8d2",
      "nivel": "desafiador",
      "q": "Pêndulo físico: barra ($L=1\\,\\text{m}$) suspensa a distância $d$ do CM. Para qual $d$ o período é mínimo?",
      "gab": "$d = L/\\sqrt{12} \\approx 0{,}289\\,\\text{m}$",
      "res": "Minimiza $I/(Md) = k_{\\text{cm}}^2/d + d \\implies d = k_{\\text{cm}}$."
    },
    {
      "id": "m8d3",
      "nivel": "desafiador",
      "q": "Disco ($M=5\\,\\text{kg}, R=0{,}4\\,\\text{m}$) com furo ($r=0{,}1\\,\\text{m}$) no próprio centro: ache $I$ sem confundir as massas.",
      "gab": "$0{,}425\\,\\text{kg}\\cdot\\text{m}^2$ (se $\\sigma$ fixo, use proporção)",
      "res": "Com $M$ do disco inteiro: $I = \\frac{1}{2}M_{\\text{liq}}(R^2+r^2)$."
    },
    {
      "id": "m8d4",
      "nivel": "desafiador",
      "q": "Um cilindro rola sobre uma mesa horizontal. Em relação ao ponto instantâneo de contato no chão, qual seu $I$?",
      "gab": "$\\frac{3}{2}MR^2$",
      "res": "Por Steiner, é igual ao eixo na borda."
    },
    {
      "id": "m8n1",
      "nivel": "basico",
      "q": "No Teorema de Steiner $I = I_{\\text{cm}} + Md^2$, um dos eixos DEVE passar:",
      "alternativas": [
        "Por qualquer vértice",
        "Exatamente pelo centro de massa (CM)",
        "Pelo centro geométrico mesmo sem ser homogêneo",
        "Pela borda externa"
      ],
      "correta": 1,
      "gab": "Exatamente pelo centro de massa (CM)",
      "res": "Essa é a condição obrigatória de Steiner."
    },
    {
      "id": "m8n2",
      "nivel": "basico",
      "q": "Se $I_{\\text{cm}} = 2\\,\\text{kg}\\cdot\\text{m}^2$, $M=3\\,\\text{kg}$ e $d=1\\,\\text{m}$, quanto vale $I$?",
      "alternativas": [
        "$1\\,\\text{kg}\\cdot\\text{m}^2$",
        "$11\\,\\text{kg}\\cdot\\text{m}^2$",
        "$8\\,\\text{kg}\\cdot\\text{m}^2$",
        "$5\\,\\text{kg}\\cdot\\text{m}^2$"
      ],
      "correta": 3,
      "gab": "$5\\,\\text{kg}\\cdot\\text{m}^2$",
      "res": "$I = 2 + 3(1^2) = 5\\,\\text{kg}\\cdot\\text{m}^2$."
    },
    {
      "id": "m8n3",
      "nivel": "basico",
      "q": "No gráfico $I(d)$, o ponto de mínimo ocorre em:",
      "alternativas": [
        "$d = L/2$",
        "$d = 0$ ($I = I_{\\text{cm}}$)",
        "$d \\to \\infty$",
        "$d = R$"
      ],
      "correta": 1,
      "gab": "$d = 0$ ($I = I_{\\text{cm}}$)",
      "res": "Vértice da parábola $I_{\\text{cm}} + Md^2$."
    },
    {
      "id": "m8n4",
      "nivel": "basico",
      "q": "No gráfico linearizado $I \\times d^2$, a inclinação da reta representa:",
      "alternativas": [
        "$I_{\\text{cm}}$",
        "A distância $d$",
        "A massa total $M$",
        "O raio $R$"
      ],
      "correta": 2,
      "gab": "A massa total $M$",
      "res": "Comparando $I = Md^2 + I_{\\text{cm}}$ com $y = ax + b$."
    },
    {
      "id": "m8n5",
      "nivel": "basico",
      "q": "No mesmo gráfico $I \\times d^2$, o intercepto no eixo vertical ($d^2=0$) é:",
      "alternativas": [
        "$I_{\\text{cm}}$",
        "$0$",
        "$MR^2$",
        "$M$"
      ],
      "correta": 0,
      "gab": "$I_{\\text{cm}}$",
      "res": "Termo independente da reta."
    },
    {
      "id": "m8n6",
      "nivel": "basico",
      "q": "Se $d$ dobra no termo de Steiner $Md^2$, essa parcela:",
      "alternativas": [
        "Não muda",
        "Triplica",
        "Quadruplica ($4\\times$)",
        "Dobra ($2\\times$)"
      ],
      "correta": 2,
      "gab": "Quadruplica ($4\\times$)",
      "res": "Dependência quadrática em $d$."
    },
    {
      "id": "m8n7",
      "nivel": "basico",
      "q": "Disco ($M=4\\,\\text{kg}$, $R=0{,}5\\,\\text{m}$) gira em eixo na borda perpendicular ao plano. Qual $I$?",
      "alternativas": [
        "$0{,}5\\,\\text{kg}\\cdot\\text{m}^2$",
        "$1{,}5\\,\\text{kg}\\cdot\\text{m}^2$",
        "$1{,}0\\,\\text{kg}\\cdot\\text{m}^2$",
        "$2{,}0\\,\\text{kg}\\cdot\\text{m}^2$"
      ],
      "correta": 1,
      "gab": "$1{,}5\\,\\text{kg}\\cdot\\text{m}^2$",
      "res": "$I = \\frac{3}{2}MR^2 = 1{,}5(4)(0{,}25) = 1{,}5\\,\\text{kg}\\cdot\\text{m}^2$."
    },
    {
      "id": "m8n8",
      "nivel": "basico",
      "q": "Esfera maciça ($M=5\\,\\text{kg}$, $R=1\\,\\text{m}$) gira em eixo tangente. Qual $I$?",
      "alternativas": [
        "$2{,}5\\,\\text{kg}\\cdot\\text{m}^2$",
        "$7\\,\\text{kg}\\cdot\\text{m}^2$",
        "$5\\,\\text{kg}\\cdot\\text{m}^2$",
        "$2\\,\\text{kg}\\cdot\\text{m}^2$"
      ],
      "correta": 1,
      "gab": "$7\\,\\text{kg}\\cdot\\text{m}^2$",
      "res": "$I = \\frac{7}{5}MR^2 = 7\\,\\text{kg}\\cdot\\text{m}^2$."
    },
    {
      "id": "m8n9",
      "nivel": "basico",
      "q": "Qual é a expressão de $I$ para uma casca esférica fina em eixo tangente?",
      "alternativas": [
        "$\\frac{5}{3}MR^2$",
        "$2MR^2$",
        "$\\frac{2}{3}MR^2$",
        "$\\frac{7}{5}MR^2$"
      ],
      "correta": 0,
      "gab": "$\\frac{5}{3}MR^2$",
      "res": "$\\frac{2}{3}MR^2 + MR^2 = \\frac{5}{3}MR^2$."
    },
    {
      "id": "m8n10",
      "nivel": "basico",
      "q": "Um anel fino ($M=3\\,\\text{kg}$, $R=1\\,\\text{m}$) gira em eixo perpendicular pela borda. Qual $I$?",
      "alternativas": [
        "$6\\,\\text{kg}\\cdot\\text{m}^2$",
        "$3\\,\\text{kg}\\cdot\\text{m}^2$",
        "$1{,}5\\,\\text{kg}\\cdot\\text{m}^2$",
        "$4{,}5\\,\\text{kg}\\cdot\\text{m}^2$"
      ],
      "correta": 0,
      "gab": "$6\\,\\text{kg}\\cdot\\text{m}^2$",
      "res": "$I = 2MR^2 = 2(3)(1) = 6\\,\\text{kg}\\cdot\\text{m}^2$."
    },
    {
      "id": "m8n11",
      "nivel": "basico",
      "q": "Para um corpo composto de duas peças A e B em torno do mesmo eixo $O$, temos:",
      "alternativas": [
        "$I_O = (I_A + I_B)/2$",
        "$I_O = I_{A,O} + I_{B,O}$",
        "$I_O = I_A \\cdot I_B$",
        "$I_O = I_{A,\\text{cm}} + I_{B,\\text{cm}}$"
      ],
      "correta": 1,
      "gab": "$I_O = I_{A,O} + I_{B,O}$",
      "res": "Soma-se sempre referindo ao mesmo eixo $O$."
    },
    {
      "id": "m8n12",
      "nivel": "basico",
      "q": "Se $I_{\\text{cm}} = 1{,}0\\,\\text{kg}\\cdot\\text{m}^2$ e $I_O = 5{,}0\\,\\text{kg}\\cdot\\text{m}^2$ para $M = 4\\,\\text{kg}$, qual $d$?",
      "alternativas": [
        "$0{,}5\\,\\text{m}$",
        "$4{,}0\\,\\text{m}$",
        "$1{,}0\\,\\text{m}$",
        "$2{,}0\\,\\text{m}$"
      ],
      "correta": 2,
      "gab": "$1{,}0\\,\\text{m}$",
      "res": "$d^2 = (5-1)/4 = 1 \\implies d = 1{,}0\\,\\text{m}$."
    },
    {
      "id": "m8n13",
      "nivel": "basico",
      "q": "A barra de $12\\,\\text{kg}$ e $L=1\\,\\text{m}$ gira em eixo a $0{,}5\\,\\text{m}$ do CM (na ponta). Qual $I$?",
      "alternativas": [
        "$3\\,\\text{kg}\\cdot\\text{m}^2$",
        "$1\\,\\text{kg}\\cdot\\text{m}^2$",
        "$6\\,\\text{kg}\\cdot\\text{m}^2$",
        "$4\\,\\text{kg}\\cdot\\text{m}^2$"
      ],
      "correta": 3,
      "gab": "$4\\,\\text{kg}\\cdot\\text{m}^2$",
      "res": "$I = \\frac{1}{12}(12)(1) + 12(0{,}25) = 1 + 3 = 4\\,\\text{kg}\\cdot\\text{m}^2$."
    },
    {
      "id": "m8n14",
      "nivel": "intermediario",
      "q": "Uma barra ($M=6\\,\\text{kg}$, $L=2\\,\\text{m}$) gira em eixo a $0{,}5\\,\\text{m}$ do CM. Qual $I$?",
      "alternativas": [
        "$2{,}0\\,\\text{kg}\\cdot\\text{m}^2$",
        "$5{,}0\\,\\text{kg}\\cdot\\text{m}^2$",
        "$3{,}5\\,\\text{kg}\\cdot\\text{m}^2$",
        "$8{,}0\\,\\text{kg}\\cdot\\text{m}^2$"
      ],
      "correta": 2,
      "gab": "$3{,}5\\,\\text{kg}\\cdot\\text{m}^2$",
      "res": "$I_{\\text{cm}} = \\frac{1}{12}(6)(4) = 2$; $I = 2 + 6(0{,}25) = 3{,}5\\,\\text{kg}\\cdot\\text{m}^2$."
    },
    {
      "id": "m8n15",
      "nivel": "intermediario",
      "q": "Para transladar de um eixo A ($d_A=0{,}4\\,\\text{m}$ do CM) para um eixo B ($d_B=0{,}2\\,\\text{m}$ do CM), fazemos:",
      "alternativas": [
        "$I_B = I_A + M(d_A-d_B)^2$",
        "$I_B = I_A - Md_A^2 + Md_B^2$",
        "$I_B = I_A - M(d_A-d_B)^2$",
        "$I_B = I_A + Md_B^2$"
      ],
      "correta": 1,
      "gab": "$I_B = I_A - Md_A^2 + Md_B^2$",
      "res": "Deve-se sempre retornar ao CM primeiro."
    },
    {
      "id": "m8n16",
      "nivel": "intermediario",
      "q": "Em um disco de raio $R=1\\,\\text{m}$, um furo circular excêntrico equivale à retirada de um disco de massa $m_f = 0{,}5\\,\\text{kg}$, raio $r_f = 0{,}5\\,\\text{m}$ e centro a $d=0{,}5\\,\\text{m}$ do eixo $O$. Qual o termo $I_{\\text{furo},O}$ a subtrair?",
      "alternativas": [
        "$0{,}0625\\,\\text{kg}\\cdot\\text{m}^2$",
        "$0{,}25\\,\\text{kg}\\cdot\\text{m}^2$",
        "$0{,}1875\\,\\text{kg}\\cdot\\text{m}^2$",
        "$0{,}125\\,\\text{kg}\\cdot\\text{m}^2$"
      ],
      "correta": 2,
      "gab": "$0{,}1875\\,\\text{kg}\\cdot\\text{m}^2$",
      "res": "$I_f = \\frac{1}{2}(0{,}5)(0{,}25) + 0{,}5(0{,}25) = 0{,}0625 + 0{,}125 = 0{,}1875$."
    },
    {
      "id": "m8n17",
      "nivel": "intermediario",
      "q": "Um eixo paralelo desloca o centro de um cilindro maciço ($M=10\\,\\text{kg}$, $R=0{,}2\\,\\text{m}$) em $d=0{,}3\\,\\text{m}$. Qual $I$?",
      "alternativas": [
        "$1{,}1\\,\\text{kg}\\cdot\\text{m}^2$",
        "$0{,}9\\,\\text{kg}\\cdot\\text{m}^2$",
        "$2{,}0\\,\\text{kg}\\cdot\\text{m}^2$",
        "$0{,}2\\,\\text{kg}\\cdot\\text{m}^2$"
      ],
      "correta": 0,
      "gab": "$1{,}1\\,\\text{kg}\\cdot\\text{m}^2$",
      "res": "$I = \\frac{1}{2}(10)(0{,}04) + 10(0{,}09) = 0{,}2 + 0{,}9 = 1{,}1\\,\\text{kg}\\cdot\\text{m}^2$."
    },
    {
      "id": "m8n18",
      "nivel": "intermediario",
      "q": "A partir de um ajuste MMQ $I(d^2) = 5{,}2\\,d^2 + 0{,}84$, qual a massa e $I_{\\text{cm}}$?",
      "alternativas": [
        "$M = 5{,}2\\,\\text{kg}$ e $I_{\\text{cm}} = 0{,}84\\,\\text{kg}\\cdot\\text{m}^2$",
        "$M = 0{,}84\\,\\text{kg}$ e $I_{\\text{cm}} = 5{,}2$",
        "$M = 10{,}4\\,\\text{kg}$ e $I_{\\text{cm}} = 0{,}84$",
        "$M = 2{,}6\\,\\text{kg}$ e $I_{\\text{cm}} = 0{,}42$"
      ],
      "correta": 0,
      "gab": "$M = 5{,}2\\,\\text{kg}$ e $I_{\\text{cm}} = 0{,}84\\,\\text{kg}\\cdot\\text{m}^2$",
      "res": "Coeficiente angular $= M$ e linear $= I_{\\text{cm}}$."
    },
    {
      "id": "m8n19",
      "nivel": "intermediario",
      "q": "Em um pêndulo composto formado por barra ($M=2\\,\\text{kg}$, $L=1\\,\\text{m}$) pivotada na ponta mais disco ($m=1\\,\\text{kg}$, $R=0{,}2\\,\\text{m}$) centrado na outra ponta, qual $I_O$?",
      "alternativas": [
        "$2{,}02\\,\\text{kg}\\cdot\\text{m}^2$",
        "$1{,}00\\,\\text{kg}\\cdot\\text{m}^2$",
        "$1{,}69\\,\\text{kg}\\cdot\\text{m}^2$",
        "$0{,}67\\,\\text{kg}\\cdot\\text{m}^2$"
      ],
      "correta": 2,
      "gab": "$1{,}69\\,\\text{kg}\\cdot\\text{m}^2$",
      "res": "$I = \\frac{1}{3}(2)(1) + [\\frac{1}{2}(1)(0{,}04) + 1(1)] = 0{,}667 + 1{,}02 = 1{,}687\\,\\text{kg}\\cdot\\text{m}^2$."
    },
    {
      "id": "m8n20",
      "nivel": "intermediario",
      "q": "Um disco de raio $R$ gira em eixo paralelo a uma distância $d = R$. Qual a razão $I_O / I_{\\text{cm}}$?",
      "alternativas": [
        "$4$",
        "$3$",
        "$2$",
        "$1{,}5$"
      ],
      "correta": 1,
      "gab": "$3$",
      "res": "$(\\frac{3}{2}MR^2)/(\\frac{1}{2}MR^2) = 3$."
    },
    {
      "id": "m8n21",
      "nivel": "desafiador",
      "q": "Um disco de $8\\,\\text{kg}$ e $R=1\\,\\text{m}$ gira em um eixo paralelo a $d$ do centro. Para que $I_O$ seja o dobro de $I_{\\text{cm}}$, qual deve ser $d$?",
      "alternativas": [
        "$0{,}5\\,\\text{m}$",
        "$0{,}707\\,\\text{m}$",
        "$1{,}0\\,\\text{m}$",
        "$1{,}41\\,\\text{m}$"
      ],
      "correta": 1,
      "gab": "$0{,}707\\,\\text{m}$",
      "res": "$I_{\\text{cm}} + Md^2 = 2I_{\\text{cm}} \\implies Md^2 = \\frac{1}{2}MR^2 \\implies d = R/\\sqrt{2} \\approx 0{,}707\\,\\text{m}$."
    }
  ]
};
})();
