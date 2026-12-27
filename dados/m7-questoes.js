/* =========================================================================
   CDIN — Módulo M7 • Momento de Inércia de Massa & Raio de Giração
   Fonte: LISTAS.pdf (Momento de Inércia) & Awano Cap. 5.1.1–5.1.2 & Aula #8
   ========================================================================= */
(function () {
  'use strict';

  window.M7_QUESTOES = {
    professor: [
      { id: 'm7p1', origem: 'Lista Inérc. Ex. 1 (M7EP1)', enunciado: 'Quatro partículas ($m_1=1{,}5$, $m_2=1{,}0$, $m_3=3{,}5$, $m_4=2{,}0\\,\\text{kg}$) estão nos vértices de um quadrado de lado $0{,}40\\,\\text{m}$ ($a=0{,}20\\,\\text{m}$). Calcule $I$ em relação a um eixo que passa (a) pelo lado ou (b) pelo centro paralelo aos lados (usando $r=0{,}20\\,\\text{m}$).', gab: '(b) $I = 0{,}32\\,\\text{kg}\\cdot\\text{m}^2$', res: '$I = (1{,}5+1{,}0+3{,}5+2{,}0)(0{,}20)^2 = 8{,}0 \\times 0{,}04 = 0{,}32\\,\\text{kg}\\cdot\\text{m}^2$!' },
      { id: 'm7p2', origem: 'Awano Cap. 5 (M7EP2)', enunciado: 'Determine o momento de inércia de um disco homogêneo de massa $10\\,\\text{kg}$ e raio $0{,}40\\,\\text{m}$ e seu raio de giração $k$.', gab: '$I = 0{,}80\\,\\text{kg}\\cdot\\text{m}^2$; $k = 0{,}283\\,\\text{m}$', res: '$I = \\frac{1}{2}MR^2 = 0{,}5(10)(0{,}16) = 0{,}80$; $k = R/\\sqrt{2} = 0{,}283\\,\\text{m}$.' },
      { id: 'm7p3', origem: 'Integral Barra (M7EP3)', enunciado: 'Demonstre por integração que o momento de inércia de uma barra homogênea de massa $M$ e comprimento $L$ em torno de uma extremidade é $\\frac{1}{3}ML^2$.', gab: '$I = \\frac{1}{3}ML^2$', res: '$I = \\int_0^L x^2 \\frac{M}{L}\\,dx = \\frac{M}{L}\\left[\\frac{x^3}{3}\\right]_0^L = \\frac{1}{3}ML^2$.' },
      { id: 'm7p4', origem: 'Raio de Giração (M7EP4)', enunciado: 'Uma roda de $85\\,\\text{kg}$ tem raio de giração $k_0 = 250\\,\\text{mm}$. Determine seu momento de inércia $I_0$.', gab: '$I_0 = 5{,}31\\,\\text{kg}\\cdot\\text{m}^2$', res: '$I_0 = mk_0^2 = 85(0{,}25)^2 = 5{,}3125\\,\\text{kg}\\cdot\\text{m}^2$.' },
      { id: 'm7p5', origem: 'Aula #8 • Tambor (M7EP5)', enunciado: 'Compare $I$ para três roletes de mesma massa $20\\,\\text{kg}$ e $R=0{,}30\\,\\text{m}$: disco maciço, esfera maciça e anel fino.', gab: 'Esfera $0{,}72$; Disco $0{,}90$; Anel $1{,}80\\,\\text{kg}\\cdot\\text{m}^2$', res: '$MR^2 = 1{,}80$. Fatores: $2/5$, $1/2$, $1$.' }
    ],
    aluno: [
      { id: 'm7a1', origem: 'Partículas (M7EA1)', enunciado: 'Duas esferas de $8\\,\\text{kg}$ cada giram a $0{,}5\\,\\text{m}$ de um eixo central. Ache $I$.', gab: '$4{,}0\\,\\text{kg}\\cdot\\text{m}^2$', res: '$I = 2(8)(0{,}5^2) = 4{,}0\\,\\text{kg}\\cdot\\text{m}^2$.' },
      { id: 'm7a2', origem: 'Barra pelo CM (M7EA2)', enunciado: 'Uma barra uniforme de $6\\,\\text{kg}$ e $2\\,\\text{m}$ gira em torno do seu centro. Calcule $I$.', gab: '$2{,}0\\,\\text{kg}\\cdot\\text{m}^2$', res: '$I = \\frac{1}{12}(6)(2^2) = 2{,}0\\,\\text{kg}\\cdot\\text{m}^2$.' },
      { id: 'm7a3', origem: 'Anel Fino (M7EA3)', enunciado: 'Qual o momento de inércia de um aro de $3\\,\\text{kg}$ e raio $0{,}5\\,\\text{m}$?', gab: '$0{,}75\\,\\text{kg}\\cdot\\text{m}^2$', res: '$I = MR^2 = 3(0{,}25) = 0{,}75\\,\\text{kg}\\cdot\\text{m}^2$.' },
      { id: 'm7a4', origem: 'Esfera Maciça (M7EA4)', enunciado: 'Calcule $I$ de uma esfera maciça de $5\\,\\text{kg}$ e raio $0{,}2\\,\\text{m}$.', gab: '$0{,}08\\,\\text{kg}\\cdot\\text{m}^2$', res: '$I = \\frac{2}{5}(5)(0{,}04) = 0{,}08\\,\\text{kg}\\cdot\\text{m}^2$.' },
      { id: 'm7a5', origem: 'Raio de Giração (M7EA5)', enunciado: 'Se $I = 2\\,\\text{kg}\\cdot\\text{m}^2$ e $m = 8\\,\\text{kg}$, quanto vale o raio de giração $k$?', gab: '$0{,}5\\,\\text{m}$', res: '$k = \\sqrt{I/m} = \\sqrt{2/8} = 0{,}5\\,\\text{m}$.' }
    ],
    situacoesProblema: [
      {
        id: 'm7sp1', tag: 'SP1 • Tambor Transportador (Aula #8)', titulo: 'Geometria Ideal para Reduzir Consumo Energético', bloom: 'Avaliação & Projeto',
        texto: 'Um rolete industrial ($M=20\\,\\text{kg}$, $R=0{,}30\\,\\text{m}$) sofre milhares de partidas/paradas por dia até $\\omega = 20\\,\\text{rad/s}$. Compare a energia cinética $K = \\frac{1}{2}I\\omega^2$ entre um cilindro maciço ($\\frac{1}{2}MR^2$) e um anel fino ($MR^2$).',
        parecer: '<strong>Disco maciço:</strong> $I=0{,}90 \\implies K = 180\\,\\text{J}$ por partida.<br><strong>Anel fino:</strong> $I=1{,}80 \\implies K = 360\\,\\text{J}$ por partida (<strong>dobro do consumo energético e torque!</strong>). Para economia energética em partidas frequentes prefira menor $I$; já para volantes armazenadores de energia prefira maior $I$ (massa na borda!).'
      },
      {
        id: 'm7sp2', tag: 'SP2 • Corrida no Plano Inclinado', titulo: 'Quem Chega Primeiro: Esfera, Disco ou Anel?', bloom: 'Análise & Síntese',
        texto: 'Soltos simultaneamente do repouso em uma rampa sem deslizar, uma esfera maciça ($c=2/5$), um disco ($c=1/2$) e um anel ($c=1$) disputam uma corrida. Demonstre a ordem de chegada independente de $M$ e $R$.',
        parecer: 'A aceleração do CM é $a = \\frac{g\\sin\\theta}{1 + c}$. Logo: 1º <strong>Esfera</strong> ($a = \\frac{5}{7}g\\sin\\theta$), 2º <strong>Disco</strong> ($\\frac{2}{3}g\\sin\\theta$), 3º <strong>Anel</strong> ($\\frac{1}{2}g\\sin\\theta$). Nem a massa nem o raio alteram o resultado!'
      }
    ],
    banco: [
      { id: 'm7b1', nivel: 'basico', q: 'Qual a unidade de momento de inércia $I$ no SI?', gab: '$\\text{kg}\\cdot\\text{m}^2$', res: 'Massa $\\times$ distância ao quadrado.' },
      { id: 'm7b2', nivel: 'basico', q: 'Fórmula de $I$ para uma partícula de massa $m$ à distância $r$ do eixo:', gab: '$I = m r^2$', res: 'Cresce quadraticamente com $r$.' },
      { id: 'm7b3', nivel: 'basico', q: 'Fórmula de $I$ de um disco maciço pelo centro:', gab: '$\\frac{1}{2}MR^2$', res: 'Valor clássico.' },
      { id: 'm7b4', nivel: 'basico', q: 'Fórmula de $I$ de um anel fino pelo centro:', gab: '$MR^2$', res: 'Toda massa a raio $R$.' },
      { id: 'm7b5', nivel: 'basico', q: 'Fórmula de $I$ de uma esfera maciça pelo centro:', gab: '$\\frac{2}{5}MR^2$', res: '0,4 MR².' },
      { id: 'm7b6', nivel: 'basico', q: 'Fórmula de $I$ de uma barra fina pelo centro:', gab: '$\\frac{1}{12}ML^2$', res: 'Perpendicular à barra.' },
      { id: 'm7b7', nivel: 'basico', q: 'Fórmula de $I$ de uma barra fina pela ponta:', gab: '$\\frac{1}{3}ML^2$', res: '4× maior que pelo centro!' },
      { id: 'm7b8', nivel: 'basico', q: 'O que representa o raio de giração $k$?', gab: 'Distância equivalente onde toda massa geraria o mesmo $I$', res: '$I = m k^2$.' },
      { id: 'm7b9', nivel: 'basico', q: 'Dobrar a distância $r$ de uma partícula multiplica $I$ por quanto?', gab: '$4$', res: 'Dependência em $r^2$.' },
      { id: 'm7b10', nivel: 'basico', q: 'O momento de inércia depende da velocidade angular $\\omega$?', gab: 'Não', res: 'É propriedade geométrica e de distribuição de massa.' },
      { id: 'm7b11', nivel: 'basico', q: 'Entre disco e anel de mesma massa e raio, qual é mais difícil de acelerar angularmente?', gab: 'O anel', res: 'Possui maior $I$.' },
      { id: 'm7i1', nivel: 'intermediario', q: 'Cilindro vazado ($R_1=0{,}2$, $R_2=0{,}4\\,\\text{m}$, $M=10\\,\\text{kg}$): ache $I$.', gab: '$1{,}0\\,\\text{kg}\\cdot\\text{m}^2$', res: '$I = \\frac{1}{2}M(R_1^2 + R_2^2) = 5(0{,}04+0{,}16)=1{,}0$.' },
      { id: 'm7i2', nivel: 'intermediario', q: 'Qual o raio de giração de um disco maciço de raio $R$?', gab: '$R/\\sqrt{2} \\approx 0{,}707 R$', res: '$mk^2 = \\frac{1}{2}mR^2$.' },
      { id: 'm7i3', nivel: 'intermediario', q: 'Qual o raio de giração de uma esfera maciça de raio $R$?', gab: '$\\sqrt{2/5}\\,R \\approx 0{,}632 R$', res: '$mk^2 = \\frac{2}{5}mR^2$.' },
      { id: 'm7i4', nivel: 'intermediario', q: 'Uma barra de $3\\,\\text{kg}$ e $0{,}9\\,\\text{m}$ gira pela extremidade. Ache $I$.', gab: '$0{,}81\\,\\text{kg}\\cdot\\text{m}^2$', res: '$I = \\frac{1}{3}(3)(0{,}81) = 0{,}81\\,\\text{kg}\\cdot\\text{m}^2$.' },
      { id: 'm7i5', nivel: 'intermediario', q: 'Três massas de $2\\,\\text{kg}$ nos pontos $x=1, 2, 3\\,\\text{m}$: ache $I$ em torno de $x=0$.', gab: '$28\\,\\text{kg}\\cdot\\text{m}^2$', res: '$2(1^2+2^2+3^2) = 2(14) = 28$.' },
      { id: 'm7i6', nivel: 'intermediario', q: 'Placa retangular ($M=12\\,\\text{kg}$, $1\\,\\text{m}\\times 0{,}5\\,\\text{m}$): ache $I_{\\text{cm}}$ perpendicular à placa.', gab: '$1{,}25\\,\\text{kg}\\cdot\\text{m}^2$', res: '$\\frac{1}{12}(12)(1+0{,}25) = 1{,}25$.' },
      { id: 'm7d1', nivel: 'desafiador', q: 'Uma barra não uniforme tem densidade linear $\\lambda(x)=kx$ ($0\\le x\\le L$). Ache $I$ em $x=0$ em função de $M$ e $L$.', gab: '$\\frac{1}{2}ML^2$', res: '$M=kL^2/2$; $I=\\int_0^L kx^3 dx = kL^4/4 = \\frac{1}{2}ML^2$.' },
      { id: 'm7d2', nivel: 'desafiador', q: 'Qual a razão $I_{\\text{casca}}/I_{\\text{maciça}}$ para esferas de mesma massa e raio?', gab: '$5/3 \\approx 1{,}67$', res: '$(2/3) / (2/5) = 5/3$.' },
      { id: 'm7d3', nivel: 'desafiador', q: 'Um disco de $4\\,\\text{kg}$ e $R=0{,}5\\,\\text{m}$ tem duas massas de $1\\,\\text{kg}$ na borda. Ache $I$ e $k$.', gab: '$I=1{,}0\\,\\text{kg}\\cdot\\text{m}^2$; $k=0{,}408\\,\\text{m}$', res: '$I = 0{,}5 + 2(1)(0{,}25) = 1{,}0$; $k = \\sqrt{1/6} = 0{,}408\\,\\text{m}$.' },
      { id: 'm7d4', nivel: 'desafiador', q: 'No rolamento puro, qual fração da energia total é rotacional para um anel?', gab: '$50\\%$', res: '$K_{\\text{rot}}=K_{\\text{trans}}=\\frac{1}{2}Mv^2$.' }
    ]
  };
})();
