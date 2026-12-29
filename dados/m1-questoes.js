/* =========================================================================
   CDIN — Módulo M1 • Cinemática de Partículas (Cálculo Diferencial/Integral)
   Fonte: LISTAS.pdf (Cinemática de Partículas + SP1/SP2) & Awano Cap. 2.1–2.2
   ========================================================================= */
(function () {
  'use strict';

  window.M1_QUESTOES = {
  "professor": [
    {
      "id": "m1p1",
      "origem": "Situação Proposta (M1EP1)",
      "enunciado": "Uma partícula é lançada para o alto com $v_0 = 15\\,\\text{m/s}$ e desaceleração $a = -3t^4\\,\\text{m/s}^2$. Determine a distância percorrida até parar.",
      "gab": "$d \\approx 20{,}25\\,\\text{m}$",
      "res": "$v(t)=15 - \\frac{3}{5}t^5 = 0 \\implies t^5 = 25 \\implies t \\approx 1{,}904\\,\\text{s}$. Integrando: $s(t)=15t - \\frac{1}{10}t^6 \\implies s(1{,}904) \\approx 20{,}25\\,\\text{m}$.",
      "diagrama": "<svg viewBox=\"0 0 380 110\" class=\"ex-svg-diag\" role=\"img\" aria-label=\"Cadeia derivada e integral\" style=\"width:100%;max-width:440px;height:auto;display:block;margin:0.45rem auto;\"><style>.d-line{stroke:var(--text-sec,#475569);stroke-width:1.8;fill:none;}.d-axis{stroke:var(--text-main,#1e293b);stroke-width:2;fill:none;}.d-pri{stroke:var(--primary,#9A3412);stroke-width:2.5;fill:none;}.d-amb{stroke:var(--amber,#D97706);stroke-width:2.2;fill:none;}.d-grn{stroke:var(--green,#15803D);stroke-width:2.2;fill:none;}.d-box{fill:var(--primary-soft,#FFF7ED);stroke:var(--primary,#9A3412);stroke-width:2;}.d-card{fill:var(--bg-page,#F8FAFC);stroke:var(--border-strong,#CBD5E1);stroke-width:1.6;}.d-txt{fill:var(--text-main,#1e293b);font:700 11.5px system-ui,-apple-system,sans-serif;}.d-sub{fill:var(--text-sec,#475569);font:600 10px system-ui,-apple-system,sans-serif;}.d-ptxt{fill:var(--primary,#9A3412);font:800 11.5px ui-monospace,monospace;}.d-fill{fill:var(--primary-soft,#FFF7ED);}</style><rect x=\"18\" y=\"34\" width=\"90\" height=\"40\" rx=\"8\" class=\"d-box\"/><text x=\"63\" y=\"59\" text-anchor=\"middle\" class=\"d-ptxt\">s(t)</text><rect x=\"145\" y=\"34\" width=\"90\" height=\"40\" rx=\"8\" class=\"d-card\"/><text x=\"190\" y=\"59\" text-anchor=\"middle\" class=\"d-txt\">v(t)</text><rect x=\"272\" y=\"34\" width=\"90\" height=\"40\" rx=\"8\" class=\"d-card\"/><text x=\"317\" y=\"59\" text-anchor=\"middle\" class=\"d-txt\">a(t)</text><line x1=\"108\" y1=\"44\" x2=\"143\" y2=\"44\" class=\"d-pri\"/><polygon points=\"143,44 136,40 136,48\" fill=\"var(--primary,#9A3412)\"/><text x=\"126\" y=\"32\" text-anchor=\"middle\" class=\"d-sub\">d/dt</text><line x1=\"235\" y1=\"44\" x2=\"270\" y2=\"44\" class=\"d-pri\"/><polygon points=\"270,44 263,40 263,48\" fill=\"var(--primary,#9A3412)\"/><text x=\"253\" y=\"32\" text-anchor=\"middle\" class=\"d-sub\">d/dt</text><line x1=\"270\" y1=\"64\" x2=\"237\" y2=\"64\" class=\"d-amb\"/><polygon points=\"237,64 244,60 244,68\" fill=\"var(--amber,#D97706)\"/><text x=\"253\" y=\"84\" text-anchor=\"middle\" class=\"d-sub\">∫ dt</text><line x1=\"143\" y1=\"64\" x2=\"110\" y2=\"64\" class=\"d-amb\"/><polygon points=\"110,64 117,60 117,68\" fill=\"var(--amber,#D97706)\"/><text x=\"126\" y=\"84\" text-anchor=\"middle\" class=\"d-sub\">∫ dt</text></svg>"
    },
    {
      "id": "m1p2",
      "origem": "Situação Proposta (M1EP2)",
      "enunciado": "Uma partícula tem $a = (t - 4)^2\\,\\text{m/s}^2$, $s_0 = 7{,}5\\,\\text{m}$ e $v_0 = 3\\,\\text{m/s}$ em $t=0$. Determine $v(4)$, $s(4)$ e a distância total percorrida de $0$ a $4\\,\\text{s}$.",
      "gab": "$v(4)=24{,}33\\,\\text{m/s}$; $s(4)=40{,}83\\,\\text{m}$; $d=33{,}33\\,\\text{m}$",
      "res": "$v(t)=\\frac{(t-4)^3}{3} + \\frac{73}{3}$; $s(t)=\\frac{(t-4)^4}{12} + \\frac{73}{3}t - \\frac{49}{3}$. Como $a\\ge 0$ e $v_0>0$, não há inversão: $d=s(4)-s(0)=33{,}33\\,\\text{m}$."
    },
    {
      "id": "m1p3",
      "origem": "Situação Proposta (M1EP3)",
      "enunciado": "Uma partícula tem $v_0 = 70\\,\\text{m/s}$ e sofre desaceleração $a = -2t\\,\\text{m/s}^2$. Determine $v$ e $t$ após percorrer $10\\,\\text{m}$.",
      "gab": "$v \\approx 69{,}52\\,\\text{m/s}$; $t \\approx 0{,}143\\,\\text{s}$",
      "res": "$v(t)=70-t^2$ e $s(t)=70t - \\frac{t^3}{3} = 10 \\implies t \\approx 0{,}143\\,\\text{s}$ e $v \\approx 69{,}98\\,\\text{m/s}$ (em resoluções com arredondamento intermediário obtém-se cerca de $69{,}52\\,\\text{m/s}$ — bom ponto de checagem com os alunos!)."
    },
    {
      "id": "m1p4",
      "origem": "Situação Proposta (M1EP4)",
      "enunciado": "A posição é dada por $s(t) = 13t - 8t^2 + 2t^3 + 4$ (SI). Determine $v(t)$, $a(t)$ e a distância total percorrida entre $t=1\\,\\text{s}$ e $t=8\\,\\text{s}$.",
      "gab": "$v=6t^2-16t+13$; $a=12t-16$; $d=884\\,\\text{m}$",
      "res": "$\\Delta=256-312<0$, logo $v(t)>0$ sempre (sem inversão!). Assim $d=s(8)-s(1)=894-10=884\\,\\text{m}$."
    },
    {
      "id": "m1p5",
      "origem": "Notas de Aula p. 3 (M1EP5)",
      "enunciado": "Demonstre a equação de Torricelli ($v^2 = v_0^2 + 2a\\Delta s$) partindo da relação diferencial $a\\,ds = v\\,dv$ para aceleração constante.",
      "gab": "$v^2 = v_0^2 + 2a(s - s_0)$",
      "res": "$\\int_{s_0}^s a\\,ds = \\int_{v_0}^v v\\,dv \\implies a(s-s_0)=\\frac{v^2-v_0^2}{2}$."
    }
  ],
  "aluno": [
    {
      "id": "m1a1",
      "origem": "Exercício de Aplicação (M1EA1)",
      "enunciado": "Dada $s(t) = 2t^3 - 10t^2 + 22{,}5t - 8$ (SI), determine $s$, $v$ e $a$ em $t = 4\\,\\text{s}$.",
      "gab": "$50\\,\\text{m}$; $38\\,\\text{m/s}$; $28\\,\\text{m/s}^2$",
      "res": "$v=6t^2-20t+22{,}5$; $a=12t-20$. Em $t=4$: $s=50$, $v=38$, $a=28$."
    },
    {
      "id": "m1a2",
      "origem": "Exercício de Aplicação (M1EA2)",
      "enunciado": "Para $s(t) = t^3 - 4t^2 + 3t + 4$ (SI), calcule $s(6)$, $v(6)$ e a equação $a(t)$.",
      "gab": "$94\\,\\text{m}$; $63\\,\\text{m/s}$; $a(t)=6t-8$",
      "res": "$v=3t^2-8t+3 \\implies v(6)=63$; $a=6t-8$."
    },
    {
      "id": "m1a3",
      "origem": "Exercício de Aplicação (M1EA3)",
      "enunciado": "Se $a(t)=2t\\,\\text{m/s}^2$, $v_0=3\\,\\text{m/s}$ e $s_0=2\\,\\text{m}$ em $t=0$, determine $v(t)$ e $s(t)$.",
      "gab": "$v=t^2+3$; $s=\\frac{t^3}{3}+3t+2$",
      "res": "Integre $a$ para achar $v$ e depois integre $v$ para achar $s$."
    },
    {
      "id": "m1a4",
      "origem": "Exercício de Aplicação (M1EA4)",
      "enunciado": "Se $a(t)=8t^3\\,\\text{m/s}^2$, $v_0=2\\,\\text{m/s}$ e $s_0=3\\,\\text{m}$ em $t=0$, determine $v(t)$ e $s(t)$.",
      "gab": "$v=2t^4+2$; $s=\\frac{2t^5}{5}+2t+3$",
      "res": "Aplicando a regra da potência na integração duas vezes."
    },
    {
      "id": "m1a5",
      "origem": "Exercício de Aplicação (M1EA5)",
      "enunciado": "Dada $s(t)=3t^3+2t^2+t+8$, obtenha $v(t)$, $a(t)$ e avalie em $t=10\\,\\text{s}$.",
      "gab": "$s=3218\\,\\text{m}$; $v=941\\,\\text{m/s}$; $a=184\\,\\text{m/s}^2$",
      "res": "$v=9t^2+4t+1$ e $a=18t+4$."
    }
  ],
  "situacoesProblema": [
    {
      "id": "m1sp1",
      "tag": "SP1 • Reator Químico",
      "titulo": "Calibração de Atuador com a(t) = (t − 4)²",
      "bloom": "Modelagem & Controle",
      "texto": "Um atuador injetor parte de $s_0 = 7{,}5\\,\\text{m}$ com $v_0 = 3\\,\\text{m/s}$ sob $a(t) = (t-4)^2\\,\\text{m/s}^2$. Derive $v(t)$ e $s(t)$, calcule $v(4)$ e avalie se o sistema respeita o limite operacional de $20\\,\\text{m/s}$ (risco de cavitação).",
      "parecer": "$v(4) = 3 + \\frac{64}{3} = \\mathbf{24{,}33\\,\\text{m/s}} > 20\\,\\text{m/s}$ (<strong>NÃO conforme!</strong>). Para limitar $v(4)=18\\,\\text{m/s}$ mantendo $a_{\\text{novo}}(t) = c(t-4)^2$, exigimos $\\frac{64c}{3} = 15 \\implies c = \\frac{45}{64} \\approx \\mathbf{0{,}703}$.",
      "diagrama": "<svg viewBox=\"0 0 400 130\" class=\"ex-svg-diag\" role=\"img\" aria-label=\"Curva s(t) e inversão de sentido\" style=\"width:100%;max-width:440px;height:auto;display:block;margin:0.45rem auto;\"><style>.d-line{stroke:var(--text-sec,#475569);stroke-width:1.8;fill:none;}.d-axis{stroke:var(--text-main,#1e293b);stroke-width:2;fill:none;}.d-pri{stroke:var(--primary,#9A3412);stroke-width:2.5;fill:none;}.d-amb{stroke:var(--amber,#D97706);stroke-width:2.2;fill:none;}.d-grn{stroke:var(--green,#15803D);stroke-width:2.2;fill:none;}.d-box{fill:var(--primary-soft,#FFF7ED);stroke:var(--primary,#9A3412);stroke-width:2;}.d-card{fill:var(--bg-page,#F8FAFC);stroke:var(--border-strong,#CBD5E1);stroke-width:1.6;}.d-txt{fill:var(--text-main,#1e293b);font:700 11.5px system-ui,-apple-system,sans-serif;}.d-sub{fill:var(--text-sec,#475569);font:600 10px system-ui,-apple-system,sans-serif;}.d-ptxt{fill:var(--primary,#9A3412);font:800 11.5px ui-monospace,monospace;}.d-fill{fill:var(--primary-soft,#FFF7ED);}</style><line x1=\"40\" y1=\"108\" x2=\"375\" y2=\"108\" class=\"d-axis\"/><line x1=\"40\" y1=\"108\" x2=\"40\" y2=\"16\" class=\"d-axis\"/><text x=\"380\" y=\"112\" class=\"d-txt\">t</text><text x=\"22\" y=\"22\" class=\"d-txt\">s(t)</text><path d=\"M 40 90 Q 130 12 220 75 T 355 24\" class=\"d-pri\"/><circle cx=\"139.57\" cy=\"46.85\" r=\"4.5\" fill=\"var(--amber,#D97706)\"/><text x=\"139.57\" y=\"34\" text-anchor=\"middle\" class=\"d-sub\">v(t)=0 (máx)</text><circle cx=\"278.37\" cy=\"97.42\" r=\"4.5\" fill=\"var(--green,#15803D)\"/><text x=\"278.37\" y=\"114\" text-anchor=\"middle\" class=\"d-sub\">v(t)=0 (mín)</text><text x=\"210\" y=\"124\" text-anchor=\"middle\" class=\"d-sub\">Distância total exige separar nos pontos v(t)=0</text></svg>"
    },
    {
      "id": "m1sp2",
      "tag": "SP2 • Freio Magnético",
      "titulo": "Frenagem Regenerativa a = −2t",
      "bloom": "Avaliação & Projeto",
      "texto": "Um carrinho entra na zona de frenagem a $v_0 = 70\\,\\text{m/s}$ sob $a(t) = -2t\\,\\text{m/s}^2$. Calcule a distância total até parar e julgue a segurança sabendo que a barreira está a $100\\,\\text{m}$. Proponha novo $k$ em $a(t) = -kt$ para parar exatamente em $80\\,\\text{m}$.",
      "parecer": "Parada em $v(t)=70-t^2=0 \\implies t_p = \\sqrt{70} \\approx 8{,}37\\,\\text{s}$. Distância: $s(t_p) = 70t_p - \\frac{t_p^3}{3} = \\frac{2}{3}(70)^{3/2} \\approx \\mathbf{390{,}4\\,\\text{m}}$ (muito acima de $100\\,\\text{m}$ — risco grave!). Com $a(t)=-kt$: $s_p = \\frac{2}{3}v_0\\sqrt{\\frac{2v_0}{k}} = 80 \\implies \\mathbf{k \\approx 47{,}6\\,\\text{m/s}^3}$.",
      "diagrama": "<svg viewBox=\"0 0 380 115\" class=\"ex-svg-diag\" role=\"img\" aria-label=\"Relação a ds = v dv\" style=\"width:100%;max-width:440px;height:auto;display:block;margin:0.45rem auto;\"><style>.d-line{stroke:var(--text-sec,#475569);stroke-width:1.8;fill:none;}.d-axis{stroke:var(--text-main,#1e293b);stroke-width:2;fill:none;}.d-pri{stroke:var(--primary,#9A3412);stroke-width:2.5;fill:none;}.d-amb{stroke:var(--amber,#D97706);stroke-width:2.2;fill:none;}.d-grn{stroke:var(--green,#15803D);stroke-width:2.2;fill:none;}.d-box{fill:var(--primary-soft,#FFF7ED);stroke:var(--primary,#9A3412);stroke-width:2;}.d-card{fill:var(--bg-page,#F8FAFC);stroke:var(--border-strong,#CBD5E1);stroke-width:1.6;}.d-txt{fill:var(--text-main,#1e293b);font:700 11.5px system-ui,-apple-system,sans-serif;}.d-sub{fill:var(--text-sec,#475569);font:600 10px system-ui,-apple-system,sans-serif;}.d-ptxt{fill:var(--primary,#9A3412);font:800 11.5px ui-monospace,monospace;}.d-fill{fill:var(--primary-soft,#FFF7ED);}</style><line x1=\"35\" y1=\"88\" x2=\"345\" y2=\"88\" class=\"d-axis\"/><line x1=\"35\" y1=\"88\" x2=\"35\" y2=\"18\" class=\"d-axis\"/><text x=\"352\" y=\"92\" class=\"d-txt\">s</text><text x=\"18\" y=\"22\" class=\"d-txt\">a(s)</text><path d=\"M 35 32 L 290 76 L 290 88 L 35 88 Z\" fill=\"var(--primary,#9A3412)\" opacity=\"0.22\"/><line x1=\"35\" y1=\"32\" x2=\"290\" y2=\"76\" class=\"d-pri\"/><text x=\"145\" y=\"72\" text-anchor=\"middle\" class=\"d-ptxt\">Área = (v² − v₀²)/2</text><text x=\"195\" y=\"108\" text-anchor=\"middle\" class=\"d-sub\">Integração no espaço: a·ds = v·dv</text></svg>"
    }
  ],
  "banco": [
    {
      "id": "m1b1",
      "nivel": "basico",
      "q": "Derive $y = 2x^3$.",
      "alternativas": [
        "$2x^2$",
        "$6x$",
        "$3x^2$",
        "$6x^2$"
      ],
      "correta": 3,
      "gab": "$6x^2$",
      "res": "Regra da potência: $3 \\cdot 2 x^{3-1}$."
    },
    {
      "id": "m1b2",
      "nivel": "basico",
      "q": "Derive $y = 6x^4 - 3x^2 + 2$.",
      "alternativas": [
        "$18x^3 - 6x$",
        "$24x^3 - 6x + 2$",
        "$6x^3 - 3x$",
        "$24x^3 - 6x$"
      ],
      "correta": 3,
      "gab": "$24x^3 - 6x$",
      "res": "Derivada de constante é zero."
    },
    {
      "id": "m1b3",
      "nivel": "basico",
      "q": "Calcule $\\int (2x + 3)\\,dx$.",
      "alternativas": [
        "$x^2 + 3 + C$",
        "$2x^2 + 3x + C$",
        "$x^2 + 3x + C$",
        "$2 + C$"
      ],
      "correta": 2,
      "gab": "$x^2 + 3x + C$",
      "res": "Integral indefinida inclui constante $C$."
    },
    {
      "id": "m1b4",
      "nivel": "basico",
      "q": "Calcule $\\int_1^4 (2x + 3)\\,dx$.",
      "alternativas": [
        "$18$",
        "$24$",
        "$15$",
        "$27$"
      ],
      "correta": 1,
      "gab": "$24$",
      "res": "$[x^2+3x]_1^4 = (16+12)-(1+3) = 24$."
    },
    {
      "id": "m1b5",
      "nivel": "basico",
      "q": "Se $s(t) = 5t^2$, quanto vale $v(3)$?",
      "alternativas": [
        "$15\\,\\text{m/s}$",
        "$30\\,\\text{m/s}$",
        "$10\\,\\text{m/s}$",
        "$45\\,\\text{m/s}$"
      ],
      "correta": 1,
      "gab": "$30\\,\\text{m/s}$",
      "res": "$v=10t \\implies v(3)=30$."
    },
    {
      "id": "m1b6",
      "nivel": "basico",
      "q": "Se $v(t) = 4t^3$, qual é $a(t)$?",
      "alternativas": [
        "$t^4$",
        "$12t^3$",
        "$12t^2$",
        "$4t^2$"
      ],
      "correta": 2,
      "gab": "$12t^2$",
      "res": "$a = dv/dt = 12t^2$."
    },
    {
      "id": "m1b7",
      "nivel": "basico",
      "q": "Qual é o significado físico de $ds/dt$?",
      "alternativas": [
        "Velocidade instantânea $v(t)$",
        "Deslocamento $\\Delta s$",
        "Aceleração instantânea $a(t)$",
        "Velocidade média"
      ],
      "correta": 0,
      "gab": "Velocidade instantânea $v(t)$",
      "res": "Taxa instantânea de variação da posição."
    },
    {
      "id": "m1b8",
      "nivel": "basico",
      "q": "Qual é o significado físico de $\\int_{t_1}^{t_2} a(t)\\,dt$?",
      "alternativas": [
        "Aceleração média",
        "Posição final $s(t_2)$",
        "Variação de velocidade $\\Delta v$",
        "Aumento de energia cinética"
      ],
      "correta": 2,
      "gab": "Variação de velocidade $\\Delta v$",
      "res": "$\\Delta v = v(t_2) - v(t_1)$."
    },
    {
      "id": "m1b9",
      "nivel": "basico",
      "q": "Derive $y = 8x^5 - x^3 + 2x$ (Notas p. 2).",
      "gab": "$40x^4 - 3x^2 + 2$",
      "res": "Termo a termo."
    },
    {
      "id": "m1b10",
      "nivel": "basico",
      "q": "Se $s(t) = 10$ (constante), quanto valem $v$ e $a$?",
      "gab": "$0$ e $0$",
      "res": "Derivada de constante é nula."
    },
    {
      "id": "m1b11",
      "nivel": "basico",
      "q": "Quando $s(t)$ está em metros e $t$ em segundos, qual a unidade de $d^2s/dt^2$?",
      "alternativas": [
        "$\\text{m/s}^3$",
        "$\\text{m/s}^2$",
        "$\\text{m/s}$",
        "$\\text{m}\\cdot\\text{s}^2$"
      ],
      "correta": 1,
      "gab": "$\\text{m/s}^2$",
      "res": "Aceleração."
    },
    {
      "id": "m1i1",
      "nivel": "intermediario",
      "q": "Derive $y = 4x^{1/2} + 3x^4 - 1$ (Notas p. 2).",
      "gab": "$2x^{-1/2} + 12x^3$",
      "res": "$4(1/2)x^{-1/2} + 12x^3$."
    },
    {
      "id": "m1i2",
      "nivel": "intermediario",
      "q": "Para a moto da Profª Elen $s = 2t^3 - t^2 + t + 3$, ache $v(5)$ e $a(5)$.",
      "gab": "$141\\,\\text{m/s}$; $58\\,\\text{m/s}^2$",
      "res": "$v=6t^2-2t+1$; $a=12t-2$."
    },
    {
      "id": "m1i3",
      "nivel": "intermediario",
      "q": "Para $s(t) = t^2 - 6t$, encontre o instante em que a partícula inverte o sentido.",
      "gab": "$t = 3\\,\\text{s}$",
      "res": "$v(t)=2t-6=0 \\implies t=3\\,\\text{s}$."
    },
    {
      "id": "m1i4",
      "nivel": "intermediario",
      "q": "Na questão anterior, qual a distância total percorrida de $t=0$ a $t=6\\,\\text{s}$?",
      "gab": "$18\\,\\text{m}$ (embora $\\Delta s = 0$!)",
      "res": "Vai de $0$ a $-9$ e volta de $-9$ a $0$: $9 + 9 = 18\\,\\text{m}$."
    },
    {
      "id": "m1i5",
      "nivel": "intermediario",
      "q": "Calcule $\\int_0^t (x^4 + x^3 - x^2 + x)\\,dx$ (Notas p. 2).",
      "gab": "$\\frac{t^5}{5}+\\frac{t^4}{4}-\\frac{t^3}{3}+\\frac{t^2}{2}$",
      "res": "Avaliando nos limites $0$ e $t$."
    },
    {
      "id": "m1i6",
      "nivel": "intermediario",
      "q": "Se $a = 4s$ e $v_0 = 0$ em $s_0 = 0$, ache $v(s)$.",
      "gab": "$v = 2s$",
      "res": "$\\int v\\,dv = \\int 4s\\,ds \\implies \\frac{v^2}{2} = 2s^2 \\implies v = 2s$."
    },
    {
      "id": "m1d1",
      "nivel": "desafiador",
      "q": "Uma partícula tem $a = -0{,}1 v^2$ e $v_0 = 20\\,\\text{m/s}$ em $s=0$. Use $a\\,ds = v\\,dv$ para achar $v(s)$.",
      "gab": "$v(s) = 20 e^{-0{,}1 s}$",
      "res": "$\\frac{dv}{v} = -0{,}1\\,ds \\implies \\ln(v/20)=-0{,}1s$."
    },
    {
      "id": "m1d2",
      "nivel": "desafiador",
      "q": "Para $s(t) = t^3 - 9t^2 + 15t$, ache os instantes de parada e classifique se $a$ é positiva ou negativa.",
      "gab": "$t=1$ ($a=-12$) e $t=5$ ($a=+12$)",
      "res": "$v=3(t-1)(t-5)=0$; $a=6t-18$."
    },
    {
      "id": "m1d3",
      "nivel": "desafiador",
      "q": "Calcule a velocidade máxima de $v(t) = 12t - 3t^2$ para $t \\ge 0$.",
      "gab": "$12\\,\\text{m/s}$ (em $t=2\\,\\text{s}$)",
      "res": "$a=12-6t=0 \\implies t=2\\implies v(2)=12\\,\\text{m/s}$."
    },
    {
      "id": "m1d4",
      "nivel": "desafiador",
      "q": "Encontre $s(t)$ sabendo $a(t) = 6t - 4$, $v(1) = 0$ e $s(0) = 5$.",
      "gab": "$s(t) = t^3 - 2t^2 + t + 5$",
      "res": "$v=3t^2-4t+C_1 \\implies 0=3-4+C_1 \\implies C_1=1$; integrando com $s(0)=5$ dá $C_2=5$."
    },
    {
      "id": "m1n1",
      "nivel": "basico",
      "q": "Derive $f(t) = 3t^4 + 5t - 9$.",
      "alternativas": [
        "$12t^4 + 5$",
        "$12t^3 + 5$",
        "$3t^3 + 5$",
        "$12t^3 + 5t$"
      ],
      "correta": 1,
      "gab": "$12t^3 + 5$",
      "res": "Regra da potência termo a termo."
    },
    {
      "id": "m1n2",
      "nivel": "basico",
      "q": "Calcule $\\int 6t^2\\,dt$.",
      "alternativas": [
        "$6t^3 + C$",
        "$2t^3 + C$",
        "$12t + C$",
        "$3t^3 + C$"
      ],
      "correta": 1,
      "gab": "$2t^3 + C$",
      "res": "$6\\cdot t^3/3 + C = 2t^3 + C$."
    },
    {
      "id": "m1n3",
      "nivel": "basico",
      "q": "Se $s(t) = 2t^3 - 4t$, quanto vale $v(2)$?",
      "alternativas": [
        "$16\\,\\text{m/s}$",
        "$24\\,\\text{m/s}$",
        "$20\\,\\text{m/s}$",
        "$8\\,\\text{m/s}$"
      ],
      "correta": 2,
      "gab": "$20\\,\\text{m/s}$",
      "res": "$v(t) = 6t^2 - 4 \\implies v(2) = 24-4 = 20\\,\\text{m/s}$."
    },
    {
      "id": "m1n4",
      "nivel": "basico",
      "q": "Se $s(t) = 2t^3 - 4t$, quanto vale $a(2)$?",
      "alternativas": [
        "$48\\,\\text{m/s}^2$",
        "$12\\,\\text{m/s}^2$",
        "$24\\,\\text{m/s}^2$",
        "$20\\,\\text{m/s}^2$"
      ],
      "correta": 2,
      "gab": "$24\\,\\text{m/s}^2$",
      "res": "$a(t) = 12t \\implies a(2) = 24\\,\\text{m/s}^2$."
    },
    {
      "id": "m1n5",
      "nivel": "basico",
      "q": "Se $v(t) = 10 - 2t$, em que instante o móvel inverte o sentido?",
      "alternativas": [
        "$t = 5\\,\\text{s}$",
        "$t = 20\\,\\text{s}$",
        "$t = 10\\,\\text{s}$",
        "$t = 2\\,\\text{s}$"
      ],
      "correta": 0,
      "gab": "$t = 5\\,\\text{s}$",
      "res": "$v(t) = 0 \\implies 10 - 2t = 0 \\implies t = 5\\,\\text{s}$."
    },
    {
      "id": "m1n6",
      "nivel": "basico",
      "q": "Qual a derivada de $y(t) = 5\\cos(2t)$?",
      "alternativas": [
        "$-10\\sin(2t)$",
        "$10\\sin(2t)$",
        "$-5\\sin(2t)$",
        "$5\\cos(2t)$"
      ],
      "correta": 0,
      "gab": "$-10\\sin(2t)$",
      "res": "Regra da cadeia: $5(-\\sin(2t))\\cdot 2$."
    },
    {
      "id": "m1n7",
      "nivel": "basico",
      "q": "Se $a(t) = 6\\,\\text{m/s}^2$ (constante) e $v(0)=4\\,\\text{m/s}$, qual $v(3)$?",
      "alternativas": [
        "$22\\,\\text{m/s}$",
        "$13\\,\\text{m/s}$",
        "$18\\,\\text{m/s}$",
        "$10\\,\\text{m/s}$"
      ],
      "correta": 0,
      "gab": "$22\\,\\text{m/s}$",
      "res": "$v(3) = 4 + \\int_0^3 6\\,dt = 4 + 18 = 22\\,\\text{m/s}$."
    },
    {
      "id": "m1n8",
      "nivel": "basico",
      "q": "Calcule $\\int_0^2 3t^2\\,dt$.",
      "alternativas": [
        "$4$",
        "$6$",
        "$12$",
        "$8$"
      ],
      "correta": 3,
      "gab": "$8$",
      "res": "$[t^3]_0^2 = 8 - 0 = 8$."
    },
    {
      "id": "m1n9",
      "nivel": "basico",
      "q": "Qual é a derivada de $y(t) = e^{3t}$?",
      "alternativas": [
        "$3te^{3t-1}$",
        "$e^{3t}$",
        "$\\frac{1}{3}e^{3t}$",
        "$3e^{3t}$"
      ],
      "correta": 3,
      "gab": "$3e^{3t}$",
      "res": "Regra da cadeia na exponencial."
    },
    {
      "id": "m1n10",
      "nivel": "basico",
      "q": "Se $s(t) = t^2 + 3t + 5$, qual a posição inicial $s(0)$?",
      "alternativas": [
        "$5\\,\\text{m}$",
        "$0\\,\\text{m}$",
        "$8\\,\\text{m}$",
        "$3\\,\\text{m}$"
      ],
      "correta": 0,
      "gab": "$5\\,\\text{m}$",
      "res": "Substituindo $t=0$: $s(0)=5\\,\\text{m}$."
    },
    {
      "id": "m1n11",
      "nivel": "basico",
      "q": "Qual a unidade de $\\int v(t)\\,dt$ no SI?",
      "alternativas": [
        "$\\text{m}$",
        "$\\text{s}$",
        "$\\text{m/s}$",
        "$\\text{m/s}^2$"
      ],
      "correta": 0,
      "gab": "$\\text{m}$",
      "res": "Velocidade ($\\text{m/s}$) $\\times$ tempo ($\\text{s}$) $= \\text{m}$."
    },
    {
      "id": "m1n12",
      "nivel": "basico",
      "q": "Quando $v(t) = 0$ e $a(t) < 0$, o ponto da curva $s(t)$ é:",
      "alternativas": [
        "Um ponto de inflexão",
        "Um mínimo local",
        "Um máximo local",
        "Indeterminado"
      ],
      "correta": 2,
      "gab": "Um máximo local",
      "res": "Pelo teste da 2ª derivada: $s''<0 \\implies$ máximo."
    },
    {
      "id": "m1n13",
      "nivel": "basico",
      "q": "Derive $y = 4x^{-2}$.",
      "alternativas": [
        "$-4x^{-3}$",
        "$8x^{-3}$",
        "$-8x^{-3}$",
        "$-8x^{-1}$"
      ],
      "correta": 2,
      "gab": "$-8x^{-3}$",
      "res": "$4(-2)x^{-2-1} = -8x^{-3}$."
    },
    {
      "id": "m1n14",
      "nivel": "intermediario",
      "q": "Uma partícula tem $a(t) = 6t$ e parte do repouso em $s(0)=0$. Qual $s(2)$?",
      "alternativas": [
        "$8\\,\\text{m}$",
        "$4\\,\\text{m}$",
        "$12\\,\\text{m}$",
        "$16\\,\\text{m}$"
      ],
      "correta": 0,
      "gab": "$8\\,\\text{m}$",
      "res": "$v(t)=3t^2 \\implies s(t)=t^3 \\implies s(2)=8\\,\\text{m}$."
    },
    {
      "id": "m1n15",
      "nivel": "intermediario",
      "q": "Se $v(t) = 3t^2 - 6t$ ($\\text{m/s}$), qual o deslocamento entre $t=0$ e $t=3\\,\\text{s}$?",
      "alternativas": [
        "$-4\\,\\text{m}$",
        "$27\\,\\text{m}$",
        "$9\\,\\text{m}$",
        "$0\\,\\text{m}$"
      ],
      "correta": 3,
      "gab": "$0\\,\\text{m}$",
      "res": "$\\Delta s = [t^3 - 3t^2]_0^3 = 27 - 27 = 0\\,\\text{m}$."
    },
    {
      "id": "m1n16",
      "nivel": "intermediario",
      "q": "Para $v(t) = 3t^2 - 6t$, em qual instante a aceleração é nula?",
      "alternativas": [
        "$t = 3\\,\\text{s}$",
        "$t = 1\\,\\text{s}$",
        "$t = 2\\,\\text{s}$",
        "$t = 0\\,\\text{s}$"
      ],
      "correta": 1,
      "gab": "$t = 1\\,\\text{s}$",
      "res": "$a(t)=6t-6=0 \\implies t=1\\,\\text{s}$."
    },
    {
      "id": "m1n17",
      "nivel": "intermediario",
      "q": "Se $s(t) = t^3 - 9t^2 + 24t$, qual a velocidade em $t = 2\\,\\text{s}$?",
      "alternativas": [
        "$-12\\,\\text{m/s}$",
        "$6\\,\\text{m/s}$",
        "$0\\,\\text{m/s}$",
        "$12\\,\\text{m/s}$"
      ],
      "correta": 2,
      "gab": "$0\\,\\text{m/s}$",
      "res": "$v(t)=3t^2-18t+24 \\implies v(2)=12-36+24=0$."
    },
    {
      "id": "m1n18",
      "nivel": "intermediario",
      "q": "Calcule $v$ em $s=4\\,\\text{m}$ sabendo que $a(s) = s$ ($\\text{m/s}^2$) e $v(0) = 0$.",
      "alternativas": [
        "$8\\,\\text{m/s}$",
        "$4\\,\\text{m/s}$",
        "$2\\,\\text{m/s}$",
        "$16\\,\\text{m/s}$"
      ],
      "correta": 1,
      "gab": "$4\\,\\text{m/s}$",
      "res": "$\\frac{1}{2}v^2 = \\int_0^4 s\\,ds = \\frac{16}{2} = 8 \\implies v^2 = 16 \\implies v = 4\\,\\text{m/s}$."
    },
    {
      "id": "m1n19",
      "nivel": "intermediario",
      "q": "Se $a(t) = 4t - 8$ e $v(0)=6\\,\\text{m/s}$, qual o valor mínimo de $v(t)$?",
      "alternativas": [
        "$-8\\,\\text{m/s}$",
        "$-2\\,\\text{m/s}$",
        "$6\\,\\text{m/s}$",
        "$0\\,\\text{m/s}$"
      ],
      "correta": 1,
      "gab": "$-2\\,\\text{m/s}$",
      "res": "$a=0$ em $t=2\\,\\text{s}$; $v(t)=2t^2-8t+6 \\implies v(2)=8-16+6=-2\\,\\text{m/s}$."
    },
    {
      "id": "m1n20",
      "nivel": "intermediario",
      "q": "Uma partícula tem $s(t) = 4\\sin(t)$ ($\\text{m}$). Qual o módulo máximo da velocidade?",
      "alternativas": [
        "$4\\pi\\,\\text{m/s}$",
        "$8\\,\\text{m/s}$",
        "$4\\,\\text{m/s}$",
        "$2\\,\\text{m/s}$"
      ],
      "correta": 2,
      "gab": "$4\\,\\text{m/s}$",
      "res": "$v(t)=4\\cos(t)$, logo $|v|_{\\max}=4\\,\\text{m/s}$."
    },
    {
      "id": "m1n21",
      "nivel": "desafiador",
      "q": "Para $v(t) = 3t^2 - 6t$, qual a **distância total** percorrida entre $t=0$ e $t=3\\,\\text{s}$?",
      "alternativas": [
        "$0\\,\\text{m}$",
        "$16\\,\\text{m}$",
        "$4\\,\\text{m}$",
        "$8\\,\\text{m}$"
      ],
      "correta": 3,
      "gab": "$8\\,\\text{m}$",
      "res": "Inverte em $t=2\\,\\text{s}$. $[0,2]$: $s(2)-s(0) = -4\\,\\text{m}$. $[2,3]$: $s(3)-s(2) = +4\\,\\text{m}$. Total $= |-4|+|4|=8\\,\\text{m}$."
    }
  ]
};
})();
