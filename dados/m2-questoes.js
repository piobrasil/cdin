/* =========================================================================
   CDIN — Módulo M2 • Cinemática: Método Gráfico (s–t, v–t, a–t)
   Fonte: LISTAS.pdf (Método Gráfico + SP1/SP2) & Awano Cap. 2.3 & Aula #3
   ========================================================================= */
(function () {
  'use strict';

  window.M2_QUESTOES = {
  "professor": [
    {
      "id": "m2p1",
      "origem": "Situação Proposta (M2EP1)",
      "enunciado": "Um avião pousa a $70\\,\\text{m/s}$ com desaceleração de $-10\\,\\text{m/s}^2$ entre $0$ e $5\\,\\text{s}$ e $-4\\,\\text{m/s}^2$ de $5\\,\\text{s}$ até $t'$ (quando $v = 5\\,\\text{m/s}$). Determine $t'$ e a distância total.",
      "gab": "$t' = 8{,}75\\,\\text{s}$; $\\Delta s = 271{,}9\\,\\text{m}$",
      "res": "De $0$ a $5\\,\\text{s}$: $v(5)=70-50=20\\,\\text{m/s}$ e $\\Delta s_1 = \\frac{70+20}{2}(5)=225\\,\\text{m}$. De $5$ a $t'$: $5 = 20 - 4(t'-5) \\implies t'=8{,}75\\,\\text{s}$ e $\\Delta s_2 = \\frac{20+5}{2}(3{,}75)=46{,}875\\,\\text{m}$. Total: $271{,}9\\,\\text{m}$.",
      "diagrama": "<svg viewBox=\"0 0 380 120\" class=\"ex-svg-diag\" role=\"img\" aria-label=\"Gráfico a-t em degraus\" style=\"width:100%;max-width:440px;height:auto;display:block;margin:0.45rem auto;\"><style>.d-line{stroke:var(--text-sec,#475569);stroke-width:1.8;fill:none;}.d-axis{stroke:var(--text-main,#1e293b);stroke-width:2;fill:none;}.d-pri{stroke:var(--primary,#9A3412);stroke-width:2.5;fill:none;}.d-amb{stroke:var(--amber,#D97706);stroke-width:2.2;fill:none;}.d-grn{stroke:var(--green,#15803D);stroke-width:2.2;fill:none;}.d-box{fill:var(--primary-soft,#FFF7ED);stroke:var(--primary,#9A3412);stroke-width:2;}.d-card{fill:var(--bg-page,#F8FAFC);stroke:var(--border-strong,#CBD5E1);stroke-width:1.6;}.d-txt{fill:var(--text-main,#1e293b);font:700 11.5px system-ui,-apple-system,sans-serif;}.d-sub{fill:var(--text-sec,#475569);font:600 10px system-ui,-apple-system,sans-serif;}.d-ptxt{fill:var(--primary,#9A3412);font:800 11.5px ui-monospace,monospace;}.d-fill{fill:var(--primary-soft,#FFF7ED);}</style><line x1=\"40\" y1=\"90\" x2=\"355\" y2=\"90\" class=\"d-axis\"/><line x1=\"40\" y1=\"106\" x2=\"40\" y2=\"16\" class=\"d-axis\"/><rect x=\"40\" y=\"34\" width=\"130\" height=\"56\" fill=\"var(--primary,#9A3412)\" opacity=\"0.2\"/><polyline points=\"40,34 170,34 170,90 250,90 250,104 340,104\" class=\"d-pri\"/><text x=\"105\" y=\"66\" text-anchor=\"middle\" class=\"d-ptxt\">Δv = +a·Δt</text><text x=\"295\" y=\"82\" text-anchor=\"middle\" class=\"d-sub\">freio (a &lt; 0)</text></svg>"
    },
    {
      "id": "m2p2",
      "origem": "Situação Proposta (M2EP2)",
      "enunciado": "O gráfico $s\\text{–}t$ de um trem tem $s(t) = 0{,}4t^2$ de $0$ a $30\\,\\text{s}$ e $s(t) = 24t - 360$ de $30$ a $40\\,\\text{s}$. Determine $v(t)$, $a(t)$ e o deslocamento nos primeiros $40\\,\\text{s}$.",
      "gab": "$\\Delta s = 600\\,\\text{m}$; $v(30)=24\\,\\text{m/s}$",
      "res": "Em $0\\text{–}30\\,\\text{s}$: $v=0{,}8t$, $a=0{,}8\\,\\text{m/s}^2$, $s(30)=360\\,\\text{m}$. Em $30\\text{–}40\\,\\text{s}$: $v=24\\,\\text{m/s}$, $a=0$, $s(40)=600\\,\\text{m}$."
    },
    {
      "id": "m2p3",
      "origem": "Aula #3 • Foguete (M2EP3)",
      "enunciado": "Um foguete parte do repouso com $a=10\\,\\text{m/s}^2$ ($0$–$10\\,\\text{s}$), $a=6\\,\\text{m/s}^2$ ($10$–$15\\,\\text{s}$) e $a=2\\,\\text{m/s}^2$ ($15$–$20\\,\\text{s}$). Determine $v(20)$.",
      "gab": "$v(20) = 140\\,\\text{m/s}$",
      "res": "Soma das áreas em $a\\text{–}t$: $10(10) + 6(5) + 2(5) = 100 + 30 + 10 = 140\\,\\text{m/s}$."
    },
    {
      "id": "m2p4",
      "origem": "Método Gráfico • Inversão (M2EP4)",
      "enunciado": "No gráfico $v\\text{–}t$, um móvel vai de $+12\\,\\text{m/s}$ em $t=0$ a $-6\\,\\text{m/s}$ em $t=9\\,\\text{s}$ linearmente. Calcule $\\Delta s$ e a distância total.",
      "gab": "$\\Delta s = +27\\,\\text{m}$; $d = 45\\,\\text{m}$",
      "res": "Cruza zero em $t=6\\,\\text{s}$. Área+: $\\frac{6\\times 12}{2}=+36\\,\\text{m}$. Área−: $\\frac{3\\times(-6)}{2}=-9\\,\\text{m}$. Assim $\\Delta s=27\\,\\text{m}$ e $d=36+9=45\\,\\text{m}$."
    },
    {
      "id": "m2p5",
      "origem": "Concavidade (M2EP5)",
      "enunciado": "O que indica uma curva $s\\text{–}t$ crescente com concavidade voltada para cima?",
      "gab": "$v > 0$ e $a > 0$ (acelerado)",
      "res": "Inclinação positiva ($v>0$) e crescendo ($a = d^2s/dt^2 > 0$)."
    }
  ],
  "aluno": [
    {
      "id": "m2a1",
      "origem": "Análise Gráfica • Área (M2EA1)",
      "enunciado": "Um carro acelera linearmente de $0$ a $20\\,\\text{m/s}$ em $10\\,\\text{s}$. Qual o deslocamento (área do triângulo em $v\\text{–}t$)?",
      "gab": "$100\\,\\text{m}$",
      "res": "$\\Delta s = \\frac{10 \\times 20}{2} = 100\\,\\text{m}$."
    },
    {
      "id": "m2a2",
      "origem": "Análise Gráfica • Trapézio (M2EA2)",
      "enunciado": "A velocidade permanece em $18\\,\\text{m/s}$ entre $t=5\\,\\text{s}$ e $t=15\\,\\text{s}$. Qual a distância nesse trecho?",
      "gab": "$180\\,\\text{m}$",
      "res": "Área do retângulo: $18 \\times (15-5) = 180\\,\\text{m}$."
    },
    {
      "id": "m2a3",
      "origem": "Inclinação v–t (M2EA3)",
      "enunciado": "No gráfico $v\\text{–}t$, a reta passa por $(2\\,\\text{s}, 4\\,\\text{m/s})$ e $(6\\,\\text{s}, 20\\,\\text{m/s})$. Qual é $a$?",
      "gab": "$4\\,\\text{m/s}^2$",
      "res": "$a = \\frac{20-4}{6-2} = 4\\,\\text{m/s}^2$."
    },
    {
      "id": "m2a4",
      "origem": "Inclinação s–t (M2EA4)",
      "enunciado": "Uma reta horizontal no gráfico $s\\text{–}t$ representa qual tipo de movimento?",
      "gab": "Repouso ($v = 0$)",
      "res": "Inclinação nula significa posição constante."
    },
    {
      "id": "m2a5",
      "origem": "Área a–t (M2EA5)",
      "enunciado": "Um bloco parte de $v_0 = 5\\,\\text{m/s}$ e sofre $a = 3\\,\\text{m/s}^2$ por $4\\,\\text{s}$. Qual é $v(4)$?",
      "gab": "$17\\,\\text{m/s}$",
      "res": "$v(4) = 5 + \\text{área}(a\\text{–}t) = 5 + 12 = 17\\,\\text{m/s}$."
    }
  ],
  "situacoesProblema": [
    {
      "id": "m2sp1",
      "tag": "SP1 • Aviônica",
      "titulo": "Frenagem de Aeronave em Dois Estágios",
      "bloom": "Análise & Síntese",
      "texto": "A aeronave toca a pista a $70\\,\\text{m/s}$ com $a_1 = -10\\,\\text{m/s}^2$ ($0$–$5\\,\\text{s}$) e depois $a_2 = -4\\,\\text{m/s}^2$ até $v = 5\\,\\text{m/s}$. Construa as funções por partes, determine $t'$ e a pista total, e verifique se atende pistas de $400\\,\\text{m}$ (e calcule $a_2$ para parar em $380\\,\\text{m}$ caso $a_2$ fosse mais suave).",
      "parecer": "No estágio 1: $v(5)=20\\,\\text{m/s}$, $\\Delta s_1=225\\,\\text{m}$. No estágio 2: $t' = 8{,}75\\,\\text{s}$, $\\Delta s_2 = 46{,}9\\,\\text{m}$, total $\\mathbf{271{,}9\\,\\text{m}}$ (homologado abaixo de $400\\,\\text{m}$!). Se desejarmos consumir exatamente $380\\,\\text{m}$ (aproveitando frenagem suave de conforto), restam $155\\,\\text{m} \\implies a_2 = \\frac{5^2-20^2}{2(155)} = \\mathbf{-1{,}21\\,\\text{m/s}^2}$.",
      "diagrama": "<svg viewBox=\"0 0 420 135\" class=\"ex-svg-diag\" role=\"img\" aria-label=\"Gráfico v-t trapezoidal por partes\" style=\"width:100%;max-width:440px;height:auto;display:block;margin:0.45rem auto;\"><style>.d-line{stroke:var(--text-sec,#475569);stroke-width:1.8;fill:none;}.d-axis{stroke:var(--text-main,#1e293b);stroke-width:2;fill:none;}.d-pri{stroke:var(--primary,#9A3412);stroke-width:2.5;fill:none;}.d-amb{stroke:var(--amber,#D97706);stroke-width:2.2;fill:none;}.d-grn{stroke:var(--green,#15803D);stroke-width:2.2;fill:none;}.d-box{fill:var(--primary-soft,#FFF7ED);stroke:var(--primary,#9A3412);stroke-width:2;}.d-card{fill:var(--bg-page,#F8FAFC);stroke:var(--border-strong,#CBD5E1);stroke-width:1.6;}.d-txt{fill:var(--text-main,#1e293b);font:700 11.5px system-ui,-apple-system,sans-serif;}.d-sub{fill:var(--text-sec,#475569);font:600 10px system-ui,-apple-system,sans-serif;}.d-ptxt{fill:var(--primary,#9A3412);font:800 11.5px ui-monospace,monospace;}.d-fill{fill:var(--primary-soft,#FFF7ED);}</style><line x1=\"42\" y1=\"106\" x2=\"390\" y2=\"106\" class=\"d-axis\"/><line x1=\"42\" y1=\"106\" x2=\"42\" y2=\"16\" class=\"d-axis\"/><text x=\"396\" y=\"110\" class=\"d-txt\">t</text><text x=\"18\" y=\"22\" class=\"d-txt\">v(t)</text><polygon points=\"42,106 130,36 270,36 355,106\" fill=\"var(--primary,#9A3412)\" opacity=\"0.20\"/><polyline points=\"42,106 130,36 270,36 355,106\" class=\"d-pri\"/><text x=\"95\" y=\"88\" text-anchor=\"middle\" class=\"d-sub\">A₁</text><text x=\"200\" y=\"74\" text-anchor=\"middle\" class=\"d-ptxt\">A₂ = Δs</text><text x=\"305\" y=\"88\" text-anchor=\"middle\" class=\"d-sub\">A₃</text><text x=\"86\" y=\"54\" text-anchor=\"middle\" class=\"d-sub\">a &gt; 0</text><text x=\"200\" y=\"28\" text-anchor=\"middle\" class=\"d-sub\">a = 0 (MRU)</text><text x=\"320\" y=\"54\" text-anchor=\"middle\" class=\"d-sub\">a &lt; 0</text><text x=\"210\" y=\"126\" text-anchor=\"middle\" class=\"d-sub\">Inclinação → a(t)   •   Área sob v–t → Δs</text></svg>"
    },
    {
      "id": "m2sp2",
      "tag": "SP2 • Ferrovia",
      "titulo": "Otimização do Segundo Trecho de um Trem",
      "bloom": "Modelagem & Projeto",
      "texto": "O trem segue $s(t) = 0{,}4t^2$ ($0$–$30\\,\\text{s}$) e depois MRU $s(t) = 24t - 360$ ($30$–$40\\,\\text{s}$). Substitua o MRU após $t=30\\,\\text{s}$ por aceleração constante $a_2 = 0{,}8\\,\\text{m/s}^2$ e verifique se atinge $600\\,\\text{m}$ antes de $35\\,\\text{s}$.",
      "parecer": "Em $t=30\\,\\text{s}$, $s=360\\,\\text{m}$ e $v=24\\,\\text{m/s}$. Com $a_2=0{,}8\\,\\text{m/s}^2$: $s(t) = 360 + 24(t-30) + 0{,}4(t-30)^2$. Em $t=35\\,\\text{s}$ ($\\Delta t=5\\,\\text{s}$): $s(35) = 360 + 120 + 10 = 490\\,\\text{m}$. Para atingir $600\\,\\text{m}$ em $t=35\\,\\text{s}$, seria preciso $a_2 = 2(600-480)/25 = 9{,}6\\,\\text{m/s}^2$ (inviável para passageiros!) — demonstrando o poder do cálculo na verificação de viabilidade ferroviária.",
      "diagrama": "<svg viewBox=\"0 0 420 130\" class=\"ex-svg-diag\" role=\"img\" aria-label=\"Gráfico v-t com área negativa\" style=\"width:100%;max-width:440px;height:auto;display:block;margin:0.45rem auto;\"><style>.d-line{stroke:var(--text-sec,#475569);stroke-width:1.8;fill:none;}.d-axis{stroke:var(--text-main,#1e293b);stroke-width:2;fill:none;}.d-pri{stroke:var(--primary,#9A3412);stroke-width:2.5;fill:none;}.d-amb{stroke:var(--amber,#D97706);stroke-width:2.2;fill:none;}.d-grn{stroke:var(--green,#15803D);stroke-width:2.2;fill:none;}.d-box{fill:var(--primary-soft,#FFF7ED);stroke:var(--primary,#9A3412);stroke-width:2;}.d-card{fill:var(--bg-page,#F8FAFC);stroke:var(--border-strong,#CBD5E1);stroke-width:1.6;}.d-txt{fill:var(--text-main,#1e293b);font:700 11.5px system-ui,-apple-system,sans-serif;}.d-sub{fill:var(--text-sec,#475569);font:600 10px system-ui,-apple-system,sans-serif;}.d-ptxt{fill:var(--primary,#9A3412);font:800 11.5px ui-monospace,monospace;}.d-fill{fill:var(--primary-soft,#FFF7ED);}</style><line x1=\"40\" y1=\"68\" x2=\"390\" y2=\"68\" class=\"d-axis\"/><line x1=\"40\" y1=\"115\" x2=\"40\" y2=\"15\" class=\"d-axis\"/><polygon points=\"40,68 40,26 195,68\" fill=\"var(--green,#15803D)\" opacity=\"0.22\"/><polygon points=\"195,68 330,104 330,68\" fill=\"var(--primary,#9A3412)\" opacity=\"0.24\"/><polyline points=\"40,26 195,68 330,104\" class=\"d-pri\"/><text x=\"95\" y=\"54\" text-anchor=\"middle\" class=\"d-txt\">+A₁</text><text x=\"292\" y=\"88\" text-anchor=\"middle\" class=\"d-ptxt\">−A₂</text><circle cx=\"195\" cy=\"68\" r=\"4.5\" fill=\"var(--amber,#D97706)\"/><text x=\"195\" y=\"56\" text-anchor=\"middle\" class=\"d-sub\">v = 0</text><text x=\"210\" y=\"124\" text-anchor=\"middle\" class=\"d-sub\">Δs = A₁ − A₂   •   Distância = A₁ + A₂</text></svg>"
    }
  ],
  "banco": [
    {
      "id": "m2b1",
      "nivel": "basico",
      "q": "Qual grandeza corresponde à inclinação do gráfico $s\\text{–}t$?",
      "alternativas": [
        "Aceleração $a$",
        "Impulso $J$",
        "Deslocamento $\\Delta s$",
        "Velocidade $v$"
      ],
      "correta": 3,
      "gab": "Velocidade $v$",
      "res": "$v = ds/dt$."
    },
    {
      "id": "m2b2",
      "nivel": "basico",
      "q": "Qual grandeza corresponde à inclinação do gráfico $v\\text{–}t$?",
      "alternativas": [
        "Deslocamento $\\Delta s$",
        "Velocidade $v$",
        "Aceleração $a$",
        "Variação de posição"
      ],
      "correta": 2,
      "gab": "Aceleração $a$",
      "res": "$a = dv/dt$."
    },
    {
      "id": "m2b3",
      "nivel": "basico",
      "q": "Qual grandeza corresponde à área do gráfico $v\\text{–}t$?",
      "alternativas": [
        "Força resultante",
        "Deslocamento $\\Delta s$",
        "Aceleração $a$",
        "Variação de velocidade $\\Delta v$"
      ],
      "correta": 1,
      "gab": "Deslocamento $\\Delta s$",
      "res": "$\\Delta s = \\int v\\,dt$."
    },
    {
      "id": "m2b4",
      "nivel": "basico",
      "q": "Qual grandeza corresponde à área do gráfico $a\\text{–}t$?",
      "alternativas": [
        "Velocidade instantânea absoluta",
        "Variação de velocidade $\\Delta v$",
        "Aceleração média",
        "Deslocamento $\\Delta s$"
      ],
      "correta": 1,
      "gab": "Variação de velocidade $\\Delta v$",
      "res": "$\\Delta v = \\int a\\,dt$."
    },
    {
      "id": "m2b5",
      "nivel": "basico",
      "q": "Uma reta inclinada para cima em $s\\text{–}t$ indica:",
      "alternativas": [
        "MRUV acelerado",
        "Corpo em repouso",
        "MRU retrógrado ($v < 0$)",
        "MRU progressivo ($v > 0$)"
      ],
      "correta": 3,
      "gab": "MRU progressivo ($v > 0$)",
      "res": "Inclinação positiva constante."
    },
    {
      "id": "m2b6",
      "nivel": "basico",
      "q": "Uma reta inclinada para baixo em $v\\text{–}t$ indica:",
      "alternativas": [
        "Aceleração negativa ($a < 0$)",
        "Aceleração positiva ($a > 0$)",
        "Posição constante",
        "Velocidade constante"
      ],
      "correta": 0,
      "gab": "Aceleração negativa ($a < 0$)",
      "res": "Inclinação negativa."
    },
    {
      "id": "m2b7",
      "nivel": "basico",
      "q": "Calcule a área de um triângulo com base $8\\,\\text{s}$ e altura $10\\,\\text{m/s}$.",
      "alternativas": [
        "$80\\,\\text{m}$",
        "$40\\,\\text{m}$",
        "$20\\,\\text{m}$",
        "$18\\,\\text{m}$"
      ],
      "correta": 1,
      "gab": "$40\\,\\text{m}$",
      "res": "$\\frac{8\\times 10}{2} = 40\\,\\text{m}$."
    },
    {
      "id": "m2b8",
      "nivel": "basico",
      "q": "Em $v\\text{–}t$, quando a curva cruza o eixo do tempo ($v=0$), o que ocorre?",
      "gab": "Parada instantânea / possível inversão",
      "res": "Velocidade anula-se naquele instante."
    },
    {
      "id": "m2b9",
      "nivel": "basico",
      "q": "Se $s\\text{–}t$ é uma parábola, o gráfico $a\\text{–}t$ é:",
      "gab": "Uma reta horizontal (cte)",
      "res": "Segunda derivada de função quadrática é constante."
    },
    {
      "id": "m2b10",
      "nivel": "basico",
      "q": "Área abaixo do eixo do tempo em $v\\text{–}t$ entra com qual sinal no deslocamento?",
      "alternativas": [
        "Nulo",
        "Sempre dobrado",
        "Negativo",
        "Positivo"
      ],
      "correta": 2,
      "gab": "Negativo",
      "res": "$v < 0$ reduz a posição $s$."
    },
    {
      "id": "m2b11",
      "nivel": "basico",
      "q": "Para calcular a distância total no gráfico $v\\text{–}t$, o que fazemos com as áreas negativas?",
      "alternativas": [
        "Somamos em módulo",
        "Subtraímos as áreas negativas",
        "Derivamos cada trecho",
        "Ignoramos as áreas negativas"
      ],
      "correta": 0,
      "gab": "Somamos em módulo",
      "res": "Distância percorrida é sempre positiva."
    },
    {
      "id": "m2i1",
      "nivel": "intermediario",
      "q": "Um trapézio em $v\\text{–}t$ vai de $v=6\\,\\text{m/s}$ a $v=14\\,\\text{m/s}$ em $5\\,\\text{s}$. Qual é $\\Delta s$?",
      "gab": "$50\\,\\text{m}$",
      "res": "$\\frac{(6+14)\\times 5}{2} = 50\\,\\text{m}$."
    },
    {
      "id": "m2i2",
      "nivel": "intermediario",
      "q": "Se $a(t)$ é constante e vale $-2\\,\\text{m/s}^2$ por $6\\,\\text{s}$ com $v_0=10\\,\\text{m/s}$, qual é $v(6)$?",
      "gab": "$-2\\,\\text{m/s}$",
      "res": "$10 + (-2)(6) = -2\\,\\text{m/s}$ (inverteu o sentido!)."
    },
    {
      "id": "m2i3",
      "nivel": "intermediario",
      "q": "No gráfico $s\\text{–}t$, qual a velocidade média entre $(0, 5)$ e $(10, 45)$?",
      "gab": "$4\\,\\text{m/s}$",
      "res": "Inclinação da secante: $(45-5)/10 = 4\\,\\text{m/s}$."
    },
    {
      "id": "m2i4",
      "nivel": "intermediario",
      "q": "Um móvel tem $a=4\\,\\text{m/s}^2$ ($0$–$5\\,\\text{s}$) e $a=0$ ($5$–$10\\,\\text{s}$), partindo do repouso. Ache $\\Delta s$ total.",
      "gab": "$150\\,\\text{m}$",
      "res": "$v(5)=20\\,\\text{m/s}$; $\\Delta s = 50 + 100 = 150\\,\\text{m}$."
    },
    {
      "id": "m2i5",
      "nivel": "intermediario",
      "q": "Se $v(t) = 20 - 4t$, qual a área até o instante de parada?",
      "gab": "$50\\,\\text{m}$",
      "res": "Para em $t=5\\,\\text{s}$; área $= \\frac{5\\times 20}{2} = 50\\,\\text{m}$."
    },
    {
      "id": "m2i6",
      "nivel": "intermediario",
      "q": "Por que a função $v(t)$ deve ser contínua entre dois trechos quando $a(t)$ sofre um salto finito?",
      "gab": "Porque aceleração finita não muda velocidade instantaneamente",
      "res": "$v = \\int a\\,dt$ é sempre contínua para $a$ limitada."
    },
    {
      "id": "m2d1",
      "nivel": "desafiador",
      "q": "De $0$ a $4\\,\\text{s}$, $a(t)$ cresce linearmente de $0$ a $8\\,\\text{m/s}^2$ ($v_0=0, s_0=0$). Ache $v(4)$ e $s(4)$.",
      "gab": "$v(4)=16\\,\\text{m/s}$; $s(4)=21{,}33\\,\\text{m}$",
      "res": "$a=2t \\implies v=t^2 \\implies s=t^3/3$."
    },
    {
      "id": "m2d2",
      "nivel": "desafiador",
      "q": "Um AGV acelera de $0$ a $v_{\\max}$ em $4\\,\\text{s}$, cruza em $v_{\\max}$ por $10\\,\\text{s}$ e freia até $0$ em $6\\,\\text{s}$. Se percorreu $300\\,\\text{m}$, ache $v_{\\max}$.",
      "gab": "$20\\,\\text{m/s}$",
      "res": "Trapézio: $\\frac{20 + 10}{2} v_{\\max} = 300 \\implies 15 v_{\\max} = 300 \\implies v_{\\max}=20\\,\\text{m/s}$."
    },
    {
      "id": "m2d3",
      "nivel": "desafiador",
      "q": "Se a curva $v\\text{–}t$ tem forma de senoide $v=10\\sin(\\pi t/4)$ entre $0$ e $4\\,\\text{s}$, qual o deslocamento?",
      "gab": "$25{,}46\\,\\text{m}$",
      "res": "$\\int_0^4 10\\sin(\\pi t/4)\\,dt = \\frac{80}{\\pi} \\approx 25{,}46\\,\\text{m}$."
    },
    {
      "id": "m2d4",
      "nivel": "desafiador",
      "q": "Em $s(t)$ por partes, $s=t^2$ até $t=2$ e $s=at+b$ para $t\\ge 2$. Ache $a$ e $b$ para continuidade de $s$ e $v$.",
      "gab": "$a=4$, $b=-4$",
      "res": "$v(2^-)=4 \\implies a=4$; $s(2^-)=4=4(2)+b \\implies b=-4$."
    },
    {
      "id": "m2n1",
      "nivel": "basico",
      "q": "Um gráfico $s\\text{–}t$ horizontal (inclinação zero) indica:",
      "alternativas": [
        "Queda livre",
        "Aceleração constante não nula",
        "Repouso ($v = 0$)",
        "MRU acelerado"
      ],
      "correta": 2,
      "gab": "Repouso ($v = 0$)",
      "res": "Derivada de constante é zero."
    },
    {
      "id": "m2n2",
      "nivel": "basico",
      "q": "Um gráfico $v\\text{–}t$ horizontal em $v = 12\\,\\text{m/s}$ durante $5\\,\\text{s}$ gera qual $\\Delta s$?",
      "alternativas": [
        "$30\\,\\text{m}$",
        "$60\\,\\text{m}$",
        "$2{,}4\\,\\text{m}$",
        "$17\\,\\text{m}$"
      ],
      "correta": 1,
      "gab": "$60\\,\\text{m}$",
      "res": "Retângulo: $12 \\times 5 = 60\\,\\text{m}$."
    },
    {
      "id": "m2n3",
      "nivel": "basico",
      "q": "Em $v\\text{–}t$, a velocidade sobe linearmente de $4$ para $16\\,\\text{m/s}$ em $3\\,\\text{s}$. Qual a aceleração?",
      "alternativas": [
        "$12\\,\\text{m/s}^2$",
        "$4\\,\\text{m/s}^2$",
        "$6{,}67\\,\\text{m/s}^2$",
        "$3\\,\\text{m/s}^2$"
      ],
      "correta": 1,
      "gab": "$4\\,\\text{m/s}^2$",
      "res": "$a = (16-4)/3 = 4\\,\\text{m/s}^2$."
    },
    {
      "id": "m2n4",
      "nivel": "basico",
      "q": "No mesmo trecho ($v$ de $4$ para $16\\,\\text{m/s}$ em $3\\,\\text{s}$), qual a área do trapézio ($\\Delta s$)?",
      "alternativas": [
        "$18\\,\\text{m}$",
        "$48\\,\\text{m}$",
        "$30\\,\\text{m}$",
        "$60\\,\\text{m}$"
      ],
      "correta": 2,
      "gab": "$30\\,\\text{m}$",
      "res": "$\\frac{(4+16)\\cdot 3}{2} = 30\\,\\text{m}$."
    },
    {
      "id": "m2n5",
      "nivel": "basico",
      "q": "Se $a(t) = 2\\,\\text{m/s}^2$ por $6\\,\\text{s}$ ($v_0=0$), qual a velocidade final?",
      "alternativas": [
        "$36\\,\\text{m/s}$",
        "$3\\,\\text{m/s}$",
        "$6\\,\\text{m/s}$",
        "$12\\,\\text{m/s}$"
      ],
      "correta": 3,
      "gab": "$12\\,\\text{m/s}$",
      "res": "Área retangular em $a\\text{–}t$: $2\\times 6 = 12\\,\\text{m/s}$."
    },
    {
      "id": "m2n6",
      "nivel": "basico",
      "q": "Uma parábola em $s\\text{–}t$ com concavidade para cima indica:",
      "alternativas": [
        "$a = 0$",
        "$v = 0$ sempre",
        "$a > 0$",
        "$a < 0$"
      ],
      "correta": 2,
      "gab": "$a > 0$",
      "res": "$d^2s/dt^2 > 0$ corresponde a concavidade voltada para cima."
    },
    {
      "id": "m2n7",
      "nivel": "basico",
      "q": "Uma parábola em $s\\text{–}t$ com concavidade para baixo indica:",
      "alternativas": [
        "$v > 0$ sempre",
        "$a < 0$",
        "$a > 0$",
        "MRU"
      ],
      "correta": 1,
      "gab": "$a < 0$",
      "res": "$d^2s/dt^2 < 0$ corresponde a concavidade voltada para baixo."
    },
    {
      "id": "m2n8",
      "nivel": "basico",
      "q": "Qual a área de um triângulo em $a\\text{–}t$ com base $4\\,\\text{s}$ e altura $5\\,\\text{m/s}^2$?",
      "alternativas": [
        "$10\\,\\text{m/s}$",
        "$9\\,\\text{m/s}$",
        "$20\\,\\text{m/s}$",
        "$10\\,\\text{m}$"
      ],
      "correta": 0,
      "gab": "$10\\,\\text{m/s}$",
      "res": "$\\Delta v = (4\\cdot 5)/2 = 10\\,\\text{m/s}$."
    },
    {
      "id": "m2n9",
      "nivel": "basico",
      "q": "Se o gráfico $v\\text{–}t$ é uma reta crescente, o gráfico $a\\text{–}t$ é:",
      "alternativas": [
        "Uma parábola",
        "Uma reta inclinada",
        "Uma reta horizontal positiva",
        "Nulo"
      ],
      "correta": 2,
      "gab": "Uma reta horizontal positiva",
      "res": "Inclinação constante positiva."
    },
    {
      "id": "m2n10",
      "nivel": "basico",
      "q": "Qual área em $v\\text{–}t$ indica movimento retrógrado?",
      "alternativas": [
        "Qualquer triângulo",
        "Abaixo do eixo $t$ ($v < 0$)",
        "Acima do eixo $t$",
        "Inclinação positiva"
      ],
      "correta": 1,
      "gab": "Abaixo do eixo $t$ ($v < 0$)",
      "res": "$v<0$ representa sentido oposto ao eixo positivo."
    },
    {
      "id": "m2n11",
      "nivel": "basico",
      "q": "Em um gráfico $s\\text{–}t$ linear, o móvel percorre de $s=10\\,\\text{m}$ ($t=0$) até $s=40\\,\\text{m}$ ($t=6\\,\\text{s}$). Qual $v$?",
      "alternativas": [
        "$8{,}33\\,\\text{m/s}$",
        "$6{,}67\\,\\text{m/s}$",
        "$30\\,\\text{m/s}$",
        "$5\\,\\text{m/s}$"
      ],
      "correta": 3,
      "gab": "$5\\,\\text{m/s}$",
      "res": "$v = (40-10)/6 = 5\\,\\text{m/s}$."
    },
    {
      "id": "m2n12",
      "nivel": "basico",
      "q": "Um gráfico $v\\text{–}t$ mostra um trecho de $0$ a $4\\,\\text{s}$ com área $+16\\,\\text{m}$ e de $4$ a $6\\,\\text{s}$ com área $-6\\,\\text{m}$. Qual o deslocamento $\\Delta s$?",
      "alternativas": [
        "$-10\\,\\text{m}$",
        "$10\\,\\text{m}$",
        "$6\\,\\text{m}$",
        "$22\\,\\text{m}$"
      ],
      "correta": 1,
      "gab": "$10\\,\\text{m}$",
      "res": "$\\Delta s = +16 + (-6) = 10\\,\\text{m}$."
    },
    {
      "id": "m2n13",
      "nivel": "basico",
      "q": "No exemplo anterior ($+16\\,\\text{m}$ e $-6\\,\\text{m}$), qual a distância total percorrida?",
      "alternativas": [
        "$22\\,\\text{m}$",
        "$10\\,\\text{m}$",
        "$6\\,\\text{m}$",
        "$16\\,\\text{m}$"
      ],
      "correta": 0,
      "gab": "$22\\,\\text{m}$",
      "res": "$d = |16| + |-6| = 22\\,\\text{m}$."
    },
    {
      "id": "m2n14",
      "nivel": "intermediario",
      "q": "Um trapézio em $v\\text{–}t$ vai de $v=0$ ($t=0$) a $10\\,\\text{m/s}$ ($t=2$), mantém até $t=6$ e volta a $0$ em $t=8$. Qual $\\Delta s$?",
      "alternativas": [
        "$40\\,\\text{m}$",
        "$50\\,\\text{m}$",
        "$60\\,\\text{m}$",
        "$80\\,\\text{m}$"
      ],
      "correta": 2,
      "gab": "$60\\,\\text{m}$",
      "res": "Base maior $8$, menor $4$, altura $10$: $\\frac{(8+4)\\cdot 10}{2} = 60\\,\\text{m}$."
    },
    {
      "id": "m2n15",
      "nivel": "intermediario",
      "q": "Um carro sai de $v_0=5\\,\\text{m/s}$ e tem $a(t)=3\\,\\text{m/s}^2$ de $0$ a $4\\,\\text{s}$, depois $a=-2\\,\\text{m/s}^2$ de $4$ a $7\\,\\text{s}$. Qual $v(7)$?",
      "alternativas": [
        "$6\\,\\text{m/s}$",
        "$17\\,\\text{m/s}$",
        "$11\\,\\text{m/s}$",
        "$13\\,\\text{m/s}$"
      ],
      "correta": 2,
      "gab": "$11\\,\\text{m/s}$",
      "res": "$v(7) = 5 + 3(4) - 2(3) = 5+12-6 = 11\\,\\text{m/s}$."
    },
    {
      "id": "m2n16",
      "nivel": "intermediario",
      "q": "Em $a\\text{–}t$, uma rampa linear sobe de $0$ ($t=0$) a $6\\,\\text{m/s}^2$ ($t=4\\,\\text{s}$). Se $v_0=2\\,\\text{m/s}$, qual $v(4)$?",
      "alternativas": [
        "$26\\,\\text{m/s}$",
        "$14\\,\\text{m/s}$",
        "$12\\,\\text{m/s}$",
        "$8\\,\\text{m/s}$"
      ],
      "correta": 1,
      "gab": "$14\\,\\text{m/s}$",
      "res": "$\\Delta v = (4\\cdot 6)/2 = 12$; $v(4) = 2+12 = 14\\,\\text{m/s}$."
    },
    {
      "id": "m2n17",
      "nivel": "intermediario",
      "q": "Em $s\\text{–}t$, se o ponto $t=3\\,\\text{s}$ é um ponto de inflexão, o que ocorre ali?",
      "alternativas": [
        "$s(3) = 0$",
        "$v(3) = 0$ obrigatoriamente",
        "$a$ é máximo infinito",
        "$a(3) = 0$ (muda concavidade)"
      ],
      "correta": 3,
      "gab": "$a(3) = 0$ (muda concavidade)",
      "res": "A inflexão marca mudança de sinal da segunda derivada $a(t)$."
    },
    {
      "id": "m2n18",
      "nivel": "intermediario",
      "q": "Um gráfico $v\\text{–}t$ cai linearmente de $+12\\,\\text{m/s}$ ($t=0$) até $-6\\,\\text{m/s}$ ($t=6\\,\\text{s}$). Em que instante $v=0$?",
      "alternativas": [
        "$t = 4\\,\\text{s}$",
        "$t = 2\\,\\text{s}$",
        "$t = 5\\,\\text{s}$",
        "$t = 3\\,\\text{s}$"
      ],
      "correta": 0,
      "gab": "$t = 4\\,\\text{s}$",
      "res": "$a = -18/6 = -3\\,\\text{m/s}^2 \\implies 12 - 3t = 0 \\implies t = 4\\,\\text{s}$."
    },
    {
      "id": "m2n19",
      "nivel": "intermediario",
      "q": "No exemplo anterior ($+12$ a $-6\\,\\text{m/s}$ em $6\\,\\text{s}$), qual o deslocamento líquido $\\Delta s$?",
      "alternativas": [
        "$30\\,\\text{m}$",
        "$24\\,\\text{m}$",
        "$18\\,\\text{m}$",
        "$6\\,\\text{m}$"
      ],
      "correta": 2,
      "gab": "$18\\,\\text{m}$",
      "res": "$A_1 = (4\\cdot 12)/2 = 24$, $A_2 = (2\\cdot 6)/2 = 6$; $\\Delta s = 24 - 6 = 18\\,\\text{m}$."
    },
    {
      "id": "m2n20",
      "nivel": "intermediario",
      "q": "E qual a distância total percorrida no mesmo exemplo ($A_1=+24$, $A_2=-6$)?",
      "alternativas": [
        "$36\\,\\text{m}$",
        "$24\\,\\text{m}$",
        "$18\\,\\text{m}$",
        "$30\\,\\text{m}$"
      ],
      "correta": 3,
      "gab": "$30\\,\\text{m}$",
      "res": "$d = |24| + |-6| = 30\\,\\text{m}$."
    },
    {
      "id": "m2n21",
      "nivel": "desafiador",
      "q": "Um elevador acelera de $0$ a $v_{\\max}$ com $a=+2\\,\\text{m/s}^2$, mantém $v_{\\max}$ por $10\\,\\text{s}$ e freia com $a=-2\\,\\text{m/s}^2$ até parar, cobrindo $48\\,\\text{m}$. Qual $v_{\\max}$?",
      "alternativas": [
        "$8\\,\\text{m/s}$",
        "$4\\,\\text{m/s}$",
        "$6\\,\\text{m/s}$",
        "$3\\,\\text{m/s}$"
      ],
      "correta": 1,
      "gab": "$4\\,\\text{m/s}$",
      "res": "Como $t_1 = v_{\\max}/2$, a área do trapézio é $\\Delta s = v_{\\max}(10 + v_{\\max}/2) = 48 \\implies v_{\\max}^2 + 20v_{\\max} - 96 = 0 \\implies v_{\\max} = 4\\,\\text{m/s}$."
    }
  ]
};
})();
