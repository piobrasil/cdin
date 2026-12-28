/* =========================================================================
   CDIN — Módulo M6 • Rotação de Corpos Rígidos & Transmissões
   Fonte: LISTAS.pdf (Rotação parte 2) & Awano Cap. 4.1.7 & Aula #7
   ========================================================================= */
(function () {
  'use strict';

  window.M6_QUESTOES = {
  "professor": [
    {
      "id": "m6p1",
      "origem": "Situação Proposta (M6EP1)",
      "enunciado": "O motor da engrenagem A ($r_A = 0{,}05\\,\\text{m}$) acelera do repouso até $3000\\,\\text{rpm}$ em $200$ voltas. Acoplada à engrenagem D ($r_D = 0{,}15\\,\\text{m}$), determine $\\omega_D$ após $3\\,\\text{s}$.",
      "gab": "$\\alpha_A=39{,}27\\,\\text{rad/s}^2$; $\\omega_D(3) = 39{,}27\\,\\text{rad/s}$",
      "res": "$\\omega_A=100\\pi=314{,}16\\,\\text{rad/s}$; $\\Delta\\theta=400\\pi \\implies \\alpha_A = 39{,}27\\,\\text{rad/s}^2$. Em $3\\,\\text{s}$: $\\omega_A=117{,}8\\,\\text{rad/s} \\implies \\omega_D = 117{,}8/3 = 39{,}27\\,\\text{rad/s}$.",
      "diagrama": "<svg viewBox=\"0 0 380 120\" class=\"ex-svg-diag\" role=\"img\" aria-label=\"Polias coaxiais no mesmo eixo\" style=\"width:100%;max-width:440px;height:auto;display:block;margin:0.45rem auto;\"><style>.d-line{stroke:var(--text-sec,#475569);stroke-width:1.8;fill:none;}.d-axis{stroke:var(--text-main,#1e293b);stroke-width:2;fill:none;}.d-pri{stroke:var(--primary,#9A3412);stroke-width:2.5;fill:none;}.d-amb{stroke:var(--amber,#D97706);stroke-width:2.2;fill:none;}.d-grn{stroke:var(--green,#15803D);stroke-width:2.2;fill:none;}.d-box{fill:var(--primary-soft,#FFF7ED);stroke:var(--primary,#9A3412);stroke-width:2;}.d-card{fill:var(--bg-page,#F8FAFC);stroke:var(--border-strong,#CBD5E1);stroke-width:1.6;}.d-txt{fill:var(--text-main,#1e293b);font:700 11.5px system-ui,-apple-system,sans-serif;}.d-sub{fill:var(--text-sec,#475569);font:600 10px system-ui,-apple-system,sans-serif;}.d-ptxt{fill:var(--primary,#9A3412);font:800 11.5px ui-monospace,monospace;}.d-fill{fill:var(--primary-soft,#FFF7ED);}</style><circle cx=\"120\" cy=\"60\" r=\"46\" class=\"d-card\"/><circle cx=\"120\" cy=\"60\" r=\"22\" class=\"d-box\"/><circle cx=\"120\" cy=\"60\" r=\"4\" fill=\"var(--text-main,#1e293b)\"/><text x=\"265\" y=\"45\" text-anchor=\"middle\" class=\"d-txt\">Eixo coaxial (comum)</text><text x=\"265\" y=\"68\" text-anchor=\"middle\" class=\"d-ptxt\">ω₁ = ω₂  •  α₁ = α₂</text><text x=\"265\" y=\"88\" text-anchor=\"middle\" class=\"d-sub\">v₁/r₁ = v₂/r₂</text></svg>"
    },
    {
      "id": "m6p2",
      "origem": "Correia Aberta (M6EP2)",
      "enunciado": "Um motor gira polia motora ($r_1 = 8\\,\\text{cm}$) a $1800\\,\\text{rpm}$ ligada por correia à polia movida ($r_2 = 24\\,\\text{cm}$). Determine $N_2$ (rpm), $\\omega_2$ e a velocidade da correia.",
      "gab": "$600\\,\\text{rpm}$; $62{,}8\\,\\text{rad/s}$; $15{,}1\\,\\text{m/s}$",
      "res": "$N_2 = 1800(8/24) = 600\\,\\text{rpm}$; $v = \\omega_1 r_1 = 188{,}5(0{,}08) = 15{,}08\\,\\text{m/s}$."
    },
    {
      "id": "m6p3",
      "origem": "Eixo Coaxial + Engrenagem (M6EP3)",
      "enunciado": "A engrenagem A ($r_A=5\\,\\text{cm}$, $120\\,\\text{rad/s}$) aciona B ($r_B=20\\,\\text{cm}$). No mesmo eixo de B está C ($r_C=10\\,\\text{cm}$), que aciona D ($r_D=25\\,\\text{cm}$). Ache $\\omega_D$.",
      "gab": "$\\omega_D = 12\\,\\text{rad/s}$ (mesmo sentido de A)",
      "res": "$\\omega_B=120(5/20)=30$ (inv.); $\\omega_C=30$; $\\omega_D=30(10/25)=12\\,\\text{rad/s}$ (inverte novamente!)."
    },
    {
      "id": "m6p4",
      "origem": "Razão por Dentes (M6EP4)",
      "enunciado": "Um pinhão de $18$ dentes a $1200\\,\\text{rpm}$ aciona uma coroa de $54$ dentes. Determine a rotação e o sentido da coroa.",
      "gab": "$400\\,\\text{rpm}$ (sentido oposto)",
      "res": "$N_2 = 1200(18/54) = 400\\,\\text{rpm}$."
    },
    {
      "id": "m6p5",
      "origem": "Acel. Angular Transmissão (M6EP5)",
      "enunciado": "Duas polias ($r_1=10\\,\\text{cm}$, $r_2=40\\,\\text{cm}$) estão ligadas por correia. Se $\\alpha_1 = 8\\,\\text{rad/s}^2$, determine $\\alpha_2$ e $a_t$ da correia.",
      "gab": "$\\alpha_2 = 2\\,\\text{rad/s}^2$; $a_t = 0{,}8\\,\\text{m/s}^2$",
      "res": "$a_t = \\alpha_1 r_1 = \\alpha_2 r_2 = 0{,}8\\,\\text{m/s}^2$."
    }
  ],
  "aluno": [
    {
      "id": "m6a1",
      "origem": "Bicicleta (M6EA1)",
      "enunciado": "A coroa da bike tem $r_1 = 12\\,\\text{cm}$ ($\\omega_1 = 5\\,\\text{rad/s}$) ligada por corrente à catraca de $r_2 = 4\\,\\text{cm}$. Ache $\\omega_2$.",
      "gab": "$15\\,\\text{rad/s}$",
      "res": "$\\omega_2 = 5(12/4) = 15\\,\\text{rad/s}$."
    },
    {
      "id": "m6a2",
      "origem": "Engrenagens (M6EA2)",
      "enunciado": "Duas engrenagens externas de $20$ e $60$ dentes: se a menor gira no sentido horário a $90\\,\\text{rpm}$, como gira a maior?",
      "gab": "$30\\,\\text{rpm}$ anti-horário",
      "res": "Inverte o sentido e reduz por $3:1$."
    },
    {
      "id": "m6a3",
      "origem": "Eixo Comum (M6EA3)",
      "enunciado": "Duas polias soldadas no mesmo eixo têm $r_1=10\\,\\text{cm}$ e $r_2=30\\,\\text{cm}$. Se $\\omega_1=10\\,\\text{rad/s}$, ache $v_1$ e $v_2$.",
      "gab": "$1\\,\\text{m/s}$ e $3\\,\\text{m/s}$",
      "res": "Mesma $\\omega$: $v=\\omega r$."
    },
    {
      "id": "m6a4",
      "origem": "Correia Cruzada (M6EA4)",
      "enunciado": "Qual a diferença no sentido de giro entre correia aberta e correia cruzada?",
      "gab": "Aberta: mesmo sentido; cruzada: sentidos opostos",
      "res": "A velocidade tangencial permanece igual nos dois casos."
    },
    {
      "id": "m6a5",
      "origem": "Relação Velocidades (M6EA5)",
      "enunciado": "Em corpo rígido girando em torno de eixo fixo, dois pontos a $r$ e $2r$ têm razão $v_2/v_1$ igual a:",
      "gab": "$2$",
      "res": "$v$ cresce linearmente com $r$."
    }
  ],
  "situacoesProblema": [
    {
      "id": "m6sp1",
      "tag": "SP1 • Caixa Redutora (Aula #7)",
      "titulo": "Escolha entre Correia e Engrenagens (3:1)",
      "bloom": "Avaliação & Decisão",
      "texto": "Um motor ($1800\\,\\text{rpm}$) precisa acionar um misturador a $600\\,\\text{rpm}$. Compare as alternativas de transmissão por correia vs. engrenagens cilíndricas externas quanto a sincronismo, distância entre eixos, ruído e sentido de rotação.",
      "parecer": "Ambas garantem redução $3:1$ ($r_2/r_1 = 3$). <strong>Correia:</strong> maior distância entre eixos, absorve choques, baixo ruído, mantém sentido, sujeita a leve escorregamento. <strong>Engrenagens:</strong> sincronismo exato, compacta, alta capacidade de torque, inverte o sentido, exige lubrificação.",
      "diagrama": "<svg viewBox=\"0 0 420 140\" class=\"ex-svg-diag\" role=\"img\" aria-label=\"Engrenagens acopladas externamente\" style=\"width:100%;max-width:440px;height:auto;display:block;margin:0.45rem auto;\"><style>.d-line{stroke:var(--text-sec,#475569);stroke-width:1.8;fill:none;}.d-axis{stroke:var(--text-main,#1e293b);stroke-width:2;fill:none;}.d-pri{stroke:var(--primary,#9A3412);stroke-width:2.5;fill:none;}.d-amb{stroke:var(--amber,#D97706);stroke-width:2.2;fill:none;}.d-grn{stroke:var(--green,#15803D);stroke-width:2.2;fill:none;}.d-box{fill:var(--primary-soft,#FFF7ED);stroke:var(--primary,#9A3412);stroke-width:2;}.d-card{fill:var(--bg-page,#F8FAFC);stroke:var(--border-strong,#CBD5E1);stroke-width:1.6;}.d-txt{fill:var(--text-main,#1e293b);font:700 11.5px system-ui,-apple-system,sans-serif;}.d-sub{fill:var(--text-sec,#475569);font:600 10px system-ui,-apple-system,sans-serif;}.d-ptxt{fill:var(--primary,#9A3412);font:800 11.5px ui-monospace,monospace;}.d-fill{fill:var(--primary-soft,#FFF7ED);}</style><circle cx=\"135\" cy=\"72\" r=\"32\" class=\"d-box\"/><text x=\"135\" y=\"76\" text-anchor=\"middle\" class=\"d-txt\">Z₁ / r₁</text><circle cx=\"225\" cy=\"72\" r=\"56\" class=\"d-card\"/><text x=\"225\" y=\"76\" text-anchor=\"middle\" class=\"d-txt\">Z₂ / r₂</text><circle cx=\"168\" cy=\"72\" r=\"4\" fill=\"var(--amber,#D97706)\"/><text x=\"135\" y=\"25\" text-anchor=\"middle\" class=\"d-sub\">↻ ω₁</text><text x=\"225\" y=\"10\" text-anchor=\"middle\" class=\"d-sub\">↺ ω₂ (inverte)</text><text x=\"348\" y=\"58\" text-anchor=\"middle\" class=\"d-ptxt\">v_t igual</text><text x=\"348\" y=\"78\" text-anchor=\"middle\" class=\"d-sub\">ω₁r₁ = ω₂r₂</text><text x=\"348\" y=\"96\" text-anchor=\"middle\" class=\"d-sub\">ω₁/ω₂ = Z₂/Z₁</text></svg>"
    },
    {
      "id": "m6sp2",
      "tag": "SP2 • Trem Composto",
      "titulo": "Redutor de Dois Estágios para Elevação",
      "bloom": "Projeto & Síntese",
      "texto": "Projete um redutor de dois estágios para reduzir $1800\\,\\text{rpm}$ até $150\\,\\text{rpm}$ (razão total $12:1$) mantendo cada estágio compacto ($\\le 4:1$).",
      "parecer": "Como $i_{\\text{total}} = i_1 \\times i_2 = 12$, escolha por exemplo $i_1 = 3:1$ (ex.: $20 \\to 60$ dentes) e $i_2 = 4:1$ (ex.: $18 \\to 72$ dentes), mantendo o mesmo sentido de entrada e saída com excelente compacidade!",
      "diagrama": "<svg viewBox=\"0 0 420 130\" class=\"ex-svg-diag\" role=\"img\" aria-label=\"Transmissão por correia aberta\" style=\"width:100%;max-width:440px;height:auto;display:block;margin:0.45rem auto;\"><style>.d-line{stroke:var(--text-sec,#475569);stroke-width:1.8;fill:none;}.d-axis{stroke:var(--text-main,#1e293b);stroke-width:2;fill:none;}.d-pri{stroke:var(--primary,#9A3412);stroke-width:2.5;fill:none;}.d-amb{stroke:var(--amber,#D97706);stroke-width:2.2;fill:none;}.d-grn{stroke:var(--green,#15803D);stroke-width:2.2;fill:none;}.d-box{fill:var(--primary-soft,#FFF7ED);stroke:var(--primary,#9A3412);stroke-width:2;}.d-card{fill:var(--bg-page,#F8FAFC);stroke:var(--border-strong,#CBD5E1);stroke-width:1.6;}.d-txt{fill:var(--text-main,#1e293b);font:700 11.5px system-ui,-apple-system,sans-serif;}.d-sub{fill:var(--text-sec,#475569);font:600 10px system-ui,-apple-system,sans-serif;}.d-ptxt{fill:var(--primary,#9A3412);font:800 11.5px ui-monospace,monospace;}.d-fill{fill:var(--primary-soft,#FFF7ED);}</style><circle cx=\"105\" cy=\"64\" r=\"24\" class=\"d-box\"/><text x=\"105\" y=\"68\" text-anchor=\"middle\" class=\"d-txt\">r₁</text><circle cx=\"275\" cy=\"64\" r=\"42\" class=\"d-card\"/><text x=\"275\" y=\"68\" text-anchor=\"middle\" class=\"d-txt\">r₂</text><line x1=\"105\" y1=\"40\" x2=\"275\" y2=\"22\" class=\"d-axis\"/><line x1=\"105\" y1=\"88\" x2=\"275\" y2=\"106\" class=\"d-axis\"/><text x=\"190\" y=\"18\" text-anchor=\"middle\" class=\"d-sub\">Mesmo sentido de giro (correia aberta)</text><text x=\"366\" y=\"60\" text-anchor=\"middle\" class=\"d-ptxt\">ω₁r₁ = ω₂r₂</text><text x=\"366\" y=\"78\" text-anchor=\"middle\" class=\"d-sub\">α₁r₁ = α₂r₂</text></svg>"
    }
  ],
  "banco": [
    {
      "id": "m6b1",
      "nivel": "basico",
      "q": "Em polias ligadas por correia (sem escorregar), o que é igual nas duas?",
      "alternativas": [
        "$\\omega_1/r_1 = \\omega_2/r_2$",
        "Velocidade linear $v$",
        "$\\omega_1 = \\omega_2$",
        "$\\omega_1 r_2 = \\omega_2 r_1$"
      ],
      "correta": 1,
      "gab": "Velocidade linear $v$",
      "res": "$v_1 = v_2$."
    },
    {
      "id": "m6b2",
      "nivel": "basico",
      "q": "Em discos soldados no mesmo eixo, o que é igual nos dois?",
      "alternativas": [
        "$\\omega_1/\\omega_2 = r_1/r_2$",
        "$\\alpha_1 r_2 = \\alpha_2 r_1$",
        "$v_1 = v_2$ e $\\omega_1 r_1 = \\omega_2 r_2$",
        "Velocidade angular $\\omega$"
      ],
      "correta": 3,
      "gab": "Velocidade angular $\\omega$",
      "res": "$\\omega_1 = \\omega_2$."
    },
    {
      "id": "m6b3",
      "nivel": "basico",
      "q": "Engrenagens externas acopladas giram no mesmo sentido?",
      "alternativas": [
        "Não (sentidos opostos)",
        "Oposta e dobrada",
        "Sempre o dobro",
        "Zero"
      ],
      "correta": 0,
      "gab": "Não (sentidos opostos)",
      "res": "Invertem o sentido a cada contato externo."
    },
    {
      "id": "m6b4",
      "nivel": "basico",
      "q": "Correia aberta faz as polias girarem no mesmo sentido?",
      "alternativas": [
        "Sim",
        "Fica parada",
        "Mesmo sentido",
        "Alterna o sentido"
      ],
      "correta": 0,
      "gab": "Sim",
      "res": "Sem inversão."
    },
    {
      "id": "m6b5",
      "nivel": "basico",
      "q": "Se $r_2 = 2r_1$ numa correia, $\\omega_2$ vale:",
      "alternativas": [
        "$\\omega_1 / 2$",
        "$10\\,\\text{rad/s}$",
        "$20\\,\\text{rad/s}$",
        "$5\\,\\text{rad/s}$"
      ],
      "correta": 0,
      "gab": "$\\omega_1 / 2$",
      "res": "Polia maior gira mais devagar."
    },
    {
      "id": "m6b6",
      "nivel": "basico",
      "q": "Se $N_1 = 10$ e $N_2 = 30$ dentes, qual a razão de redução?",
      "alternativas": [
        "$180\\,\\text{rpm}$",
        "$60\\,\\text{rpm}$",
        "$20\\,\\text{rpm}$",
        "$3:1$"
      ],
      "correta": 3,
      "gab": "$3:1$",
      "res": "$\\omega_1/\\omega_2 = N_2/N_1 = 3$."
    },
    {
      "id": "m6b7",
      "nivel": "basico",
      "q": "Num corpo rígido em rotação pura, todos os pontos têm mesma:",
      "alternativas": [
        "$\\omega$ e $\\alpha$",
        "Sempre aumenta",
        "Sempre reduz",
        "Dobra a velocidade"
      ],
      "correta": 0,
      "gab": "$\\omega$ e $\\alpha$",
      "res": "Apenas $v, a_t, a_c$ dependem do raio."
    },
    {
      "id": "m6b8",
      "nivel": "basico",
      "q": "Qual equação relaciona $\\omega, \\omega_0, \\alpha$ no MCUV?",
      "alternativas": [
        "$Z_1 = Z_2$",
        "$\\omega = \\omega_0 + \\alpha t$",
        "$v_1 = v_2$",
        "$\\omega_1 = \\omega_2$"
      ],
      "correta": 1,
      "gab": "$\\omega = \\omega_0 + \\alpha t$",
      "res": "Análoga a $v = v_0 + at$."
    },
    {
      "id": "m6b9",
      "nivel": "basico",
      "q": "Equação de Torricelli angular:",
      "alternativas": [
        "$\\text{m/s}^2$",
        "$\\omega^2 = \\omega_0^2 + 2\\alpha\\Delta\\theta$",
        "$\\text{rad}$",
        "$\\text{rpm}$"
      ],
      "correta": 1,
      "gab": "$\\omega^2 = \\omega_0^2 + 2\\alpha\\Delta\\theta$",
      "res": "Sem o tempo."
    },
    {
      "id": "m6b10",
      "nivel": "basico",
      "q": "Um pinhão com $r=5\\,\\text{cm}$ toca coroa com $r=10\\,\\text{cm}$. Qual tem maior $a_c$ na borda?",
      "gab": "O pinhão ($r$ menor)",
      "res": "$a_c = v^2/r$: mesma $v$, menor $r$ dá maior $a_c$!"
    },
    {
      "id": "m6b11",
      "nivel": "basico",
      "q": "Na transmissão por corrente (bicicleta), a relação é análoga à:",
      "gab": "Correia aberta",
      "res": "Mesma $v$ e mesmo sentido."
    },
    {
      "id": "m6i1",
      "nivel": "intermediario",
      "q": "Correia liga $r_1=6\\,\\text{cm}$ ($300\\,\\text{rpm}$) a $r_2=18\\,\\text{cm}$. Ache $N_2$.",
      "gab": "$100\\,\\text{rpm}$",
      "res": "$300 \\times 6 / 18 = 100\\,\\text{rpm}$."
    },
    {
      "id": "m6i2",
      "nivel": "intermediario",
      "q": "Num par de engrenagens ($i=4$), se $\\tau_1 = 10\\,\\text{N}\\cdot\\text{m}$ (ideal), qual o torque na saída $\\tau_2$?",
      "gab": "$40\\,\\text{N}\\cdot\\text{m}$",
      "res": "Potência conservada: $\\tau_1\\omega_1 = \\tau_2\\omega_2$."
    },
    {
      "id": "m6i3",
      "nivel": "intermediario",
      "q": "Três engrenagens em fila (A–B–C): se A gira horário, qual o sentido de C?",
      "gab": "Horário",
      "res": "A(H) → B(AH) → C(H)."
    },
    {
      "id": "m6i4",
      "nivel": "intermediario",
      "q": "Polia A ($r=0{,}1\\,\\text{m}$) parte do repouso com $\\alpha_A=6\\,\\text{rad/s}^2$, acoplada a B ($r=0{,}3\\,\\text{m}$). Ache $\\omega_B(5\\,\\text{s})$.",
      "gab": "$10\\,\\text{rad/s}$",
      "res": "$\\omega_A(5)=30 \\implies \\omega_B = 30/3 = 10\\,\\text{rad/s}$."
    },
    {
      "id": "m6i5",
      "nivel": "intermediario",
      "q": "Um pneu de carro ($r=0{,}35\\,\\text{m}$) rola sem escorregar a $72\\,\\text{km/h}$ ($20\\,\\text{m/s}$). Ache $\\omega$.",
      "gab": "$57{,}1\\,\\text{rad/s}$",
      "res": "$\\omega = v/r = 20/0{,}35 = 57{,}14\\,\\text{rad/s}$."
    },
    {
      "id": "m6i6",
      "nivel": "intermediario",
      "q": "Em dois estágios com reduções $2:1$ e $5:1$, qual a redução total?",
      "gab": "$10:1$",
      "res": "$2 \\times 5 = 10$."
    },
    {
      "id": "m6d1",
      "nivel": "desafiador",
      "q": "Na transmissão por polia em degraus (A aciona B; B coaxial a C; C aciona D), $r_A=4, r_B=12, r_C=5, r_D=20\\,\\text{cm}$. Ache $\\omega_D/\\omega_A$.",
      "gab": "$1/12 \\approx 0{,}083$",
      "res": "$(4/12)\\times(5/20) = 1/3 \\times 1/4 = 1/12$."
    },
    {
      "id": "m6d2",
      "nivel": "desafiador",
      "q": "Engrenagem motora ($r_1=0{,}1\\,\\text{m}$) tem $\\alpha_1=4t\\,\\text{rad/s}^2$. Ache $\\omega_2(3\\,\\text{s})$ se $r_2=0{,}25\\,\\text{m}$ (repouso).",
      "gab": "$7{,}2\\,\\text{rad/s}$",
      "res": "$\\omega_1(3)=[2t^2]_0^3=18 \\implies \\omega_2 = 18(0{,}1/0{,}25)=7{,}2$."
    },
    {
      "id": "m6d3",
      "nivel": "desafiador",
      "q": "Em um disco de raio $R$ que rola sem deslizar a velocidade $v_{\\text{cm}}$, qual a velocidade do ponto mais alto?",
      "gab": "$2 v_{\\text{cm}}$",
      "res": "Soma de translação $+v_{\\text{cm}}$ e rotação $+\\omega R = +v_{\\text{cm}}$."
    },
    {
      "id": "m6d4",
      "nivel": "desafiador",
      "q": "Para a polia motora $r_1=0{,}1\\,\\text{m}$, $r_2=0{,}3\\,\\text{m}$ com escorregamento de $5\\%$ na correia, ache $\\omega_2$ se $\\omega_1=60\\,\\text{rad/s}$.",
      "gab": "$19\\,\\text{rad/s}$",
      "res": "$\\omega_2 = 0{,}95 \\times 60 \\times (0{,}1/0{,}3) = 19\\,\\text{rad/s}$."
    },
    {
      "id": "m6n1",
      "nivel": "basico",
      "q": "Um motor parte do repouso com $\\alpha = 4\\,\\text{rad/s}^2$. Qual $\\omega$ em $t = 5\\,\\text{s}$?",
      "alternativas": [
        "$10\\,\\text{rad/s}$",
        "$9\\,\\text{rad/s}$",
        "$20\\,\\text{rad/s}$",
        "$50\\,\\text{rad/s}$"
      ],
      "correta": 2,
      "gab": "$20\\,\\text{rad/s}$",
      "res": "$\\omega = 0 + 4(5) = 20\\,\\text{rad/s}$."
    },
    {
      "id": "m6n2",
      "nivel": "basico",
      "q": "No caso anterior, qual o deslocamento angular $\\Delta\\theta$ em $t=5\\,\\text{s}$?",
      "alternativas": [
        "$20\\,\\text{rad}$",
        "$25\\,\\text{rad}$",
        "$50\\,\\text{rad}$",
        "$100\\,\\text{rad}$"
      ],
      "correta": 2,
      "gab": "$50\\,\\text{rad}$",
      "res": "$\\Delta\\theta = \\frac{1}{2}(4)(5^2) = 50\\,\\text{rad}$."
    },
    {
      "id": "m6n3",
      "nivel": "basico",
      "q": "Uma engrenagem de $Z_1=20$ dentes a $600\\,\\text{rpm}$ aciona outra de $Z_2=60$ dentes. Qual $N_2$?",
      "alternativas": [
        "$200\\,\\text{rpm}$",
        "$1800\\,\\text{rpm}$",
        "$600\\,\\text{rpm}$",
        "$300\\,\\text{rpm}$"
      ],
      "correta": 0,
      "gab": "$200\\,\\text{rpm}$",
      "res": "$N_2 = 600(20/60) = 200\\,\\text{rpm}$."
    },
    {
      "id": "m6n4",
      "nivel": "basico",
      "q": "Em duas engrenagens externas engrenadas, o sentido de giro da movida é:",
      "alternativas": [
        "Alternado",
        "Oposto ao da motora",
        "Igual ao da motora",
        "Depende de $Z_2$"
      ],
      "correta": 1,
      "gab": "Oposto ao da motora",
      "res": "O contato direto inverte o sentido de rotação."
    },
    {
      "id": "m6n5",
      "nivel": "basico",
      "q": "Em uma correia aberta ligando polias de raios $r_1$ e $r_2$, o sentido de giro é:",
      "alternativas": [
        "O mesmo nas duas polias",
        "Sempre nulo na maior",
        "Sempre anti-horário",
        "Oposto"
      ],
      "correta": 0,
      "gab": "O mesmo nas duas polias",
      "res": "Correia aberta preserva o sentido."
    },
    {
      "id": "m6n6",
      "nivel": "basico",
      "q": "Numa correia **cruzada**, o sentido de giro entre as duas polias é:",
      "alternativas": [
        "O mesmo",
        "Indeterminado",
        "Oposto",
        "Fixo"
      ],
      "correta": 2,
      "gab": "Oposto",
      "res": "O cruzamento inverte o sentido."
    },
    {
      "id": "m6n7",
      "nivel": "basico",
      "q": "Um eixo gira a $30\\,\\text{rad/s}$ e freia com $\\alpha = -5\\,\\text{rad/s}^2$. Em quanto tempo para?",
      "alternativas": [
        "$3\\,\\text{s}$",
        "$6\\,\\text{s}$",
        "$5\\,\\text{s}$",
        "$15\\,\\text{s}$"
      ],
      "correta": 1,
      "gab": "$6\\,\\text{s}$",
      "res": "$0 = 30 - 5t \\implies t = 6\\,\\text{s}$."
    },
    {
      "id": "m6n8",
      "nivel": "basico",
      "q": "Uma polia A ($r_A = 10\\,\\text{cm}$, $\\omega_A = 40\\,\\text{rad/s}$) aciona por correia B ($r_B = 20\\,\\text{cm}$). Qual $\\omega_B$?",
      "alternativas": [
        "$20\\,\\text{rad/s}$",
        "$10\\,\\text{rad/s}$",
        "$40\\,\\text{rad/s}$",
        "$80\\,\\text{rad/s}$"
      ],
      "correta": 0,
      "gab": "$20\\,\\text{rad/s}$",
      "res": "$\\omega_B = 40(10/20) = 20\\,\\text{rad/s}$."
    },
    {
      "id": "m6n9",
      "nivel": "basico",
      "q": "Uma polia motora menor que a movida ($r_1 < r_2$) produz:",
      "alternativas": [
        "Perda de contato",
        "Redução de $\\omega$ (e aumento de torque)",
        "Aumento de $\\omega$",
        "Mesma $\\omega$"
      ],
      "correta": 1,
      "gab": "Redução de $\\omega$ (e aumento de torque)",
      "res": "$\\omega_2 = \\omega_1(r_1/r_2) < \\omega_1$."
    },
    {
      "id": "m6n10",
      "nivel": "basico",
      "q": "Para converter $\\Delta\\theta = 10\\pi\\,\\text{rad}$ em número de voltas, obtemos:",
      "alternativas": [
        "$10$ voltas",
        "$5$ voltas",
        "$2{,}5$ voltas",
        "$20$ voltas"
      ],
      "correta": 1,
      "gab": "$5$ voltas",
      "res": "$n = 10\\pi / (2\\pi) = 5$ voltas."
    },
    {
      "id": "m6n11",
      "nivel": "basico",
      "q": "A função da engrenagem intermediária (ociosa) entre A e C é:",
      "alternativas": [
        "Anular $v_t$",
        "Zerar o torque",
        "Inverter o sentido sem mudar a razão",
        "Dobrar a velocidade"
      ],
      "correta": 2,
      "gab": "Inverter o sentido sem mudar a razão",
      "res": "Na razão $\\frac{Z_B}{Z_A}\\cdot\\frac{Z_C}{Z_B} = \\frac{Z_C}{Z_A}$, $Z_B$ cancela."
    },
    {
      "id": "m6n12",
      "nivel": "basico",
      "q": "No acoplamento coaxial de dois discos A e B, vale:",
      "alternativas": [
        "$r_A = r_B$",
        "$v_A = v_B$",
        "$\\omega_A = \\omega_B$ e $\\alpha_A = \\alpha_B$",
        "$\\omega_A r_A = \\omega_B r_B$"
      ],
      "correta": 2,
      "gab": "$\\omega_A = \\omega_B$ e $\\alpha_A = \\alpha_B$",
      "res": "Mesmo eixo rígido gira junto."
    },
    {
      "id": "m6n13",
      "nivel": "basico",
      "q": "Uma polia completa $120\\,\\text{rad}$ em $4\\,\\text{s}$ com $\\omega$ constante. Qual $\\omega$?",
      "alternativas": [
        "$480\\,\\text{rad/s}$",
        "$15\\,\\text{rad/s}$",
        "$30\\,\\text{rad/s}$",
        "$60\\,\\text{rad/s}$"
      ],
      "correta": 2,
      "gab": "$30\\,\\text{rad/s}$",
      "res": "$\\omega = 120/4 = 30\\,\\text{rad/s}$."
    },
    {
      "id": "m6n14",
      "nivel": "intermediario",
      "q": "Um trem de engrenagens tem dois estágios redutores de razão $i_1 = 3$ e $i_2 = 4$. Qual a rotação de saída para entrada de $1200\\,\\text{rpm}$?",
      "alternativas": [
        "$100\\,\\text{rpm}$",
        "$171\\,\\text{rpm}$",
        "$300\\,\\text{rpm}$",
        "$400\\,\\text{rpm}$"
      ],
      "correta": 0,
      "gab": "$100\\,\\text{rpm}$",
      "res": "$i_{\\text{tot}} = 3\\times 4 = 12 \\implies N_s = 1200/12 = 100\\,\\text{rpm}$."
    },
    {
      "id": "m6n15",
      "nivel": "intermediario",
      "q": "Um disco parte de $\\omega_0 = 0$ com $\\alpha = 2\\,\\text{rad/s}^2$ até $\\omega = 12\\,\\text{rad/s}$. Qual $\\Delta\\theta$?",
      "alternativas": [
        "$24\\,\\text{rad}$",
        "$18\\,\\text{rad}$",
        "$36\\,\\text{rad}$",
        "$72\\,\\text{rad}$"
      ],
      "correta": 2,
      "gab": "$36\\,\\text{rad}$",
      "res": "$\\omega^2 = 2\\alpha\\Delta\\theta \\implies 144 = 4\\Delta\\theta \\implies \\Delta\\theta = 36\\,\\text{rad}$."
    },
    {
      "id": "m6n16",
      "nivel": "intermediario",
      "q": "Polia A ($r=0{,}1\\,\\text{m}$) gira com $\\alpha_A = 8\\,\\text{rad/s}^2$ e aciona B ($r=0{,}4\\,\\text{m}$) por correia. Qual $\\alpha_B$?",
      "alternativas": [
        "$4\\,\\text{rad/s}^2$",
        "$2\\,\\text{rad/s}^2$",
        "$32\\,\\text{rad/s}^2$",
        "$8\\,\\text{rad/s}^2$"
      ],
      "correta": 1,
      "gab": "$2\\,\\text{rad/s}^2$",
      "res": "$\\alpha_B = 8(0{,}1/0{,}4) = 2\\,\\text{rad/s}^2$."
    },
    {
      "id": "m6n17",
      "nivel": "intermediario",
      "q": "No sistema anterior, qual a aceleração tangencial da correia?",
      "alternativas": [
        "$0{,}2\\,\\text{m/s}^2$",
        "$3{,}2\\,\\text{m/s}^2$",
        "$0{,}8\\,\\text{m/s}^2$",
        "$8{,}0\\,\\text{m/s}^2$"
      ],
      "correta": 2,
      "gab": "$0{,}8\\,\\text{m/s}^2$",
      "res": "$a_t = \\alpha_A r_A = 8(0{,}1) = 0{,}8\\,\\text{m/s}^2$."
    },
    {
      "id": "m6n18",
      "nivel": "intermediario",
      "q": "Um eixo a $40\\,\\text{rad/s}$ desacelera até $10\\,\\text{rad/s}$ em $15\\,\\text{rad}$. Qual $\\alpha$?",
      "alternativas": [
        "$-50\\,\\text{rad/s}^2$",
        "$-10\\,\\text{rad/s}^2$",
        "$-100\\,\\text{rad/s}^2$",
        "$-25\\,\\text{rad/s}^2$"
      ],
      "correta": 0,
      "gab": "$-50\\,\\text{rad/s}^2$",
      "res": "$10^2 = 40^2 + 2\\alpha(15) \\implies 30\\alpha = -1500 \\implies \\alpha = -50\\,\\text{rad/s}^2$."
    },
    {
      "id": "m6n19",
      "nivel": "intermediario",
      "q": "A engrenagem 1 ($Z_1=15$) aciona 2 ($Z_2=45$) que é coaxial a 3 ($Z_3=20$), que aciona 4 ($Z_4=60$). Qual a razão total $i = \\omega_1/\\omega_4$?",
      "alternativas": [
        "$3$",
        "$12$",
        "$6$",
        "$9$"
      ],
      "correta": 3,
      "gab": "$9$",
      "res": "$i = (45/15)\\cdot(60/20) = 3\\cdot 3 = 9$."
    },
    {
      "id": "m6n20",
      "nivel": "intermediario",
      "q": "Se uma roda de bicicleta ($R=0{,}35\\,\\text{m}$) gira a $20\\,\\text{rad/s}$ sem deslizar, qual a velocidade da bike?",
      "alternativas": [
        "$7\\,\\text{m/s}$",
        "$14\\,\\text{m/s}$",
        "$3{,}5\\,\\text{m/s}$",
        "$57{,}1\\,\\text{m/s}$"
      ],
      "correta": 0,
      "gab": "$7\\,\\text{m/s}$",
      "res": "$v = \\omega R = 20(0{,}35) = 7\\,\\text{m/s}$."
    },
    {
      "id": "m6n21",
      "nivel": "desafiador",
      "q": "Um sistema composto liga motor ($Z_1=12$) → ($Z_2=36$, coaxial com $Z_3=16$) → saída ($Z_4=48$). Se o motor vai de $0$ a $1800\\,\\text{rpm}$ em $3\\,\\text{s}$, qual a rotação final da saída e sua $\\alpha$?",
      "alternativas": [
        "$600\\,\\text{rpm}$ e $20{,}9\\,\\text{rad/s}^2$",
        "$200\\,\\text{rpm}$ e $6{,}98\\,\\text{rad/s}^2$",
        "$150\\,\\text{rpm}$ e $5{,}24\\,\\text{rad/s}^2$",
        "$300\\,\\text{rpm}$ e $10{,}5\\,\\text{rad/s}^2$"
      ],
      "correta": 1,
      "gab": "$200\\,\\text{rpm}$ e $6{,}98\\,\\text{rad/s}^2$",
      "res": "$i=(36/12)(48/16)=9 \\implies N_4=200\\,\\text{rpm} = 20{,}94\\,\\text{rad/s}$; $\\alpha_4 = 20{,}94/3 = 6{,}98\\,\\text{rad/s}^2$."
    }
  ]
};
})();
