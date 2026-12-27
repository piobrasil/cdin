/* =========================================================================
   CDIN — Baralhos "Exemplo Resolvido / Desafio" (EXDES) para os 48 Slides
   5 pares por tópico = 240 pares = 480 cartões em LaTeX/KaTeX
   Compatível com CFIS.iniciarExemploDesafio(dados) • M0–M11 (t1–t4)
   ========================================================================= */
(function () {
  'use strict';

  function ex(e, d, r) { return { ex: e, des: d, res: r }; }

  window.CDIN_EXDES = {
    m0: {
      'm0-t1': [
        ex('Carro de $1000\\,\\text{kg}$ acelera a $2\\,\\text{m/s}^2$: $F_R = 1000\\times 2 = \\mathbf{2000\\,\\text{N}}$.', 'Bloco de $8\\,\\text{kg}$ sob resultante de $24\\,\\text{N}$: qual é $a$?', '$a = 24/8 = \\mathbf{3\\,\\text{m/s}^2}$.'),
        ex('Motor aplica $500\\,\\text{N}$ e atrito vale $100\\,\\text{N}$: $F_R = 400\\,\\text{N}$.', 'Tração de $350\\,\\text{N}$ contra atrito de $150\\,\\text{N}$ em $20\\,\\text{kg}$: ache $a$.', '$a = 200/20 = \\mathbf{10\\,\\text{m/s}^2}$.'),
        ex('Força resultante de $60\\,\\text{N}$ produz $a=4\\,\\text{m/s}^2$: $m = 60/4 = \\mathbf{15\\,\\text{kg}}$.', 'Qual a resultante para acelerar $1200\\,\\text{kg}$ a $2{,}5\\,\\text{m/s}^2$?', '$F_R = 1200\\times 2{,}5 = \\mathbf{3{,}0\\,\\text{kN}}$.'),
        ex('Duas forças perpendiculares $(30, 40)\\,\\text{N}$ dão $F_R = \\sqrt{30^2+40^2} = \\mathbf{50\\,\\text{N}}$.', 'Em $m=15\\,\\text{kg}$, puxar com $90\\,\\text{N}$ contra $f=30\\,\\text{N}$ gera qual $a$?', '$a = (90-30)/15 = \\mathbf{4\\,\\text{m/s}^2}$.'),
        ex('Na 3ª Lei, ação e reação têm mesmo módulo, mesma direção, sentidos opostos e atuam em <strong>corpos distintos</strong>.', 'Se um martelo empurra um prego com $800\\,\\text{N}$, quanto o prego empurra o martelo?', '$\\mathbf{800\\,\\text{N}}$ em sentido oposto.')
      ],
      'm0-t2': [
        ex('$96\\,\\text{km/h} \\div 3{,}6 = \\mathbf{26{,}67\\,\\text{m/s}}$.', 'Converta $108\\,\\text{km/h}$ para o SI.', '$108 \\div 3{,}6 = \\mathbf{30\\,\\text{m/s}}$.'),
        ex('Frenagem de $15\\,\\text{m/s}$ em $50\\,\\text{m}$: $a = -15^2/100 = \\mathbf{-2{,}25\\,\\text{m/s}^2}$.', 'Moto parte do repouso a $2\\,\\text{m/s}^2$ por $10\\,\\text{s}$: qual a distância?', '$\\Delta s = \\frac{1}{2}(2)(100) = \\mathbf{100\\,\\text{m}}$.'),
        ex('$72\\,\\text{km/h} = 20\\,\\text{m/s}$ e $54\\,\\text{km/h} = 15\\,\\text{m/s}$.', 'Veículo a $20\\,\\text{m/s}$ freia com $a=-4\\,\\text{m/s}^2$: em quanto tempo para?', '$t = 20/4 = \\mathbf{5\\,\\text{s}}$.'),
        ex('No problema anterior, a distância de frenagem é $d = v_0^2/(2|a|) = 400/8 = \\mathbf{50\\,\\text{m}}$.', 'Com $v_0=10\\,\\text{m/s}$ e $a=2\\,\\text{m/s}^2$ por $6\\,\\text{s}$, ache $v$ e $\\Delta s$.', '$v=\\mathbf{22\\,\\text{m/s}}$ e $\\Delta s = 60+36 = \\mathbf{96\\,\\text{m}}$.'),
        ex('Se a velocidade dobra, a distância mínima de frenagem (mesmo $a$) <strong>quadruplica</strong> ($d \\propto v_0^2$).', 'A $10\\,\\text{m/s}$ freia em $12\\,\\text{m}$. A $20\\,\\text{m/s}$, qual a nova distância?', '$4 \\times 12 = \\mathbf{48\\,\\text{m}}$.')
      ],
      'm0-t3': [
        ex('Rampa $30^\\circ$, $m=10\\,\\text{kg}$: $P_x = 10(9{,}81)\\sin 30^\\circ = \\mathbf{49{,}1\\,\\text{N}}$.', 'Calcule $N = mg\\cos 60^\\circ$ para $m=4\\,\\text{kg}$ ($g=10$).', '$N = 40(0{,}5) = \\mathbf{20\\,\\text{N}}$.'),
        ex('Componentes $(3, 4)\\,\\text{N}$: $|\\vec{F}| = \\sqrt{9+16} = \\mathbf{5\\,\\text{N}}$.', 'Ache $|\\vec{F}|$ para $(6, 8)\\,\\text{N}$.', '$|\\vec{F}| = \\mathbf{10\\,\\text{N}}$.'),
        ex('Cabo a $60^\\circ$ com $100\\,\\text{N}$: $F_x = 50\\,\\text{N}$ e $F_y = \\mathbf{86{,}6\\,\\text{N}}$.', 'Em rampa $30^\\circ$ ($m=20\\,\\text{kg}, g=10$), ache $P_x$ e $P_y$.', '$P_x=\\mathbf{100\\,\\text{N}}$, $P_y\\approx\\mathbf{173{,}2\\,\\text{N}}$.'),
        ex('Componentes $(5, 12)\\,\\text{N}$ geram $|\\vec{F}| = \\sqrt{25+144} = \\mathbf{13\\,\\text{N}}$.', 'Qual o ângulo de um vetor com $F_x = F_y = 20\\,\\text{N}$?', '$\\tan\\theta = 1 \\implies \\theta = \\mathbf{45^\\circ}$.'),
        ex('No plano inclinado, $P_x = mg\\sin\\theta$ usa $\\sin$ porque é o cateto <strong>oposto</strong> ao ângulo $\\theta$.', 'Qual a relação de equilíbrio perpendicular à rampa (sem aceleração em $y$)?', '$\\mathbf{N = mg\\cos\\theta}$.')
      ],
      'm0-t4': [
        ex('Apoio horizontal com $m=5\\,\\text{kg}$: $N = P = 5(9{,}81) = \\mathbf{49{,}1\\,\\text{N}}$.', 'Puxado com $50\\,\\text{N}$ contra $f=20\\,\\text{N}$ ($m=10\\,\\text{kg}$): ache $a$.', '$a = 30/10 = \\mathbf{3\\,\\text{m/s}^2}$.'),
        ex('Em equilíbrio estático, $\\sum F_x = 0$ e $\\sum F_y = 0$.', 'Se $v = \\text{cte}$ em MRU e $T=40\\,\\text{N}$, quanto vale $f_{\\text{at}}$?', '$f_{\\text{at}} = \\mathbf{40\\,\\text{N}}$.'),
        ex('$\\mu_e=0{,}4, m=10\\,\\text{kg}, g=10 \\implies f_{e,\\max} = \\mathbf{40\\,\\text{N}}$.', 'Empurrando esse bloco com $35\\,\\text{N}$, ele se move e quanto vale $f_{\\text{at}}$?', 'Não! $f_{\\text{at}} = \\mathbf{35\\,\\text{N}}$.'),
        ex('Bloco $5\\,\\text{kg}$ ($\\mu_c=0{,}2, g=10$) puxado por $30\\,\\text{N}$: $f_c = 10\\,\\text{N}$, $a = 20/5 = \\mathbf{4\\,\\text{m/s}^2}$.', 'Qual o ângulo crítico de rampa para iniciar escorregamento com $\\mu_e=0{,}58$?', '$\\arctan(0{,}58) \\approx \\mathbf{30^\\circ}$.'),
        ex('Elevador sobe acelerado ($m=80\\,\\text{kg}, a=+2, g=10$): $N = m(g+a) = \\mathbf{960\\,\\text{N}}$.', 'Se esse elevador frear na descida com $a=+2$, qual a leitura da balança?', 'Mesma coisa: $\\mathbf{960\\,\\text{N}}$.')
      ]
    },
    m1: {
      'm1-t1': [
        ex('$s(t)=2t^3 \\implies v(t)=6t^2 \\implies a(t)=12t$.', 'Derive $s(t)=5t^2-3t+8$ para achar $v(t)$.', '$v(t) = \\mathbf{10t - 3}$.'),
        ex('Para $s=t^3-4t^2+3t$, $v(6) = 108-48+3 = \\mathbf{63\\,\\text{m/s}}$.', 'Calcule $a(2)$ se $s(t)=2t^3+t^2$.', '$a(t)=12t+2 \\implies a(2)=\\mathbf{26\\,\\text{m/s}^2}$.'),
        ex('$s=t^3-6t^2+9t \\implies v=3t^2-12t+9$: em $t=2$, $v = \\mathbf{-3\\,\\text{m/s}}$.', 'Se $s(t)=4t^3-2t$, ache $a(1{,}5)$.', '$a(t)=24t \\implies a(1{,}5)=\\mathbf{36\\,\\text{m/s}^2}$.'),
        ex('Para $s(t)=2t^4-t^2$, $v(1)=8-2=\\mathbf{6\\,\\text{m/s}}$ e $a(1)=24-2=\\mathbf{22\\,\\text{m/s}^2}$.', 'Qual a derivada de $s(t)=10\\sin(2t)$?', '$v(t) = \\mathbf{20\\cos(2t)}$.'),
        ex('Se $v(t)$ é constante e igual a $12\\,\\text{m/s}$, $a(t) = dv/dt = \\mathbf{0}$.', 'Quando $a(t)$ é constante não nula, qual o grau do polinômio $s(t)$?', '<strong>Grau 2</strong> (parábola).')
      ],
      'm1-t2': [
        ex('$a=2t$, $v_0=3 \\implies v(t)=t^2+3$.', 'Integre $a=6t^2$ com $v_0=1$ para achar $v(t)$.', '$v(t) = \\mathbf{2t^3 + 1}$.'),
        ex('$\\int_0^3 2t\\,dt = [t^2]_0^3 = \\mathbf{9\\,\\text{m/s}}$.', 'Calcule $\\Delta v = \\int_0^2 6t\\,dt$.', '$[3t^2]_0^2 = \\mathbf{12\\,\\text{m/s}}$.'),
        ex('Com $a=4\\,\\text{m/s}^2$ e $v_0=-6\\,\\text{m/s}$, em $t=3\\,\\text{s}$: $v = -6+12 = \\mathbf{6\\,\\text{m/s}}$.', 'Integre $v(t)=3t^2-2$ com $s_0=5$ para achar $s(2)$.', '$s(t)=t^3-2t+5 \\implies s(2)=\\mathbf{9\\,\\text{m}}$.'),
        ex('$\\int_1^3 (2t+1)\\,dt = [t^2+t]_1^3 = 12-2 = \\mathbf{10\\,\\text{m}}$.', 'Qual a posição inicial se $s(t)=t^2-4t+C$ e $s(0)=7$?', '$C = \\mathbf{7\\,\\text{m}}$.'),
        ex('Esquecer $v_0$ ou $s_0$ na integral indefinida desloca toda a curva verticalmente.', 'Se $a(t)=12t$ e $v(1)=10$, ache a constante $v_0$.', '$v=6t^2+v_0 \\implies 10=6+v_0 \\implies \\mathbf{4\\,\\text{m/s}}$.')
      ],
      'm1-t3': [
        ex('$a=4s$, $v_0=0, s_0=0 \\implies \\frac{v^2}{2}=2s^2 \\implies v=2s$.', 'Se $a=2\\,\\text{m/s}^2$ (cte) e $v_0=0$, ache $v$ em $s=9\\,\\text{m}$.', '$v^2 = 2(2)(9) = 36 \\implies v = \\mathbf{6\\,\\text{m/s}}$.'),
        ex('Torricelli é o caso particular de $a\\,ds = v\\,dv$ com $a$ constante.', 'Em $a=-kv$, qual diferencial usar para achar $v(s)$?', '$\\mathbf{a\\,ds = v\\,dv}$ (separa $v$ e $s$).'),
        ex('$a=-4s, v_0=10, s_0=0 \\implies v^2/2-50=-2s^2$: para em $s=\\mathbf{5\\,\\text{m}}$.', 'Se $a=-2v$ e $v_0=10\\,\\text{m/s}$, qual a distância até parar?', '$dv/ds=-2 \\implies s = 10/2 = \\mathbf{5\\,\\text{m}}$.'),
        ex('$a=6\\sqrt{s}, v_0=0, s_0=0 \\implies v^2/2 = 4s^{3/2}$: em $s=4$, $v=\\mathbf{8\\,\\text{m/s}}$.', 'Se $a=10\\,\\text{m/s}^2$ e $v_0=0$, qual a velocidade após $s=5\\,\\text{m}$?', '$v = \\sqrt{100} = \\mathbf{10\\,\\text{m/s}}$.'),
        ex('Em $a(v) = -kv$, usa-se $dt = dv/a(v)$ para achar $v(t)$ exponencial.', 'Na fórmula $a = v\\,dv/ds$, se $v=0$ em um instante, $a$ precisa ser zero?', '<strong>Não!</strong> Ex.: ponto mais alto do lançamento vertical.')
      ],
      'm1-t4': [
        ex('$s(t)=t^2-6t$: para em $t=3\\,\\text{s}$ ($s=-9\\,\\text{m}$).', 'Qual o instante de inversão de $s(t)=t^2-8t+10$?', '$v=2t-8=0 \\implies t=\\mathbf{4\\,\\text{s}}$.'),
        ex('Vai $9\\,\\text{m}$ e volta $9\\,\\text{m}$: $\\Delta s=0$, mas $d=18\\,\\text{m}$.', 'Para $s(t)=t^2-4t$ de $0$ a $4\\,\\text{s}$, ache $d_{\\text{total}}$.', 'Vai a $-4$ e volta: $d = 4+4 = \\mathbf{8\\,\\text{m}}$.'),
        ex('$s(t)=t^3-3t \\implies v=3t^2-3=0$: para em $t=1\\,\\text{s}$ ($s=-2\\,\\text{m}$).', 'Com $v(t)=6-2t$ de $0$ a $5\\,\\text{s}$, ache $\\Delta s$ e $d$.', 'Para em $3\\,\\text{s}$: $\\Delta s=\\mathbf{5\\,\\text{m}}$, $d=9+4=\\mathbf{13\\,\\text{m}}$.'),
        ex('Para $s(t)=t^2-2t$ de $0$ a $3\\,\\text{s}$, vai a $-1$ e volta a $+3$: $d = 1+4 = \\mathbf{5\\,\\text{m}}$.', 'Quando $d_{\\text{total}} = |\\Delta s|$?', 'Quando $v(t)$ <strong>não muda de sinal</strong> no intervalo.'),
        ex('Se a partícula cruza a origem $s=0$, ela não necessariamente inverte o movimento.', 'Inversão de sentido ocorre quando $s=0$ ou quando $v=0$ (com troca de sinal)?', 'Quando $\\mathbf{v=0}$ com troca de sinal.')
      ]
    },
    m2: {
      'm2-t1': [
        ex('Reta em $v\\text{–}t$ de $(0,4)$ a $(4,20)$: $a = 16/4 = \\mathbf{4\\,\\text{m/s}^2}$.', 'Calcule $a$ entre $(2,10)$ e $(7,35)$.', '$a = 25/5 = \\mathbf{5\\,\\text{m/s}^2}$.'),
        ex('Reta horizontal em $s\\text{–}t$ significa $v=0$.', 'O que significa uma reta horizontal em $v\\text{–}t$?', '<strong>MRU</strong> ($v$ cte, $a=0$).'),
        ex('Reta em $s\\text{–}t$ de $(1,4)$ a $(5,24)$: $v = 20/4 = \\mathbf{5\\,\\text{m/s}}$.', 'No gráfico $v\\text{–}t$, reta de $(0,30)$ a $(6,0)$ dá qual $a$?', '$a = -30/6 = \\mathbf{-5\\,\\text{m/s}^2}$.'),
        ex('Reta em $v\\text{–}t$ de $(2,-4)$ a $(6,12)$: $a = 16/4 = \\mathbf{4\\,\\text{m/s}^2}$.', 'Em $s\\text{–}t$, uma reta inclinada para baixo indica qual sinal de $v$?', '<strong>Negativo</strong> (movimento retrógrado).'),
        ex('A inclinação da reta tangente em $s\\text{–}t$ é a velocidade instantânea; a da secante é a média.', 'Qual grandeza física é a inclinação de $v\\text{–}t$?', 'A <strong>aceleração</strong> $a(t)$.')
      ],
      'm2-t2': [
        ex('Triângulo em $v\\text{–}t$ ($b=10\\,\\text{s}, h=20\\,\\text{m/s}$): $\\Delta s = \\mathbf{100\\,\\text{m}}$.', 'Trapézio com bases $6$ e $14\\,\\text{m/s}$ por $5\\,\\text{s}$: ache $\\Delta s$.', '$\\frac{6+14}{2}\\times 5 = \\mathbf{50\\,\\text{m}}$.'),
        ex('Retângulo em $a\\text{–}t$ ($a=3\\,\\text{m/s}^2, \\Delta t=4\\,\\text{s}$): $\\Delta v = \\mathbf{12\\,\\text{m/s}}$.', 'Se $v_0=5$ e área em $a\\text{–}t$ vale $+15$, ache $v_f$.', '$v_f = \\mathbf{20\\,\\text{m/s}}$.'),
        ex('Retângulo em $v\\text{–}t$ ($v=8\\,\\text{m/s}$) de $2$ a $7\\,\\text{s}$: $\\Delta s = 8(5) = \\mathbf{40\\,\\text{m}}$.', 'Em $v\\text{–}t$: triângulo $+20\\,\\text{m}$ e triângulo $-10\\,\\text{m}$. Ache $\\Delta s$ e $d$.', '$\\Delta s=\\mathbf{10\\,\\text{m}}$, $d=\\mathbf{30\\,\\text{m}}$.'),
        ex('Triângulo em $a\\text{–}t$ ($b=6\\,\\text{s}, h=4\\,\\text{m/s}^2$): $\\Delta v = \\mathbf{12\\,\\text{m/s}}$.', 'Com esse $\\Delta v$ e $v_0=-2\\,\\text{m/s}$, ache $v_f$.', '$v_f = -2+12 = \\mathbf{10\\,\\text{m/s}}$.'),
        ex('Áreas abaixo do eixo $t$ em $v\\text{–}t$ são <strong>negativas</strong> para $\\Delta s$ e <strong>positivas</strong> para distância $d$.', 'Qual a unidade da área sob o gráfico $v\\text{–}t$?', '$(\\text{m/s})\\cdot\\text{s} = \\mathbf{m}$.')
      ],
      'm2-t3': [
        ex('Avião: $v(5)=70-10(5)=\\mathbf{20\\,\\text{m/s}}$ inicia o 2º estágio.', 'Se $v(4)=12\\,\\text{m/s}$ e depois $a=3\\,\\text{m/s}^2$, ache $v(6)$.', '$12 + 3(6-4) = \\mathbf{18\\,\\text{m/s}}$.'),
        ex('Aceleração pode dar degrau; $v(t)$ e $s(t)$ nunca saltam!', 'Em $t=30\\,\\text{s}$, se $s=0{,}4t^2$, qual o $s(30)$ inicial do próximo trecho?', '$0{,}4(900) = \\mathbf{360\\,\\text{m}}$.'),
        ex('$a=4$ por $5\\,\\text{s}$ ($v_0=0$): $v=20, s=50$; mais $3\\,\\text{s}$ em MRU: $s=50+60=\\mathbf{110\\,\\text{m}}$.', 'Partindo de $v=18\\,\\text{m/s}$ com $a=-2\\,\\text{m/s}^2$ por $4\\,\\text{s}$, ache $v$ e $\\Delta s$.', '$v=\\mathbf{10\\,\\text{m/s}}$, $\\Delta s=\\mathbf{56\\,\\text{m}}$.'),
        ex('$a=3t$ de $0$ a $2\\,\\text{s}$ ($v_0=0$): $v(2)=6\\,\\text{m/s}$. Depois $a=-3$ por $2\\,\\text{s}$: $v(4)=\\mathbf{0}$.', 'Quando $a(t)$ muda de degrau constante para outro, qual a forma de $v(t)$?', '<strong>Poligonal contínua</strong> (quinas).'),
        ex('Em um trecho com $a=0$, $s(t)$ é uma reta inclinada (grau 1).', 'Se $a(t)$ é uma rampa inclinada (grau 1), qual o grau da curva $s(t)$?', '<strong>Grau 3</strong> (cúbica).')
      ],
      'm2-t4': [
        ex('Curva $s\\text{–}t$ em $\\cup$ ($a>0$) e descendo ($v<0$): retardado.', 'Curva $s\\text{–}t$ em $\\cap$ ($a<0$) e subindo ($v>0$): acelerado ou retardado?', '<strong>Retardado</strong> (sinais opostos!).'),
        ex('Ponto de inflexão: a concavidade muda e $a=0$.', 'Para $s(t)=-t^3+12t^2$, em que $t$ ocorre inflexão?', '$a=-6t+24=0 \\implies t=\\mathbf{4\\,\\text{s}}$.'),
        ex('Se $v<0$ e $a<0$ ($s\\text{–}t$ descendo em $\\cap$), o corpo fica <strong>mais rápido</strong> no sentido negativo.', 'Em $s(t)=t^3-9t^2+15t$, em que instante há ponto de inflexão?', '$a=6t-18=0 \\implies t=\\mathbf{3\\,\\text{s}}$.'),
        ex('Quando a curva $v\\text{–}t$ cruza o eixo $t$, a partícula inverte o sentido.', 'Quando $v\\text{–}t$ tem pico ou vale, quanto vale a aceleração?', '$\\mathbf{a = 0}$ (tangente horizontal).'),
        ex('No MRUV, $v\\text{–}t$ é reta e $s\\text{–}t$ é parábola.', 'Aproxima-se do eixo $t$ no gráfico $v\\text{–}t$: acelerado ou retardado?', '<strong>Retardado</strong> ($|v|$ diminuindo).')
      ]
    },
    m3: {
      'm3-t1': [
        ex('$1{,}7\\,\\text{t}$ a $120\\,\\text{km/h}$: $p = 1700(33{,}33) = \\mathbf{5{,}67\\times 10^4\\,\\text{kg}\\cdot\\text{m/s}}$.', 'Calcule $p$ de um ciclista de $70\\,\\text{kg}$ a $15\\,\\text{m/s}$.', '$p = \\mathbf{1050\\,\\text{kg}\\cdot\\text{m/s}}$.'),
        ex('Massas iguais com $+v$ e $-v$: $p_{\\text{total}} = 0$.', 'Se $m=4\\,\\text{kg}$ vai a $-6\\,\\text{m/s}$, quanto vale $p$?', '$\\mathbf{-24\\,\\text{kg}\\cdot\\text{m/s}}$.'),
        ex('Bola de beisebol $0{,}15\\,\\text{kg}$ a $40\\,\\text{m/s}$: $p = \\mathbf{6{,}0\\,\\text{kg}\\cdot\\text{m/s}}$.', 'Corpo de $2\\,\\text{kg}$ muda de $+8$ para $-4\\,\\text{m/s}$: qual $\\Delta p$?', '$2(-4-8) = \\mathbf{-24\\,\\text{kg}\\cdot\\text{m/s}}$.'),
        ex('Se $p=500\\,\\text{kg}\\cdot\\text{m/s}$ e $v=25\\,\\text{m/s}$, então $m = 500/25 = \\mathbf{20\\,\\text{kg}}$.', 'Qual a relação entre força resultante e momento linear?', '$\\mathbf{\\vec{F}_R = d\\vec{p}/dt}$.'),
        ex('O momento linear é grandeza <strong>vetorial</strong>; já $K=\\frac{1}{2}mv^2$ é escalar.', 'Um carro e um caminhão podem ter o mesmo $p$ e diferentes $K$?', '<strong>Sim!</strong> O mais leve terá maior $K=p^2/(2m)$.')
      ],
      'm3-t2': [
        ex('$420(1{,}8) = 700 v_f \\implies v_f = \\mathbf{1{,}08\\,\\text{m/s}}$.', 'Bloco $2\\,\\text{kg}$ ($+5\\,\\text{m/s}$) gruda em $3\\,\\text{kg}$ parado: ache $v_f$.', '$10/5 = \\mathbf{2\\,\\text{m/s}}$.'),
        ex('Canhão $500\\,\\text{kg}$ atira $5\\,\\text{kg}$ a $200\\,\\text{m/s}$: recuo $= \\mathbf{-2\\,\\text{m/s}}$.', 'Carro $2250\\,\\text{kg}$ ($+10$) e B $1500\\,\\text{kg}$ ($-20$) grudam: ache $v_f$.', '$(22500-30000)/3750 = \\mathbf{-2\\,\\text{m/s}}$.'),
        ex('$1\\,\\text{kg}$ ($+10$) gruda em $4\\,\\text{kg}$ ($-5$): $v_f = (10-20)/5 = \\mathbf{-2\\,\\text{m/s}}$.', 'Pêndulo: bala $0{,}02\\,\\text{kg}$ ($300\\,\\text{m/s}$) entra em bloco $1{,}98\\,\\text{kg}$. Ache $V$.', '$6/2{,}0 = \\mathbf{3\\,\\text{m/s}}$.'),
        ex('Patinador $60\\,\\text{kg}$ empurra colega $40\\,\\text{kg}$ a $+3\\,\\text{m/s}$: recua a $\\mathbf{-2\\,\\text{m/s}}$.', 'Em uma explosão interna de repouso, quanto vale $\\sum \\vec{p}$ depois?', '$\\mathbf{\\vec{0}}$ (conserva-se!).'),
        ex('Em colisões, o momento total se conserva mesmo quando há atrito interno e deformação.', 'A conservação $\\vec{p}_i=\\vec{p}_f$ vale se houver força externa impulsiva?', '<strong>Não</strong>, exceto em eixos sem impulso externo.')
      ],
      'm3-t3': [
        ex('$h_0=2\\,\\text{m}, h_1=1{,}28\\,\\text{m} \\implies e = \\sqrt{0{,}64} = \\mathbf{0{,}80}$.', 'Se $h_0=4\\,\\text{m}$ e $e=0{,}5$, ache $h_1$.', '$h_1 = 0{,}25\\times 4 = \\mathbf{1\\,\\text{m}}$.'),
        ex('Choque elástico entre massas iguais troca as velocidades.', 'Em colisão com $e=0$, qual a velocidade relativa após o choque?', '$\\mathbf{0}$ (grudam!).'),
        ex('$h_0=5\\,\\text{m}, e=0{,}6 \\implies h_1 = 0{,}36\\times 5 = \\mathbf{1{,}8\\,\\text{m}}$.', 'Antes: $v_A=8, v_B=-4$. Depois: $v_A\'=-2, v_B\'=4$. Ache $e$.', '$(4-(-2))/(8-(-4)) = \\mathbf{0{,}50}$.'),
        ex('Massas iguais ($v_A=6, v_B=0, e=0{,}5$): $v_A\'=1{,}5$ e $v_B\'=\\mathbf{4{,}5\\,\\text{m/s}}$.', 'Qual o intervalo físico possível do coeficiente de restituição $e$?', '$\\mathbf{0 \\le e \\le 1}$.'),
        ex('O coeficiente $e$ compara velocidade relativa de afastamento com a de aproximação.', 'Na fórmula $e = (v_B\' - v_A\')/(v_A - v_B)$, é fácil errar o quê?', 'A <strong>ordem dos sinais</strong> (inverter $A$ e $B$).')
      ],
      'm3-t4': [
        ex('Engate $420/280\\,\\text{kg}$ dissipa $280/700 = \\mathbf{40\\%}$ de $K$.', 'Bloco $2\\,\\text{kg}$ bate em $3\\,\\text{kg}$ parado ($e=0$): qual % dissipada?', '$3/5 = \\mathbf{60\\%}$.'),
        ex('Para $e=1$, $\\Delta K = 0$.', 'A energia dissipada vira principalmente o quê?', 'Deformação plástica, calor e som.'),
        ex('Massas iguais ($1\\,\\text{kg}, +10\\,\\text{m/s}$ em repouso, $e=0$): $K_i=50\\,\\text{J} \\to K_f=\\mathbf{25\\,\\text{J}}$ ($50\\%$ perdida).', 'Bola cai de $h_0=2\\,\\text{m}$ com $e=0{,}8$: qual % de energia se perde no quique?', '$1-e^2 = 1-0{,}64 = \\mathbf{36\\%}$.'),
        ex('$4\\,\\text{kg}$ ($+5$) gruda em $1\\,\\text{kg}$ parado: $v_f=4$, $K_i=50$, $K_f=40$ (perda $=\\mathbf{10\\,\\text{J}}$).', 'Se uma colisão frontal com $e=0$ une dois carros iguais opostos ($+v$ e $-v$), qual % se perde?', '$\\mathbf{100\\%}$ ($v_f=0$!).'),
        ex('Em choque perfeitamente inelástico, a perda de $K$ depende da razão de massas e do referencial.', 'Qual tipo de colisão conserva tanto $\\vec{p}$ quanto $K$?', '<strong>Perfeitamente elástica</strong> ($e=1$).')
      ]
    },
    m4: {
      'm4-t1': [
        ex('Caixa $12\\,\\text{kg}$ ($4{,}5\\,\\text{m/s}$) parada em $0{,}18\\,\\text{s}$: $J = \\mathbf{-54\\,\\text{N}\\cdot\\text{s}}$, $F_m = \\mathbf{-300\\,\\text{N}}$.', 'Força de $200\\,\\text{N}$ por $0{,}5\\,\\text{s}$: ache $J$.', '$J = \\mathbf{100\\,\\text{N}\\cdot\\text{s}}$.'),
        ex('$J = 24\\,\\text{N}\\cdot\\text{s}$ em $4\\,\\text{kg}$ (repouso): $v_f = \\mathbf{6\\,\\text{m/s}}$.', 'Que impulso acelera $5\\,\\text{kg}$ de $2$ a $10\\,\\text{m/s}$?', '$5(10-2) = \\mathbf{40\\,\\text{N}\\cdot\\text{s}}$.'),
        ex('Corpo de $3\\,\\text{kg}$ vai de $-4$ a $+6\\,\\text{m/s}$: $J = 3(6-(-4)) = \\mathbf{30\\,\\text{N}\\cdot\\text{s}}$.', 'Força constante de $150\\,\\text{N}$ por $0{,}4\\,\\text{s}$: qual $J$?', '$150(0{,}4) = \\mathbf{60\\,\\text{N}\\cdot\\text{s}}$.'),
        ex('Impulso de $50\\,\\text{N}\\cdot\\text{s}$ em $10\\,\\text{kg}$ com $v_0=2\\,\\text{m/s}$: $v_f = 2+5 = \\mathbf{7\\,\\text{m/s}}$.', 'A unidade $\\text{N}\\cdot\\text{s}$ equivale a qual unidade em kg, m e s?', '$\\mathbf{\\text{kg}\\cdot\\text{m/s}}$.'),
        ex('Teorema do Impulso: $\\vec{J}_R = \\vec{p}_f - \\vec{p}_i$ (forma integrada da 2ª Lei de Newton).', 'Se $F_m = 0$ durante um intervalo, o que acontece com $\\vec{p}$?', '<strong>Permanece constante</strong> ($\\Delta\\vec{p}=0$).')
      ],
      'm4-t2': [
        ex('Triângulo: pico $600\\,\\text{N}$, base $0{,}2\\,\\text{s} \\implies J = \\mathbf{60\\,\\text{N}\\cdot\\text{s}}$.', 'Triângulo de base $4\\,\\text{s}$ e pico $50\\,\\text{N}$: ache $J$.', '$\\frac{50\\times 4}{2} = \\mathbf{100\\,\\text{N}\\cdot\\text{s}}$.'),
        ex('$F(t)=6t^2+4$ de $0$ a $3\\,\\text{s}$: $J = \\mathbf{66\\,\\text{N}\\cdot\\text{s}}$.', 'Calcule $\\int_0^4 10t\\,dt$.', '$[5t^2]_0^4 = \\mathbf{80\\,\\text{N}\\cdot\\text{s}}$.'),
        ex('Trapézio em $F\\text{–}t$ (bases $2$ e $6\\,\\text{s}$, altura $40\\,\\text{N}$): $J = \\mathbf{160\\,\\text{N}\\cdot\\text{s}}$.', 'Integre $F(t)=12t-3t^2$ de $0$ a $4\\,\\text{s}$.', '$[6t^2-t^3]_0^4 = 96-64 = \\mathbf{32\\,\\text{N}\\cdot\\text{s}}$.'),
        ex('Pulso senoidal $50\\sin(\\pi t/0{,}2)$ em $0{,}2\\,\\text{s}$: $J = 20/\\pi \\approx \\mathbf{6{,}37\\,\\text{N}\\cdot\\text{s}}$.', 'Para pulso triangular de base $0{,}4\\,\\text{s}$ e pico $400\\,\\text{N}$, ache $F_m$.', '$J=80 \\implies F_m = \\mathbf{200\\,\\text{N}}$.'),
        ex('O impulso geométrico é sempre a <strong>área algébrica</strong> sob o gráfico $F(t)$.', 'Um pulso abaixo do eixo do tempo soma ou subtrai no momento linear?', '<strong>Subtrai</strong> (impulso negativo).')
      ],
      'm4-t3': [
        ex('$0{,}5\\,\\text{kg}$ vai de $+20$ a $-15$: $|J|=0{,}5(35)=\\mathbf{17{,}5\\,\\text{N}\\cdot\\text{s}}$.', 'Bola de $0{,}2\\,\\text{kg}$ bate a $+10$ e volta a $-10$: ache $|J|$.', '$0{,}2(20)=\\mathbf{4\\,\\text{N}\\cdot\\text{s}}$.'),
        ex('Rebote dobra o módulo de $J$ em relação a parar.', 'Um jato que para exerce $200\\,\\text{N}$. Se rebater com mesma $v$, quanto exerce?', '$\\mathbf{400\\,\\text{N}}$.'),
        ex('Bola $0{,}4\\,\\text{kg}$ chega a $10\\,\\text{m/s}$ e volta a $6\\,\\text{m/s}$: $|J| = 0{,}4(16) = \\mathbf{6{,}4\\,\\text{N}\\cdot\\text{s}}$.', 'Jato d\'água de $2\\,\\text{kg/s}$ a $15\\,\\text{m/s}$ para numa placa: ache $F$.', '$F = \\dot{m}v = \\mathbf{30\\,\\text{N}}$.'),
        ex('Bola $0{,}15\\,\\text{kg}$ ($+30 \\to -20\\,\\text{m/s}$) em $0{,}01\\,\\text{s}$: $|J|=7{,}5 \\implies F_m = \\mathbf{750\\,\\text{N}}$.', 'Por que uma roda Pelton tem conchas que devolvem a água em $180^\\circ$?', 'Para quase <strong>dobrar</strong> o impulso e a força!'),
        ex('No impacto perpendicular contra parede rígida, o sinal da velocidade <strong>inverte</strong> ($v_f = -v_i$).', 'Um corpo de $1\\,\\text{kg}$ para ($+10\\to 0$) ou rebate ($+10\\to -10$). Qual tem $|J|=20\\,\\text{N}\\cdot\\text{s}$?', 'O <strong>rebote</strong> ($|1(-10-10)| = 20$).')
      ],
      'm4-t4': [
        ex('Dobrar $\\Delta t$ corta $F_m$ pela metade.', 'Para reduzir $F_m$ de $300\\,\\text{N}$ a $150\\,\\text{N}$ ($J=54$), qual $\\Delta t$?', '$54/150 = \\mathbf{0{,}36\\,\\text{s}}$.'),
        ex('Airbag $6\\times$ mais longo derruba a força $6\\times$.', 'O airbag reduz o impulso total $J$?', '<strong>Não!</strong> Só reduz $F_m$ e $F_{\\text{pico}}$.'),
        ex('Pessoa $70\\,\\text{kg}$ a $15\\,\\text{m/s}$ para em $0{,}05\\,\\text{s}$: $F_m=\\mathbf{21\\,\\text{kN}}$ (letal).', 'Com airbag estendendo $\\Delta t$ para $0{,}25\\,\\text{s}$, qual a nova $F_m$?', '$1050/0{,}25 = \\mathbf{4{,}2\\,\\text{kN}}$.'),
        ex('Zonas de deformação programada de carros transformam $K$ em trabalho plástico ao longo de maior $\\Delta t$.', 'Num pulso triangular com $J=80\\,\\text{N}\\cdot\\text{s}$ e $\\Delta t=0{,}4\\,\\text{s}$, qual $F_{\\text{pico}}$?', '$F_{\\text{pico}} = 2F_m = \\mathbf{400\\,\\text{N}}$.'),
        ex('Capacetes aumentam $\\Delta t$ usando espuma deformável que reduz a aceleração de pico na cabeça.', 'Na equação $F_m = \\Delta p / \\Delta t$, qual termo a engenharia amplia?', 'O tempo de contato $\\mathbf{\\Delta t}$.')
      ]
    },
    m5: {
      'm5-t1': [
        ex('$\\theta(t)=3t^2 \\implies \\omega(t)=6t, \\alpha=6$.', 'Se $s = 3\\,\\text{m}$ em $r=2\\,\\text{m}$, ache $\\theta$.', '$\\theta = 3/2 = \\mathbf{1{,}5\\,\\text{rad}}$.'),
        ex('$90^\\circ = \\pi/2 \\approx \\mathbf{1{,}57\\,\\text{rad}}$.', 'Converta $360^\\circ$ e $180^\\circ$ para radianos.', '$2\\pi$ e $\\pi\\,\\text{rad}$.'),
        ex('$\\theta(t)=2t^3-3t \\implies \\omega=6t^2-3, \\alpha=12t$: em $t=2$, $\\omega=\\mathbf{21\\,\\text{rad/s}}$.', 'No mesmo $\\theta(t)$, qual $\\alpha(2)$?', '$12(2) = \\mathbf{24\\,\\text{rad/s}^2}$.'),
        ex('Em $r=0{,}8\\,\\text{m}$, $\\theta=2{,}5\\,\\text{rad}$ percorre arco $s = 0{,}8(2{,}5) = \\mathbf{2{,}0\\,\\text{m}}$.', 'Converta $270^\\circ$ para radianos.', '$\\mathbf{3\\pi/2} \\approx 4{,}71\\,\\text{rad}$.'),
        ex('O radiano é adimensional ($s/r$), por isso garante $v=\\omega r$ sem fatores extras.', 'Se $\\theta$ for medido em graus, a equação $v = \\omega r$ funciona diretamente?', '<strong>Não!</strong> É obrigatório usar radianos.')
      ],
      'm5-t2': [
        ex('$2400\\,\\text{rpm} = 40\\,\\text{Hz} = \\mathbf{251{,}3\\,\\text{rad/s}}$.', 'Converta $600\\,\\text{rpm}$ para Hz.', '$600/60 = \\mathbf{10\\,\\text{Hz}}$.'),
        ex('$f=5\\,\\text{Hz} \\implies T = 1/5 = \\mathbf{0{,}2\\,\\text{s}}$.', 'Qual $T$ de um motor a $3000\\,\\text{rpm}$?', '$f=50\\,\\text{Hz} \\implies T=\\mathbf{0{,}02\\,\\text{s}}$.'),
        ex('$1200\\,\\text{rpm} = 20\\,\\text{Hz} = 40\\pi \\approx \\mathbf{125{,}7\\,\\text{rad/s}}$.', 'Se $\\omega = 10\\pi\\,\\text{rad/s}$, ache $f$ e $N$ em rpm.', '$f=\\mathbf{5\\,\\text{Hz}}$, $N=\\mathbf{300\\,\\text{rpm}}$.'),
        ex('Período $T=0{,}05\\,\\text{s} \\implies f=20\\,\\text{Hz} \\implies N=\\mathbf{1200\\,\\text{rpm}}$.', 'Qual a relação direta entre $N$ (rpm) e $\\omega$ (rad/s)?', '$\\omega = \\mathbf{2\\pi N / 60}$.'),
        ex('No MCU, $\\omega$, $f$ e $T$ são constantes, mas o vetor $\\vec{v}$ gira continuamente.', 'A frequência em Hz equivale a quantos radianos por segundo?', '$\\mathbf{2\\pi\\,\\text{rad/s}}$.')
      ],
      'm5-t3': [
        ex('$\\omega=10\\,\\text{rad/s}, r=0{,}4\\,\\text{m} \\implies v = \\mathbf{4\\,\\text{m/s}}$.', 'Disco $r=0{,}15\\,\\text{m}$ com $v_{\\max}=60\\,\\text{m/s}$: ache $\\omega_{\\max}$.', '$60/0{,}15 = \\mathbf{400\\,\\text{rad/s}}$.'),
        ex('Dobrar $r$ com $\\omega$ cte dobra $v$ e $a_t$.', 'Se $\\alpha=4\\,\\text{rad/s}^2$ e $r=0{,}5\\,\\text{m}$, ache $a_t$.', '$a_t = \\mathbf{2\\,\\text{m/s}^2}$.'),
        ex('$r=0{,}25\\,\\text{m}$ a $\\omega=20\\,\\text{rad/s}$: $v = 0{,}25(20) = \\mathbf{5\\,\\text{m/s}}$.', 'Se $r=0{,}6\\,\\text{m}$ e $v=9\\,\\text{m/s}$, ache $\\omega$.', '$9/0{,}6 = \\mathbf{15\\,\\text{rad/s}}$.'),
        ex('Em $r=0{,}4\\,\\text{m}$, $a_t=6\\,\\text{m/s}^2$ corresponde a $\\alpha = 6/0{,}4 = \\mathbf{15\\,\\text{rad/s}^2}$.', 'Na forma vetorial, como escrever $\\vec{v}$ em termos de $\\vec{\\omega}$ e $\\vec{r}$?', '$\\vec{v} = \\mathbf{\\vec{\\omega}\\times\\vec{r}}$.'),
        ex('Pontos diferentes de um mesmo disco têm a mesma $\\omega$, mas $v$ proporcional ao raio $r$.', 'Quem tem maior velocidade escalar em um carrossel: centro ou borda?', 'A <strong>borda</strong> (maior $r$).')
      ],
      'm5-t4': [
        ex('$a_t=2, a_c=8 \\implies |a|=\\sqrt{4+64}=\\mathbf{8{,}25\\,\\text{m/s}^2}$.', 'Calcule $a_c$ para $\\omega=10\\,\\text{rad/s}$ e $r=0{,}4\\,\\text{m}$.', '$100(0{,}4) = \\mathbf{40\\,\\text{m/s}^2}$.'),
        ex('Dobrando $\\omega$, $a_c$ quadruplica.', 'Se $a_t=3$ e $a_c=4$, ache $|\\vec{a}|$.', '$\\sqrt{9+16} = \\mathbf{5\\,\\text{m/s}^2}$.'),
        ex('Carro a $12\\,\\text{m/s}$ em curva de $r=3\\,\\text{m}$: $a_c = 144/3 = \\mathbf{48\\,\\text{m/s}^2}$.', 'Para $\\omega=5\\,\\text{rad/s}$ e $r=2\\,\\text{m}$, ache $a_c$.', '$25(2) = \\mathbf{50\\,\\text{m/s}^2}$.'),
        ex('Se $a_t=6$ e $a_c=8\\,\\text{m/s}^2$, o módulo total é $\\sqrt{36+64} = \\mathbf{10\\,\\text{m/s}^2}$.', 'A aceleração centrípeta aponta para qual direção e sentido?', 'Para o <strong>centro</strong> da trajetória.'),
        ex('No MCU ($\\alpha=0$), $a_t=0$, mas $a_c\\ne 0$ porque $\\vec{v}$ muda de direção!', 'Qual componente da aceleração altera o <em>módulo</em> de $v$?', 'A aceleração <strong>tangencial</strong> $a_t$.')
      ]
    },
    m6: {
      'm6-t1': [
        ex('De $10$ a $50\\,\\text{rad/s}$ em $8\\,\\text{s}$: $\\alpha=5\\,\\text{rad/s}^2$.', 'Parte do repouso com $\\alpha=2\\,\\text{rad/s}^2$ por $6\\,\\text{s}$: ache $\\Delta\\theta$.', '$0{,}5(2)(36) = \\mathbf{36\\,\\text{rad}}$.'),
        ex('$200$ voltas $= 400\\pi\\,\\text{rad}$.', 'Converta $10$ voltas para radianos.', '$20\\pi \\approx \\mathbf{62{,}8\\,\\text{rad}}$.'),
        ex('$\\omega_0=4, \\alpha=3, t=5$: $\\omega=\\mathbf{19\\,\\text{rad/s}}$, $\\Delta\\theta = 20+37{,}5 = \\mathbf{57{,}5\\,\\text{rad}}$.', 'Freia de $20$ a $0\\,\\text{rad/s}$ em $40\\,\\text{rad}$: ache $\\alpha$.', '$-400/80 = \\mathbf{-5\\,\\text{rad/s}^2}$.'),
        ex('Repouso até $30\\,\\text{rad/s}$ em $6\\,\\text{s}$: $\\Delta\\theta = \\frac{30}{2}(6) = \\mathbf{90\\,\\text{rad}}$ ($14{,}3$ voltas).', 'Qual a equação de Torricelli para o MCUV?', '$\\mathbf{\\omega^2 = \\omega_0^2 + 2\\alpha\\Delta\\theta}$.'),
        ex('Se um corpo gira em MCUV, cada partícula dele tem a mesma $\\theta(t), \\omega(t)$ e $\\alpha(t)$.', 'No MCUV, a aceleração centrípeta é constante?', '<strong>Não!</strong> Cresce com $\\omega(t)^2$.')
      ],
      'm6-t2': [
        ex('$r_1=8\\,\\text{cm}$ ($1800\\,\\text{rpm}$) $\\to r_2=24\\,\\text{cm}$: $N_2=\\mathbf{600\\,\\text{rpm}}$.', 'Coroa $12\\,\\text{cm}$ ($5\\,\\text{rad/s}$) $\\to$ catraca $4\\,\\text{cm}$: ache $\\omega_2$.', '$5(12/4) = \\mathbf{15\\,\\text{rad/s}}$.'),
        ex('Correia aberta mantém sentido; cruzada inverte.', 'Se $\\alpha_1=8, r_1=10, r_2=40\\,\\text{cm}$, ache $\\alpha_2$.', '$8(10/40) = \\mathbf{2\\,\\text{rad/s}^2}$.'),
        ex('Polia $15\\,\\text{cm}$ a $8\\,\\text{rad/s}$ aciona $5\\,\\text{cm}$: $\\omega_2 = 8(15/5) = \\mathbf{24\\,\\text{rad/s}}$.', 'Polia $6\\,\\text{cm}$ ($1800\\,\\text{rpm}$) $\\to$ $18\\,\\text{cm}$: ache $N_2$.', '$1800/3 = \\mathbf{600\\,\\text{rpm}}$.'),
        ex('Correia sem escorregamento em $r_1=0{,}1\\,\\text{m}$ e $\\omega_1=50\\,\\text{rad/s}$: $v_{\\text{correia}} = \\mathbf{5\\,\\text{m/s}}$.', 'O que é igual nas duas polias acopladas por correia ideal?', 'A velocidade escalar $\\mathbf{v}$ (e $a_t$) da correia.'),
        ex('Uma polia maior gira mais devagar, porém transmite maior torque em regime ideal.', 'Quando há escorregamento na correia, $v_1 = v_2$ continua valendo?', '<strong>Não!</strong> Há perda relativa de velocidade.')
      ],
      'm6-t3': [
        ex('$N_1=18$ ($1200\\,\\text{rpm}$) $\\to N_2=54$: $400\\,\\text{rpm}$ (inv.).', 'Três engrenagens A–B–C: se A gira horário, qual o sentido de C?', '<strong>Horário</strong> (2 inversões!).'),
        ex('Ideal: $\\tau_2 = \\tau_1(N_2/N_1)$.', 'Redução $4:1$ com $\\tau_1=10\\,\\text{N}\\cdot\\text{m}$: ache $\\tau_2$.', '$\\mathbf{40\\,\\text{N}\\cdot\\text{m}}$.'),
        ex('$Z_1=20$ ($900\\,\\text{rpm}$) engrena em $Z_2=60$: $N_2 = \\mathbf{300\\,\\text{rpm}}$ (sentido oposto).', '$Z_1=12, Z_2=36$ com $\\tau_1=15\\,\\text{N}\\cdot\\text{m}$: ache $\\tau_2$.', '$15(3) = \\mathbf{45\\,\\text{N}\\cdot\\text{m}}$.'),
        ex('Se $Z_1=16, Z_2=48$ e $\\alpha_1=12\\,\\text{rad/s}^2$: $\\alpha_2 = 12(16/48) = \\mathbf{4\\,\\text{rad/s}^2}$.', 'Na relação de engrenagens, a razão de $\\omega$ é direta ou inversa a $Z$?', '<strong>Inversa</strong> ($\\omega_2/\\omega_1 = Z_1/Z_2$).'),
        ex('O par engrenado tem velocidade tangencial igual no ponto de contato primitivo.', 'Qual o sentido relativo entre duas engrenagens externas engrenadas?', '<strong>Sentidos opostos.</strong>')
      ],
      'm6-t4': [
        ex('Reduções $3:1$ e $4:1$: $i_{\\text{total}} = \\mathbf{12:1}$.', 'Motor $1800\\,\\text{rpm}$ em redutor $2:1$ e $5:1$: ache $N_{\\text{out}}$.', '$1800/10 = \\mathbf{180\\,\\text{rpm}}$.'),
        ex('Eixo coaxial impõe $\\omega_1 = \\omega_2$.', 'Polias coaxiais $r_1=10, r_2=30\\,\\text{cm}$, $\\omega=10$: ache $v_2$.', '$10(0{,}3) = \\mathbf{3\\,\\text{m/s}}$.'),
        ex('Dois estágios $i_1=2{,}5$ e $i_2=4$: $i_{\\text{total}} = 2{,}5\\times 4 = \\mathbf{10}$.', '$N_{\\text{in}}=1500\\,\\text{rpm}$ com estágios $15/45$ e $20/60$: ache $N_{\\text{out}}$.', '$1500/9 \\approx \\mathbf{166{,}7\\,\\text{rpm}}$.'),
        ex('Polia coaxial $r_A=0{,}15\\,\\text{m}$ ($v_A=3\\,\\text{m/s}$) e $r_B=0{,}45\\,\\text{m}$: $v_B = 3(3) = \\mathbf{9\\,\\text{m/s}}$.', 'Num trem composto, qual a vantagem frente a um único par grande?', 'Redução elevada em espaço <strong>compacto</strong>.'),
        ex('No acoplamento coaxial, torque é somado/dividido e velocidade angular é idêntica.', 'Se a potência ideal é constante, reduzir $\\omega$ em $10\\times$ faz o que com $\\tau$?', '<strong>Multiplica por 10.</strong>')
      ]
    },
    m7: {
      'm7-t1': [
        ex('Duas esferas $8\\,\\text{kg}$ a $0{,}5\\,\\text{m}$: $I = 2(8)(0{,}25) = \\mathbf{4\\,\\text{kg}\\cdot\\text{m}^2}$.', 'Partícula de $3\\,\\text{kg}$ a $2\\,\\text{m}$ do eixo: ache $I$.', '$3(4) = \\mathbf{12\\,\\text{kg}\\cdot\\text{m}^2}$.'),
        ex('Dobrar $r$ multiplica $I$ por $4$.', 'Triplicar $r$ multiplica $I$ por quanto?', '$3^2 = \\mathbf{9\\times}$.'),
        ex('$m_1=2\\,\\text{kg}$ ($r=1\\,\\text{m}$) e $m_2=4\\,\\text{kg}$ ($r=0{,}5\\,\\text{m}$): $I = 2+1 = \\mathbf{3\\,\\text{kg}\\cdot\\text{m}^2}$.', 'Quatro massas de $0{,}5\\,\\text{kg}$ a $1\\,\\text{m}$ do eixo: ache $I$.', '$4(0{,}5)(1) = \\mathbf{2\\,\\text{kg}\\cdot\\text{m}^2}$.'),
        ex('Se $I=18\\,\\text{kg}\\cdot\\text{m}^2$ e $r=3\\,\\text{m}$, então $m = 18/9 = \\mathbf{2\\,\\text{kg}}$.', 'Qual a unidade do momento de inércia no SI?', '$\\mathbf{\\text{kg}\\cdot\\text{m}^2}$.'),
        ex('O momento de inércia depende da massa <strong>e</strong> de como ela está distribuída em torno do eixo.', 'Uma partícula exatamente sobre o eixo ($r=0$) contribui quanto para $I$?', '$\\mathbf{0}$.')
      ],
      'm7-t2': [
        ex('Barra $3\\,\\text{kg}, 0{,}9\\,\\text{m}$ pela ponta: $\\frac{1}{3}(3)(0{,}81)=\\mathbf{0{,}81\\,\\text{kg}\\cdot\\text{m}^2}$.', 'Barra $6\\,\\text{kg}, 2\\,\\text{m}$ pelo CM: ache $I$.', '$\\frac{1}{12}(6)(4) = \\mathbf{2\\,\\text{kg}\\cdot\\text{m}^2}$.'),
        ex('Pela ponta é $4\\times$ maior que pelo CM.', 'Calcule $I_{\\text{ponta}}/I_{\\text{cm}}$ para barra fina.', '$(1/3)/(1/12) = \\mathbf{4}$.'),
        ex('Barra $12\\,\\text{kg}, 1\\,\\text{m}$ pelo CM: $I = \\frac{1}{12}(12)(1) = \\mathbf{1{,}0\\,\\text{kg}\\cdot\\text{m}^2}$.', 'A mesma barra girando pela ponta tem qual $I$?', '$\\frac{1}{3}(12)(1) = \\mathbf{4{,}0\\,\\text{kg}\\cdot\\text{m}^2}$.'),
        ex('Barra $4\\,\\text{kg}, 3\\,\\text{m}$ pelo CM: $I = \\frac{1}{12}(4)(9) = \\mathbf{3{,}0\\,\\text{kg}\\cdot\\text{m}^2}$.', 'Na integral $I=\\int r^2\\,dm$, qual elemento usamos para barra homogênea?', '$dm = \\mathbf{\\lambda\\,dx} = (M/L)\\,dx$.'),
        ex('A massa concentrada perto das pontas dificulta muito acelerar a barra angularmente.', 'Qual eixo de uma barra oferece a <strong>menor</strong> inércia rotacional?', 'O eixo passando pelo <strong>centro de massa</strong>.')
      ],
      'm7-t3': [
        ex('Disco $10\\,\\text{kg}, 0{,}4\\,\\text{m}$: $I = 0{,}5(10)(0{,}16)=\\mathbf{0{,}80\\,\\text{kg}\\cdot\\text{m}^2}$.', 'Anel fino $3\\,\\text{kg}, 0{,}5\\,\\text{m}$: ache $I$.', '$3(0{,}25) = \\mathbf{0{,}75\\,\\text{kg}\\cdot\\text{m}^2}$.'),
        ex('Na rampa vence a esfera ($c=2/5$).', 'Esfera $5\\,\\text{kg}, 0{,}2\\,\\text{m}$: ache $I$.', '$0{,}4(5)(0{,}04) = \\mathbf{0{,}08\\,\\text{kg}\\cdot\\text{m}^2}$.'),
        ex('Disco $4\\,\\text{kg}, 0{,}5\\,\\text{m}$: $I=\\mathbf{0{,}5\\,\\text{kg}\\cdot\\text{m}^2}$.', 'Um anel/casca cilíndrica com mesmos $M$ e $R$ tem qual $I$?', '$4(0{,}25) = \\mathbf{1{,}0\\,\\text{kg}\\cdot\\text{m}^2}$.'),
        ex('Esfera maciça $10\\,\\text{kg}, 0{,}5\\,\\text{m}$: $I = \\frac{2}{5}(10)(0{,}25) = \\mathbf{1{,}0\\,\\text{kg}\\cdot\\text{m}^2}$.', 'Em uma corrida de rolamento puro, quem chega por último: esfera, disco ou anel?', 'O <strong>anel</strong> (maior $c=1$).'),
        ex('O coeficiente de forma $c$ em $I=cMR^2$ vale $1$ (anel), $1/2$ (disco) e $2/5$ (esfera maciça).', 'Se duplicarmos o raio $R$ de um disco (mesma $M$), o que ocorre com $I$?', '<strong>Quadruplica</strong> ($R^2$).')
      ],
      'm7-t4': [
        ex('Roda $85\\,\\text{kg}, k=0{,}25\\,\\text{m} \\implies I = \\mathbf{5{,}31\\,\\text{kg}\\cdot\\text{m}^2}$.', 'Se $I=2$ e $m=8\\,\\text{kg}$, ache $k$.', '$\\sqrt{2/8} = \\mathbf{0{,}5\\,\\text{m}}$.'),
        ex('Disco: $k = R/\\sqrt{2} \\approx 0{,}707R$.', 'Qual o raio de giração de um anel de raio $R$?', '$k = \\mathbf{R}$.'),
        ex('Esfera maciça: $k = \\sqrt{2/5}\\,R \\approx \\mathbf{0{,}632R}$.', 'Qual o raio de giração de uma barra fina pelo CM?', '$k = L/\\sqrt{12} \\approx \\mathbf{0{,}289L}$.'),
        ex('Se $I=4{,}5\\,\\text{kg}\\cdot\\text{m}^2$ e $k=0{,}3\\,\\text{m}$, $m = 4{,}5/0{,}09 = \\mathbf{50\\,\\text{kg}}$.', 'O raio de giração é sempre igual ao raio externo geométrico $R$?', '<strong>Não!</strong> Para sólidos cheios, $k < R$.'),
        ex('O raio de giração $k$ é a distância onde toda a massa concentrada daria o mesmo $I=mk^2$.', 'Um volante automotivo concentra massa na borda para aumentar ou reduzir $k$?', '<strong>Aumentar $k$</strong> (e maximizar $I$).')
      ]
    },
    m8: {
      'm8-t1': [
        ex('Barra CM $\\to$ ponta: $\\frac{1}{12} + \\frac{1}{4} = \\frac{1}{3}ML^2$.', 'Corpo $4\\,\\text{kg}$ ($I_{\\text{cm}}=1{,}33$) a $d=0{,}5\\,\\text{m}$: ache $I$.', '$1{,}33+1 = \\mathbf{2{,}33\\,\\text{kg}\\cdot\\text{m}^2}$.'),
        ex('Se $I=5, M=10, d=0{,}5 \\implies I_{\\text{cm}}=\\mathbf{2{,}5\\,\\text{kg}\\cdot\\text{m}^2}$.', 'Pode usar Steiner entre dois eixos fora do CM?', '<strong>Não!</strong> Passe pelo CM primeiro.'),
        ex('Disco $2\\,\\text{kg}, 1\\,\\text{m}$ ($I_{\\text{cm}}=1$) a $d=0{,}5\\,\\text{m}$: $I = 1 + 0{,}5 = \\mathbf{1{,}5\\,\\text{kg}\\cdot\\text{m}^2}$.', 'Barra $6\\,\\text{kg}, 2\\,\\text{m}$ ($I_{\\text{cm}}=2$) em eixo a $0{,}5\\,\\text{m}$ do CM: ache $I$.', '$2 + 6(0{,}25) = \\mathbf{3{,}5\\,\\text{kg}\\cdot\\text{m}^2}$.'),
        ex('Corpo $4\\,\\text{kg}$ tem $I_A=10$ a $d_A=1\\,\\text{m}$ do CM $\\implies I_{\\text{cm}}=6$.', 'Qual o $I_B$ desse mesmo corpo em eixo paralelo a $d_B=2\\,\\text{m}$ do CM?', '$6 + 4(4) = \\mathbf{22\\,\\text{kg}\\cdot\\text{m}^2}$.'),
        ex('O Teorema de Steiner exige que os dois eixos sejam <strong>paralelos</strong> e um passe pelo CM.', 'A fórmula $I = I_{\\text{cm}} + Md^2$ pode dar $I < I_{\\text{cm}}$?', '<strong>Nunca!</strong> $Md^2 \\ge 0$.')
      ],
      'm8-t2': [
        ex('Placa $8\\,\\text{kg}$ ($1{,}2\\times 0{,}4$): $d=0{,}5$ eleva $I$ de $1{,}067$ a $3{,}067$.', 'Em qual $d$ o momento de inércia é mínimo?', 'Em $\\mathbf{d = 0}$ (no CM).'),
        ex('O crescimento de $I(d)$ é parabólico em $d$.', 'Para dobrar $I_{\\text{cm}}$ de um disco, qual $d$?', '$d = R/\\sqrt{2} \\approx \\mathbf{0{,}707R}$.'),
        ex('Placa quadrada $6\\,\\text{kg}, 1\\,\\text{m}$ ($I_{\\text{cm}}=1$): no vértice ($d^2=0{,}5$), $I = 1+3 = \\mathbf{4{,}0\\,\\text{kg}\\cdot\\text{m}^2}$.', 'Em barra fina, qual $d$ dobra $I_{\\text{cm}}$?', '$d = L/\\sqrt{12} \\approx \\mathbf{0{,}289L}$.'),
        ex('Na esfera maciça, levar o eixo para a tangente eleva $I$ em $3{,}5\\times$ ($\\frac{7}{5}$ vs $\\frac{2}{5}$).', 'Dobrar o afastamento $d$ multiplica o termo de Steiner $Md^2$ por quanto?', 'Por $\\mathbf{4\\times}$.'),
        ex('O gráfico $I(d)$ é uma parábola simétrica com vértice em $(0, I_{\\text{cm}})$.', 'A inclinação de $I(d)$ em $d=0$ vale quanto?', '$\\mathbf{0}$ (ponto de mínimo).')
      ],
      'm8-t3': [
        ex('Disco pela borda: $\\frac{3}{2}MR^2$.', 'Esfera ($5\\,\\text{kg}, 0{,}2\\,\\text{m}$) tangente: ache $I$.', '$\\frac{7}{5}(5)(0{,}04) = \\mathbf{0{,}28\\,\\text{kg}\\cdot\\text{m}^2}$.'),
        ex('Anel pela borda: $2MR^2$.', 'Anel $2\\,\\text{kg}, 0{,}5\\,\\text{m}$ pela borda: ache $I$.', '$2(2)(0{,}25) = \\mathbf{1{,}0\\,\\text{kg}\\cdot\\text{m}^2}$.'),
        ex('Cilindro maciço $4\\,\\text{kg}, 0{,}5\\,\\text{m}$ pela geratriz: $\\frac{3}{2}(4)(0{,}25) = \\mathbf{1{,}5\\,\\text{kg}\\cdot\\text{m}^2}$.', 'Barra $3\\,\\text{kg}, 2\\,\\text{m}$ girando pela ponta: ache $I$.', '$\\frac{1}{3}(3)(4) = \\mathbf{4\\,\\text{kg}\\cdot\\text{m}^2}$.'),
        ex('Esfera oca fina ($\\frac{2}{3}MR^2$) tangente: $\\frac{2}{3} + 1 = \\mathbf{\\frac{5}{3}MR^2}$.', 'Qual a distância $d$ ao eixo tangente para um disco ou esfera de raio $R$?', '$d = \\mathbf{R}$.'),
        ex('Entre eixos tangentes, o anel ($2MR^2$) ainda resiste mais à rotação que o disco ($1{,}5MR^2$).', 'Um eixo paralelo fora do corpo físico ainda admite aplicação de Steiner?', '<strong>Sim!</strong> Basta saber $d$ até o CM.')
      ],
      'm8-t4': [
        ex('Pêndulo (barra $3\\,\\text{kg},1\\,\\text{m}$ + disco $5\\,\\text{kg},0{,}2\\,\\text{m}$): $I = \\mathbf{6{,}10\\,\\text{kg}\\cdot\\text{m}^2}$.', 'Furos em peças são somados ou subtraídos?', '<strong>Subtraídos</strong> (com Steiner!).'),
        ex('Disco cheio $0{,}402$ menos furo excêntrico $0{,}014 = 0{,}388$.', 'Quando um furo não precisa do termo $md^2$?', 'Quando é <strong>concêntrico</strong> ($d=0$).'),
        ex('Disco $4\\,\\text{kg}, 0{,}5\\,\\text{m}$ ($I=0{,}5$) + massa $2\\,\\text{kg}$ na borda: $I = 0{,}5 + 0{,}5 = \\mathbf{1{,}0\\,\\text{kg}\\cdot\\text{m}^2}$.', 'Furo concêntrico $1\\,\\text{kg}, 0{,}2\\,\\text{m}$ em disco cheio $5\\,\\text{kg}, 0{,}5\\,\\text{m}$: ache $I$.', '$0{,}625 - 0{,}02 = \\mathbf{0{,}605\\,\\text{kg}\\cdot\\text{m}^2}$.'),
        ex('Em corpos compostos, deve-se somar as inércias já referenciadas ao <strong>mesmo eixo</strong>.', 'Um furo excêntrico reduz mais ou menos $I$ do que um furo concêntrico igual?', '<strong>Mais</strong> (remove também $m_f d^2$).'),
        ex('Se houver densidade uniforme, a massa do furo é proporcional à sua área (ou volume).', 'Para uma peça furada, pode-se aplicar Steiner com $m_{\\text{furo}} < 0$?', '<strong>Sim!</strong> É a forma prática padrão.')
      ]
    },
    m9: {
      'm9-t1': [
        ex('$50\\,\\text{N}$ a $0{,}6\\,\\text{m}$ em $30^\\circ$: $\\tau = \\mathbf{15\\,\\text{N}\\cdot\\text{m}}$.', 'Força $80\\,\\text{N}$ perpendicular a $0{,}25\\,\\text{m}$: ache $\\tau$.', '$\\mathbf{20\\,\\text{N}\\cdot\\text{m}}$.'),
        ex('Linha passando pelo pivô gera $\\tau = 0$.', 'Em que ângulo $\\theta$ o torque é máximo?', '$\\mathbf{90^\\circ}$.'),
        ex('Chave de $0{,}5\\,\\text{m}$ com $60\\,\\text{N}$ a $90^\\circ$: $\\tau = \\mathbf{30\\,\\text{N}\\cdot\\text{m}}$.', 'Se $\\tau=40\\,\\text{N}\\cdot\\text{m}$, $r=0{,}4\\,\\text{m}$ e $\\theta=30^\\circ$, ache $F$.', '$40/(0{,}4\\times 0{,}5) = \\mathbf{200\\,\\text{N}}$.'),
        ex('Braço de alavanca $d_\\perp = r\\sin\\theta$: para $1{,}2\\,\\text{m}$ a $60^\\circ$, $d_\\perp \\approx \\mathbf{1{,}04\\,\\text{m}}$.', 'Por que a maçaneta fica longe das dobradiças da porta?', 'Para <strong>maximizar</strong> o braço $r$ e exigir menor $F$.'),
        ex('Por convenção, torque anti-horário é positivo ($+\\hat{k}$) e horário é negativo.', 'Qual a definição vetorial do torque em torno da origem?', '$\\vec{\\tau} = \\mathbf{\\vec{r}\\times\\vec{F}}$.')
      ],
      'm9-t2': [
        ex('Bloco $4\\,\\text{kg}$ + disco $8\\,\\text{kg}$: $a = 39{,}24/8 = \\mathbf{4{,}91\\,\\text{m/s}^2}$.', 'Volante $I=4$ sob $\\tau=12\\,\\text{N}\\cdot\\text{m}$: ache $\\alpha$.', '$12/4 = \\mathbf{3\\,\\text{rad/s}^2}$.'),
        ex('Em Atwood real, $T_1 > T_2$.', 'Se $\\tau=20$ e $\\alpha=4$, ache $I$.', '$20/4 = \\mathbf{5\\,\\text{kg}\\cdot\\text{m}^2}$.'),
        ex('Disco $4\\,\\text{kg}, 0{,}5\\,\\text{m}$ ($I=0{,}5$) sob $F=10\\,\\text{N}$ tangencial: $\\tau=5 \\implies \\alpha=\\mathbf{10\\,\\text{rad/s}^2}$.', 'Para $I=6, \\alpha=4$ e atrito $\\tau_{\\text{at}}=6$, qual $\\tau_{\\text{motor}}$?', '$6(4)+6 = \\mathbf{30\\,\\text{N}\\cdot\\text{m}}$.'),
        ex('Cilindro maciço desenrolando um fio preso ao teto desce com $a = \\frac{2}{3}g \\approx \\mathbf{6{,}54\\,\\text{m/s}^2}$.', 'Em polia com inércia acelerando, as trações dos dois lados podem ser iguais?', '<strong>Não!</strong> Precisa de $(T_1-T_2)R = I\\alpha$.'),
        ex('A 2ª Lei na rotação exige que $\\tau$ e $I$ sejam medidos em relação ao <strong>mesmo eixo</strong>.', 'Se a aceleração angular for nula, o torque resultante vale quanto?', '$\\mathbf{\\sum\\tau = 0}$.')
      ],
      'm9-t3': [
        ex('Toca-discos $K=0{,}055\\,\\text{J}$ a $78\\,\\text{rpm}$: $I=\\mathbf{1{,}65\\times 10^{-3}\\,\\text{kg}\\cdot\\text{m}^2}$.', 'Calcule $K$ para $I=2$ e $\\omega=10\\,\\text{rad/s}$.', '$0{,}5(2)(100) = \\mathbf{100\\,\\text{J}}$.'),
        ex('Trabalho de $15\\,\\text{N}\\cdot\\text{m}$ em $20\\,\\text{rad}$: $W = \\mathbf{300\\,\\text{J}}$.', 'Qual o trabalho de $10\\,\\text{N}\\cdot\\text{m}$ em $1$ volta?', '$10(2\\pi) \\approx \\mathbf{62{,}8\\,\\text{J}}$.'),
        ex('Volante $I=0{,}4$ a $\\omega=20\\,\\text{rad/s}$ armazena $K = 0{,}5(0{,}4)(400) = \\mathbf{80\\,\\text{J}}$.', 'Torque de $25\\,\\text{N}\\cdot\\text{m}$ por $4$ voltas ($8\\pi\\,\\text{rad}$): ache $W$.', '$200\\pi \\approx \\mathbf{628{,}3\\,\\text{J}}$.'),
        ex('Disco rolando sem escorregar: $K_{\\text{tot}} = \\frac{1}{2}mv^2 + \\frac{1}{4}mv^2 = \\mathbf{\\frac{3}{4}mv^2}$.', 'Nessa situação, qual fração da energia é de rotação?', '$1/3 \\approx \\mathbf{33{,}3\\%}$.'),
        ex('Dobrando a velocidade angular $\\omega$, a energia cinética de rotação <strong>quadruplica</strong>.', 'No trabalho rotacional $W=\\tau\\Delta\\theta$, qual unidade deve ter $\\Delta\\theta$?', '<strong>Radianos</strong> (para dar Joules).')
      ],
      'm9-t4': [
        ex('$45\\,\\text{N}\\cdot\\text{m}$ a $1800\\,\\text{rpm}$: $P = \\mathbf{8{,}48\\,\\text{kW}}$.', 'Motor $5\\,\\text{kW}$ a $100\\,\\text{rad/s}$: ache $\\tau$.', '$5000/100 = \\mathbf{50\\,\\text{N}\\cdot\\text{m}}$.'),
        ex('$1\\,\\text{cv} \\approx 735{,}5\\,\\text{W}$.', 'Se $\\omega$ cai pela metade em $P$ fixa, o que ocorre com $\\tau$?', '<strong>Dobra!</strong>'),
        ex('$P=12\\,\\text{kW}$ a $\\omega=300\\,\\text{rad/s}$: $\\tau = 12000/300 = \\mathbf{40\\,\\text{N}\\cdot\\text{m}}$.', 'Motor fornece $100\\,\\text{N}\\cdot\\text{m}$ a $600\\,\\text{rpm}$ ($20\\pi$): ache $P$.', '$2000\\pi \\approx \\mathbf{6{,}28\\,\\text{kW}}$.'),
        ex('$10\\,\\text{cv} \\approx \\mathbf{7{,}36\\,\\text{kW}}$.', 'Qual a potência instantânea na rotação?', '$\\mathbf{P = \\tau\\cdot\\omega}$.'),
        ex('Marchas baixas num carro sacrificam velocidade angular para multiplicar o torque nas rodas.', 'O watt ($\\text{W}$) equivale a qual produto em torque e rotação?', '$\\mathbf{(\\text{N}\\cdot\\text{m})\\cdot(\\text{rad/s})}$.')
      ]
    },
    m10: {
      'm10-t1': [
        ex('$I=3, \\omega=8 \\implies L = \\mathbf{24\\,\\text{kg}\\cdot\\text{m}^2/\\text{s}}$.', 'Se $I=5$ e $\\omega=6$, ache $L$.', '$\\mathbf{30\\,\\text{kg}\\cdot\\text{m}^2/\\text{s}}$.'),
        ex('$K = L^2 / (2I)$.', 'Para $L=10$ e $I=2$, ache $K$.', '$100/4 = \\mathbf{25\\,\\text{J}}$.'),
        ex('$I=0{,}8$ a $\\omega=25\\,\\text{rad/s}$: $L = \\mathbf{20\\,\\text{kg}\\cdot\\text{m}^2/\\text{s}}$.', 'Se $L=15$ e $\\omega=5\\,\\text{rad/s}$, ache $I$.', '$15/5 = \\mathbf{3\\,\\text{kg}\\cdot\\text{m}^2}$.'),
        ex('Para $L=12$ e $I=4$: $K = 144/(2\\times 4) = \\mathbf{18\\,\\text{J}}$.', 'Qual o análogo linear de $L = I\\omega$?', '$\\mathbf{p = m\\,v}$.'),
        ex('O momento angular aponta ao longo do eixo de rotação (pela regra da mão direita).', 'A derivada $d\\vec{L}/dt$ equivale a qual grandeza?', 'Ao <strong>torque resultante</strong> $\\vec{\\tau}_R$.')
      ],
      'm10-t2': [
        ex('$m=2, v=5, d_\\perp=3 \\implies L_O = \\mathbf{30\\,\\text{kg}\\cdot\\text{m}^2/\\text{s}}$.', 'Se a linha da velocidade passa por O, quanto vale $L_O$?', '$\\mathbf{0}$ ($d_\\perp=0$).'),
        ex('$\\vec{L}=\\vec{r}\\times m\\vec{v}$ segue a regra da mão direita.', 'Rotação anti-horária no plano da tela: $\\vec{L}$ aponta para onde?', '<strong>Saindo da tela</strong> ($+\\hat{k}$).'),
        ex('$m=3\\,\\text{kg}, v=10\\,\\text{m/s}, d_\\perp=0{,}4\\,\\text{m}$: $L_O = \\mathbf{12\\,\\text{kg}\\cdot\\text{m}^2/\\text{s}}$.', 'Se $m=2, r=4, v=6$ e $\\theta=30^\\circ$, ache $L_O$.', '$2(4)(6)\\sin 30^\\circ = \\mathbf{24\\,\\text{kg}\\cdot\\text{m}^2/\\text{s}}$.'),
        ex('Uma partícula em MRU tem $L_O$ <strong>constante</strong> em relação a qualquer ponto fixo O!', 'Por quê? Qual distância nunca muda nessa reta?', 'O braço perpendicular $\\mathbf{d_\\perp}$.'),
        ex('Trocar o ponto de referência $O$ altera $\\vec{r}$ e, portanto, altera o valor de $\\vec{L}_O$.', 'Se $\\vec{r}$ e $\\vec{v}$ forem paralelos, quanto vale $L_O$?', '$\\mathbf{0}$.')
      ],
      'm10-t3': [
        ex('Disco $I_1=2$ ($\\omega=10$) + disco parado $I_2=3 \\implies \\omega_f=\\mathbf{4\\,\\text{rad/s}}$.', 'Patinador ($I=6, \\omega=2$) fecha braços ($I=2$): ache $\\omega_f$.', '$12/2 = \\mathbf{6\\,\\text{rad/s}}$.'),
        ex('Satélite $r_p = r_a/2 \\implies v_p = 2v_a$.', 'Se $I$ dobra com $\\tau_{\\text{ext}}=0$, o que ocorre com $\\omega$?', '<strong>Cai pela metade.</strong>'),
        ex('Plataforma $I_1=4$ ($\\omega=6$) recebe $m=2\\,\\text{kg}$ a $r=1\\,\\text{m}$: $\\omega_f = 24/6 = \\mathbf{4\\,\\text{rad/s}}$.', 'Estrela reduz raio $10\\times$ ($I$ cai $100\\times$): o que ocorre com $\\omega$?', '<strong>Aumenta $100\\times$!</strong>'),
        ex('Dois discos $I_1=1$ ($+12$) e $I_2=3$ ($-4$) acoplam: $L = 12-12 = 0 \\implies \\omega_f = \\mathbf{0}$.', 'Quando o momento angular do sistema se conserva?', 'Quando $\\mathbf{\\sum\\vec{\\tau}_{\\text{ext}} = 0}$.'),
        ex('Num helicóptero, o rotor de cauda compensa o torque de reação para evitar que a fuselagem gire.', 'Se um mergulhador encolhe o corpo no ar, o que acontece com seu giro?', '<strong>Acelera</strong> (reduz $I$, mantém $L$).')
      ],
      'm10-t4': [
        ex('No volante da Aula #11, $\\omega$ sobe e $K$ ganha $\\mathbf{+39{,}2\\,\\text{J}}$.', 'De onde vem o aumento de $K$ quando o patinador fecha os braços?', 'Do <strong>trabalho interno</strong> radial.'),
        ex('Na embreagem ($I_1=2, I_2=3$), $K$ cai de $100$ para $40\\,\\text{J}$.', 'Para onde foram os $60\\,\\text{J}$ perdidos?', 'Transformados em <strong>calor</strong> no atrito.'),
        ex('Patinador ($I: 6\\to 2, \\omega: 2\\to 6$): $K$ sobe de $12$ para $36\\,\\text{J}$ ($W_{\\text{int}} = \\mathbf{+24\\,\\text{J}}$).', 'Dois discos iguais ($I_1=I_2=4$), um parado e outro a $10\\,\\text{rad/s}$, acoplam. Qual % de $K$ se perde?', '$\\mathbf{50\\%}$ ($200\\to 100\\,\\text{J}$).'),
        ex('No periélio ($r_p=r_a/2$), a velocidade dobra e $K$ fica $\\mathbf{4\\times}$ maior graças ao trabalho da gravidade.', 'Quando $L$ se conserva e $I$ diminui, $K=L^2/(2I)$ sobe ou desce?', '<strong>Sobe!</strong> (inversamente a $I$).'),
        ex('Acoplar dois corpos em rotação via atrito é análogo a uma colisão perfeitamente inelástica.', 'Forças internas conservam $L$, mas sempre conservam $K$?', '<strong>Não!</strong> Podem criar ou dissipar $K$.')
      ]
    },
    m11: {
      'm11-t1': [
        ex('Torque $12\\,\\text{N}\\cdot\\text{m}$ por $5\\,\\text{s}$ ($I=6$): $\\omega_f = \\mathbf{10\\,\\text{rad/s}}$.', 'Torque $10\\,\\text{N}\\cdot\\text{m}$ por $3\\,\\text{s}$: ache $\\Delta L$.', '$\\mathbf{30\\,\\text{N}\\cdot\\text{m}\\cdot\\text{s}}$.'),
        ex('$\\int_0^5 (t^2+2)\\,dt = \\mathbf{51{,}67\\,\\text{N}\\cdot\\text{m}\\cdot\\text{s}}$.', 'Se $L$ vai de $10$ a $50$ em $4\\,\\text{s}$, ache $\\tau_m$.', '$40/4 = \\mathbf{10\\,\\text{N}\\cdot\\text{m}}$.'),
        ex('$I=5, \\omega_0=2$, sob $\\tau=20\\,\\text{N}\\cdot\\text{m}$ por $3\\,\\text{s}$: $\\omega_f = 2 + 60/5 = \\mathbf{14\\,\\text{rad/s}}$.', 'Se $\\Delta L=36\\,\\text{N}\\cdot\\text{m}\\cdot\\text{s}$ em $I=4\\,\\text{kg}\\cdot\\text{m}^2$, qual $\\Delta\\omega$?', '$36/4 = \\mathbf{9\\,\\text{rad/s}}$.'),
        ex('Rotor $I=2$ a $\\omega_0=10$ para em $4\\,\\text{s}$: $\\tau_m = -20/4 = \\mathbf{-5\\,\\text{N}\\cdot\\text{m}}$.', 'Qual a unidade do impulso angular no SI?', '$\\mathbf{\\text{N}\\cdot\\text{m}\\cdot\\text{s}}$ ($=\\text{kg}\\cdot\\text{m}^2/\\text{s}$).'),
        ex('Forma integrada da 2ª Lei rotacional: $L_1 + \\int \\tau\\,dt = L_2$.', 'Em qual situação o termo $\\int \\tau\\,dt$ é nulo?', 'Quando o <strong>torque líquido</strong> é zero.')
      ],
      'm11-t2': [
        ex('Disco $L_0=90$ sob $M(t)=-1200+200t$: para em $\\mathbf{0{,}0755\\,\\text{s}}$.', 'Disco $I=4, \\omega_0=20$ sob $\\tau=-10$: quando para?', '$80/10 = \\mathbf{8\\,\\text{s}}$.'),
        ex('Triângulo em $\\tau\\text{–}t$: pico $80$, base $2\\,\\text{s} \\implies \\Delta L = \\mathbf{80\\,\\text{N}\\cdot\\text{m}\\cdot\\text{s}}$.', 'Se $\\tau(t)=3t^2$ por $4\\,\\text{s}$, ache $\\Delta L$.', '$[t^3]_0^4 = \\mathbf{64\\,\\text{N}\\cdot\\text{m}\\cdot\\text{s}}$.'),
        ex('$\\tau(t)=6t$ de $0$ a $4\\,\\text{s}$: $\\Delta L = [3t^2]_0^4 = \\mathbf{48\\,\\text{N}\\cdot\\text{m}\\cdot\\text{s}}$.', 'Pulso triangular com pico $120\\,\\text{N}\\cdot\\text{m}$ em $0{,}5\\,\\text{s}$: ache $\\Delta L$.', '$\\frac{1}{2}(120)(0{,}5) = \\mathbf{30\\,\\text{N}\\cdot\\text{m}\\cdot\\text{s}}$.'),
        ex('$\\tau(t)=20-4t$ até zerar em $t=5\\,\\text{s}$: área triangular $= \\frac{20\\times 5}{2} = \\mathbf{50\\,\\text{N}\\cdot\\text{m}\\cdot\\text{s}}$.', 'Um freio atua por tempo menor para o mesmo $L_0$: exige maior ou menor torque?', '<strong>Maior torque.</strong>'),
        ex('A integral do torque variável funciona diretamente mesmo quando $\\alpha(t)$ não é constante.', 'Num gráfico $\\tau\\text{–}t$, o que representa a área acima do eixo?', 'Aumento de momento angular $\\mathbf{+\\Delta L}$.')
      ],
      'm11-t3': [
        ex('Roda $85\\,\\text{kg}, k=0{,}25, R=0{,}4$ sob $350\\,\\text{N}$ ($8\\,\\text{s}$): $\\omega=\\mathbf{210{,}8\\,\\text{rad/s}}$.', 'Força $40\\,\\text{N}$ a $0{,}5\\,\\text{m}$ por $6\\,\\text{s}$: ache $\\Delta L$.', '$40(0{,}5)(6) = \\mathbf{120\\,\\text{N}\\cdot\\text{m}\\cdot\\text{s}}$.'),
        ex('No eixo central, a reação do mancal gera torque zero.', 'Em polia dupla com bloco A, qual inércia efetiva?', '$I_0 + m_A r_{\\text{ext}}^2$.'),
        ex('Força $25\\,\\text{N}$ tangencial em $R=0{,}4\\,\\text{m}$ por $5\\,\\text{s}$: $\\Delta L = 25(0{,}4)(5) = \\mathbf{50\\,\\text{N}\\cdot\\text{m}\\cdot\\text{s}}$.', 'Volante $I=2$ (repouso) puxado por $20\\,\\text{N}$ a $0{,}5\\,\\text{m}$ por $4\\,\\text{s}$: ache $\\omega$.', '$40/2 = \\mathbf{20\\,\\text{rad/s}}$.'),
        ex('Dois torques opostos $+30$ e $-10\\,\\text{N}\\cdot\\text{m}$ por $3\\,\\text{s}$: $\\Delta L = 20(3) = \\mathbf{60\\,\\text{N}\\cdot\\text{m}\\cdot\\text{s}}$.', 'Se o raio do tambor dobra (mesma $F$ e $\\Delta t$), o que ocorre com $\\Delta L$?', '<strong>Dobra!</strong> ($\\Delta L = FR\\Delta t$).'),
        ex('No método de impulso angular em roldanas, forças internas de tração se cancelam se incluir o bloco no sistema.', 'Qual força costuma gerar zero torque ao escolher o pivô como polo?', 'A <strong>reação do mancal</strong>.')
      ],
      'm11-t4': [
        ex('Barra $3\\,\\text{kg}, 0{,}9\\,\\text{m}$ + bola $0{,}5\\,\\text{kg}, 15\\,\\text{m/s}, d=0{,}6, e=0{,}7 \\implies \\omega=\\mathbf{7{,}73\\,\\text{rad/s}}$.', 'Onde fica o centro de percussão de barra uniforme ($L=0{,}9\\,\\text{m}$)?', '$\\frac{2}{3}(0{,}9) = \\mathbf{0{,}60\\,\\text{m}}$.'),
        ex('Para limitar $\\omega=5{,}0\\,\\text{rad/s}$ na SP2, movemos $d$ para $\\mathbf{0{,}34\\,\\text{m}}$.', 'No choque contra barra com pino, por que $p$ não se conserva?', 'Reação impulsiva externa no pino!'),
        ex('Barra uniforme de $1{,}2\\,\\text{m}$: centro de percussão em $d = \\frac{2}{3}(1{,}2) = \\mathbf{0{,}80\\,\\text{m}}$ do pino.', 'Por que jogadores preferem acertar a bola no <em>sweet spot</em> do taco?', 'Reação impulsiva <strong>zero</strong> na mão!'),
        ex('Bola $0{,}2\\,\\text{kg}$ ($20\\,\\text{m/s}$) gruda a $d=0{,}5\\,\\text{m}$ em barra $I_O=0{,}8$: $\\omega = 2/(0{,}8+0{,}05) \\approx \\mathbf{2{,}35\\,\\text{rad/s}}$.', 'Qual grandeza se conserva durante o impacto excêntrico em torno do pino O?', 'O <strong>momento angular $L_O$</strong>.'),
        ex('No centro de percussão ($d = k_O^2/r_{\\text{cm}}$), o impulso horizontal do mancal se anula exatamente.', 'Para um impacto com restituição $e$, onde aplicamos $e$?', 'No ponto exato de <strong>contato</strong> ($v_{\\text{barra}} = \\omega d$).')
      ]
    }
  };
})();
