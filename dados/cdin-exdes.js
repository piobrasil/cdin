/* =========================================================================
   CDIN — Baralhos "Exemplo Resolvido / Desafio" (EXDES) para os 48 Slides
   Compatível com CFIS.iniciarExemploDesafio(dados) • M0–M11 (t1–t4)
   ========================================================================= */
(function () {
  'use strict';

  function ex(e, d, r) { return { ex: e, des: d, res: r }; }

  window.CDIN_EXDES = {
    m0: {
      'm0-t1': [
        ex('Carro de $1000\\,\\text{kg}$ acelera a $2\\,\\text{m/s}^2$: $F_R = 1000\\times 2 = \\mathbf{2000\\,\\text{N}}$.', 'Bloco de $8\\,\\text{kg}$ sob resultante de $24\\,\\text{N}$: qual é $a$?', '$a = 24/8 = \\mathbf{3\\,\\text{m/s}^2}$.'),
        ex('Motor aplica $500\\,\\text{N}$ e atrito vale $100\\,\\text{N}$: $F_R = 400\\,\\text{N}$.', 'Tração de $350\\,\\text{N}$ contra atrito de $150\\,\\text{N}$ em $20\\,\\text{kg}$: ache $a$.', '$a = 200/20 = \\mathbf{10\\,\\text{m/s}^2}$.')
      ],
      'm0-t2': [
        ex('$96\\,\\text{km/h} \\div 3{,}6 = \\mathbf{26{,}67\\,\\text{m/s}}$.', 'Converta $108\\,\\text{km/h}$ para o SI.', '$108 \\div 3{,}6 = \\mathbf{30\\,\\text{m/s}}$.'),
        ex('Frenagem de $15\\,\\text{m/s}$ em $50\\,\\text{m}$: $a = -15^2/100 = \\mathbf{-2{,}25\\,\\text{m/s}^2}$.', 'Moto parte do repouso a $2\\,\\text{m/s}^2$ por $10\\,\\text{s}$: qual a distância?', '$\\Delta s = \\frac{1}{2}(2)(100) = \\mathbf{100\\,\\text{m}}$.')
      ],
      'm0-t3': [
        ex('Rampa $30^\\circ$, $m=10\\,\\text{kg}$: $P_x = 10(9{,}81)\\sin 30^\\circ = \\mathbf{49{,}1\\,\\text{N}}$.', 'Calcule $N = mg\\cos 60^\\circ$ para $m=4\\,\\text{kg}$ ($g=10$).', '$N = 40(0{,}5) = \\mathbf{20\\,\\text{N}}$.'),
        ex('Componentes $(3, 4)\\,\\text{N}$: $|\\vec{F}| = \\sqrt{9+16} = \\mathbf{5\\,\\text{N}}$.', 'Ache $|\\vec{F}|$ para $(6, 8)\\,\\text{N}$.', '$|\\vec{F}| = \\mathbf{10\\,\\text{N}}$.')
      ],
      'm0-t4': [
        ex('Apoio horizontal com $m=5\\,\\text{kg}$: $N = P = 5(9{,}81) = \\mathbf{49{,}1\\,\\text{N}}$.', 'Puxado com $50\\,\\text{N}$ contra $f=20\\,\\text{N}$ ($m=10\\,\\text{kg}$): ache $a$.', '$a = 30/10 = \\mathbf{3\\,\\text{m/s}^2}$.'),
        ex('Em equilíbrio estático, $\\sum F_x = 0$ e $\\sum F_y = 0$.', 'Se $v = \\text{cte}$ em MRU e $T=40\\,\\text{N}$, quanto vale $f_{\\text{at}}$?', '$f_{\\text{at}} = \\mathbf{40\\,\\text{N}}$.')
      ]
    },
    m1: {
      'm1-t1': [
        ex('$s(t)=2t^3 \\implies v(t)=6t^2 \\implies a(t)=12t$.', 'Derive $s(t)=5t^2-3t+8$ para achar $v(t)$.', '$v(t) = \\mathbf{10t - 3}$.'),
        ex('Para $s=t^3-4t^2+3t$, $v(6) = 108-48+3 = \\mathbf{63\\,\\text{m/s}}$.', 'Calcule $a(2)$ se $s(t)=2t^3+t^2$.', '$a(t)=12t+2 \\implies a(2)=\\mathbf{26\\,\\text{m/s}^2}$.')
      ],
      'm1-t2': [
        ex('$a=2t$, $v_0=3 \\implies v(t)=t^2+3$.', 'Integre $a=6t^2$ com $v_0=1$ para achar $v(t)$.', '$v(t) = \\mathbf{2t^3 + 1}$.'),
        ex('$\\int_0^3 2t\\,dt = [t^2]_0^3 = \\mathbf{9\\,\\text{m/s}}$.', 'Calcule $\\Delta v = \\int_0^2 6t\\,dt$.', '$[3t^2]_0^2 = \\mathbf{12\\,\\text{m/s}}$.')
      ],
      'm1-t3': [
        ex('$a=4s$, $v_0=0, s_0=0 \\implies \\frac{v^2}{2}=2s^2 \\implies v=2s$.', 'Se $a=2\\,\\text{m/s}^2$ (cte) e $v_0=0$, ache $v$ em $s=9\\,\\text{m}$.', '$v^2 = 2(2)(9) = 36 \\implies v = \\mathbf{6\\,\\text{m/s}}$.'),
        ex('Torricelli é o caso particular de $a\\,ds = v\\,dv$ com $a$ constante.', 'Em $a=-kv$, qual diferencial usar para achar $v(s)$?', '$\\mathbf{a\\,ds = v\\,dv}$ (separa $v$ e $s$).')
      ],
      'm1-t4': [
        ex('$s(t)=t^2-6t$: para em $t=3\\,\\text{s}$ ($s=-9\\,\\text{m}$).', 'Qual o instante de inversão de $s(t)=t^2-8t+10$?', '$v=2t-8=0 \\implies t=\\mathbf{4\\,\\text{s}}$.'),
        ex('Vai $9\\,\\text{m}$ e volta $9\\,\\text{m}$: $\\Delta s=0$, mas $d=18\\,\\text{m}$.', 'Para $s(t)=t^2-4t$ de $0$ a $4\\,\\text{s}$, ache $d_{\\text{total}}$.', 'Vai a $-4$ e volta: $d = 4+4 = \\mathbf{8\\,\\text{m}}$.')
      ]
    },
    m2: {
      'm2-t1': [
        ex('Reta em $v\\text{–}t$ de $(0,4)$ a $(4,20)$: $a = 16/4 = \\mathbf{4\\,\\text{m/s}^2}$.', 'Calcule $a$ entre $(2,10)$ e $(7,35)$.', '$a = 25/5 = \\mathbf{5\\,\\text{m/s}^2}$.'),
        ex('Reta horizontal em $s\\text{–}t$ significa $v=0$.', 'O que significa uma reta horizontal em $v\\text{–}t$?', '<strong>MRU</strong> ($v$ cte, $a=0$).')
      ],
      'm2-t2': [
        ex('Triângulo em $v\\text{–}t$ ($b=10\\,\\text{s}, h=20\\,\\text{m/s}$): $\\Delta s = \\mathbf{100\\,\\text{m}}$.', 'Trapézio com bases $6$ e $14\\,\\text{m/s}$ por $5\\,\\text{s}$: ache $\\Delta s$.', '$\\frac{6+14}{2}\\times 5 = \\mathbf{50\\,\\text{m}}$.'),
        ex('Retângulo em $a\\text{–}t$ ($a=3\\,\\text{m/s}^2, \\Delta t=4\\,\\text{s}$): $\\Delta v = \\mathbf{12\\,\\text{m/s}}$.', 'Se $v_0=5$ e área em $a\\text{–}t$ vale $+15$, ache $v_f$.', '$v_f = \\mathbf{20\\,\\text{m/s}}$.')
      ],
      'm2-t3': [
        ex('Avião: $v(5)=70-10(5)=\\mathbf{20\\,\\text{m/s}}$ inicia o 2º estágio.', 'Se $v(4)=12\\,\\text{m/s}$ e depois $a=3\\,\\text{m/s}^2$, ache $v(6)$.', '$12 + 3(6-4) = \\mathbf{18\\,\\text{m/s}}$.'),
        ex('Aceleração pode dar degrau; $v(t)$ e $s(t)$ nunca saltam!', 'Em $t=30\\,\\text{s}$, se $s=0{,}4t^2$, qual o $s(30)$ inicial do próximo trecho?', '$0{,}4(900) = \\mathbf{360\\,\\text{m}}$.')
      ],
      'm2-t4': [
        ex('Curva $s\\text{–}t$ em $\\cup$ ($a>0$) e descendo ($v<0$): retardado.', 'Curva $s\\text{–}t$ em $\\cap$ ($a<0$) e subindo ($v>0$): acelerado ou retardado?', '<strong>Retardado</strong> (sinais opostos!).'),
        ex('Ponto de inflexão: a concavidade muda e $a=0$.', 'Para $s(t)=-t^3+12t^2$, em que $t$ ocorre inflexão?', '$a=-6t+24=0 \\implies t=\\mathbf{4\\,\\text{s}}$.')
      ]
    },
    m3: {
      'm3-t1': [
        ex('$1{,}7\\,\\text{t}$ a $120\\,\\text{km/h}$: $p = 1700(33{,}33) = \\mathbf{5{,}67\\times 10^4\\,\\text{kg}\\cdot\\text{m/s}}$.', 'Calcule $p$ de um ciclista de $70\\,\\text{kg}$ a $15\\,\\text{m/s}$.', '$p = \\mathbf{1050\\,\\text{kg}\\cdot\\text{m/s}}$.'),
        ex('Massas iguais com $+v$ e $-v$: $p_{\\text{total}} = 0$.', 'Se $m=4\\,\\text{kg}$ vai a $-6\\,\\text{m/s}$, quanto vale $p$?', '$\\mathbf{-24\\,\\text{kg}\\cdot\\text{m/s}}$.')
      ],
      'm3-t2': [
        ex('$420(1{,}8) = 700 v_f \\implies v_f = \\mathbf{1{,}08\\,\\text{m/s}}$.', 'Bloco $2\\,\\text{kg}$ ($+5\\,\\text{m/s}$) gruda em $3\\,\\text{kg}$ parado: ache $v_f$.', '$10/5 = \\mathbf{2\\,\\text{m/s}}$.'),
        ex('Canhão $500\\,\\text{kg}$ atira $5\\,\\text{kg}$ a $200\\,\\text{m/s}$: recuo $= \\mathbf{-2\\,\\text{m/s}}$.', 'Carro $2250\\,\\text{kg}$ ($+10$) e B $1500\\,\\text{kg}$ ($-20$) grudam: ache $v_f$.', '$(22500-30000)/3750 = \\mathbf{-2\\,\\text{m/s}}$.')
      ],
      'm3-t3': [
        ex('$h_0=2\\,\\text{m}, h_1=1{,}28\\,\\text{m} \\implies e = \\sqrt{0{,}64} = \\mathbf{0{,}80}$.', 'Se $h_0=4\\,\\text{m}$ e $e=0{,}5$, ache $h_1$.', '$h_1 = 0{,}25\\times 4 = \\mathbf{1\\,\\text{m}}$.'),
        ex('Choque elástico entre massas iguais troca as velocidades.', 'Em colisão com $e=0$, qual a velocidade relativa após o choque?', '$\\mathbf{0}$ (grudam!).')
      ],
      'm3-t4': [
        ex('Engate $420/280\\,\\text{kg}$ dissipa $280/700 = \\mathbf{40\\%}$ de $K$.', 'Bloco $2\\,\\text{kg}$ bate em $3\\,\\text{kg}$ parado ($e=0$): qual % dissipada?', '$3/5 = \\mathbf{60\\%}$.'),
        ex('Para $e=1$, $\\Delta K = 0$.', 'A energia dissipada vira principalmente o quê?', 'Deformação plástica, calor e som.')
      ]
    },
    m4: {
      'm4-t1': [
        ex('Caixa $12\\,\\text{kg}$ ($4{,}5\\,\\text{m/s}$) parada em $0{,}18\\,\\text{s}$: $J = \\mathbf{-54\\,\\text{N}\\cdot\\text{s}}$, $F_m = \\mathbf{-300\\,\\text{N}}$.', 'Força de $200\\,\\text{N}$ por $0{,}5\\,\\text{s}$: ache $J$.', '$J = \\mathbf{100\\,\\text{N}\\cdot\\text{s}}$.'),
        ex('$J = 24\\,\\text{N}\\cdot\\text{s}$ em $4\\,\\text{kg}$ (repouso): $v_f = \\mathbf{6\\,\\text{m/s}}$.', 'Que impulso acelera $5\\,\\text{kg}$ de $2$ a $10\\,\\text{m/s}$?', '$5(10-2) = \\mathbf{40\\,\\text{N}\\cdot\\text{s}}$.')
      ],
      'm4-t2': [
        ex('Triângulo: pico $600\\,\\text{N}$, base $0{,}2\\,\\text{s} \\implies J = \\mathbf{60\\,\\text{N}\\cdot\\text{s}}$.', 'Triângulo de base $4\\,\\text{s}$ e pico $50\\,\\text{N}$: ache $J$.', '$\\frac{50\\times 4}{2} = \\mathbf{100\\,\\text{N}\\cdot\\text{s}}$.'),
        ex('$F(t)=6t^2+4$ de $0$ a $3\\,\\text{s}$: $J = \\mathbf{66\\,\\text{N}\\cdot\\text{s}}$.', 'Calcule $\\int_0^4 10t\\,dt$.', '$[5t^2]_0^4 = \\mathbf{80\\,\\text{N}\\cdot\\text{s}}$.')
      ],
      'm4-t3': [
        ex('$0{,}5\\,\\text{kg}$ vai de $+20$ a $-15$: $|J|=0{,}5(35)=\\mathbf{17{,}5\\,\\text{N}\\cdot\\text{s}}$.', 'Bola de $0{,}2\\,\\text{kg}$ bate a $+10$ e volta a $-10$: ache $|J|$.', '$0{,}2(20)=\\mathbf{4\\,\\text{N}\\cdot\\text{s}}$.'),
        ex('Rebote dobra o módulo de $J$ em relação a parar.', 'Um jato que para exerce $200\\,\\text{N}$. Se rebater com mesma $v$, quanto exerce?', '$\\mathbf{400\\,\\text{N}}$.')
      ],
      'm4-t4': [
        ex('Dobrar $\\Delta t$ corta $F_m$ pela metade.', 'Para reduzir $F_m$ de $300\\,\\text{N}$ a $150\\,\\text{N}$ ($J=54$), qual $\\Delta t$?', '$54/150 = \\mathbf{0{,}36\\,\\text{s}}$.'),
        ex('Airbag $6\\times$ mais longo derruba a força $6\\times$.', 'O airbag reduz o impulso total $J$?', '<strong>Não!</strong> Só reduz $F_m$ e $F_{\\text{pico}}$.')
      ]
    },
    m5: {
      'm5-t1': [
        ex('$\\theta(t)=3t^2 \\implies \\omega(t)=6t, \\alpha=6$.', 'Se $s = 3\\,\\text{m}$ em $r=2\\,\\text{m}$, ache $\\theta$.', '$\\theta = 3/2 = \\mathbf{1{,}5\\,\\text{rad}}$.'),
        ex('$90^\\circ = \\pi/2 \\approx \\mathbf{1{,}57\\,\\text{rad}}$.', 'Converta $360^\\circ$ e $180^\\circ$ para radianos.', '$2\\pi$ e $\\pi\\,\\text{rad}$.')
      ],
      'm5-t2': [
        ex('$2400\\,\\text{rpm} = 40\\,\\text{Hz} = \\mathbf{251{,}3\\,\\text{rad/s}}$.', 'Converta $600\\,\\text{rpm}$ para Hz.', '$600/60 = \\mathbf{10\\,\\text{Hz}}$.'),
        ex('$f=5\\,\\text{Hz} \\implies T = 1/5 = \\mathbf{0{,}2\\,\\text{s}}$.', 'Qual $T$ de um motor a $3000\\,\\text{rpm}$?', '$f=50\\,\\text{Hz} \\implies T=\\mathbf{0{,}02\\,\\text{s}}$.')
      ],
      'm5-t3': [
        ex('$\\omega=10\\,\\text{rad/s}, r=0{,}4\\,\\text{m} \\implies v = \\mathbf{4\\,\\text{m/s}}$.', 'Disco $r=0{,}15\\,\\text{m}$ com $v_{\\max}=60\\,\\text{m/s}$: ache $\\omega_{\\max}$.', '$60/0{,}15 = \\mathbf{400\\,\\text{rad/s}}$.'),
        ex('Dobrar $r$ com $\\omega$ cte dobra $v$ e $a_t$.', 'Se $\\alpha=4\\,\\text{rad/s}^2$ e $r=0{,}5\\,\\text{m}$, ache $a_t$.', '$a_t = \\mathbf{2\\,\\text{m/s}^2}$.')
      ],
      'm5-t4': [
        ex('$a_t=2, a_c=8 \\implies |a|=\\sqrt{4+64}=\\mathbf{8{,}25\\,\\text{m/s}^2}$.', 'Calcule $a_c$ para $\\omega=10\\,\\text{rad/s}$ e $r=0{,}4\\,\\text{m}$.', '$100(0{,}4) = \\mathbf{40\\,\\text{m/s}^2}$.'),
        ex('Dobrando $\\omega$, $a_c$ quadruplica.', 'Se $a_t=3$ e $a_c=4$, ache $|\\vec{a}|$.', '$\\sqrt{9+16} = \\mathbf{5\\,\\text{m/s}^2}$.')
      ]
    },
    m6: {
      'm6-t1': [
        ex('De $10$ a $50\\,\\text{rad/s}$ em $8\\,\\text{s}$: $\\alpha=5\\,\\text{rad/s}^2$.', 'Parte do repouso com $\\alpha=2\\,\\text{rad/s}^2$ por $6\\,\\text{s}$: ache $\\Delta\\theta$.', '$0{,}5(2)(36) = \\mathbf{36\\,\\text{rad}}$.'),
        ex('$200$ voltas $= 400\\pi\\,\\text{rad}$.', 'Converta $10$ voltas para radianos.', '$20\\pi \\approx \\mathbf{62{,}8\\,\\text{rad}}$.')
      ],
      'm6-t2': [
        ex('$r_1=8\\,\\text{cm}$ ($1800\\,\\text{rpm}$) $\\to r_2=24\\,\\text{cm}$: $N_2=\\mathbf{600\\,\\text{rpm}}$.', 'Coroa $12\\,\\text{cm}$ ($5\\,\\text{rad/s}$) $\\to$ catraca $4\\,\\text{cm}$: ache $\\omega_2$.', '$5(12/4) = \\mathbf{15\\,\\text{rad/s}}$.'),
        ex('Correia aberta mantém sentido; cruzada inverte.', 'Se $\\alpha_1=8, r_1=10, r_2=40\\,\\text{cm}$, ache $\\alpha_2$.', '$8(10/40) = \\mathbf{2\\,\\text{rad/s}^2}$.')
      ],
      'm6-t3': [
        ex('$N_1=18$ ($1200\\,\\text{rpm}$) $\\to N_2=54$: $400\\,\\text{rpm}$ (inv.).', 'Três engrenagens A–B–C: se A gira horário, qual o sentido de C?', '<strong>Horário</strong> (2 inversões!).'),
        ex('Ideal: $\\tau_2 = \\tau_1(N_2/N_1)$.', 'Redução $4:1$ com $\\tau_1=10\\,\\text{N}\\cdot\\text{m}$: ache $\\tau_2$.', '$\\mathbf{40\\,\\text{N}\\cdot\\text{m}}$.')
      ],
      'm6-t4': [
        ex('Reduções $3:1$ e $4:1$: $i_{\\text{total}} = \\mathbf{12:1}$.', 'Motor $1800\\,\\text{rpm}$ em redutor $2:1$ e $5:1$: ache $N_{\\text{out}}$.', '$1800/10 = \\mathbf{180\\,\\text{rpm}}$.'),
        ex('Eixo coaxial impõe $\\omega_1 = \\omega_2$.', 'Polias coaxiais $r_1=10, r_2=30\\,\\text{cm}$, $\\omega=10$: ache $v_2$.', '$10(0{,}3) = \\mathbf{3\\,\\text{m/s}}$.')
      ]
    },
    m7: {
      'm7-t1': [
        ex('Duas esferas $8\\,\\text{kg}$ a $0{,}5\\,\\text{m}$: $I = 2(8)(0{,}25) = \\mathbf{4\\,\\text{kg}\\cdot\\text{m}^2}$.', 'Partícula de $3\\,\\text{kg}$ a $2\\,\\text{m}$ do eixo: ache $I$.', '$3(4) = \\mathbf{12\\,\\text{kg}\\cdot\\text{m}^2}$.'),
        ex('Dobrar $r$ multiplica $I$ por $4$.', 'Triplicar $r$ multiplica $I$ por quanto?', '$3^2 = \\mathbf{9\\times}$.')
      ],
      'm7-t2': [
        ex('Barra $3\\,\\text{kg}, 0{,}9\\,\\text{m}$ pela ponta: $\\frac{1}{3}(3)(0{,}81)=\\mathbf{0{,}81\\,\\text{kg}\\cdot\\text{m}^2}$.', 'Barra $6\\,\\text{kg}, 2\\,\\text{m}$ pelo CM: ache $I$.', '$\\frac{1}{12}(6)(4) = \\mathbf{2\\,\\text{kg}\\cdot\\text{m}^2}$.'),
        ex('Pela ponta é $4\\times$ maior que pelo CM.', 'Calcule $I_{\\text{ponta}}/I_{\\text{cm}}$ para barra fina.', '$(1/3)/(1/12) = \\mathbf{4}$.')
      ],
      'm7-t3': [
        ex('Disco $10\\,\\text{kg}, 0{,}4\\,\\text{m}$: $I = 0{,}5(10)(0{,}16)=\\mathbf{0{,}80\\,\\text{kg}\\cdot\\text{m}^2}$.', 'Anel fino $3\\,\\text{kg}, 0{,}5\\,\\text{m}$: ache $I$.', '$3(0{,}25) = \\mathbf{0{,}75\\,\\text{kg}\\cdot\\text{m}^2}$.'),
        ex('Na rampa vence a esfera ($c=2/5$).', 'Esfera $5\\,\\text{kg}, 0{,}2\\,\\text{m}$: ache $I$.', '$0{,}4(5)(0{,}04) = \\mathbf{0{,}08\\,\\text{kg}\\cdot\\text{m}^2}$.')
      ],
      'm7-t4': [
        ex('Roda $85\\,\\text{kg}, k=0{,}25\\,\\text{m} \\implies I = \\mathbf{5{,}31\\,\\text{kg}\\cdot\\text{m}^2}$.', 'Se $I=2$ e $m=8\\,\\text{kg}$, ache $k$.', '$\\sqrt{2/8} = \\mathbf{0{,}5\\,\\text{m}}$.'),
        ex('Disco: $k = R/\\sqrt{2} \\approx 0{,}707R$.', 'Qual o raio de giração de um anel de raio $R$?', '$k = \\mathbf{R}$.')
      ]
    },
    m8: {
      'm8-t1': [
        ex('Barra CM $\\to$ ponta: $\\frac{1}{12} + \\frac{1}{4} = \\frac{1}{3}ML^2$.', 'Corpo $4\\,\\text{kg}$ ($I_{\\text{cm}}=1{,}33$) a $d=0{,}5\\,\\text{m}$: ache $I$.', '$1{,}33+1 = \\mathbf{2{,}33\\,\\text{kg}\\cdot\\text{m}^2}$.'),
        ex('Se $I=5, M=10, d=0{,}5 \\implies I_{\\text{cm}}=\\mathbf{2{,}5\\,\\text{kg}\\cdot\\text{m}^2}$.', 'Pode usar Steiner entre dois eixos fora do CM?', '<strong>Não!</strong> Passe pelo CM primeiro.')
      ],
      'm8-t2': [
        ex('Placa $8\\,\\text{kg}$ ($1{,}2\\times 0{,}4$): $d=0{,}5$ eleva $I$ de $1{,}067$ a $3{,}067$.', 'Em qual $d$ o momento de inércia é mínimo?', 'Em $\\mathbf{d = 0}$ (no CM).'),
        ex('O crescimento de $I(d)$ é parabólico em $d$.', 'Para dobrar $I_{\\text{cm}}$ de um disco, qual $d$?', '$d = R/\\sqrt{2} \\approx \\mathbf{0{,}707R}$.')
      ],
      'm8-t3': [
        ex('Disco pela borda: $\\frac{3}{2}MR^2$.', 'Esfera ($5\\,\\text{kg}, 0{,}2\\,\\text{m}$) tangente: ache $I$.', '$\\frac{7}{5}(5)(0{,}04) = \\mathbf{0{,}28\\,\\text{kg}\\cdot\\text{m}^2}$.'),
        ex('Anel pela borda: $2MR^2$.', 'Anel $2\\,\\text{kg}, 0{,}5\\,\\text{m}$ pela borda: ache $I$.', '$2(2)(0{,}25) = \\mathbf{1{,}0\\,\\text{kg}\\cdot\\text{m}^2}$.')
      ],
      'm8-t4': [
        ex('Pêndulo (barra $3\\,\\text{kg},1\\,\\text{m}$ + disco $5\\,\\text{kg},0{,}2\\,\\text{m}$): $I = \\mathbf{6{,}10\\,\\text{kg}\\cdot\\text{m}^2}$.', 'Furos em peças são somados ou subtraídos?', '<strong>Subtraídos</strong> (com Steiner!).'),
        ex('Disco cheio $0{,}402$ menos furo excêntrico $0{,}014 = 0{,}388$.', 'Quando um furo não precisa do termo $md^2$?', 'Quando é <strong>concêntrico</strong> ($d=0$).')
      ]
    },
    m9: {
      'm9-t1': [
        ex('$50\\,\\text{N}$ a $0{,}6\\,\\text{m}$ em $30^\\circ$: $\\tau = \\mathbf{15\\,\\text{N}\\cdot\\text{m}}$.', 'Força $80\\,\\text{N}$ perpendicular a $0{,}25\\,\\text{m}$: ache $\\tau$.', '$\\mathbf{20\\,\\text{N}\\cdot\\text{m}}$.'),
        ex('Linha passando pelo pivô gera $\\tau = 0$.', 'Em que ângulo $\\theta$ o torque é máximo?', '$\\mathbf{90^\\circ}$.')
      ],
      'm9-t2': [
        ex('Bloco $4\\,\\text{kg}$ + disco $8\\,\\text{kg}$: $a = 39{,}24/8 = \\mathbf{4{,}91\\,\\text{m/s}^2}$.', 'Volante $I=4$ sob $\\tau=12\\,\\text{N}\\cdot\\text{m}$: ache $\\alpha$.', '$12/4 = \\mathbf{3\\,\\text{rad/s}^2}$.'),
        ex('Em Atwood real, $T_1 > T_2$.', 'Se $\\tau=20$ e $\\alpha=4$, ache $I$.', '$20/4 = \\mathbf{5\\,\\text{kg}\\cdot\\text{m}^2}$.')
      ],
      'm9-t3': [
        ex('Toca-discos $K=0{,}055\\,\\text{J}$ a $78\\,\\text{rpm}$: $I=\\mathbf{1{,}65\\times 10^{-3}\\,\\text{kg}\\cdot\\text{m}^2}$.', 'Calcule $K$ para $I=2$ e $\\omega=10\\,\\text{rad/s}$.', '$0{,}5(2)(100) = \\mathbf{100\\,\\text{J}}$.'),
        ex('Trabalho de $15\\,\\text{N}\\cdot\\text{m}$ em $20\\,\\text{rad}$: $W = \\mathbf{300\\,\\text{J}}$.', 'Qual o trabalho de $10\\,\\text{N}\\cdot\\text{m}$ em $1$ volta?', '$10(2\\pi) \\approx \\mathbf{62{,}8\\,\\text{J}}$.')
      ],
      'm9-t4': [
        ex('$45\\,\\text{N}\\cdot\\text{m}$ a $1800\\,\\text{rpm}$: $P = \\mathbf{8{,}48\\,\\text{kW}}$.', 'Motor $5\\,\\text{kW}$ a $100\\,\\text{rad/s}$: ache $\\tau$.', '$5000/100 = \\mathbf{50\\,\\text{N}\\cdot\\text{m}}$.'),
        ex('$1\\,\\text{cv} \\approx 735{,}5\\,\\text{W}$.', 'Se $\\omega$ cai pela metade em $P$ fixa, o que ocorre com $\\tau$?', '<strong>Dobra!</strong>')
      ]
    },
    m10: {
      'm10-t1': [
        ex('$I=3, \\omega=8 \\implies L = \\mathbf{24\\,\\text{kg}\\cdot\\text{m}^2/\\text{s}}$.', 'Se $I=5$ e $\\omega=6$, ache $L$.', '$\\mathbf{30\\,\\text{kg}\\cdot\\text{m}^2/\\text{s}}$.'),
        ex('$K = L^2 / (2I)$.', 'Para $L=10$ e $I=2$, ache $K$.', '$100/4 = \\mathbf{25\\,\\text{J}}$.')
      ],
      'm10-t2': [
        ex('$m=2, v=5, d_\\perp=3 \\implies L_O = \\mathbf{30\\,\\text{kg}\\cdot\\text{m}^2/\\text{s}}$.', 'Se a linha da velocidade passa por O, quanto vale $L_O$?', '$\\mathbf{0}$ ($d_\\perp=0$).'),
        ex('$\\vec{L}=\\vec{r}\\times m\\vec{v}$ segue a regra da mão direita.', 'Rotação anti-horária no plano da tela: $\\vec{L}$ aponta para onde?', '<strong>Saindo da tela</strong> ($+\\hat{k}$).')
      ],
      'm10-t3': [
        ex('Disco $I_1=2$ ($\\omega=10$) + disco parado $I_2=3 \\implies \\omega_f=\\mathbf{4\\,\\text{rad/s}}$.', 'Patinador ($I=6, \\omega=2$) fecha braços ($I=2$): ache $\\omega_f$.', '$12/2 = \\mathbf{6\\,\\text{rad/s}}$.'),
        ex('Satélite $r_p = r_a/2 \\implies v_p = 2v_a$.', 'Se $I$ dobra com $\\tau_{\\text{ext}}=0$, o que ocorre com $\\omega$?', '<strong>Cai pela metade.</strong>')
      ],
      'm10-t4': [
        ex('No volante da Aula #11, $\\omega$ sobe e $K$ ganha $\\mathbf{+39{,}2\\,\\text{J}}$.', 'De onde vem o aumento de $K$ quando o patinador fecha os braços?', 'Do <strong>trabalho interno</strong> radial.'),
        ex('Na embreagem ($I_1=2, I_2=3$), $K$ cai de $100$ para $40\\,\\text{J}$.', 'Para onde foram os $60\\,\\text{J}$ perdidos?', 'Transformados em <strong>calor</strong> no atrito.')
      ]
    },
    m11: {
      'm11-t1': [
        ex('Torque $12\\,\\text{N}\\cdot\\text{m}$ por $5\\,\\text{s}$ ($I=6$): $\\omega_f = \\mathbf{10\\,\\text{rad/s}}$.', 'Torque $10\\,\\text{N}\\cdot\\text{m}$ por $3\\,\\text{s}$: ache $\\Delta L$.', '$\\mathbf{30\\,\\text{N}\\cdot\\text{m}\\cdot\\text{s}}$.'),
        ex('$\\int_0^5 (t^2+2)\\,dt = \\mathbf{51{,}67\\,\\text{N}\\cdot\\text{m}\\cdot\\text{s}}$.', 'Se $L$ vai de $10$ a $50$ em $4\\,\\text{s}$, ache $\\tau_m$.', '$40/4 = \\mathbf{10\\,\\text{N}\\cdot\\text{m}}$.')
      ],
      'm11-t2': [
        ex('Disco $L_0=90$ sob $M(t)=-1200+200t$: para em $\\mathbf{0{,}0755\\,\\text{s}}$.', 'Disco $I=4, \\omega_0=20$ sob $\\tau=-10$: quando para?', '$80/10 = \\mathbf{8\\,\\text{s}}$.'),
        ex('Triângulo em $\\tau\\text{–}t$: pico $80$, base $2\\,\\text{s} \\implies \\Delta L = \\mathbf{80\\,\\text{N}\\cdot\\text{m}\\cdot\\text{s}}$.', 'Se $\\tau(t)=3t^2$ por $4\\,\\text{s}$, ache $\\Delta L$.', '$[t^3]_0^4 = \\mathbf{64\\,\\text{N}\\cdot\\text{m}\\cdot\\text{s}}$.')
      ],
      'm11-t3': [
        ex('Roda $85\\,\\text{kg}, k=0{,}25, R=0{,}4$ sob $350\\,\\text{N}$ ($8\\,\\text{s}$): $\\omega=\\mathbf{210{,}8\\,\\text{rad/s}}$.', 'Força $40\\,\\text{N}$ a $0{,}5\\,\\text{m}$ por $6\\,\\text{s}$: ache $\\Delta L$.', '$40(0{,}5)(6) = \\mathbf{120\\,\\text{N}\\cdot\\text{m}\\cdot\\text{s}}$.'),
        ex('No eixo central, a reação da mancal gera torque zero.', 'Em polia dupla com bloco A, qual inércia efetiva?', '$I_0 + m_A r_{\\text{ext}}^2$.')
      ],
      'm11-t4': [
        ex('Barra $3\\,\\text{kg}, 0{,}9\\,\\text{m}$ + bola $0{,}5\\,\\text{kg}, 15\\,\\text{m/s}, d=0{,}6, e=0{,}7 \\implies \\omega=\\mathbf{7{,}73\\,\\text{rad/s}}$.', 'Onde fica o centro de percussão de barra uniforme ($L=0{,}9\\,\\text{m}$)?', '$\\frac{2}{3}(0{,}9) = \\mathbf{0{,}60\\,\\text{m}}$.'),
        ex('Para limitar $\\omega=5{,}0\\,\\text{rad/s}$ na SP2, movemos $d$ para $\\mathbf{0{,}34\\,\\text{m}}$.', 'No choque contra barra com pino, por que $p$ não se conserva?', 'Reação impulsiva externa no pino!')
      ]
    }
  };
})();
