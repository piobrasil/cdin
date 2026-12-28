/* =========================================================================
   CDIN — Módulo M5 • Rotação de Partículas (Cinemática Angular)
   Fonte: LISTAS.pdf (Rotação parte 1) & Awano Cap. 4.1.1–4.1.6 & Aula #6
   ========================================================================= */
(function () {
  'use strict';

  window.M5_QUESTOES = {
  "professor": [
    {
      "id": "m5p1",
      "origem": "Aula #6 • Centrífuga (M5EP1)",
      "enunciado": "Uma centrífuga de laboratório com amostras a $r = 0{,}18\\,\\text{m}$ parte do repouso e atinge $2400\\,\\text{rpm}$ em $20\\,\\text{s}$. Determine $\\omega$, $\\alpha$, o nº de voltas, $v$, $a_t$ e $a_c$ em regime.",
      "gab": "$\\omega=251{,}3\\,\\text{rad/s}$; $\\alpha=12{,}57\\,\\text{rad/s}^2$; $400\\,\\text{voltas}$; $v=45{,}2\\,\\text{m/s}$; $a_t=2{,}26\\,\\text{m/s}^2$; $a_c=11.370\\,\\text{m/s}^2$",
      "res": "$\\omega = 2\\pi(2400)/60 = 80\\pi \\approx 251{,}3\\,\\text{rad/s}$; $\\alpha = \\omega/20 = 12{,}57\\,\\text{rad/s}^2$; $N = \\frac{\\omega t}{4\\pi} = 400$ voltas; $a_c = \\omega^2 r \\approx 1159\\,g$!",
      "diagrama": "<svg viewBox=\"0 0 360 115\" class=\"ex-svg-diag\" role=\"img\" aria-label=\"Relação linear-angular v = ωr\" style=\"width:100%;max-width:440px;height:auto;display:block;margin:0.45rem auto;\"><style>.d-line{stroke:var(--text-sec,#475569);stroke-width:1.8;fill:none;}.d-axis{stroke:var(--text-main,#1e293b);stroke-width:2;fill:none;}.d-pri{stroke:var(--primary,#9A3412);stroke-width:2.5;fill:none;}.d-amb{stroke:var(--amber,#D97706);stroke-width:2.2;fill:none;}.d-grn{stroke:var(--green,#15803D);stroke-width:2.2;fill:none;}.d-box{fill:var(--primary-soft,#FFF7ED);stroke:var(--primary,#9A3412);stroke-width:2;}.d-card{fill:var(--bg-page,#F8FAFC);stroke:var(--border-strong,#CBD5E1);stroke-width:1.6;}.d-txt{fill:var(--text-main,#1e293b);font:700 11.5px system-ui,-apple-system,sans-serif;}.d-sub{fill:var(--text-sec,#475569);font:600 10px system-ui,-apple-system,sans-serif;}.d-ptxt{fill:var(--primary,#9A3412);font:800 11.5px ui-monospace,monospace;}.d-fill{fill:var(--primary-soft,#FFF7ED);}</style><circle cx=\"95\" cy=\"58\" r=\"42\" class=\"d-card\"/><line x1=\"95\" y1=\"58\" x2=\"122\" y2=\"58\" class=\"d-line\"/><circle cx=\"115\" cy=\"58\" r=\"4\" fill=\"var(--amber,#D97706)\"/><circle cx=\"137\" cy=\"58\" r=\"5\" fill=\"var(--primary,#9A3412)\"/><line x1=\"115\" y1=\"58\" x2=\"115\" y2=\"38\" class=\"d-amb\"/><line x1=\"137\" y1=\"58\" x2=\"137\" y2=\"18\" class=\"d-pri\"/><text x=\"250\" y=\"44\" text-anchor=\"middle\" class=\"d-txt\">Mesmo ω em todo o disco</text><text x=\"250\" y=\"66\" text-anchor=\"middle\" class=\"d-ptxt\">v₂ &gt; v₁  (pois r₂ &gt; r₁)</text><text x=\"250\" y=\"88\" text-anchor=\"middle\" class=\"d-sub\">ω (rad/s) = 2π·N(rpm)/60</text></svg>"
    },
    {
      "id": "m5p2",
      "origem": "Situação Proposta (M5EP2)",
      "enunciado": "Uma furadeira gira o eixo com aceleração angular $\\alpha = 18{,}79\\,\\text{rad/s}^2$? Considere o caso $\\omega(t)=10t^2$ ou $\\alpha$ cte até atingir $200\\,\\text{rev}$ a partir do repouso em $\\omega = 266{,}1\\,\\text{rad/s}$. Verifique a consistência de $\\omega^2 = 2\\alpha\\Delta\\theta$.",
      "gab": "$\\alpha = 28{,}2\\,\\text{rad/s}^2$ (para $\\alpha$ cte)",
      "res": "$\\Delta\\theta = 200(2\\pi) = 1256{,}6\\,\\text{rad}$. $\\alpha = 266{,}1^2 / (2\\times 1256{,}6) = 28{,}18\\,\\text{rad/s}^2$."
    },
    {
      "id": "m5p3",
      "origem": "Awano Cap. 4 Ex. 5 (M5EP3)",
      "enunciado": "Um disco rígido de raio $18\\,\\text{cm}$ gira a $120\\,\\text{rpm}$. Determine $f$, $T$, $\\omega$, a velocidade tangencial e a aceleração centrípeta na borda.",
      "gab": "$f=2\\,\\text{Hz}$; $T=0{,}5\\,\\text{s}$; $\\omega=12{,}57\\,\\text{rad/s}$; $v=2{,}26\\,\\text{m/s}$; $a_c=28{,}4\\,\\text{m/s}^2$",
      "res": "$f=120/60=2\\,\\text{Hz}$; $\\omega=4\\pi$; $v=\\omega r$; $a_c=\\omega^2 r$."
    },
    {
      "id": "m5p4",
      "origem": "Aceleração Resultante (M5EP4)",
      "enunciado": "Uma partícula em trajetória circular de $r=0{,}5\\,\\text{m}$ parte do repouso com $\\alpha=4\\,\\text{rad/s}^2$. Calcule $a_t$, $a_c$ e $|\\vec{a}|$ em $t=1\\,\\text{s}$.",
      "gab": "$a_t=2\\,\\text{m/s}^2$; $a_c=8\\,\\text{m/s}^2$; $|a|=8{,}25\\,\\text{m/s}^2$",
      "res": "$\\omega(1)=4\\,\\text{rad/s}$. $a_t=\\alpha r=2$; $a_c=\\omega^2 r=8$; $|a|=\\sqrt{4+64}=8{,}25\\,\\text{m/s}^2$."
    },
    {
      "id": "m5p5",
      "origem": "Conversão Ângulos (M5EP5)",
      "enunciado": "Expresse $1800\\,\\text{rpm}$ e $90^\\circ$ em $\\text{rad/s}$ e $\\text{rad}$, respectivamente.",
      "gab": "$60\\pi \\approx 188{,}5\\,\\text{rad/s}$ e $\\pi/2 \\approx 1{,}57\\,\\text{rad}$",
      "res": "$\\omega = 2\\pi(1800/60) = 60\\pi$; $90^\\circ \\times \\pi/180^\\circ = \\pi/2$."
    }
  ],
  "aluno": [
    {
      "id": "m5a1",
      "origem": "Frequência/Período (M5EA1)",
      "enunciado": "Um motor gira a $3000\\,\\text{rpm}$. Determine $f$ (Hz) e $T$ (s).",
      "gab": "$50\\,\\text{Hz}$; $0{,}02\\,\\text{s}$",
      "res": "$f=3000/60=50\\,\\text{Hz}$; $T=1/50=0{,}02\\,\\text{s}$."
    },
    {
      "id": "m5a2",
      "origem": "Vel. Tangencial (M5EA2)",
      "enunciado": "Uma roda de $r=0{,}4\\,\\text{m}$ gira a $\\omega=10\\,\\text{rad/s}$. Qual a velocidade de um ponto na borda?",
      "gab": "$4\\,\\text{m/s}$",
      "res": "$v = \\omega r = 10 \\times 0{,}4 = 4\\,\\text{m/s}$."
    },
    {
      "id": "m5a3",
      "origem": "Acel. Centrípeta (M5EA3)",
      "enunciado": "Na questão anterior, qual a aceleração centrípeta na borda?",
      "gab": "$40\\,\\text{m/s}^2$",
      "res": "$a_c = \\omega^2 r = 100 \\times 0{,}4 = 40\\,\\text{m/s}^2$."
    },
    {
      "id": "m5a4",
      "origem": "MCUV (M5EA4)",
      "enunciado": "Um rotor parte do repouso com $\\alpha=2\\,\\text{rad/s}^2$. Qual $\\omega$ e $\\Delta\\theta$ após $6\\,\\text{s}$?",
      "gab": "$12\\,\\text{rad/s}$; $36\\,\\text{rad}$",
      "res": "$\\omega=2(6)=12$; $\\Delta\\theta=0{,}5(2)(36)=36\\,\\text{rad}$."
    },
    {
      "id": "m5a5",
      "origem": "Arco (M5EA5)",
      "enunciado": "Um ponto a $r=2\\,\\text{m}$ gira $1{,}5\\,\\text{rad}$. Qual o comprimento do arco percorrido?",
      "gab": "$3\\,\\text{m}$",
      "res": "$s = \\theta r = 1{,}5 \\times 2 = 3\\,\\text{m}$."
    }
  ],
  "situacoesProblema": [
    {
      "id": "m5sp1",
      "tag": "SP1 • Biotecnologia (Aula #6)",
      "titulo": "Centrífuga de Separação a 2400 rpm",
      "bloom": "Aplicação & Síntese",
      "texto": "As amostras ficam a $0{,}18\\,\\text{m}$ do eixo. Partindo do repouso até $2400\\,\\text{rpm}$ em $20\\,\\text{s}$, avalie a razão $a_c / g$ atingida em regime e justifique por que o desbalanceamento de apenas alguns gramas gera vibrações severas.",
      "parecer": "$a_c = \\omega^2 r \\approx 11.370\\,\\text{m/s}^2 \\approx \\mathbf{1159\\,g}$! Assim, um desbalanceamento de $10\\,\\text{g}$ gera uma força radial de $F = m a_c \\approx \\mathbf{113{,}7\\,\\text{N}}$ (equivalente a mais de $11\\,\\text{kgf}$ girando $40$ vezes por segundo!).",
      "diagrama": "<svg viewBox=\"0 0 360 155\" class=\"ex-svg-diag\" role=\"img\" aria-label=\"Vetores tangencial e centrípeto na rotação\" style=\"width:100%;max-width:440px;height:auto;display:block;margin:0.45rem auto;\"><style>.d-line{stroke:var(--text-sec,#475569);stroke-width:1.8;fill:none;}.d-axis{stroke:var(--text-main,#1e293b);stroke-width:2;fill:none;}.d-pri{stroke:var(--primary,#9A3412);stroke-width:2.5;fill:none;}.d-amb{stroke:var(--amber,#D97706);stroke-width:2.2;fill:none;}.d-grn{stroke:var(--green,#15803D);stroke-width:2.2;fill:none;}.d-box{fill:var(--primary-soft,#FFF7ED);stroke:var(--primary,#9A3412);stroke-width:2;}.d-card{fill:var(--bg-page,#F8FAFC);stroke:var(--border-strong,#CBD5E1);stroke-width:1.6;}.d-txt{fill:var(--text-main,#1e293b);font:700 11.5px system-ui,-apple-system,sans-serif;}.d-sub{fill:var(--text-sec,#475569);font:600 10px system-ui,-apple-system,sans-serif;}.d-ptxt{fill:var(--primary,#9A3412);font:800 11.5px ui-monospace,monospace;}.d-fill{fill:var(--primary-soft,#FFF7ED);}</style><circle cx=\"155\" cy=\"82\" r=\"56\" class=\"d-card\"/><circle cx=\"155\" cy=\"82\" r=\"3.5\" fill=\"var(--text-main,#1e293b)\"/><line x1=\"155\" y1=\"82\" x2=\"211\" y2=\"82\" class=\"d-line\"/><text x=\"183\" y=\"97\" text-anchor=\"middle\" class=\"d-sub\">r</text><circle cx=\"211\" cy=\"82\" r=\"6\" class=\"d-box\"/><line x1=\"211\" y1=\"82\" x2=\"165\" y2=\"82\" class=\"d-pri\"/><polygon points=\"165,82 174,77 174,87\" fill=\"var(--primary,#9A3412)\"/><text x=\"190\" y=\"72\" text-anchor=\"middle\" class=\"d-ptxt\">a_c</text><line x1=\"211\" y1=\"82\" x2=\"211\" y2=\"28\" class=\"d-grn\"/><polygon points=\"211,28 206,37 216,37\" fill=\"var(--green,#15803D)\"/><text x=\"234\" y=\"42\" class=\"d-txt\">v, a_t</text><line x1=\"211\" y1=\"82\" x2=\"168\" y2=\"39\" stroke=\"var(--amber,#D97706)\" stroke-dasharray=\"4 3\" stroke-width=\"2\"/><text x=\"275\" y=\"72\" class=\"d-sub\">a_c = ω²r</text><text x=\"275\" y=\"90\" class=\"d-sub\">a_t = αr</text><text x=\"275\" y=\"108\" class=\"d-ptxt\">a = √(a_t²+a_c²)</text></svg>"
    },
    {
      "id": "m5sp2",
      "tag": "SP2 • Segurança de Rotores",
      "titulo": "Limite de Velocidade Periférica em Rebolo",
      "bloom": "Avaliação & Projeto",
      "texto": "Um disco abrasivo de raio $0{,}15\\,\\text{m}$ tem limite de velocidade periférica $v_{\\max} = 60\\,\\text{m/s}$. Qual a rotação máxima em RPM admissível para evitar ruptura por tração centrípeta?",
      "parecer": "$\\omega_{\\max} = v_{\\max}/r = 60/0{,}15 = 400\\,\\text{rad/s} \\implies N_{\\max} = \\frac{400\\times 60}{2\\pi} \\approx \\mathbf{3820\\,\\text{rpm}}$.",
      "diagrama": "<svg viewBox=\"0 0 360 120\" class=\"ex-svg-diag\" role=\"img\" aria-label=\"Centrífuga e força radial\" style=\"width:100%;max-width:440px;height:auto;display:block;margin:0.45rem auto;\"><style>.d-line{stroke:var(--text-sec,#475569);stroke-width:1.8;fill:none;}.d-axis{stroke:var(--text-main,#1e293b);stroke-width:2;fill:none;}.d-pri{stroke:var(--primary,#9A3412);stroke-width:2.5;fill:none;}.d-amb{stroke:var(--amber,#D97706);stroke-width:2.2;fill:none;}.d-grn{stroke:var(--green,#15803D);stroke-width:2.2;fill:none;}.d-box{fill:var(--primary-soft,#FFF7ED);stroke:var(--primary,#9A3412);stroke-width:2;}.d-card{fill:var(--bg-page,#F8FAFC);stroke:var(--border-strong,#CBD5E1);stroke-width:1.6;}.d-txt{fill:var(--text-main,#1e293b);font:700 11.5px system-ui,-apple-system,sans-serif;}.d-sub{fill:var(--text-sec,#475569);font:600 10px system-ui,-apple-system,sans-serif;}.d-ptxt{fill:var(--primary,#9A3412);font:800 11.5px ui-monospace,monospace;}.d-fill{fill:var(--primary-soft,#FFF7ED);}</style><circle cx=\"130\" cy=\"62\" r=\"46\" class=\"d-card\"/><line x1=\"130\" y1=\"62\" x2=\"176\" y2=\"62\" class=\"d-pri\"/><circle cx=\"176\" cy=\"62\" r=\"7\" class=\"d-box\"/><text x=\"270\" y=\"44\" text-anchor=\"middle\" class=\"d-txt\">a_c = ω²r cresce com ω²!</text><text x=\"270\" y=\"66\" text-anchor=\"middle\" class=\"d-sub\">Dobrar RPM → 4× a_c</text><text x=\"270\" y=\"88\" text-anchor=\"middle\" class=\"d-ptxt\">F_c = m·ω²·r</text></svg>"
    }
  ],
  "banco": [
    {
      "id": "m5b1",
      "nivel": "basico",
      "q": "Uma volta completa equivale a quantos radianos?",
      "alternativas": [
        "$2\\pi\\,\\text{rad}$",
        "$10\\,\\text{rad/s}$",
        "$10\\pi\\,\\text{rad/s}$",
        "$60\\pi\\,\\text{rad/s}$"
      ],
      "correta": 0,
      "gab": "$2\\pi\\,\\text{rad}$",
      "res": "$360^\\circ = 2\\pi\\,\\text{rad}$."
    },
    {
      "id": "m5b2",
      "nivel": "basico",
      "q": "Qual a unidade de $\\omega$ no SI?",
      "alternativas": [
        "$\\text{rpm}$",
        "$\\text{rad/s}$",
        "$\\text{rad/s}^2$",
        "$\\text{m/s}$"
      ],
      "correta": 1,
      "gab": "$\\text{rad/s}$",
      "res": "Velocidade angular."
    },
    {
      "id": "m5b3",
      "nivel": "basico",
      "q": "Qual a unidade de $\\alpha$ no SI?",
      "alternativas": [
        "$\\text{rad/s}^2$",
        "$v = r/\\omega$",
        "$v = \\omega/r$",
        "$v = \\omega^2 r$"
      ],
      "correta": 0,
      "gab": "$\\text{rad/s}^2$",
      "res": "Aceleração angular."
    },
    {
      "id": "m5b4",
      "nivel": "basico",
      "q": "Converta $600\\,\\text{rpm}$ para Hz.",
      "alternativas": [
        "$a_c = v/r$",
        "$a_c = \\omega r$",
        "$a_c = \\alpha r$",
        "$10\\,\\text{Hz}$"
      ],
      "correta": 3,
      "gab": "$10\\,\\text{Hz}$",
      "res": "$600/60 = 10\\,\\text{Hz}$."
    },
    {
      "id": "m5b5",
      "nivel": "basico",
      "q": "Se $f = 5\\,\\text{Hz}$, qual é o período $T$?",
      "alternativas": [
        "$a_t = \\omega^2 r$",
        "$a_t = \\omega r$",
        "$0{,}2\\,\\text{s}$",
        "$a_t = \\alpha/r$"
      ],
      "correta": 2,
      "gab": "$0{,}2\\,\\text{s}$",
      "res": "$T = 1/f = 0{,}2\\,\\text{s}$."
    },
    {
      "id": "m5b6",
      "nivel": "basico",
      "q": "No MCU, quanto vale a aceleração angular $\\alpha$?",
      "alternativas": [
        "$4\\,\\text{s}$",
        "$0$",
        "$2\\pi\\,\\text{s}$",
        "$0{,}5\\,\\text{s}$"
      ],
      "correta": 1,
      "gab": "$0$",
      "res": "$\\omega$ é constante."
    },
    {
      "id": "m5b7",
      "nivel": "basico",
      "q": "No MCU, a velocidade linear $\\vec{v}$ é constante?",
      "alternativas": [
        "$2{,}5\\,\\text{m/s}$",
        "$20\\,\\text{m/s}$",
        "$10\\,\\text{m/s}$",
        "Não (muda de direção)"
      ],
      "correta": 3,
      "gab": "Não (muda de direção)",
      "res": "Apenas o módulo é constante."
    },
    {
      "id": "m5b8",
      "nivel": "basico",
      "q": "Para onde aponta a aceleração centrípeta $\\vec{a}_c$?",
      "alternativas": [
        "$2\\,\\text{rad}$",
        "$\\pi\\,\\text{rad}$",
        "Para o centro da trajetória",
        "$180^\\circ$"
      ],
      "correta": 2,
      "gab": "Para o centro da trajetória",
      "res": "Perpendicular à velocidade."
    },
    {
      "id": "m5b9",
      "nivel": "basico",
      "q": "Relação entre $v$ e $\\omega$:",
      "alternativas": [
        "$v = \\omega r$",
        "Nenhuma ($a=0$)",
        "Ambas sempre nulas",
        "Apenas $a_t$"
      ],
      "correta": 0,
      "gab": "$v = \\omega r$",
      "res": "Com $\\omega$ em rad/s."
    },
    {
      "id": "m5b10",
      "nivel": "basico",
      "q": "Relação entre $a_t$ e $\\alpha$:",
      "gab": "$a_t = \\alpha r$",
      "res": "Com $\\alpha$ em rad/s²."
    },
    {
      "id": "m5b11",
      "nivel": "basico",
      "q": "Converta $180^\\circ$ para radianos.",
      "gab": "$\\pi\\,\\text{rad}$",
      "res": "Meia volta."
    },
    {
      "id": "m5i1",
      "nivel": "intermediario",
      "q": "Um motor acelera de $10$ a $50\\,\\text{rad/s}$ em $8\\,\\text{s}$. Ache $\\alpha$ e $\\Delta\\theta$.",
      "gab": "$5\\,\\text{rad/s}^2$; $240\\,\\text{rad}$",
      "res": "$\\alpha=40/8=5$; $\\Delta\\theta=\\frac{10+50}{2}(8)=240\\,\\text{rad}$."
    },
    {
      "id": "m5i2",
      "nivel": "intermediario",
      "q": "Uma roda de $r=0{,}3\\,\\text{m}$ gira a $10\\,\\text{m/s}$. Qual é $\\omega$ e $a_c$?",
      "gab": "$33{,}3\\,\\text{rad/s}$; $333{,}3\\,\\text{m/s}^2$",
      "res": "$\\omega=v/r$; $a_c=v^2/r$."
    },
    {
      "id": "m5i3",
      "nivel": "intermediario",
      "q": "Se $\\theta(t) = 3t^2 + 2t$, ache $\\omega(4)$ e $\\alpha$.",
      "gab": "$26\\,\\text{rad/s}$; $6\\,\\text{rad/s}^2$",
      "res": "$\\omega=6t+2$; $\\alpha=6$."
    },
    {
      "id": "m5i4",
      "nivel": "intermediario",
      "q": "Uma pá gira $100$ voltas em $10\\,\\text{s}$ a partir do repouso ($\\alpha$ cte). Ache $\\alpha$.",
      "gab": "$12{,}57\\,\\text{rad/s}^2$",
      "res": "$200\\pi = 0{,}5\\alpha(100) \\implies \\alpha = 4\\pi$."
    },
    {
      "id": "m5i5",
      "nivel": "intermediario",
      "q": "Dobrando $\\omega$ mantendo o raio $r$, o que ocorre com $a_c$?",
      "gab": "Quadruplica",
      "res": "$a_c = \\omega^2 r$."
    },
    {
      "id": "m5i6",
      "nivel": "intermediario",
      "q": "Um disco freia de $60\\,\\text{rad/s}$ a $0$ em $120\\,\\text{rad}$. Ache $\\alpha$.",
      "gab": "$-15\\,\\text{rad/s}^2$",
      "res": "$0 = 3600 + 2\\alpha(120) \\implies \\alpha = -15$."
    },
    {
      "id": "m5d1",
      "nivel": "desafiador",
      "q": "Se $\\alpha(t) = 4t - 2$ e $\\omega(0)=3\\,\\text{rad/s}$, ache $\\omega(t)$ e $\\theta(2)$ (com $\\theta_0=0$).",
      "gab": "$\\omega=2t^2-2t+3$; $\\theta(2)=7{,}33\\,\\text{rad}$",
      "res": "Integre $\\alpha$ e depois $\\omega$: $\\theta=\\frac{2}{3}t^3 - t^2 + 3t$."
    },
    {
      "id": "m5d2",
      "nivel": "desafiador",
      "q": "Uma partícula ($r=0{,}5\\,\\text{m}$) parte do repouso com $\\alpha=2\\,\\text{rad/s}^2$. Em que instante $a_c = a_t$?",
      "gab": "$t = 0{,}707\\,\\text{s}$",
      "res": "$\\omega^2 r = \\alpha r \\implies (\\alpha t)^2 = \\alpha \\implies t = 1/\\sqrt{2}$."
    },
    {
      "id": "m5d3",
      "nivel": "desafiador",
      "q": "Para que o módulo da aceleração resultante não passe de $10\\,\\text{m/s}^2$ quando $a_t=6\\,\\text{m/s}^2$ e $r=0{,}5\\,\\text{m}$, qual o máximo $\\omega$?",
      "gab": "$4\\,\\text{rad/s}$",
      "res": "$a_c \\le \\sqrt{100-36}=8 \\implies \\omega^2(0{,}5)=8 \\implies \\omega=4\\,\\text{rad/s}$."
    },
    {
      "id": "m5d4",
      "nivel": "desafiador",
      "q": "Um pêndulo cônico gira em círculo horizontal de raio $r=0{,}4\\,\\text{m}$ com $\\theta=30^\\circ$ ($g=10$). Ache $\\omega$.",
      "gab": "$3{,}80\\,\\text{rad/s}$",
      "res": "$\\omega^2 r = g\\tan 30^\\circ \\implies \\omega = \\sqrt{5{,}77/0{,}4} \\approx 3{,}80\\,\\text{rad/s}$."
    },
    {
      "id": "m5n1",
      "nivel": "basico",
      "q": "Converta $600\\,\\text{rpm}$ para $\\text{rad/s}$.",
      "alternativas": [
        "$20\\pi\\,\\text{rad/s}$",
        "$10\\pi\\,\\text{rad/s}$",
        "$10\\,\\text{rad/s}$",
        "$60\\pi\\,\\text{rad/s}$"
      ],
      "correta": 0,
      "gab": "$20\\pi\\,\\text{rad/s}$",
      "res": "$\\omega = 2\\pi(600/60) = 20\\pi\\,\\text{rad/s}$."
    },
    {
      "id": "m5n2",
      "nivel": "basico",
      "q": "Converta $120\\,\\text{rpm}$ para Hz.",
      "alternativas": [
        "$4\\pi\\,\\text{Hz}$",
        "$12\\,\\text{Hz}$",
        "$2\\,\\text{Hz}$",
        "$0{,}5\\,\\text{Hz}$"
      ],
      "correta": 2,
      "gab": "$2\\,\\text{Hz}$",
      "res": "$f = 120/60 = 2\\,\\text{Hz}$."
    },
    {
      "id": "m5n3",
      "nivel": "basico",
      "q": "Converta $90^\\circ$ para radianos.",
      "alternativas": [
        "$\\pi\\,\\text{rad}$",
        "$\\frac{\\pi}{4}\\,\\text{rad}$",
        "$\\frac{\\pi}{2}\\,\\text{rad}$",
        "$2\\pi\\,\\text{rad}$"
      ],
      "correta": 2,
      "gab": "$\\frac{\\pi}{2}\\,\\text{rad}$",
      "res": "$90\\cdot\\pi/180 = \\pi/2$."
    },
    {
      "id": "m5n4",
      "nivel": "basico",
      "q": "Qual o comprimento de arco para $\\theta = 2\\,\\text{rad}$ e $r = 0{,}5\\,\\text{m}$?",
      "alternativas": [
        "$0{,}25\\,\\text{m}$",
        "$2{,}5\\,\\text{m}$",
        "$1{,}0\\,\\text{m}$",
        "$4{,}0\\,\\text{m}$"
      ],
      "correta": 2,
      "gab": "$1{,}0\\,\\text{m}$",
      "res": "$s = \\theta r = 2(0{,}5) = 1{,}0\\,\\text{m}$."
    },
    {
      "id": "m5n5",
      "nivel": "basico",
      "q": "Uma partícula gira a $\\omega = 8\\,\\text{rad/s}$ em raio $r = 0{,}25\\,\\text{m}$. Qual sua velocidade linear?",
      "alternativas": [
        "$4\\,\\text{m/s}$",
        "$2\\,\\text{m/s}$",
        "$32\\,\\text{m/s}$",
        "$16\\,\\text{m/s}$"
      ],
      "correta": 1,
      "gab": "$2\\,\\text{m/s}$",
      "res": "$v = \\omega r = 8(0{,}25) = 2\\,\\text{m/s}$."
    },
    {
      "id": "m5n6",
      "nivel": "basico",
      "q": "Na mesma partícula ($\\omega = 8\\,\\text{rad/s}$, $r = 0{,}25\\,\\text{m}$), qual $a_c$?",
      "alternativas": [
        "$16\\,\\text{m/s}^2$",
        "$64\\,\\text{m/s}^2$",
        "$2\\,\\text{m/s}^2$",
        "$8\\,\\text{m/s}^2$"
      ],
      "correta": 0,
      "gab": "$16\\,\\text{m/s}^2$",
      "res": "$a_c = \\omega^2 r = 64(0{,}25) = 16\\,\\text{m/s}^2$."
    },
    {
      "id": "m5n7",
      "nivel": "basico",
      "q": "Se $\\alpha = 5\\,\\text{rad/s}^2$ e $r = 0{,}4\\,\\text{m}$, qual a aceleração tangencial $a_t$?",
      "alternativas": [
        "$12{,}5\\,\\text{m/s}^2$",
        "$1{,}25\\,\\text{m/s}^2$",
        "$10\\,\\text{m/s}^2$",
        "$2\\,\\text{m/s}^2$"
      ],
      "correta": 3,
      "gab": "$2\\,\\text{m/s}^2$",
      "res": "$a_t = \\alpha r = 5(0{,}4) = 2\\,\\text{m/s}^2$."
    },
    {
      "id": "m5n8",
      "nivel": "basico",
      "q": "Se a frequência de uma centrífuga é $5\\,\\text{Hz}$, qual o período $T$?",
      "alternativas": [
        "$0{,}2\\,\\text{s}$",
        "$2\\,\\text{s}$",
        "$0{,}5\\,\\text{s}$",
        "$5\\,\\text{s}$"
      ],
      "correta": 0,
      "gab": "$0{,}2\\,\\text{s}$",
      "res": "$T = 1/f = 1/5 = 0{,}2\\,\\text{s}$."
    },
    {
      "id": "m5n9",
      "nivel": "basico",
      "q": "Se a velocidade linear $v$ dobra no mesmo raio $r$, o que acontece com $a_c$?",
      "alternativas": [
        "Quadruplica ($4\\times$)",
        "Dobra ($2\\times$)",
        "Cai pela metade",
        "Não muda"
      ],
      "correta": 0,
      "gab": "Quadruplica ($4\\times$)",
      "res": "$a_c = v^2/r \\propto v^2$."
    },
    {
      "id": "m5n10",
      "nivel": "basico",
      "q": "Qual a direção do vetor aceleração centrípeta $\\vec{a}_c$?",
      "alternativas": [
        "Paralela ao eixo de giro",
        "Para o centro da trajetória",
        "Para fora (afastando-se)",
        "Tangente à trajetória"
      ],
      "correta": 1,
      "gab": "Para o centro da trajetória",
      "res": "Sempre aponta radialmente para o centro."
    },
    {
      "id": "m5n11",
      "nivel": "basico",
      "q": "Se um disco gira com $\\omega$ constante, um ponto na borda e outro no meio têm:",
      "alternativas": [
        "Mesma $\\omega$ e $v_{\\text{borda}} > v_{\\text{meio}}$",
        "Períodos diferentes",
        "Mesma $a_c$",
        "Mesma $v$ e $\\omega$ diferente"
      ],
      "correta": 0,
      "gab": "Mesma $\\omega$ e $v_{\\text{borda}} > v_{\\text{meio}}$",
      "res": "$v = \\omega r$, com $\\omega$ igual para todo o corpo rígido."
    },
    {
      "id": "m5n12",
      "nivel": "basico",
      "q": "Um disco dá $10$ voltas. Qual o deslocamento angular $\\Delta\\theta$?",
      "alternativas": [
        "$10\\pi\\,\\text{rad}$",
        "$20\\pi\\,\\text{rad}$",
        "$5\\pi\\,\\text{rad}$",
        "$360^\\circ$"
      ],
      "correta": 1,
      "gab": "$20\\pi\\,\\text{rad}$",
      "res": "$\\Delta\\theta = 10\\cdot 2\\pi = 20\\pi\\,\\text{rad}$."
    },
    {
      "id": "m5n13",
      "nivel": "basico",
      "q": "Qual a unidade de aceleração angular $\\alpha$ no SI?",
      "alternativas": [
        "$\\text{rad/s}$",
        "$\\text{rad/s}^2$",
        "$\\text{rpm/s}$",
        "$\\text{m/s}^2$"
      ],
      "correta": 1,
      "gab": "$\\text{rad/s}^2$",
      "res": "Variação de $\\omega$ ($\\text{rad/s}$) por segundo."
    },
    {
      "id": "m5n14",
      "nivel": "intermediario",
      "q": "Uma partícula tem $a_t = 3\\,\\text{m/s}^2$ e $a_c = 4\\,\\text{m/s}^2$. Qual o módulo da aceleração resultante?",
      "alternativas": [
        "$12\\,\\text{m/s}^2$",
        "$7\\,\\text{m/s}^2$",
        "$1\\,\\text{m/s}^2$",
        "$5\\,\\text{m/s}^2$"
      ],
      "correta": 3,
      "gab": "$5\\,\\text{m/s}^2$",
      "res": "$a = \\sqrt{3^2+4^2} = 5\\,\\text{m/s}^2$."
    },
    {
      "id": "m5n15",
      "nivel": "intermediario",
      "q": "Um carro percorre uma curva de raio $50\\,\\text{m}$ a $20\\,\\text{m/s}$. Qual sua $a_c$?",
      "alternativas": [
        "$2{,}5\\,\\text{m/s}^2$",
        "$8\\,\\text{m/s}^2$",
        "$4\\,\\text{m/s}^2$",
        "$0{,}4\\,\\text{m/s}^2$"
      ],
      "correta": 1,
      "gab": "$8\\,\\text{m/s}^2$",
      "res": "$a_c = 20^2/50 = 400/50 = 8\\,\\text{m/s}^2$."
    },
    {
      "id": "m5n16",
      "nivel": "intermediario",
      "q": "Se $\\theta(t) = 3t^2 + 2t$ ($\\text{rad}$), qual $\\omega(4)$?",
      "alternativas": [
        "$26\\,\\text{rad/s}$",
        "$14\\,\\text{rad/s}$",
        "$6\\,\\text{rad/s}$",
        "$56\\,\\text{rad/s}$"
      ],
      "correta": 0,
      "gab": "$26\\,\\text{rad/s}$",
      "res": "$\\omega(t) = 6t + 2 \\implies \\omega(4) = 26\\,\\text{rad/s}$."
    },
    {
      "id": "m5n17",
      "nivel": "intermediario",
      "q": "No caso anterior ($\\theta = 3t^2+2t$), qual a aceleração angular $\\alpha$?",
      "alternativas": [
        "$3\\,\\text{rad/s}^2$",
        "$6\\,\\text{rad/s}^2$",
        "$12\\,\\text{rad/s}^2$",
        "$2\\,\\text{rad/s}^2$"
      ],
      "correta": 1,
      "gab": "$6\\,\\text{rad/s}^2$",
      "res": "$\\alpha = d\\omega/dt = 6\\,\\text{rad/s}^2$."
    },
    {
      "id": "m5n18",
      "nivel": "intermediario",
      "q": "Uma pá de ventilador ($r = 0{,}5\\,\\text{m}$) acelera com $\\alpha = 4\\,\\text{rad/s}^2$ e está em $\\omega = 2\\,\\text{rad/s}$. Qual $a_t$ e $a_c$?",
      "alternativas": [
        "$a_t = 2$, $a_c = 4$",
        "$a_t = 1$, $a_c = 2$",
        "$a_t = 2$, $a_c = 2\\,\\text{m/s}^2$",
        "$a_t = 8$, $a_c = 4$"
      ],
      "correta": 2,
      "gab": "$a_t = 2$, $a_c = 2\\,\\text{m/s}^2$",
      "res": "$a_t = 4(0{,}5)=2$; $a_c = 2^2(0{,}5)=2\\,\\text{m/s}^2$."
    },
    {
      "id": "m5n19",
      "nivel": "intermediario",
      "q": "Uma centrífuga de raio $0{,}2\\,\\text{m}$ gira a $10\\,\\text{rad/s}$. Quantos \"$g$\" ($g=10\\,\\text{m/s}^2$) a amostra sofre?",
      "alternativas": [
        "$10\\,g$",
        "$20\\,g$",
        "$2\\,g$",
        "$0{,}2\\,g$"
      ],
      "correta": 2,
      "gab": "$2\\,g$",
      "res": "$a_c = 100(0{,}2)=20\\,\\text{m/s}^2 = 2\\,g$."
    },
    {
      "id": "m5n20",
      "nivel": "intermediario",
      "q": "Um ponto de uma roda ($r=0{,}4\\,\\text{m}$) tem $v=12\\,\\text{m/s}$. Qual sua velocidade angular?",
      "alternativas": [
        "$30\\,\\text{rad/s}$",
        "$15\\,\\text{rad/s}$",
        "$4{,}8\\,\\text{rad/s}$",
        "$60\\,\\text{rad/s}$"
      ],
      "correta": 0,
      "gab": "$30\\,\\text{rad/s}$",
      "res": "$\\omega = v/r = 12/0{,}4 = 30\\,\\text{rad/s}$."
    },
    {
      "id": "m5n21",
      "nivel": "desafiador",
      "q": "Um rotor parte do repouso com $\\alpha = 2\\,\\text{rad/s}^2$. Em qual instante o módulo de $a_c$ se iguala ao módulo de $a_t$?",
      "alternativas": [
        "$t = 1{,}0\\,\\text{s}$",
        "$t = 0{,}5\\,\\text{s}$",
        "$t = 2{,}0\\,\\text{s}$",
        "$t = \\frac{1}{\\sqrt{2}} \\approx 0{,}71\\,\\text{s}$"
      ],
      "correta": 3,
      "gab": "$t = \\frac{1}{\\sqrt{2}} \\approx 0{,}71\\,\\text{s}$",
      "res": "$\\omega^2 r = \\alpha r \\implies (\\alpha t)^2 = \\alpha \\implies t = 1/\\sqrt{\\alpha} = 1/\\sqrt{2} \\approx 0{,}71\\,\\text{s}$."
    }
  ]
};
})();
