/* =========================================================================
   CDIN — Módulo M10 • Momento Angular & Conservação
   Fonte: LISTAS.pdf (Momento Angular) & Awano Cap. 6.1–6.2 & Aula #11
   ========================================================================= */
(function () {
  'use strict';

  window.M10_QUESTOES = {
  "professor": [
    {
      "id": "m10p1",
      "origem": "Aula #11 • Plataforma (M10EP1)",
      "enunciado": "Um volante ($I_p=4\\,\\text{kg}\\cdot\\text{m}^2$) gira a $2{,}0\\,\\text{rad/s}$ com duas massas de $3\\,\\text{kg}$ a $r_0=1{,}2\\,\\text{m}$. Quando puxadas para $r_f=0{,}4\\,\\text{m}$, determine $\\omega_f$ e $\\Delta K$.",
      "gab": "$\\omega_f = 5{,}10\\,\\text{rad/s}$; $\\Delta K = +39{,}2\\,\\text{J}$",
      "res": "$I_0 = 4 + 6(1{,}44)=12{,}64$; $L=25{,}28$; $I_f = 4 + 6(0{,}16)=4{,}96$; $\\omega_f = 25{,}28/4{,}96 = 5{,}10\\,\\text{rad/s}$; $K_0=25{,}3\\,\\text{J}$, $K_f=64{,}5\\,\\text{J}$.",
      "diagrama": "<svg viewBox=\"0 0 380 115\" class=\"ex-svg-diag\" role=\"img\" aria-label=\"Acoplamento coaxial de dois discos\" style=\"width:100%;max-width:440px;height:auto;display:block;margin:0.45rem auto;\"><style>.d-line{stroke:var(--text-sec,#475569);stroke-width:1.8;fill:none;}.d-axis{stroke:var(--text-main,#1e293b);stroke-width:2;fill:none;}.d-pri{stroke:var(--primary,#9A3412);stroke-width:2.5;fill:none;}.d-amb{stroke:var(--amber,#D97706);stroke-width:2.2;fill:none;}.d-grn{stroke:var(--green,#15803D);stroke-width:2.2;fill:none;}.d-box{fill:var(--primary-soft,#FFF7ED);stroke:var(--primary,#9A3412);stroke-width:2;}.d-card{fill:var(--bg-page,#F8FAFC);stroke:var(--border-strong,#CBD5E1);stroke-width:1.6;}.d-txt{fill:var(--text-main,#1e293b);font:700 11.5px system-ui,-apple-system,sans-serif;}.d-sub{fill:var(--text-sec,#475569);font:600 10px system-ui,-apple-system,sans-serif;}.d-ptxt{fill:var(--primary,#9A3412);font:800 11.5px ui-monospace,monospace;}.d-fill{fill:var(--primary-soft,#FFF7ED);}</style><ellipse cx=\"110\" cy=\"42\" rx=\"46\" ry=\"14\" class=\"d-box\"/><ellipse cx=\"110\" cy=\"78\" rx=\"58\" ry=\"16\" class=\"d-card\"/><line x1=\"110\" y1=\"14\" x2=\"110\" y2=\"104\" class=\"d-axis\"/><text x=\"275\" y=\"48\" text-anchor=\"middle\" class=\"d-txt\">Acoplamento coaxial</text><text x=\"275\" y=\"70\" text-anchor=\"middle\" class=\"d-ptxt\">ω_f = (I₁ω₁ + I₂ω₂)/(I₁ + I₂)</text></svg>"
    },
    {
      "id": "m10p2",
      "origem": "Awano Cap. 6 Ex. 1 (M10EP2)",
      "enunciado": "Um disco ($I_1=2\\,\\text{kg}\\cdot\\text{m}^2$) gira a $10\\,\\text{rad/s}$ sem atrito. Solta-se sobre ele um segundo disco parado ($I_2=3\\,\\text{kg}\\cdot\\text{m}^2$). Ache $\\omega_f$ e a energia dissipada.",
      "gab": "$\\omega_f = 4\\,\\text{rad/s}$; $\\Delta K = -60\\,\\text{J}$",
      "res": "$2(10) = (2+3)\\omega_f \\implies \\omega_f = 4\\,\\text{rad/s}$. $K_i = 100\\,\\text{J}$, $K_f = 40\\,\\text{J}$."
    },
    {
      "id": "m10p3",
      "origem": "Partícula 3D (M10EP3)",
      "enunciado": "Uma partícula de $2\\,\\text{kg}$ move-se com $\\vec{v} = (-2\\hat{i} - 4\\hat{j} + 3\\hat{k})\\,\\text{m/s}$ na posição $\\vec{r} = (1\\hat{i} + 2\\hat{j})\\,\\text{m}$. Calcule $\\vec{L} = \\vec{r}\\times m\\vec{v}$.",
      "gab": "$\\vec{L} = (12\\hat{i} - 6\\hat{j})\\,\\text{kg}\\cdot\\text{m}^2/\\text{s}$",
      "res": "$m\\vec{v}=(-4,-8,6)$; produto vetorial $(2\\cdot 6 - 0, 0 - 1\\cdot 6, 1(-8)-2(-4)) = (12, -6, 0)$."
    },
    {
      "id": "m10p4",
      "origem": "Patinador (M10EP4)",
      "enunciado": "Um patinador com braços abertos ($I=4{,}5\\,\\text{kg}\\cdot\\text{m}^2$) gira a $1{,}2\\,\\text{rev/s}$. Ao fechá-los ($I=1{,}5\\,\\text{kg}\\cdot\\text{m}^2$), qual sua nova rotação?",
      "gab": "$3{,}6\\,\\text{rev/s}$ ($22{,}6\\,\\text{rad/s}$)",
      "res": "$4{,}5(1{,}2) = 1{,}5 f_f \\implies f_f = 3{,}6\\,\\text{rev/s}$."
    },
    {
      "id": "m10p5",
      "origem": "Órbita / Kepler (M10EP5)",
      "enunciado": "Um satélite em órbita elíptica está $2\\times$ mais rápido no perigeu que no apogeu. Qual a razão das distâncias $r_{\\text{apogeu}}/r_{\\text{perigeu}}$?",
      "gab": "$2$",
      "res": "Por conservação de $L = mvr$, $v_p r_p = v_a r_a$."
    }
  ],
  "aluno": [
    {
      "id": "m10a1",
      "origem": "Definição Escalar (M10EA1)",
      "enunciado": "Um volante de $I=3\\,\\text{kg}\\cdot\\text{m}^2$ gira a $8\\,\\text{rad/s}$. Qual seu momento angular $L$?",
      "gab": "$24\\,\\text{kg}\\cdot\\text{m}^2/\\text{s}$",
      "res": "$L = I\\omega = 3\\times 8 = 24$."
    },
    {
      "id": "m10a2",
      "origem": "Partícula (M10EA2)",
      "enunciado": "Uma massa de $2\\,\\text{kg}$ move-se a $5\\,\\text{m/s}$ em linha reta a distância perpendicular de $3\\,\\text{m}$ de um pino O. Ache $L_O$.",
      "gab": "$30\\,\\text{kg}\\cdot\\text{m}^2/\\text{s}$",
      "res": "$L_O = mv d_\\perp = 2(5)(3) = 30$."
    },
    {
      "id": "m10a3",
      "origem": "Conservação (M10EA3)",
      "enunciado": "Se $I$ dobra num sistema isolado rotativo, o que acontece com $\\omega$?",
      "gab": "Cai pela metade",
      "res": "$L = I\\omega$ constante."
    },
    {
      "id": "m10a4",
      "origem": "Exercício de Aplicação (M10EA4)",
      "enunciado": "O momento angular de um sistema permanece constante quando:",
      "gab": "A resultante dos torques externos é nula",
      "res": "$\\sum \\vec{\\tau}_{\\text{ext}} = d\\vec{L}/dt = 0$."
    },
    {
      "id": "m10a5",
      "origem": "Energia (M10EA5)",
      "enunciado": "Se $L=10\\,\\text{kg}\\cdot\\text{m}^2/\\text{s}$ e $I=2\\,\\text{kg}\\cdot\\text{m}^2$, ache $K_{\\text{rot}}$.",
      "gab": "$25\\,\\text{J}$",
      "res": "$K = L^2 / (2I) = 100/4 = 25\\,\\text{J}$."
    }
  ],
  "situacoesProblema": [
    {
      "id": "m10sp1",
      "tag": "SP1 • Volante Industrial (Aula #11)",
      "titulo": "Carro de Inspeção em Deslocamento Radial",
      "bloom": "Avaliação & Segurança",
      "texto": "Se as massas móveis ($2\\times 3\\,\\text{kg}$) forem trazidas de $r_0=1{,}2\\,\\text{m}$ para $r_f=0{,}4\\,\\text{m}$ num volante ($I_p=4\\,\\text{kg}\\cdot\\text{m}^2$, $\\omega_0=2\\,\\text{rad/s}$), verifique se $\\omega_f$ respeita o limite de $4{,}5\\,\\text{rad/s}$ e ache o raio mínimo seguro.",
      "parecer": "Em $r_f=0{,}4\\,\\text{m}$, $\\omega_f = \\mathbf{5{,}10\\,\\text{rad/s}} > 4{,}5\\,\\text{rad/s}$ (<strong>excede!</strong>). Para limitar em $4{,}5\\,\\text{rad/s}$: $I_{\\min} = L/4{,}5 = 25{,}28/4{,}5 = 5{,}62\\,\\text{kg}\\cdot\\text{m}^2 \\implies 4 + 6r^2 = 5{,}62 \\implies \\mathbf{r_{\\min} = 0{,}52\\,\\text{m}}$.",
      "diagrama": "<svg viewBox=\"0 0 400 130\" class=\"ex-svg-diag\" role=\"img\" aria-label=\"Conservação de L: braços abertos vs recolhidos\" style=\"width:100%;max-width:440px;height:auto;display:block;margin:0.45rem auto;\"><style>.d-line{stroke:var(--text-sec,#475569);stroke-width:1.8;fill:none;}.d-axis{stroke:var(--text-main,#1e293b);stroke-width:2;fill:none;}.d-pri{stroke:var(--primary,#9A3412);stroke-width:2.5;fill:none;}.d-amb{stroke:var(--amber,#D97706);stroke-width:2.2;fill:none;}.d-grn{stroke:var(--green,#15803D);stroke-width:2.2;fill:none;}.d-box{fill:var(--primary-soft,#FFF7ED);stroke:var(--primary,#9A3412);stroke-width:2;}.d-card{fill:var(--bg-page,#F8FAFC);stroke:var(--border-strong,#CBD5E1);stroke-width:1.6;}.d-txt{fill:var(--text-main,#1e293b);font:700 11.5px system-ui,-apple-system,sans-serif;}.d-sub{fill:var(--text-sec,#475569);font:600 10px system-ui,-apple-system,sans-serif;}.d-ptxt{fill:var(--primary,#9A3412);font:800 11.5px ui-monospace,monospace;}.d-fill{fill:var(--primary-soft,#FFF7ED);}</style><ellipse cx=\"95\" cy=\"94\" rx=\"52\" ry=\"12\" class=\"d-card\"/><rect x=\"85\" y=\"34\" width=\"20\" height=\"58\" rx=\"6\" class=\"d-box\"/><line x1=\"50\" y1=\"48\" x2=\"140\" y2=\"48\" class=\"d-pri\"/><circle cx=\"48\" cy=\"48\" r=\"6\" fill=\"var(--primary,#9A3412)\"/><circle cx=\"142\" cy=\"48\" r=\"6\" fill=\"var(--primary,#9A3412)\"/><text x=\"95\" y=\"120\" text-anchor=\"middle\" class=\"d-sub\">Iᵢ grande  •  ωᵢ baixa</text><text x=\"195\" y=\"66\" text-anchor=\"middle\" class=\"d-ptxt\">⇒</text><ellipse cx=\"295\" cy=\"94\" rx=\"52\" ry=\"12\" class=\"d-card\"/><rect x=\"285\" y=\"34\" width=\"20\" height=\"58\" rx=\"6\" class=\"d-box\"/><circle cx=\"282\" cy=\"54\" r=\"5\" fill=\"var(--amber,#D97706)\"/><circle cx=\"308\" cy=\"54\" r=\"5\" fill=\"var(--amber,#D97706)\"/><text x=\"295\" y=\"22\" text-anchor=\"middle\" class=\"d-ptxt\">ω_f ↑↑</text><text x=\"295\" y=\"120\" text-anchor=\"middle\" class=\"d-sub\">Iᵢ·ωᵢ = I_f·ω_f (τ_ext = 0)</text></svg>"
    },
    {
      "id": "m10sp2",
      "tag": "SP2 • Embreagem Rotativa",
      "titulo": "Acoplamento de Dois Discos Coaxiais",
      "bloom": "Análise & Energia",
      "texto": "Quando o disco motor ($I_1=2$, $\\omega_1=10$) acopla-se por atrito ao disco parado ($I_2=3$), a energia cai de $100\\,\\text{J}$ para $40\\,\\text{J}$ ($60\\%$ perdida!). Explique para onde foi essa energia e por que o atrito interno não impediu a conservação de $L$.",
      "parecer": "Os torques de atrito entre os discos são <strong>internos</strong> (par ação–reação, soma nula!), logo $L$ conserva-se. Já a energia perdida ($60\\,\\text{J}$) transforma-se em calor na superfície da embreagem!",
      "diagrama": "<svg viewBox=\"0 0 380 115\" class=\"ex-svg-diag\" role=\"img\" aria-label=\"Partícula com momento angular em linha reta\" style=\"width:100%;max-width:440px;height:auto;display:block;margin:0.45rem auto;\"><style>.d-line{stroke:var(--text-sec,#475569);stroke-width:1.8;fill:none;}.d-axis{stroke:var(--text-main,#1e293b);stroke-width:2;fill:none;}.d-pri{stroke:var(--primary,#9A3412);stroke-width:2.5;fill:none;}.d-amb{stroke:var(--amber,#D97706);stroke-width:2.2;fill:none;}.d-grn{stroke:var(--green,#15803D);stroke-width:2.2;fill:none;}.d-box{fill:var(--primary-soft,#FFF7ED);stroke:var(--primary,#9A3412);stroke-width:2;}.d-card{fill:var(--bg-page,#F8FAFC);stroke:var(--border-strong,#CBD5E1);stroke-width:1.6;}.d-txt{fill:var(--text-main,#1e293b);font:700 11.5px system-ui,-apple-system,sans-serif;}.d-sub{fill:var(--text-sec,#475569);font:600 10px system-ui,-apple-system,sans-serif;}.d-ptxt{fill:var(--primary,#9A3412);font:800 11.5px ui-monospace,monospace;}.d-fill{fill:var(--primary-soft,#FFF7ED);}</style><circle cx=\"68\" cy=\"84\" r=\"6\" fill=\"var(--text-main,#1e293b)\"/><text x=\"68\" y=\"104\" text-anchor=\"middle\" class=\"d-sub\">Pivô O</text><line x1=\"30\" y1=\"36\" x2=\"350\" y2=\"36\" stroke=\"var(--text-sec,#475569)\" stroke-dasharray=\"5 3\" stroke-width=\"1.5\"/><circle cx=\"215\" cy=\"36\" r=\"7\" class=\"d-box\"/><line x1=\"224\" y1=\"36\" x2=\"295\" y2=\"36\" class=\"d-grn\"/><polygon points=\"295,36 286,31 286,41\" fill=\"var(--green,#15803D)\"/><text x=\"260\" y=\"25\" text-anchor=\"middle\" class=\"d-sub\">mv</text><line x1=\"68\" y1=\"84\" x2=\"68\" y2=\"36\" class=\"d-amb\"/><text x=\"48\" y=\"63\" class=\"d-ptxt\">d⊥</text><text x=\"220\" y=\"92\" text-anchor=\"middle\" class=\"d-ptxt\">L_O = m·v·d⊥</text></svg>"
    }
  ],
  "banco": [
    {
      "id": "m10b1",
      "nivel": "basico",
      "q": "Escreva a fórmula escalar de $L$ para corpo rígido.",
      "alternativas": [
        "$L = \\frac{1}{2}I\\omega^2$",
        "$L = I\\omega$",
        "$L = I\\alpha$",
        "$L = m\\omega$"
      ],
      "correta": 1,
      "gab": "$L = I\\omega$",
      "res": "Análogo a $p = mv$."
    },
    {
      "id": "m10b2",
      "nivel": "basico",
      "q": "Fórmula vetorial de $L$ para uma partícula:",
      "alternativas": [
        "$\\vec{L} = m\\vec{r}$",
        "$\\vec{L} = \\vec{r}\\cdot\\vec{p}$",
        "$\\vec{L} = \\vec{p}\\times\\vec{r}$",
        "$\\vec{L} = \\vec{r}\\times\\vec{p}$"
      ],
      "correta": 3,
      "gab": "$\\vec{L} = \\vec{r}\\times\\vec{p}$",
      "res": "Produto vetorial."
    },
    {
      "id": "m10b3",
      "nivel": "basico",
      "q": "Unidade de $L$ no SI:",
      "alternativas": [
        "$\\text{kg}\\cdot\\text{m/s}$",
        "$\\text{kg}\\cdot\\text{m}^2/\\text{s}$",
        "$\\text{J}\\cdot\\text{s}^2$",
        "$\\text{N}\\cdot\\text{m}$"
      ],
      "correta": 1,
      "gab": "$\\text{kg}\\cdot\\text{m}^2/\\text{s}$",
      "res": "Igual a $\\text{N}\\cdot\\text{m}\\cdot\\text{s}$."
    },
    {
      "id": "m10b4",
      "nivel": "basico",
      "q": "Relação entre torque externo e $L$:",
      "alternativas": [
        "$\\vec{\\tau}_{\\text{ext}} = \\int\\vec{L}\\,dt$",
        "$\\vec{\\tau}_{\\text{ext}} = \\vec{L}/t$",
        "$\\vec{\\tau}_{\\text{ext}} = I\\vec{L}$",
        "$\\vec{\\tau}_{\\text{ext}} = d\\vec{L}/dt$"
      ],
      "correta": 3,
      "gab": "$\\vec{\\tau}_{\\text{ext}} = d\\vec{L}/dt$",
      "res": "2ª Lei na forma angular geral."
    },
    {
      "id": "m10b5",
      "nivel": "basico",
      "q": "Quando $\\sum \\vec{\\tau}_{\\text{ext}} = 0$, o que se conserva?",
      "alternativas": [
        "Velocidade angular $\\omega$",
        "Energia mecânica sempre",
        "Aceleração angular $\\alpha$",
        "Momento angular $\\vec{L}$"
      ],
      "correta": 3,
      "gab": "Momento angular $\\vec{L}$",
      "res": "$L_i = L_f$."
    },
    {
      "id": "m10b6",
      "nivel": "basico",
      "q": "Reduzindo $I$ pela metade ($\\tau_{\\text{ext}}=0$), $\\omega$:",
      "alternativas": [
        "Quadruplica",
        "Permanece igual",
        "Cai pela metade",
        "Dobra"
      ],
      "correta": 3,
      "gab": "Dobra",
      "res": "$I\\omega$ cte."
    },
    {
      "id": "m10b7",
      "nivel": "basico",
      "q": "Na situação acima, a energia cinética $K$:",
      "alternativas": [
        "Cai pela metade",
        "Dobra",
        "Permanece igual",
        "Quadruplica"
      ],
      "correta": 1,
      "gab": "Dobra",
      "res": "$K = L^2 / (2I)$."
    },
    {
      "id": "m10b8",
      "nivel": "basico",
      "q": "Qual é o sentido do vetor $\\vec{L}$ na rotação anti-horária (no plano da tela)?",
      "gab": "Saindo da tela (regra da mão direita)",
      "res": "Eixo perpendicular ao plano."
    },
    {
      "id": "m10b9",
      "nivel": "basico",
      "q": "Uma partícula movendo-se em linha reta pode ter $L \\neq 0$?",
      "gab": "Sim (se a linha não passar pela origem)",
      "res": "$L = mv d_\\perp$."
    },
    {
      "id": "m10b10",
      "nivel": "basico",
      "q": "Se $I=5$ e $\\omega=6\\,\\text{rad/s}$, ache $L$.",
      "alternativas": [
        "$11\\,\\text{kg}\\cdot\\text{m}^2/\\text{s}$",
        "$90\\,\\text{kg}\\cdot\\text{m}^2/\\text{s}$",
        "$1{,}2\\,\\text{kg}\\cdot\\text{m}^2/\\text{s}$",
        "$30\\,\\text{kg}\\cdot\\text{m}^2/\\text{s}$"
      ],
      "correta": 3,
      "gab": "$30\\,\\text{kg}\\cdot\\text{m}^2/\\text{s}$",
      "res": "$5\\times 6=30$."
    },
    {
      "id": "m10b11",
      "nivel": "basico",
      "q": "Qual grandeza de rotação é análoga à massa na translação?",
      "alternativas": [
        "Momento de inércia $I$",
        "Momento angular $L$",
        "Torque $\\tau$",
        "Velocidade angular $\\omega$"
      ],
      "correta": 0,
      "gab": "Momento de inércia $I$",
      "res": "Inércia rotacional."
    },
    {
      "id": "m10i1",
      "nivel": "intermediario",
      "q": "Disco A ($I=1, \\omega=12$) acopla em B ($I=3, \\omega=0$). Ache $\\omega_f$.",
      "gab": "$3\\,\\text{rad/s}$",
      "res": "$12 / (1+3) = 3$."
    },
    {
      "id": "m10i2",
      "nivel": "intermediario",
      "q": "Na questão anterior, qual fração de $K$ foi perdida?",
      "gab": "$75\\%$",
      "res": "$K_i=72\\,\\text{J}$; $K_f=18\\,\\text{J}$."
    },
    {
      "id": "m10i3",
      "nivel": "intermediario",
      "q": "Se $L(t) = 4t^2 + 3t$, ache o torque $\\tau(2)$.",
      "gab": "$19\\,\\text{N}\\cdot\\text{m}$",
      "res": "$\\tau = dL/dt = 8t+3 \\implies 19$."
    },
    {
      "id": "m10i4",
      "nivel": "intermediario",
      "q": "Pessoa ($I=6$) gira a $2\\,\\text{rad/s}$ e fecha os braços ($I=2$). Ache $\\omega_f$.",
      "gab": "$6\\,\\text{rad/s}$",
      "res": "$6(2)/2 = 6$."
    },
    {
      "id": "m10i5",
      "nivel": "intermediario",
      "q": "Um satélite reduz seu raio orbital em $3\\times$ sob força central. Sua velocidade:",
      "gab": "Triplica",
      "res": "Força central gera torque nulo!"
    },
    {
      "id": "m10i6",
      "nivel": "intermediario",
      "q": "Bola de $0{,}5\\,\\text{kg}$ a $4\\,\\text{m/s}$ atinge e gruda na borda de disco parado ($I=0{,}8, R=0{,}4$). Ache $\\omega_f$.",
      "gab": "$0{,}91\\,\\text{rad/s}$",
      "res": "$0{,}5(4)(0{,}4) = (0{,}8 + 0{,}5\\times 0{,}16)\\omega_f \\implies 0{,}8/0{,}88$."
    },
    {
      "id": "m10d1",
      "nivel": "desafiador",
      "q": "Dois discos ($I_1=2, \\omega_1=+8$ e $I_2=4, \\omega_2=-2$) acoplam-se. Ache $\\omega_f$.",
      "gab": "$+1{,}33\\,\\text{rad/s}$",
      "res": "$(16-8)/6 = 8/6 = 1{,}33\\,\\text{rad/s}$."
    },
    {
      "id": "m10d2",
      "nivel": "desafiador",
      "q": "Mostre que $K = L^2 / (2I)$ e explique por que $\\Delta K > 0$ quando o patinador fecha os braços.",
      "gab": "Trabalho interno radial positivo",
      "res": "Puxar as massas contra a tendência centrífuga injeta energia."
    },
    {
      "id": "m10d3",
      "nivel": "desafiador",
      "q": "Um projétil ($m, v$) gruda na ponta de uma barra vertical ($M, L$) pivoteada no topo. Ache $\\omega_f$.",
      "gab": "$\\omega_f = \\frac{mvL}{\\frac{1}{3}ML^2 + mL^2}$",
      "res": "Conservação de $L$ em torno do pino."
    },
    {
      "id": "m10d4",
      "nivel": "desafiador",
      "q": "Se $\\vec{r}=(2,0,0)$ e $\\vec{F}=(0,10,0)$, qual é a direção de $\\vec{\\tau}=d\\vec{L}/dt$?",
      "gab": "$+\\hat{k}$ ($20\\hat{k}\\,\\text{N}\\cdot\\text{m}$)",
      "res": "Produto vetorial $\\hat{i}\\times\\hat{j}=+\\hat{k}$."
    },
    {
      "id": "m10n1",
      "nivel": "basico",
      "q": "Um disco de $I = 4\\,\\text{kg}\\cdot\\text{m}^2$ gira a $\\omega = 5\\,\\text{rad/s}$. Qual seu momento angular $L$?",
      "alternativas": [
        "$9\\,\\text{kg}\\cdot\\text{m}^2/\\text{s}$",
        "$20\\,\\text{kg}\\cdot\\text{m}^2/\\text{s}$",
        "$50\\,\\text{kg}\\cdot\\text{m}^2/\\text{s}$",
        "$1{,}25\\,\\text{kg}\\cdot\\text{m}^2/\\text{s}$"
      ],
      "correta": 1,
      "gab": "$20\\,\\text{kg}\\cdot\\text{m}^2/\\text{s}$",
      "res": "$L = I\\omega = 4(5) = 20\\,\\text{kg}\\cdot\\text{m}^2/\\text{s}$."
    },
    {
      "id": "m10n2",
      "nivel": "basico",
      "q": "Um patinador com $I_i=6\\,\\text{kg}\\cdot\\text{m}^2$ e $\\omega_i=2\\,\\text{rad/s}$ recolhe os braços para $I_f=2\\,\\text{kg}\\cdot\\text{m}^2$. Qual $\\omega_f$?",
      "alternativas": [
        "$0{,}67\\,\\text{rad/s}$",
        "$4\\,\\text{rad/s}$",
        "$12\\,\\text{rad/s}$",
        "$6\\,\\text{rad/s}$"
      ],
      "correta": 3,
      "gab": "$6\\,\\text{rad/s}$",
      "res": "$\\omega_f = 6(2)/2 = 6\\,\\text{rad/s}$."
    },
    {
      "id": "m10n3",
      "nivel": "basico",
      "q": "Uma partícula de $2\\,\\text{kg}$ move-se a $5\\,\\text{m/s}$ perpendicular a um vetor posição de $r = 3\\,\\text{m}$. Qual $L$?",
      "alternativas": [
        "$15\\,\\text{kg}\\cdot\\text{m}^2/\\text{s}$",
        "$30\\,\\text{kg}\\cdot\\text{m}^2/\\text{s}$",
        "$10\\,\\text{kg}\\cdot\\text{m}^2/\\text{s}$",
        "$0$"
      ],
      "correta": 1,
      "gab": "$30\\,\\text{kg}\\cdot\\text{m}^2/\\text{s}$",
      "res": "$L = mvr\\sin 90^\\circ = 2(5)(3) = 30\\,\\text{kg}\\cdot\\text{m}^2/\\text{s}$."
    },
    {
      "id": "m10n4",
      "nivel": "basico",
      "q": "Qual a relação entre $K_{\\text{rot}}$ e $L$?",
      "alternativas": [
        "$K_{\\text{rot}} = \\frac{I^2}{2L}$",
        "$K_{\\text{rot}} = \\frac{L^2}{2I}$",
        "$K_{\\text{rot}} = LI$",
        "$K_{\\text{rot}} = \\frac{L}{2I}$"
      ],
      "correta": 1,
      "gab": "$K_{\\text{rot}} = \\frac{L^2}{2I}$",
      "res": "Substituindo $\\omega = L/I$ em $\\frac{1}{2}I\\omega^2$."
    },
    {
      "id": "m10n5",
      "nivel": "basico",
      "q": "Se uma partícula se move numa linha que **passa pela origem**, seu momento angular em relação à origem é:",
      "alternativas": [
        "Crescente",
        "Máximo",
        "$0$",
        "$mvr$"
      ],
      "correta": 2,
      "gab": "$0$",
      "res": "$\\theta = 0^\\circ$ ou $180^\\circ \\implies \\sin\\theta = 0$."
    },
    {
      "id": "m10n6",
      "nivel": "basico",
      "q": "Na conservação de $L$, quando o patinador recolhe os braços ($I$ diminui), de onde vem o aumento de $K_{\\text{rot}}$?",
      "alternativas": [
        "$K_{\\text{rot}}$ não aumenta",
        "Do trabalho muscular (interno)",
        "Da gravidade externa",
        "Do ar"
      ],
      "correta": 1,
      "gab": "Do trabalho muscular (interno)",
      "res": "Ele precisa puxar os braços contra a tendência radial."
    },
    {
      "id": "m10n7",
      "nivel": "basico",
      "q": "Se o torque externo líquido sobre um sistema é zero, então:",
      "alternativas": [
        "$\\omega$ é sempre constante",
        "$K$ é sempre constante",
        "$I$ é sempre constante",
        "$L$ é constante ($dL/dt = 0$)"
      ],
      "correta": 3,
      "gab": "$L$ é constante ($dL/dt = 0$)",
      "res": "$\\tau_{\\text{ext}} = dL/dt = 0$."
    },
    {
      "id": "m10n8",
      "nivel": "basico",
      "q": "Um disco A ($I=2$, $\\omega=6$) acopla coaxialmente em B parado ($I=2$). Qual $\\omega_f$?",
      "alternativas": [
        "$3\\,\\text{rad/s}$",
        "$1{,}5\\,\\text{rad/s}$",
        "$6\\,\\text{rad/s}$",
        "$12\\,\\text{rad/s}$"
      ],
      "correta": 0,
      "gab": "$3\\,\\text{rad/s}$",
      "res": "$\\omega_f = 2(6)/(2+2) = 3\\,\\text{rad/s}$."
    },
    {
      "id": "m10n9",
      "nivel": "basico",
      "q": "A grandeza análoga ao momento linear $p = mv$ na rotação é:",
      "alternativas": [
        "Aceleração $\\alpha$",
        "Torque $\\tau$",
        "Momento angular $L = I\\omega$",
        "Energia $K$"
      ],
      "correta": 2,
      "gab": "Momento angular $L = I\\omega$",
      "res": "Correspondência direta translação–rotação."
    },
    {
      "id": "m10n10",
      "nivel": "basico",
      "q": "Um planeta em órbita elíptica ao redor do Sol (força central): quando passa no periélio (mais perto), sua velocidade:",
      "alternativas": [
        "Zera",
        "Permanece igual",
        "Diminui",
        "Aumenta (conserva $L$)"
      ],
      "correta": 3,
      "gab": "Aumenta (conserva $L$)",
      "res": "Menor $r \\implies$ maior $v$ pois $mvr = \\text{cte}$."
    },
    {
      "id": "m10n11",
      "nivel": "basico",
      "q": "Se $I$ dobra com $\\tau_{\\text{ext}} = 0$, o que acontece com $\\omega$?",
      "alternativas": [
        "Cai pela metade",
        "Dobra",
        "Permanece igual",
        "Quadruplica"
      ],
      "correta": 0,
      "gab": "Cai pela metade",
      "res": "$I\\omega = \\text{cte}$."
    },
    {
      "id": "m10n12",
      "nivel": "basico",
      "q": "Na rotação **horária** no plano da tela, o vetor $\\vec{L}$ aponta:",
      "alternativas": [
        "Saindo da tela",
        "Para a direita",
        "Entrando na tela",
        "Para cima"
      ],
      "correta": 2,
      "gab": "Entrando na tela",
      "res": "Pela regra da mão direita."
    },
    {
      "id": "m10n13",
      "nivel": "basico",
      "q": "Se $L = 12\\,\\text{kg}\\cdot\\text{m}^2/\\text{s}$ e $I = 3\\,\\text{kg}\\cdot\\text{m}^2$, qual $\\omega$?",
      "alternativas": [
        "$36\\,\\text{rad/s}$",
        "$4\\,\\text{rad/s}$",
        "$9\\,\\text{rad/s}$",
        "$0{,}25\\,\\text{rad/s}$"
      ],
      "correta": 1,
      "gab": "$4\\,\\text{rad/s}$",
      "res": "$\\omega = L/I = 12/3 = 4\\,\\text{rad/s}$."
    },
    {
      "id": "m10n14",
      "nivel": "intermediario",
      "q": "Dois discos coaxiais: A ($I=2$, $\\omega=+10$) e B ($I=3$, $\\omega=-5$). Ao acoplar, qual $\\omega_f$?",
      "alternativas": [
        "$+7\\,\\text{rad/s}$",
        "$-1\\,\\text{rad/s}$",
        "$+1\\,\\text{rad/s}$",
        "$+5\\,\\text{rad/s}$"
      ],
      "correta": 2,
      "gab": "$+1\\,\\text{rad/s}$",
      "res": "$\\omega_f = (20 - 15)/(2+3) = 5/5 = +1\\,\\text{rad/s}$."
    },
    {
      "id": "m10n15",
      "nivel": "intermediario",
      "q": "Um carrossel ($I=100\\,\\text{kg}\\cdot\\text{m}^2$) está parado e uma criança de $25\\,\\text{kg}$ salta tangencialmente na borda ($R=2\\,\\text{m}$) a $4\\,\\text{m/s}$. Qual $\\omega_f$?",
      "alternativas": [
        "$2\\,\\text{rad/s}$",
        "$1\\,\\text{rad/s}$",
        "$4\\,\\text{rad/s}$",
        "$0{,}5\\,\\text{rad/s}$"
      ],
      "correta": 1,
      "gab": "$1\\,\\text{rad/s}$",
      "res": "$L = 25(4)(2) = 200$; $I_{\\text{tot}} = 100 + 25(4) = 200 \\implies \\omega_f = 1\\,\\text{rad/s}$."
    },
    {
      "id": "m10n16",
      "nivel": "intermediario",
      "q": "Um satélite tem $L$ constante e dobra seu momento de inércia abrindo painéis. O que ocorre com sua energia cinética $K_{\\text{rot}}$?",
      "alternativas": [
        "Cai pela metade",
        "Dobra",
        "Quadruplica",
        "Permanece igual"
      ],
      "correta": 0,
      "gab": "Cai pela metade",
      "res": "$K = L^2/(2I) \\propto 1/I$."
    },
    {
      "id": "m10n17",
      "nivel": "intermediario",
      "q": "Uma partícula de $3\\,\\text{kg}$ viaja em linha reta paralela ao eixo $x$ em $y=4\\,\\text{m}$ com $v = 6\\,\\text{m/s}$. Qual $|L_O|$ em relação à origem?",
      "alternativas": [
        "$0$",
        "$18\\,\\text{kg}\\cdot\\text{m}^2/\\text{s}$",
        "$24\\,\\text{kg}\\cdot\\text{m}^2/\\text{s}$",
        "$72\\,\\text{kg}\\cdot\\text{m}^2/\\text{s}$"
      ],
      "correta": 3,
      "gab": "$72\\,\\text{kg}\\cdot\\text{m}^2/\\text{s}$",
      "res": "$L = mv\\,d_\\perp = 3(6)(4) = 72\\,\\text{kg}\\cdot\\text{m}^2/\\text{s}$."
    },
    {
      "id": "m10n18",
      "nivel": "intermediario",
      "q": "Se o torque externo sobre um volante é $\\tau(t) = 4t$ e $L(0)=5\\,\\text{kg}\\cdot\\text{m}^2/\\text{s}$, qual $L(3)$?",
      "alternativas": [
        "$17\\,\\text{kg}\\cdot\\text{m}^2/\\text{s}$",
        "$18\\,\\text{kg}\\cdot\\text{m}^2/\\text{s}$",
        "$23\\,\\text{kg}\\cdot\\text{m}^2/\\text{s}$",
        "$36\\,\\text{kg}\\cdot\\text{m}^2/\\text{s}$"
      ],
      "correta": 2,
      "gab": "$23\\,\\text{kg}\\cdot\\text{m}^2/\\text{s}$",
      "res": "$L(3) = 5 + \\int_0^3 4t\\,dt = 5 + 18 = 23$."
    },
    {
      "id": "m10n19",
      "nivel": "intermediario",
      "q": "Um disco ($I=4$, $\\omega=6$) acopla num disco parado ($I=2$). Qual a energia dissipada no deslizamento?",
      "alternativas": [
        "$24\\,\\text{J}$",
        "$0\\,\\text{J}$",
        "$48\\,\\text{J}$",
        "$72\\,\\text{J}$"
      ],
      "correta": 0,
      "gab": "$24\\,\\text{J}$",
      "res": "$K_i = 0{,}5(4)(36) = 72\\,\\text{J}$; $\\omega_f = 4$; $K_f = 0{,}5(6)(16) = 48\\,\\text{J}$; perda $= 24\\,\\text{J}$."
    },
    {
      "id": "m10n20",
      "nivel": "intermediario",
      "q": "Um planeta tem distância mínima $r_p = 1\\,\\text{UA}$ e máxima $r_a = 3\\,\\text{UA}$. Qual a razão $v_p/v_a$?",
      "alternativas": [
        "$\\sqrt{3}$",
        "$9$",
        "$3$",
        "$1/3$"
      ],
      "correta": 2,
      "gab": "$3$",
      "res": "$v_p r_p = v_a r_a \\implies v_p/v_a = 3$."
    },
    {
      "id": "m10n21",
      "nivel": "desafiador",
      "q": "Numa plataforma ($I_p = 5\\,\\text{kg}\\cdot\\text{m}^2$) girando a $\\omega_0 = 2\\,\\text{rad/s}$, um homem reduz seu próprio $I_h$ de $10$ para $2{,}5\\,\\text{kg}\\cdot\\text{m}^2$. Qual a nova rotação $\\omega_f$?",
      "alternativas": [
        "$4\\,\\text{rad/s}$",
        "$8\\,\\text{rad/s}$",
        "$5\\,\\text{rad/s}$",
        "$3\\,\\text{rad/s}$"
      ],
      "correta": 0,
      "gab": "$4\\,\\text{rad/s}$",
      "res": "$L = (5+10)(2) = 30$; $I_f = 5+2{,}5 = 7{,}5 \\implies \\omega_f = 30/7{,}5 = 4\\,\\text{rad/s}$."
    }
  ]
};
})();
