/* =========================================================================
   CDIN — Módulo M2 • Cinemática: Método Gráfico (s–t, v–t, a–t)
   Fonte: LISTAS.pdf (Método Gráfico + SP1/SP2) & Awano Cap. 2.3 & Aula #3
   ========================================================================= */
(function () {
  'use strict';

  window.M2_QUESTOES = {
    professor: [
      { id: 'm2p1', origem: 'Lista Gráf. Ex. 5 (M2EP1)', enunciado: 'Um avião pousa a $70\\,\\text{m/s}$ com desaceleração de $-10\\,\\text{m/s}^2$ entre $0$ e $5\\,\\text{s}$ e $-4\\,\\text{m/s}^2$ de $5\\,\\text{s}$ até $t\'$ (quando $v = 5\\,\\text{m/s}$). Determine $t\'$ e a distância total.', gab: '$t\' = 8{,}75\\,\\text{s}$; $\\Delta s = 271{,}9\\,\\text{m}$', res: 'De $0$ a $5\\,\\text{s}$: $v(5)=70-50=20\\,\\text{m/s}$ e $\\Delta s_1 = \\frac{70+20}{2}(5)=225\\,\\text{m}$. De $5$ a $t\'$: $5 = 20 - 4(t\'-5) \\implies t\'=8{,}75\\,\\text{s}$ e $\\Delta s_2 = \\frac{20+5}{2}(3{,}75)=46{,}875\\,\\text{m}$. Total: $271{,}9\\,\\text{m}$.' },
      { id: 'm2p2', origem: 'Lista Gráf. Ex. 9 (M2EP2)', enunciado: 'O gráfico $s\\text{–}t$ de um trem tem $s(t) = 0{,}4t^2$ de $0$ a $30\\,\\text{s}$ e $s(t) = 24t - 360$ de $30$ a $40\\,\\text{s}$. Determine $v(t)$, $a(t)$ e o deslocamento nos primeiros $40\\,\\text{s}$.', gab: '$\\Delta s = 600\\,\\text{m}$; $v(30)=24\\,\\text{m/s}$', res: 'Em $0\\text{–}30\\,\\text{s}$: $v=0{,}8t$, $a=0{,}8\\,\\text{m/s}^2$, $s(30)=360\\,\\text{m}$. Em $30\\text{–}40\\,\\text{s}$: $v=24\\,\\text{m/s}$, $a=0$, $s(40)=600\\,\\text{m}$.' },
      { id: 'm2p3', origem: 'Aula #3 • Foguete (M2EP3)', enunciado: 'Um foguete parte do repouso com $a=10\\,\\text{m/s}^2$ ($0$–$10\\,\\text{s}$), $a=6\\,\\text{m/s}^2$ ($10$–$15\\,\\text{s}$) e $a=2\\,\\text{m/s}^2$ ($15$–$20\\,\\text{s}$). Determine $v(20)$.', gab: '$v(20) = 140\\,\\text{m/s}$', res: 'Soma das áreas em $a\\text{–}t$: $10(10) + 6(5) + 2(5) = 100 + 30 + 10 = 140\\,\\text{m/s}$.' },
      { id: 'm2p4', origem: 'Método Gráfico • Inversão (M2EP4)', enunciado: 'No gráfico $v\\text{–}t$, um móvel vai de $+12\\,\\text{m/s}$ em $t=0$ a $-6\\,\\text{m/s}$ em $t=9\\,\\text{s}$ linearmente. Calcule $\\Delta s$ e a distância total.', gab: '$\\Delta s = +27\\,\\text{m}$; $d = 45\\,\\text{m}$', res: 'Cruza zero em $t=6\\,\\text{s}$. Área+: $\\frac{6\\times 12}{2}=+36\\,\\text{m}$. Área−: $\\frac{3\\times(-6)}{2}=-9\\,\\text{m}$. Assim $\\Delta s=27\\,\\text{m}$ e $d=36+9=45\\,\\text{m}$.' },
      { id: 'm2p5', origem: 'Concavidade (M2EP5)', enunciado: 'O que indica uma curva $s\\text{–}t$ crescente com concavidade voltada para cima?', gab: '$v > 0$ e $a > 0$ (acelerado)', res: 'Inclinação positiva ($v>0$) e crescendo ($a = d^2s/dt^2 > 0$).' }
    ],
    aluno: [
      { id: 'm2a1', origem: 'Lista Gráf. • Área (M2EA1)', enunciado: 'Um carro acelera linearmente de $0$ a $20\\,\\text{m/s}$ em $10\\,\\text{s}$. Qual o deslocamento (área do triângulo em $v\\text{–}t$)?', gab: '$100\\,\\text{m}$', res: '$\\Delta s = \\frac{10 \\times 20}{2} = 100\\,\\text{m}$.' },
      { id: 'm2a2', origem: 'Lista Gráf. • Trapézio (M2EA2)', enunciado: 'A velocidade permanece em $18\\,\\text{m/s}$ entre $t=5\\,\\text{s}$ e $t=15\\,\\text{s}$. Qual a distância nesse trecho?', gab: '$180\\,\\text{m}$', res: 'Área do retângulo: $18 \\times (15-5) = 180\\,\\text{m}$.' },
      { id: 'm2a3', origem: 'Inclinação v–t (M2EA3)', enunciado: 'No gráfico $v\\text{–}t$, a reta passa por $(2\\,\\text{s}, 4\\,\\text{m/s})$ e $(6\\,\\text{s}, 20\\,\\text{m/s})$. Qual é $a$?', gab: '$4\\,\\text{m/s}^2$', res: '$a = \\frac{20-4}{6-2} = 4\\,\\text{m/s}^2$.' },
      { id: 'm2a4', origem: 'Inclinação s–t (M2EA4)', enunciado: 'Uma reta horizontal no gráfico $s\\text{–}t$ representa qual tipo de movimento?', gab: 'Repouso ($v = 0$)', res: 'Inclinação nula significa posição constante.' },
      { id: 'm2a5', origem: 'Área a–t (M2EA5)', enunciado: 'Um bloco parte de $v_0 = 5\\,\\text{m/s}$ e sofre $a = 3\\,\\text{m/s}^2$ por $4\\,\\text{s}$. Qual é $v(4)$?', gab: '$17\\,\\text{m/s}$', res: '$v(4) = 5 + \\text{área}(a\\text{–}t) = 5 + 12 = 17\\,\\text{m/s}$.' }
    ],
    situacoesProblema: [
      {
        id: 'm2sp1', tag: 'SP1 • Aviônica (Lista Gráf.)', titulo: 'Frenagem de Aeronave em Dois Estágios', bloom: 'Análise & Síntese',
        texto: 'A aeronave toca a pista a $70\\,\\text{m/s}$ com $a_1 = -10\\,\\text{m/s}^2$ ($0$–$5\\,\\text{s}$) e depois $a_2 = -4\\,\\text{m/s}^2$ até $v = 5\\,\\text{m/s}$. Construa as funções por partes, determine $t\'$ e a pista total, e verifique se atende pistas de $400\\,\\text{m}$ (e calcule $a_2$ para parar em $380\\,\\text{m}$ caso $a_2$ fosse mais suave).',
        parecer: 'No estágio 1: $v(5)=20\\,\\text{m/s}$, $\\Delta s_1=225\\,\\text{m}$. No estágio 2: $t\' = 8{,}75\\,\\text{s}$, $\\Delta s_2 = 46{,}9\\,\\text{m}$, total $\\mathbf{271{,}9\\,\\text{m}}$ (homologado abaixo de $400\\,\\text{m}$!). Se desejarmos consumir exatamente $380\\,\\text{m}$ (aproveitando frenagem suave de conforto), restam $155\\,\\text{m} \\implies a_2 = \\frac{5^2-20^2}{2(155)} = \\mathbf{-1{,}21\\,\\text{m/s}^2}$.'
      },
      {
        id: 'm2sp2', tag: 'SP2 • Ferrovia (Lista Gráf.)', titulo: 'Otimização do Segundo Trecho de um Trem', bloom: 'Modelagem & Projeto',
        texto: 'O trem segue $s(t) = 0{,}4t^2$ ($0$–$30\\,\\text{s}$) e depois MRU $s(t) = 24t - 360$ ($30$–$40\\,\\text{s}$). Substitua o MRU após $t=30\\,\\text{s}$ por aceleração constante $a_2 = 0{,}8\\,\\text{m/s}^2$ e verifique se atinge $600\\,\\text{m}$ antes de $35\\,\\text{s}$.',
        parecer: 'Em $t=30\\,\\text{s}$, $s=360\\,\\text{m}$ e $v=24\\,\\text{m/s}$. Com $a_2=0{,}8\\,\\text{m/s}^2$: $s(t) = 360 + 24(t-30) + 0{,}4(t-30)^2$. Em $t=35\\,\\text{s}$ ($\\Delta t=5\\,\\text{s}$): $s(35) = 360 + 120 + 10 = 490\\,\\text{m}$. Para atingir $600\\,\\text{m}$ em $t=35\\,\\text{s}$, seria preciso $a_2 = 2(600-480)/25 = 9{,}6\\,\\text{m/s}^2$ (inviável para passageiros!) — demonstrando o poder do cálculo na verificação de viabilidade ferroviária.'
      }
    ],
    banco: [
      { id: 'm2b1', nivel: 'basico', q: 'Qual grandeza corresponde à inclinação do gráfico $s\\text{–}t$?', gab: 'Velocidade $v$', res: '$v = ds/dt$.' },
      { id: 'm2b2', nivel: 'basico', q: 'Qual grandeza corresponde à inclinação do gráfico $v\\text{–}t$?', gab: 'Aceleração $a$', res: '$a = dv/dt$.' },
      { id: 'm2b3', nivel: 'basico', q: 'Qual grandeza corresponde à área do gráfico $v\\text{–}t$?', gab: 'Deslocamento $\\Delta s$', res: '$\\Delta s = \\int v\\,dt$.' },
      { id: 'm2b4', nivel: 'basico', q: 'Qual grandeza corresponde à área do gráfico $a\\text{–}t$?', gab: 'Variação de velocidade $\\Delta v$', res: '$\\Delta v = \\int a\\,dt$.' },
      { id: 'm2b5', nivel: 'basico', q: 'Uma reta inclinada para cima em $s\\text{–}t$ indica:', gab: 'MRU progressivo ($v > 0$)', res: 'Inclinação positiva constante.' },
      { id: 'm2b6', nivel: 'basico', q: 'Uma reta inclinada para baixo em $v\\text{–}t$ indica:', gab: 'Aceleração negativa ($a < 0$)', res: 'Inclinação negativa.' },
      { id: 'm2b7', nivel: 'basico', q: 'Calcule a área de um triângulo com base $8\\,\\text{s}$ e altura $10\\,\\text{m/s}$.', gab: '$40\\,\\text{m}$', res: '$\\frac{8\\times 10}{2} = 40\\,\\text{m}$.' },
      { id: 'm2b8', nivel: 'basico', q: 'Em $v\\text{–}t$, quando a curva cruza o eixo do tempo ($v=0$), o que ocorre?', gab: 'Parada instantânea / possível inversão', res: 'Velocidade anula-se naquele instante.' },
      { id: 'm2b9', nivel: 'basico', q: 'Se $s\\text{–}t$ é uma parábola, o gráfico $a\\text{–}t$ é:', gab: 'Uma reta horizontal (cte)', res: 'Segunda derivada de função quadrática é constante.' },
      { id: 'm2b10', nivel: 'basico', q: 'Área abaixo do eixo do tempo em $v\\text{–}t$ entra com qual sinal no deslocamento?', gab: 'Negativo', res: '$v < 0$ reduz a posição $s$.' },
      { id: 'm2b11', nivel: 'basico', q: 'Para calcular a distância total no gráfico $v\\text{–}t$, o que fazemos com as áreas negativas?', gab: 'Somamos em módulo', res: 'Distância percorrida é sempre positiva.' },
      { id: 'm2i1', nivel: 'intermediario', q: 'Um trapézio em $v\\text{–}t$ vai de $v=6\\,\\text{m/s}$ a $v=14\\,\\text{m/s}$ em $5\\,\\text{s}$. Qual é $\\Delta s$?', gab: '$50\\,\\text{m}$', res: '$\\frac{(6+14)\\times 5}{2} = 50\\,\\text{m}$.' },
      { id: 'm2i2', nivel: 'intermediario', q: 'Se $a(t)$ é constante e vale $-2\\,\\text{m/s}^2$ por $6\\,\\text{s}$ com $v_0=10\\,\\text{m/s}$, qual é $v(6)$?', gab: '$-2\\,\\text{m/s}$', res: '$10 + (-2)(6) = -2\\,\\text{m/s}$ (inverteu o sentido!).' },
      { id: 'm2i3', nivel: 'intermediario', q: 'No gráfico $s\\text{–}t$, qual a velocidade média entre $(0, 5)$ e $(10, 45)$?', gab: '$4\\,\\text{m/s}$', res: 'Inclinação da secante: $(45-5)/10 = 4\\,\\text{m/s}$.' },
      { id: 'm2i4', nivel: 'intermediario', q: 'Um móvel tem $a=4\\,\\text{m/s}^2$ ($0$–$5\\,\\text{s}$) e $a=0$ ($5$–$10\\,\\text{s}$), partindo do repouso. Ache $\\Delta s$ total.', gab: '$150\\,\\text{m}$', res: '$v(5)=20\\,\\text{m/s}$; $\\Delta s = 50 + 100 = 150\\,\\text{m}$.' },
      { id: 'm2i5', nivel: 'intermediario', q: 'Se $v(t) = 20 - 4t$, qual a área até o instante de parada?', gab: '$50\\,\\text{m}$', res: 'Para em $t=5\\,\\text{s}$; área $= \\frac{5\\times 20}{2} = 50\\,\\text{m}$.' },
      { id: 'm2i6', nivel: 'intermediario', q: 'Por que a função $v(t)$ deve ser contínua entre dois trechos quando $a(t)$ sofre um salto finito?', gab: 'Porque aceleração finita não muda velocidade instantaneamente', res: '$v = \\int a\\,dt$ é sempre contínua para $a$ limitada.' },
      { id: 'm2d1', nivel: 'desafiador', q: 'De $0$ a $4\\,\\text{s}$, $a(t)$ cresce linearmente de $0$ a $8\\,\\text{m/s}^2$ ($v_0=0, s_0=0$). Ache $v(4)$ e $s(4)$.', gab: '$v(4)=16\\,\\text{m/s}$; $s(4)=21{,}33\\,\\text{m}$', res: '$a=2t \\implies v=t^2 \\implies s=t^3/3$.' },
      { id: 'm2d2', nivel: 'desafiador', q: 'Um AGV acelera de $0$ a $v_{\\max}$ em $4\\,\\text{s}$, cruza em $v_{\\max}$ por $10\\,\\text{s}$ e freia até $0$ em $6\\,\\text{s}$. Se percorreu $300\\,\\text{m}$, ache $v_{\\max}$.', gab: '$20\\,\\text{m/s}$', res: 'Trapézio: $\\frac{20 + 10}{2} v_{\\max} = 300 \\implies 15 v_{\\max} = 300 \\implies v_{\\max}=20\\,\\text{m/s}$.' },
      { id: 'm2d3', nivel: 'desafiador', q: 'Se a curva $v\\text{–}t$ tem forma de senoide $v=10\\sin(\\pi t/4)$ entre $0$ e $4\\,\\text{s}$, qual o deslocamento?', gab: '$25{,}46\\,\\text{m}$', res: '$\\int_0^4 10\\sin(\\pi t/4)\\,dt = \\frac{80}{\\pi} \\approx 25{,}46\\,\\text{m}$.' },
      { id: 'm2d4', nivel: 'desafiador', q: 'Em $s(t)$ por partes, $s=t^2$ até $t=2$ e $s=at+b$ para $t\\ge 2$. Ache $a$ e $b$ para continuidade de $s$ e $v$.', gab: '$a=4$, $b=-4$', res: '$v(2^-)=4 \\implies a=4$; $s(2^-)=4=4(2)+b \\implies b=-4$.' }
    ]
  };
})();
