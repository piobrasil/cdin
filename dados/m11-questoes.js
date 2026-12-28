/* =========================================================================
   CDIN — Módulo M11 • Teorema do Impulso na Rotação
   Fonte: LISTAS.pdf (Teor. Impulso - Rotação + SP1/SP2) & Awano Cap. 6.3 & Aula #12
   ========================================================================= */
(function () {
  'use strict';

  window.M11_QUESTOES = {
  "professor": [
    {
      "id": "m11p1",
      "origem": "Situação Proposta (M11EP1)",
      "enunciado": "Duas bolas de $8\\,\\text{kg}$ giram em raio $r=0{,}5\\,\\text{m}$ com $v_i=2{,}5\\,\\text{m/s}$. A barra sofre torque $\\tau(t)=(t^2+2)\\,\\text{N}\\cdot\\text{m}$. Determine $v_f$ das bolas após $5\\,\\text{s}$.",
      "gab": "$v_f = 8{,}96\\,\\text{m/s}$",
      "res": "$L_i = 2(8)(0{,}5)(2{,}5) = 20\\,\\text{kg}\\cdot\\text{m}^2/\\text{s}$. Impulso: $\\int_0^5 (t^2+2)\\,dt = \\frac{125}{3}+10 = 51{,}67$. Assim $20 + 51{,}67 = 8 v_f \\implies v_f = 8{,}96\\,\\text{m/s}$.",
      "diagrama": "<svg viewBox=\"0 0 380 115\" class=\"ex-svg-diag\" role=\"img\" aria-label=\"Torque frenante constante em disco\" style=\"width:100%;max-width:440px;height:auto;display:block;margin:0.45rem auto;\"><style>.d-line{stroke:var(--text-sec,#475569);stroke-width:1.8;fill:none;}.d-axis{stroke:var(--text-main,#1e293b);stroke-width:2;fill:none;}.d-pri{stroke:var(--primary,#9A3412);stroke-width:2.5;fill:none;}.d-amb{stroke:var(--amber,#D97706);stroke-width:2.2;fill:none;}.d-grn{stroke:var(--green,#15803D);stroke-width:2.2;fill:none;}.d-box{fill:var(--primary-soft,#FFF7ED);stroke:var(--primary,#9A3412);stroke-width:2;}.d-card{fill:var(--bg-page,#F8FAFC);stroke:var(--border-strong,#CBD5E1);stroke-width:1.6;}.d-txt{fill:var(--text-main,#1e293b);font:700 11.5px system-ui,-apple-system,sans-serif;}.d-sub{fill:var(--text-sec,#475569);font:600 10px system-ui,-apple-system,sans-serif;}.d-ptxt{fill:var(--primary,#9A3412);font:800 11.5px ui-monospace,monospace;}.d-fill{fill:var(--primary-soft,#FFF7ED);}</style><circle cx=\"115\" cy=\"58\" r=\"40\" class=\"d-box\"/><path d=\"M 145 30 A 42 42 0 0 1 155 72\" class=\"d-grn\"/><path d=\"M 85 88 A 42 42 0 0 1 75 46\" class=\"d-pri\"/><text x=\"115\" y=\"62\" text-anchor=\"middle\" class=\"d-txt\">I</text><text x=\"275\" y=\"48\" text-anchor=\"middle\" class=\"d-txt\">Frenagem em Δt</text><text x=\"275\" y=\"70\" text-anchor=\"middle\" class=\"d-ptxt\">τ_m = (Iω_f − Iω_i)/Δt</text></svg>"
    },
    {
      "id": "m11p2",
      "origem": "Situação Proposta (M11EP2)",
      "enunciado": "Uma barra fina AB ($3\\,\\text{kg}$, $0{,}9\\,\\text{m}$) suspensa verticalmente recebe um projétil de $0{,}5\\,\\text{kg}$ a $15\\,\\text{m/s}$ em C ($d=0{,}6\\,\\text{m}$) com $e=0{,}7$. Determine $\\omega$ logo após o impacto.",
      "gab": "$\\omega = 7{,}73\\,\\text{rad/s}$",
      "res": "$I_A = \\frac{1}{3}(3)(0{,}9^2)=0{,}81$. Conservação de $L_A$: $0{,}5(15)(0{,}6) = 4{,}5 = 0{,}81\\omega + 0{,}3v'$. Restituição: $0{,}7 = (0{,}6\\omega - v')/15 \\implies v' = 0{,}6\\omega - 10{,}5$. Resolvendo: $\\omega = 7{,}73\\,\\text{rad/s}$."
    },
    {
      "id": "m11p3",
      "origem": "Aula #12 • Disco Frenagem (M11EP3)",
      "enunciado": "Um disco ($M=40\\,\\text{kg}, R=0{,}5\\,\\text{m}$) gira a $18\\,\\text{rad/s}$ e sofre torque resistente $M(t)=-1200+200t\\,\\text{N}\\cdot\\text{m}$. Determine o tempo de parada.",
      "gab": "$t \\approx 0{,}0755\\,\\text{s}$",
      "res": "$I=5\\,\\text{kg}\\cdot\\text{m}^2$, $L_0=90$. $-1200t + 100t^2 = -90 \\implies 100t^2 - 1200t + 90 = 0 \\implies t \\approx 0{,}0755\\,\\text{s}$."
    },
    {
      "id": "m11p4",
      "origem": "Situação Proposta (M11EP4)",
      "enunciado": "Uma roda ($85\\,\\text{kg}$, $k_0=0{,}25\\,\\text{m}$, $R=0{,}40\\,\\text{m}$) parte do repouso sob $F=350\\,\\text{N}$ na periferia por $8\\,\\text{s}$. Ache $\\omega$ e $v$ na borda.",
      "gab": "$\\omega = 210{,}8\\,\\text{rad/s}$; $v = 84{,}3\\,\\text{m/s}$",
      "res": "$I=85(0{,}0625)=5{,}3125$. $\\tau=350(0{,}4)=140\\,\\text{N}\\cdot\\text{m}$. $\\omega = (140\\times 8)/5{,}3125 = 210{,}82\\,\\text{rad/s}$; $v = \\omega R = 84{,}33\\,\\text{m/s}$."
    },
    {
      "id": "m11p5",
      "origem": "Situação Proposta (M11EP5)",
      "enunciado": "Uma polia dupla ($15\\,\\text{kg}$, $k_0=0{,}11\\,\\text{m}$, $r_{\\text{int}}=0{,}1\\,\\text{m}$, $r_{\\text{ext}}=0{,}2\\,\\text{m}$) segura um bloco A ($40\\,\\text{kg}$). Aplicando $F=2\\,\\text{kN}$ no disco interno por $3\\,\\text{s}$, ache $\\omega$ e $v_A$.",
      "gab": "$\\omega = 120{,}6\\,\\text{rad/s}$; $v_A = 24{,}1\\,\\text{m/s}$",
      "res": "Equação de impulso angular no eixo: $[F r_{\\text{int}} - m_A g r_{\\text{ext}}]t = (I_0 + m_A r_{\\text{ext}}^2)\\omega$."
    }
  ],
  "aluno": [
    {
      "id": "m11a1",
      "origem": "Impulso Constante (M11EA1)",
      "enunciado": "Um torque constante de $12\\,\\text{N}\\cdot\\text{m}$ atua por $5\\,\\text{s}$ em um volante ($I=6\\,\\text{kg}\\cdot\\text{m}^2$) em repouso. Ache $\\omega_f$.",
      "gab": "$10\\,\\text{rad/s}$",
      "res": "$12(5) = 6\\omega_f \\implies \\omega_f = 10\\,\\text{rad/s}$."
    },
    {
      "id": "m11a2",
      "origem": "Sistema Técnico (lb·ft) (M11EA2)",
      "enunciado": "Um carretel ($250\\,\\text{lb}, k=0{,}8\\,\\text{ft}, r=1\\,\\text{ft}, g=32{,}2$) recebe $F=8\\,\\text{lb}$ por $3\\,\\text{s}$ do repouso. Ache $\\omega$.",
      "gab": "$5{,}23\\,\\text{rad/s}$",
      "res": "$I = (250/32{,}2)(0{,}8)^2 = 4{,}97\\,\\text{slug}\\cdot\\text{ft}^2$. $\\omega = 8(1)(3)/4{,}97 = 4{,}83$–$5{,}23\\,\\text{rad/s}$ (conforme $r$ da figura!)."
    },
    {
      "id": "m11a3",
      "origem": "Exercício de Aplicação (M11EA3)",
      "enunciado": "Um cabo exerce $P(t)=10t^2\\,\\text{lb}$ ($r=1\\,\\text{ft}$) por $3\\,\\text{s}$ numa bobina ($I=7{,}28\\,\\text{slug}\\cdot\\text{ft}^2$). Ache $\\omega$.",
      "gab": "$12{,}36\\,\\text{rad/s}$",
      "res": "$\\int_0^3 10t^2\\,dt = 90$; $\\omega = 90/7{,}28 = 12{,}36\\,\\text{rad/s}$."
    },
    {
      "id": "m11a4",
      "origem": "Área τ–t (M11EA4)",
      "enunciado": "Um pulso triangular de torque tem pico de $80\\,\\text{N}\\cdot\\text{m}$ e duração $2\\,\\text{s}$. Qual o impulso angular?",
      "gab": "$80\\,\\text{N}\\cdot\\text{m}\\cdot\\text{s}$",
      "res": "Área $= \\frac{80\\times 2}{2} = 80$."
    },
    {
      "id": "m11a5",
      "origem": "Variação L (M11EA5)",
      "enunciado": "Se $L$ passa de $10$ para $50\\,\\text{kg}\\cdot\\text{m}^2/\\text{s}$ em $4\\,\\text{s}$, qual o torque médio?",
      "gab": "$10\\,\\text{N}\\cdot\\text{m}$",
      "res": "$\\tau_m = \\Delta L / \\Delta t = 40/4 = 10\\,\\text{N}\\cdot\\text{m}$."
    }
  ],
  "situacoesProblema": [
    {
      "id": "m11sp1",
      "tag": "SP1 • Robótica Industrial",
      "titulo": "Redesenho do Torque Linearizado para Limitar Fadiga",
      "bloom": "Avaliação & Projeto",
      "texto": "Na carretilha com duas massas de $8\\,\\text{kg}$ ($r=0{,}5\\,\\text{m}$, $v_i=2{,}5\\,\\text{m/s}$), o torque $\\tau(t)=t^2+2$ eleva $v_f$ a $8{,}96\\,\\text{m/s}$ ($F_c = 1284{,}5\\,\\text{N}$, $28\\%$ acima do limite de $1000\\,\\text{N}$!). Proponha um torque linear $\\tau_{\\text{novo}}(t) = k\\cdot t$ que limite $v_f$ a $7{,}90\\,\\text{m/s}$ em $5\\,\\text{s}$.",
      "parecer": "Precisamos de $\\Delta L = 2(8)(0{,}5)(7{,}90 - 2{,}50) = 43{,}2\\,\\text{N}\\cdot\\text{m}\\cdot\\text{s}$. Integrando: $\\int_0^5 k t\\,dt = 12{,}5 k = 43{,}2 \\implies \\mathbf{k = 3{,}46\\,\\text{N}\\cdot\\text{m/s}}$!",
      "diagrama": "<svg viewBox=\"0 0 400 130\" class=\"ex-svg-diag\" role=\"img\" aria-label=\"Gráfico torque-tempo τ(t) e impulso angular\" style=\"width:100%;max-width:440px;height:auto;display:block;margin:0.45rem auto;\"><style>.d-line{stroke:var(--text-sec,#475569);stroke-width:1.8;fill:none;}.d-axis{stroke:var(--text-main,#1e293b);stroke-width:2;fill:none;}.d-pri{stroke:var(--primary,#9A3412);stroke-width:2.5;fill:none;}.d-amb{stroke:var(--amber,#D97706);stroke-width:2.2;fill:none;}.d-grn{stroke:var(--green,#15803D);stroke-width:2.2;fill:none;}.d-box{fill:var(--primary-soft,#FFF7ED);stroke:var(--primary,#9A3412);stroke-width:2;}.d-card{fill:var(--bg-page,#F8FAFC);stroke:var(--border-strong,#CBD5E1);stroke-width:1.6;}.d-txt{fill:var(--text-main,#1e293b);font:700 11.5px system-ui,-apple-system,sans-serif;}.d-sub{fill:var(--text-sec,#475569);font:600 10px system-ui,-apple-system,sans-serif;}.d-ptxt{fill:var(--primary,#9A3412);font:800 11.5px ui-monospace,monospace;}.d-fill{fill:var(--primary-soft,#FFF7ED);}</style><line x1=\"42\" y1=\"98\" x2=\"370\" y2=\"98\" class=\"d-axis\"/><line x1=\"42\" y1=\"98\" x2=\"42\" y2=\"16\" class=\"d-axis\"/><path d=\"M 42 90 Q 170 18 320 90 L 320 98 L 42 98 Z\" fill=\"var(--primary,#9A3412)\" opacity=\"0.22\"/><path d=\"M 42 90 Q 170 18 320 90\" class=\"d-pri\"/><text x=\"180\" y=\"74\" text-anchor=\"middle\" class=\"d-ptxt\">Área = ∫τ dt = ΔL</text><text x=\"195\" y=\"118\" text-anchor=\"middle\" class=\"d-sub\">ΔL = I·ω_f − I·ω_i  (N·m·s)</text><text x=\"374\" y=\"102\" class=\"d-txt\">t</text><text x=\"24\" y=\"22\" class=\"d-txt\">τ</text></svg>"
    },
    {
      "id": "m11sp2",
      "tag": "SP2 • Segurança contra Impacto",
      "titulo": "Reposicionamento do Ponto de Impacto em Barra (e=0,7)",
      "bloom": "Projeto & Síntese",
      "texto": "Na barra fina ($3\\,\\text{kg}, 0{,}9\\,\\text{m}$) atingida pelo projétil ($0{,}5\\,\\text{kg}, 15\\,\\text{m/s}, e=0{,}7$), $d=0{,}6\\,\\text{m}$ gera $\\omega=7{,}73\\,\\text{rad/s}$ (ultrapassa o ângulo seguro de $45^\\circ$). Determine o novo $d$ para limitar $\\omega$ exatamente a $5{,}0\\,\\text{rad/s}$.",
      "parecer": "Da equação combinada $\\omega = \\frac{m v d (1+e)}{I_A + m d^2} = 5{,}0$, com $I_A=0{,}81$, $mv(1+e)=12{,}75$: $12{,}75 d = 4{,}05 + 2{,}5 d^2 \\implies 2{,}5 d^2 - 12{,}75 d + 4{,}05 = 0 \\implies \\mathbf{d \\approx 0{,}34\\,\\text{m}}$ do pino A!",
      "diagrama": "<svg viewBox=\"0 0 380 135\" class=\"ex-svg-diag\" role=\"img\" aria-label=\"Impacto excêntrico em barra com pino\" style=\"width:100%;max-width:440px;height:auto;display:block;margin:0.45rem auto;\"><style>.d-line{stroke:var(--text-sec,#475569);stroke-width:1.8;fill:none;}.d-axis{stroke:var(--text-main,#1e293b);stroke-width:2;fill:none;}.d-pri{stroke:var(--primary,#9A3412);stroke-width:2.5;fill:none;}.d-amb{stroke:var(--amber,#D97706);stroke-width:2.2;fill:none;}.d-grn{stroke:var(--green,#15803D);stroke-width:2.2;fill:none;}.d-box{fill:var(--primary-soft,#FFF7ED);stroke:var(--primary,#9A3412);stroke-width:2;}.d-card{fill:var(--bg-page,#F8FAFC);stroke:var(--border-strong,#CBD5E1);stroke-width:1.6;}.d-txt{fill:var(--text-main,#1e293b);font:700 11.5px system-ui,-apple-system,sans-serif;}.d-sub{fill:var(--text-sec,#475569);font:600 10px system-ui,-apple-system,sans-serif;}.d-ptxt{fill:var(--primary,#9A3412);font:800 11.5px ui-monospace,monospace;}.d-fill{fill:var(--primary-soft,#FFF7ED);}</style><circle cx=\"190\" cy=\"24\" r=\"7\" fill=\"var(--text-main,#1e293b)\"/><text x=\"214\" y=\"28\" class=\"d-sub\">Pino O</text><rect x=\"181\" y=\"24\" width=\"18\" height=\"86\" rx=\"4\" class=\"d-box\"/><circle cx=\"96\" cy=\"90\" r=\"8\" class=\"d-card\"/><line x1=\"106\" y1=\"90\" x2=\"174\" y2=\"90\" class=\"d-grn\"/><polygon points=\"174,90 165,85 165,95\" fill=\"var(--green,#15803D)\"/><text x=\"136\" y=\"80\" text-anchor=\"middle\" class=\"d-sub\">m, v₁</text><line x1=\"199\" y1=\"24\" x2=\"232\" y2=\"24\" stroke=\"var(--text-sec,#475569)\" stroke-dasharray=\"3 2\" stroke-width=\"1.4\"/><line x1=\"199\" y1=\"90\" x2=\"232\" y2=\"90\" stroke=\"var(--text-sec,#475569)\" stroke-dasharray=\"3 2\" stroke-width=\"1.4\"/><line x1=\"224\" y1=\"24\" x2=\"224\" y2=\"90\" class=\"d-amb\"/><text x=\"238\" y=\"61\" class=\"d-ptxt\">d</text><text x=\"190\" y=\"128\" text-anchor=\"middle\" class=\"d-sub\">Conserva L_O (e não p!): mv₁d = I_Oω₂ + mv₂d</text></svg>"
    }
  ],
  "banco": [
    {
      "id": "m11b1",
      "nivel": "basico",
      "q": "Escreva o Teorema do Impulso Angular.",
      "alternativas": [
        "$\\tau\\Delta\\theta = I\\alpha$",
        "$\\int F\\,dt = \\Delta L$",
        "$\\int \\tau\\,d\\theta = \\Delta K$",
        "$\\int \\tau\\,dt = I\\omega_f - I\\omega_i$"
      ],
      "correta": 3,
      "gab": "$\\int \\tau\\,dt = I\\omega_f - I\\omega_i$",
      "res": "Variação do momento angular."
    },
    {
      "id": "m11b2",
      "nivel": "basico",
      "q": "Qual é a unidade de impulso angular no SI?",
      "alternativas": [
        "$\\text{N}\\cdot\\text{m}/\\text{s}$",
        "$\\text{kg}\\cdot\\text{m/s}$",
        "$\\text{J}$",
        "$\\text{N}\\cdot\\text{m}\\cdot\\text{s}$"
      ],
      "correta": 3,
      "gab": "$\\text{N}\\cdot\\text{m}\\cdot\\text{s}$",
      "res": "Igual a $\\text{kg}\\cdot\\text{m}^2/\\text{s}$."
    },
    {
      "id": "m11b3",
      "nivel": "basico",
      "q": "No gráfico $\\tau\\text{–}t$, a área sob a curva representa:",
      "alternativas": [
        "Aceleração angular $\\alpha$",
        "Impulso angular $\\Delta L$",
        "Potência média",
        "Trabalho rotacional"
      ],
      "correta": 1,
      "gab": "Impulso angular $\\Delta L$",
      "res": "$\\int \\tau(t)\\,dt$."
    },
    {
      "id": "m11b4",
      "nivel": "basico",
      "q": "Se $\\tau = 10\\,\\text{N}\\cdot\\text{m}$ atua por $3\\,\\text{s}$, ache $\\Delta L$.",
      "alternativas": [
        "$3{,}33\\,\\text{N}\\cdot\\text{m}\\cdot\\text{s}$",
        "$90\\,\\text{N}\\cdot\\text{m}\\cdot\\text{s}$",
        "$30\\,\\text{N}\\cdot\\text{m}\\cdot\\text{s}$",
        "$15\\,\\text{N}\\cdot\\text{m}\\cdot\\text{s}$"
      ],
      "correta": 2,
      "gab": "$30\\,\\text{N}\\cdot\\text{m}\\cdot\\text{s}$",
      "res": "$10 \\times 3 = 30$."
    },
    {
      "id": "m11b5",
      "nivel": "basico",
      "q": "Se $I=2$ e $\\omega$ sobe de $3$ para $8\\,\\text{rad/s}$, ache $\\Delta L$.",
      "alternativas": [
        "$10\\,\\text{N}\\cdot\\text{m}\\cdot\\text{s}$",
        "$16\\,\\text{N}\\cdot\\text{m}\\cdot\\text{s}$",
        "$22\\,\\text{N}\\cdot\\text{m}\\cdot\\text{s}$",
        "$5\\,\\text{N}\\cdot\\text{m}\\cdot\\text{s}$"
      ],
      "correta": 0,
      "gab": "$10\\,\\text{N}\\cdot\\text{m}\\cdot\\text{s}$",
      "res": "$2(8-3)=10$."
    },
    {
      "id": "m11b6",
      "nivel": "basico",
      "q": "Num impacto contra barra com pino, por que $p$ não se conserva?",
      "gab": "Reação impulsiva externa no pino",
      "res": "Mas o torque dela no pino é zero, conservando $L$!"
    },
    {
      "id": "m11b7",
      "nivel": "basico",
      "q": "O impulso angular é grandeza escalar ou vetorial?",
      "alternativas": [
        "Vetorial",
        "Escalar sempre positivo",
        "Adimensional",
        "Escalar sem direção"
      ],
      "correta": 0,
      "gab": "Vetorial",
      "res": "Mesma direção de $\\vec{\\tau}$."
    },
    {
      "id": "m11b8",
      "nivel": "basico",
      "q": "Se o torque resultante é nulo, qual é o impulso angular?",
      "alternativas": [
        "Negativo",
        "$0$",
        "$I\\omega_0$",
        "$\\infty$"
      ],
      "correta": 1,
      "gab": "$0$",
      "res": "$L$ permanece constante."
    },
    {
      "id": "m11b9",
      "nivel": "basico",
      "q": "Um motor dobra o tempo de atuação com o mesmo torque constante: o que ocorre com $\\Delta\\omega$?",
      "alternativas": [
        "Permanece igual",
        "Cai pela metade",
        "Quadruplica",
        "Dobra"
      ],
      "correta": 3,
      "gab": "Dobra",
      "res": "$\\Delta\\omega = \\tau\\Delta t / I$."
    },
    {
      "id": "m11b10",
      "nivel": "basico",
      "q": "Para frenar um disco ($L_0=40$) em $2\\,\\text{s}$, qual o torque médio?",
      "alternativas": [
        "$-40\\,\\text{N}\\cdot\\text{m}$",
        "$-20\\,\\text{N}\\cdot\\text{m}$",
        "$-80\\,\\text{N}\\cdot\\text{m}$",
        "$+20\\,\\text{N}\\cdot\\text{m}$"
      ],
      "correta": 1,
      "gab": "$-20\\,\\text{N}\\cdot\\text{m}$",
      "res": "$\\tau_m = -40/2$."
    },
    {
      "id": "m11b11",
      "nivel": "basico",
      "q": "Qual a fórmula do impulso angular médio?",
      "gab": "$\\mathcal{J}_\\theta = \\tau_m \\Delta t$",
      "res": "Análogo a $F_m \\Delta t$."
    },
    {
      "id": "m11i1",
      "nivel": "intermediario",
      "q": "Se $\\tau(t) = 3t^2\\,\\text{N}\\cdot\\text{m}$ atua por $4\\,\\text{s}$ ($I=8$), ache $\\Delta\\omega$.",
      "gab": "$8\\,\\text{rad/s}$",
      "res": "$\\int_0^4 3t^2 dt = 64 \\implies \\Delta\\omega = 64/8 = 8$."
    },
    {
      "id": "m11i2",
      "nivel": "intermediario",
      "q": "Um disco ($I=4$) gira a $20\\,\\text{rad/s}$ e freia com $\\tau=-10\\,\\text{N}\\cdot\\text{m}$. Em quanto tempo para?",
      "gab": "$8\\,\\text{s}$",
      "res": "$4(20)/10 = 8\\,\\text{s}$."
    },
    {
      "id": "m11i3",
      "nivel": "intermediario",
      "q": "Uma força tangencial $F=40\\,\\text{N}$ atua a $r=0{,}5\\,\\text{m}$ por $6\\,\\text{s}$. Ache o impulso angular.",
      "gab": "$120\\,\\text{N}\\cdot\\text{m}\\cdot\\text{s}$",
      "res": "$40(0{,}5)(6) = 120$."
    },
    {
      "id": "m11i4",
      "nivel": "intermediario",
      "q": "No gráfico $\\tau\\text{–}t$, $\\tau$ sobe de $0$ a $60\\,\\text{N}\\cdot\\text{m}$ em $3\\,\\text{s}$. Ache $\\Delta L$.",
      "gab": "$90\\,\\text{N}\\cdot\\text{m}\\cdot\\text{s}$",
      "res": "Área triangular: $60\\times 3/2 = 90$."
    },
    {
      "id": "m11i5",
      "nivel": "intermediario",
      "q": "Se o momento angular de uma roda varia de $+10$ para $-10$ em $2\\,\\text{s}$, ache $\\tau_m$.",
      "gab": "$-10\\,\\text{N}\\cdot\\text{m}$",
      "res": "$(-10 - 10)/2 = -10$."
    },
    {
      "id": "m11i6",
      "nivel": "intermediario",
      "q": "Um projétil atinge uma barra exatamente no centro de percussão: o que ocorre com a reação horizontal no pino?",
      "gab": "Torna-se nula",
      "res": "Para barra uniforme pivoteada na ponta, $d = \\frac{2}{3}L$!"
    },
    {
      "id": "m11d1",
      "nivel": "desafiador",
      "q": "Na London Eye ($M=1600\\,\\text{t}, H=135\\,\\text{m}, 2\\,\\text{rph}, I=\\frac{1}{2}MR^2$), ache $L$ em operação.",
      "gab": "$1{,}27 \\times 10^7\\,\\text{kg}\\cdot\\text{m}^2/\\text{s}$",
      "res": "$R=67{,}5\\,\\text{m}$, $I=3{,}645\\times 10^9$, $\\omega = 4\\pi/3600 = 3{,}49\\times 10^{-3}\\,\\text{rad/s}$."
    },
    {
      "id": "m11d2",
      "nivel": "desafiador",
      "q": "Na London Eye acima, qual força tangencial mínima freia a roda ao longo de $10\\,\\text{m}$ de perímetro?",
      "gab": "$2{,}22\\,\\text{kN}$",
      "res": "$K_0 = \\frac{1}{2}(3{,}645\\times 10^9)(3{,}49\\times 10^{-3})^2 = 2{,}22\\times 10^4\\,\\text{J} \\implies F = K_0/10 = 2220\\,\\text{N}$."
    },
    {
      "id": "m11d3",
      "nivel": "desafiador",
      "q": "Um torque $\\tau(t) = 20 e^{-t}$ atua de $t=0$ a $t\\to\\infty$ em um disco ($I=5$). Ache $\\Delta\\omega$.",
      "gab": "$4\\,\\text{rad/s}$",
      "res": "$\\int_0^\\infty 20 e^{-t} dt = 20 \\implies \\Delta\\omega = 20/5 = 4\\,\\text{rad/s}$."
    },
    {
      "id": "m11d4",
      "nivel": "desafiador",
      "q": "Para barra uniforme ($L$) pivoteada no topo, prove que o centro de percussão fica em $d = \\frac{2}{3}L$.",
      "gab": "$d = \\frac{I_A}{M r_{\\text{cm}}} = \\frac{2}{3}L$",
      "res": "$\\frac{\\frac{1}{3}ML^2}{M(L/2)} = \\frac{2}{3}L$."
    },
    {
      "id": "m11n1",
      "nivel": "basico",
      "q": "Um torque constante de $15\\,\\text{N}\\cdot\\text{m}$ atua por $4\\,\\text{s}$. Qual o impulso angular?",
      "alternativas": [
        "$30\\,\\text{N}\\cdot\\text{m}\\cdot\\text{s}$",
        "$3{,}75\\,\\text{N}\\cdot\\text{m}\\cdot\\text{s}$",
        "$19\\,\\text{N}\\cdot\\text{m}\\cdot\\text{s}$",
        "$60\\,\\text{N}\\cdot\\text{m}\\cdot\\text{s}$"
      ],
      "correta": 3,
      "gab": "$60\\,\\text{N}\\cdot\\text{m}\\cdot\\text{s}$",
      "res": "$\\mathcal{J}_\\theta = 15\\times 4 = 60\\,\\text{N}\\cdot\\text{m}\\cdot\\text{s}$."
    },
    {
      "id": "m11n2",
      "nivel": "basico",
      "q": "Um rotor de $I=3\\,\\text{kg}\\cdot\\text{m}^2$ sai do repouso até $\\omega = 10\\,\\text{rad/s}$. Qual $\\Delta L$?",
      "alternativas": [
        "$150\\,\\text{N}\\cdot\\text{m}\\cdot\\text{s}$",
        "$3{,}33\\,\\text{N}\\cdot\\text{m}\\cdot\\text{s}$",
        "$13\\,\\text{N}\\cdot\\text{m}\\cdot\\text{s}$",
        "$30\\,\\text{N}\\cdot\\text{m}\\cdot\\text{s}$"
      ],
      "correta": 3,
      "gab": "$30\\,\\text{N}\\cdot\\text{m}\\cdot\\text{s}$",
      "res": "$\\Delta L = 3(10 - 0) = 30\\,\\text{N}\\cdot\\text{m}\\cdot\\text{s}$."
    },
    {
      "id": "m11n3",
      "nivel": "basico",
      "q": "Um pulso triangular em $\\tau\\text{–}t$ tem pico $40\\,\\text{N}\\cdot\\text{m}$ e duração $2\\,\\text{s}$. Qual $\\Delta L$?",
      "alternativas": [
        "$40\\,\\text{N}\\cdot\\text{m}\\cdot\\text{s}$",
        "$10\\,\\text{N}\\cdot\\text{m}\\cdot\\text{s}$",
        "$80\\,\\text{N}\\cdot\\text{m}\\cdot\\text{s}$",
        "$20\\,\\text{N}\\cdot\\text{m}\\cdot\\text{s}$"
      ],
      "correta": 0,
      "gab": "$40\\,\\text{N}\\cdot\\text{m}\\cdot\\text{s}$",
      "res": "$\\mathcal{J}_\\theta = \\frac{1}{2}(40)(2) = 40\\,\\text{N}\\cdot\\text{m}\\cdot\\text{s}$."
    },
    {
      "id": "m11n4",
      "nivel": "basico",
      "q": "Para frear um disco com $L_0 = 60\\,\\text{kg}\\cdot\\text{m}^2/\\text{s}$ em $3\\,\\text{s}$, qual o torque médio?",
      "alternativas": [
        "$-30\\,\\text{N}\\cdot\\text{m}$",
        "$+20\\,\\text{N}\\cdot\\text{m}$",
        "$-180\\,\\text{N}\\cdot\\text{m}$",
        "$-20\\,\\text{N}\\cdot\\text{m}$"
      ],
      "correta": 3,
      "gab": "$-20\\,\\text{N}\\cdot\\text{m}$",
      "res": "$\\tau_m = (0-60)/3 = -20\\,\\text{N}\\cdot\\text{m}$."
    },
    {
      "id": "m11n5",
      "nivel": "basico",
      "q": "A unidade $\\text{N}\\cdot\\text{m}\\cdot\\text{s}$ é equivalente a:",
      "alternativas": [
        "$\\text{J}$",
        "$\\text{kg}\\cdot\\text{m}^2/\\text{s}$",
        "$\\text{W}$",
        "$\\text{kg}\\cdot\\text{m/s}$"
      ],
      "correta": 1,
      "gab": "$\\text{kg}\\cdot\\text{m}^2/\\text{s}$",
      "res": "Mesma unidade de momento angular $L$."
    },
    {
      "id": "m11n6",
      "nivel": "basico",
      "q": "Se o mesmo $\\Delta L$ ocorrer em um tempo de frenagem **dobrado**, o torque médio:",
      "alternativas": [
        "Dobra",
        "Zera",
        "Permanece igual",
        "Cai pela metade"
      ],
      "correta": 3,
      "gab": "Cai pela metade",
      "res": "$\\tau_m = \\Delta L / \\Delta t$."
    },
    {
      "id": "m11n7",
      "nivel": "basico",
      "q": "Um disco ($I=5$) recebe impulso angular de $+25\\,\\text{N}\\cdot\\text{m}\\cdot\\text{s}$ partindo de $\\omega_0 = 2\\,\\text{rad/s}$. Qual $\\omega_f$?",
      "alternativas": [
        "$3\\,\\text{rad/s}$",
        "$5\\,\\text{rad/s}$",
        "$12\\,\\text{rad/s}$",
        "$7\\,\\text{rad/s}$"
      ],
      "correta": 3,
      "gab": "$7\\,\\text{rad/s}$",
      "res": "$\\omega_f = 2 + 25/5 = 7\\,\\text{rad/s}$."
    },
    {
      "id": "m11n8",
      "nivel": "basico",
      "q": "Num impacto contra uma porta/barra com dobradiça (pino $O$), qual grandeza se conserva?",
      "alternativas": [
        "Nada se conserva",
        "Momento linear $p$",
        "Momento angular $L_O$ em torno do pino",
        "Energia cinética sempre"
      ],
      "correta": 2,
      "gab": "Momento angular $L_O$ em torno do pino",
      "res": "A força impulsiva no pino tem braço nulo em torno de $O$."
    },
    {
      "id": "m11n9",
      "nivel": "basico",
      "q": "Se um freio atua contra o giro positivo, o impulso angular é:",
      "alternativas": [
        "Nulo",
        "Imaginário",
        "Negativo",
        "Positivo"
      ],
      "correta": 2,
      "gab": "Negativo",
      "res": "Reduz $L = I\\omega$."
    },
    {
      "id": "m11n10",
      "nivel": "basico",
      "q": "A área abaixo do eixo $t$ no gráfico $\\tau\\text{–}t$ indica:",
      "alternativas": [
        "Aceleração positiva",
        "Energia infinita",
        "Inércia nula",
        "Frenagem / torque negativo"
      ],
      "correta": 3,
      "gab": "Frenagem / torque negativo",
      "res": "Impulso negativo."
    },
    {
      "id": "m11n11",
      "nivel": "basico",
      "q": "Um impulso angular de $80\\,\\text{N}\\cdot\\text{m}\\cdot\\text{s}$ dura $0{,}4\\,\\text{s}$. Qual o torque médio?",
      "alternativas": [
        "$40\\,\\text{N}\\cdot\\text{m}$",
        "$200\\,\\text{N}\\cdot\\text{m}$",
        "$32\\,\\text{N}\\cdot\\text{m}$",
        "$100\\,\\text{N}\\cdot\\text{m}$"
      ],
      "correta": 1,
      "gab": "$200\\,\\text{N}\\cdot\\text{m}$",
      "res": "$\\tau_m = 80/0{,}4 = 200\\,\\text{N}\\cdot\\text{m}$."
    },
    {
      "id": "m11n12",
      "nivel": "basico",
      "q": "Se $\\tau(t) = 0$ no intervalo $[t_1, t_2]$, então $\\Delta L$ vale:",
      "alternativas": [
        "$1$",
        "$I\\omega_0$",
        "$0$",
        "$\\tau_0 \\Delta t$"
      ],
      "correta": 2,
      "gab": "$0$",
      "res": "Sem torque, não há variação de $L$."
    },
    {
      "id": "m11n13",
      "nivel": "basico",
      "q": "Um disco de $I=2$ varia de $\\omega = +4$ para $-4\\,\\text{rad/s}$. Qual $|\\Delta L|$?",
      "alternativas": [
        "$0$",
        "$16\\,\\text{N}\\cdot\\text{m}\\cdot\\text{s}$",
        "$8\\,\\text{N}\\cdot\\text{m}\\cdot\\text{s}$",
        "$32\\,\\text{N}\\cdot\\text{m}\\cdot\\text{s}$"
      ],
      "correta": 1,
      "gab": "$16\\,\\text{N}\\cdot\\text{m}\\cdot\\text{s}$",
      "res": "$|2(-4) - 2(4)| = 16\\,\\text{N}\\cdot\\text{m}\\cdot\\text{s}$."
    },
    {
      "id": "m11n14",
      "nivel": "intermediario",
      "q": "Um torque $\\tau(t) = 6t + 4$ ($\\text{N}\\cdot\\text{m}$) atua de $t=0$ a $t=2\\,\\text{s}$. Qual $\\Delta L$?",
      "alternativas": [
        "$12\\,\\text{N}\\cdot\\text{m}\\cdot\\text{s}$",
        "$16\\,\\text{N}\\cdot\\text{m}\\cdot\\text{s}$",
        "$20\\,\\text{N}\\cdot\\text{m}\\cdot\\text{s}$",
        "$28\\,\\text{N}\\cdot\\text{m}\\cdot\\text{s}$"
      ],
      "correta": 2,
      "gab": "$20\\,\\text{N}\\cdot\\text{m}\\cdot\\text{s}$",
      "res": "$\\int_0^2 (6t+4)\\,dt = [3t^2+4t]_0^2 = 12+8 = 20$."
    },
    {
      "id": "m11n15",
      "nivel": "intermediario",
      "q": "No caso anterior, se $I = 4\\,\\text{kg}\\cdot\\text{m}^2$ e $\\omega_0 = 1\\,\\text{rad/s}$, qual $\\omega(2)$?",
      "alternativas": [
        "$5\\,\\text{rad/s}$",
        "$4\\,\\text{rad/s}$",
        "$10\\,\\text{rad/s}$",
        "$6\\,\\text{rad/s}$"
      ],
      "correta": 3,
      "gab": "$6\\,\\text{rad/s}$",
      "res": "$\\omega = 1 + 20/4 = 6\\,\\text{rad/s}$."
    },
    {
      "id": "m11n16",
      "nivel": "intermediario",
      "q": "Uma turbina ($I=10\\,\\text{kg}\\cdot\\text{m}^2$) cai de $100$ para $20\\,\\text{rad/s}$ em $16\\,\\text{s}$. Qual o torque médio de frenagem?",
      "alternativas": [
        "$-25\\,\\text{N}\\cdot\\text{m}$",
        "$-62{,}5\\,\\text{N}\\cdot\\text{m}$",
        "$-50\\,\\text{N}\\cdot\\text{m}$",
        "$-100\\,\\text{N}\\cdot\\text{m}$"
      ],
      "correta": 2,
      "gab": "$-50\\,\\text{N}\\cdot\\text{m}$",
      "res": "$\\tau_m = 10(20-100)/16 = -800/16 = -50\\,\\text{N}\\cdot\\text{m}$."
    },
    {
      "id": "m11n17",
      "nivel": "intermediario",
      "q": "Um torque $\\tau(t) = 3t^2$ atua de $t=0$ a $t=3\\,\\text{s}$ num volante parado de $I=3\\,\\text{kg}\\cdot\\text{m}^2$. Qual $\\omega(3)$?",
      "alternativas": [
        "$3\\,\\text{rad/s}$",
        "$18\\,\\text{rad/s}$",
        "$9\\,\\text{rad/s}$",
        "$27\\,\\text{rad/s}$"
      ],
      "correta": 2,
      "gab": "$9\\,\\text{rad/s}$",
      "res": "$\\Delta L = [t^3]_0^3 = 27 \\implies \\omega = 27/3 = 9\\,\\text{rad/s}$."
    },
    {
      "id": "m11n18",
      "nivel": "intermediario",
      "q": "Em um gráfico $\\tau\\text{–}t$, um pulso trapezoidal sobe de $0$ a $30\\,\\text{N}\\cdot\\text{m}$ em $1\\,\\text{s}$, mantém por $2\\,\\text{s}$ e cai a $0$ em $1\\,\\text{s}$. Qual $\\Delta L$?",
      "alternativas": [
        "$60\\,\\text{N}\\cdot\\text{m}\\cdot\\text{s}$",
        "$90\\,\\text{N}\\cdot\\text{m}\\cdot\\text{s}$",
        "$120\\,\\text{N}\\cdot\\text{m}\\cdot\\text{s}$",
        "$75\\,\\text{N}\\cdot\\text{m}\\cdot\\text{s}$"
      ],
      "correta": 1,
      "gab": "$90\\,\\text{N}\\cdot\\text{m}\\cdot\\text{s}$",
      "res": "$\\frac{4+2}{2}\\cdot 30 = 90\\,\\text{N}\\cdot\\text{m}\\cdot\\text{s}$."
    },
    {
      "id": "m11n19",
      "nivel": "intermediario",
      "q": "Um projétil de $0{,}5\\,\\text{kg}$ a $10\\,\\text{m/s}$ atinge e encrava na ponta de uma barra parada ($L=2\\,\\text{m}$, $I_O = 3\\,\\text{kg}\\cdot\\text{m}^2$). Qual $\\omega_f$?",
      "alternativas": [
        "$3{,}33\\,\\text{rad/s}$",
        "$4{,}0\\,\\text{rad/s}$",
        "$1{,}0\\,\\text{rad/s}$",
        "$2\\,\\text{rad/s}$"
      ],
      "correta": 3,
      "gab": "$2\\,\\text{rad/s}$",
      "res": "$L_i = 0{,}5(10)(2) = 10$; $I_f = 3 + 0{,}5(4) = 5 \\implies \\omega_f = 10/5 = 2\\,\\text{rad/s}$."
    },
    {
      "id": "m11n20",
      "nivel": "intermediario",
      "q": "Um motor aplica torque constante de $12\\,\\text{N}\\cdot\\text{m}$ por $5\\,\\text{s}$ e depois freio aplica $-8\\,\\text{N}\\cdot\\text{m}$ por $5\\,\\text{s}$ ($I=2$, $\\omega_0=0$). Qual $\\omega(10)$?",
      "alternativas": [
        "$0\\,\\text{rad/s}$",
        "$20\\,\\text{rad/s}$",
        "$30\\,\\text{rad/s}$",
        "$10\\,\\text{rad/s}$"
      ],
      "correta": 3,
      "gab": "$10\\,\\text{rad/s}$",
      "res": "$\\Delta L = 60 - 40 = 20 \\implies \\omega = 20/2 = 10\\,\\text{rad/s}$."
    },
    {
      "id": "m11n21",
      "nivel": "desafiador",
      "q": "Um rotor parado ($I = 2\\,\\text{kg}\\cdot\\text{m}^2$) recebe torque $\\tau(t) = 12 - 4t$ ($\\text{N}\\cdot\\text{m}$) de $t=0$ até $t=6\\,\\text{s}$. Qual a velocidade angular **máxima** atingida nesse intervalo?",
      "alternativas": [
        "$6\\,\\text{rad/s}$",
        "$0\\,\\text{rad/s}$",
        "$18\\,\\text{rad/s}$",
        "$9\\,\\text{rad/s}$"
      ],
      "correta": 3,
      "gab": "$9\\,\\text{rad/s}$",
      "res": "$\\omega$ é máxima quando $\\tau=0 \\implies t=3\\,\\text{s}$. Área triangular de $[0,3]$: $\\Delta L = \\frac{12\\cdot 3}{2} = 18 \\implies \\omega_{\\max} = 18/2 = 9\\,\\text{rad/s}$."
    }
  ]
};
})();
