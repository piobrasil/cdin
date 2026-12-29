/* =========================================================================
   CDIN — Banco Enxuto de Resgate de Pré-Requisitos (Check-in/Revisão)
   Foco: micro-questões cirúrgicas de cálculo, unidades, sinais e pegadinhas
   clássicas alinhadas a REVISAO_POR_MODULO (estrutura-fisica.js).
   Cobertura completa: M0–M11 (76 micro-questões).
   ========================================================================= */
(function () {
  'use strict';

  window.CDIN_RESGATE_QUESTOES = {
    m0: [
      {
        id: 'm0r1',
        nivel: 'basico',
        tema: 'Conversão km/h → m/s',
        q: 'Qual é o valor de $108\\,\\text{km/h}$ em $\\text{m/s}$?',
        alternativas: ['$25\\,\\text{m/s}$', '$30\\,\\text{m/s}$', '$38{,}9\\,\\text{m/s}$', '$388{,}8\\,\\text{m/s}$'],
        correta: 1,
        gab: '$30\\,\\text{m/s}$',
        res: 'Dividimos por $3{,}6$: $108 \\div 3{,}6 = 30\\,\\text{m/s}$.'
      },
      {
        id: 'm0r2',
        nivel: 'basico',
        tema: 'Conversão m/s → km/h',
        q: 'Um veículo desloca-se a $20\\,\\text{m/s}$. Em $\\text{km/h}$, isso corresponde a:',
        alternativas: ['$5{,}6\\,\\text{km/h}$', '$60\\,\\text{km/h}$', '$72\\,\\text{km/h}$', '$80\\,\\text{km/h}$'],
        correta: 2,
        gab: '$72\\,\\text{km/h}$',
        res: 'Multiplicamos por $3{,}6$: $20 \\times 3{,}6 = 72\\,\\text{km/h}$.'
      },
      {
        id: 'm0r3',
        nivel: 'basico',
        tema: 'Deslocamento vs. distância',
        q: 'Uma partícula vai de $s_i = 5\\,\\text{m}$ até $s_f = -3\\,\\text{m}$ em linha reta. O deslocamento $\\Delta s$ vale:',
        alternativas: ['$-8\\,\\text{m}$', '$+8\\,\\text{m}$', '$-2\\,\\text{m}$', '$+2\\,\\text{m}$'],
        correta: 0,
        gab: '$-8\\,\\text{m}$',
        res: 'O deslocamento carrega sinal: $\\Delta s = s_f - s_i = (-3) - 5 = -8\\,\\text{m}$.'
      },
      {
        id: 'm0r4',
        nivel: 'basico',
        tema: 'Plano inclinado ($P_x$)',
        q: 'Num plano inclinado de ângulo $\\theta$ com a horizontal, a componente do peso paralela à rampa é:',
        alternativas: ['$mg\\cos\\theta$', '$mg\\sin\\theta$', '$mg\\tan\\theta$', '$mg/\\sin\\theta$'],
        correta: 1,
        gab: '$mg\\sin\\theta$',
        res: 'Como $\\theta$ é medido com a horizontal, $P_x = mg\\sin\\theta$ (desce a rampa) e $P_y = mg\\cos\\theta$ (normal).'
      },
      {
        id: 'm0r5',
        nivel: 'basico',
        tema: 'Plano inclinado ($P_y$)',
        q: 'Um bloco está sobre rampa lisa inclinada de $\\theta$ com a horizontal (sem outras forças normais). A normal $N$ vale:',
        alternativas: ['$mg$', '$mg\\sin\\theta$', '$mg\\tan\\theta$', '$mg\\cos\\theta$'],
        correta: 3,
        gab: '$mg\\cos\\theta$',
        res: 'No eixo perpendicular à rampa há equilíbrio: $N = P_y = mg\\cos\\theta$.'
      },
      {
        id: 'm0r6',
        nivel: 'basico',
        tema: '2ª Lei de Newton',
        q: 'Uma força resultante de $60\\,\\text{N}$ atua sobre um corpo de $15\\,\\text{kg}$. Sua aceleração é:',
        alternativas: ['$0{,}25\\,\\text{m/s}^2$', '$4\\,\\text{m/s}^2$', '$45\\,\\text{m/s}^2$', '$900\\,\\text{m/s}^2$'],
        correta: 1,
        gab: '$4\\,\\text{m/s}^2$',
        res: '$a = F_R / m = 60 / 15 = 4\\,\\text{m/s}^2$.'
      },
      {
        id: 'm0r7',
        nivel: 'intermediario',
        tema: 'Distância de frenagem',
        q: 'Com a mesma desaceleração constante, se a velocidade inicial $v_0$ dobrar, a distância de frenagem (sem tempo de reação):',
        alternativas: ['Dobra', 'Triplica', 'Quadruplica', 'Cai pela metade'],
        correta: 2,
        gab: 'Quadruplica',
        res: 'Por Torricelli, $d = \\frac{v_0^2}{2|a|}$: dobrando $v_0$, $(2v_0)^2 = 4v_0^2$.'
      },
      {
        id: 'm0r8',
        nivel: 'basico',
        tema: 'Unidade de força (SI)',
        q: 'Em unidades de base do SI, $1\\,\\text{N}$ (newton) equivale a:',
        alternativas: ['$\\text{kg}\\cdot\\text{m/s}$', '$\\text{kg}\\cdot\\text{m/s}^2$', '$\\text{kg}\\cdot\\text{m}^2/\\text{s}^2$', '$\\text{N}\\cdot\\text{m}$'],
        correta: 1,
        gab: '$\\text{kg}\\cdot\\text{m/s}^2$',
        res: 'Da 2ª Lei $F = ma$: $[F] = \\text{kg}\\cdot\\text{m/s}^2 = \\text{N}$.'
      }
    ],

    m1: [
      {
        id: 'm1r1',
        nivel: 'basico',
        tema: 'Regra da potência (derivada)',
        q: 'Pela regra da potência, qual é a derivada de $f(t) = 4t^3 - 5t + 7$?',
        alternativas: [
          '$f\'(t) = 4t^2 - 5$',
          '$f\'(t) = 12t^2 - 5$',
          '$f\'(t) = 12t^3 - 5t$',
          '$f\'(t) = 12t^2 + 2$'
        ],
        correta: 1,
        gab: '$12t^2 - 5$',
        res: '$\\frac{d}{dt}(ct^n) = cnt^{n-1}$: $(4\\cdot 3)t^2 - 5(1) + 0 = 12t^2 - 5$. A constante $+7$ tem derivada zero.'
      },
      {
        id: 'm1r2',
        nivel: 'basico',
        tema: 'Segunda derivada',
        q: 'Se a posição é $s(t) = 6t^2 - 3t + 2$ (SI), qual é a aceleração $a(t) = \\frac{d^2s}{dt^2}$?',
        alternativas: [
          '$12t - 3\\,\\text{m/s}^2$',
          '$6\\,\\text{m/s}^2$',
          '$12\\,\\text{m/s}^2$',
          '$3t^2\\,\\text{m/s}^2$'
        ],
        correta: 2,
        gab: '$12\\,\\text{m/s}^2$',
        res: 'Primeira derivada: $v(t) = 12t - 3$. Segunda derivada: $a(t) = \\frac{dv}{dt} = 12\\,\\text{m/s}^2$.'
      },
      {
        id: 'm1r3',
        nivel: 'basico',
        tema: 'Regra da potência (integral)',
        q: 'Qual é a integral indefinida $\\int 6t^2\\,dt$?',
        alternativas: [
          '$2t^3 + C$',
          '$12t + C$',
          '$6t^3 + C$',
          '$3t^3 + C$'
        ],
        correta: 0,
        gab: '$2t^3 + C$',
        res: '$\\int 6t^2\\,dt = \\frac{6t^{2+1}}{2+1} + C = 2t^3 + C$. Prova real: $\\frac{d}{dt}(2t^3 + C) = 6t^2$.'
      },
      {
        id: 'm1r4',
        nivel: 'intermediario',
        tema: 'Condição inicial ($v_0$)',
        q: 'Uma partícula tem $a(t) = 2t\\,\\text{m/s}^2$ e parte com $v(0) = 5\\,\\text{m/s}$. Qual é $v(3)$?',
        alternativas: [
          '$6\\,\\text{m/s}$',
          '$9\\,\\text{m/s}$',
          '$11\\,\\text{m/s}$',
          '$14\\,\\text{m/s}$'
        ],
        correta: 3,
        gab: '$14\\,\\text{m/s}$',
        res: '$v(3) = v_0 + \\int_0^3 2t\\,dt = 5 + [t^2]_0^3 = 5 + 9 = 14\\,\\text{m/s}$. Nunca esqueça de somar $v_0$!'
      },
      {
        id: 'm1r5',
        nivel: 'basico',
        tema: 'Extremos de posição',
        q: 'Em qual condição pode ocorrer um instante de posição máxima ou mínima $s_{\\max/\\min}$?',
        alternativas: [
          'Quando $v(t) = 0$',
          'Quando $a(t) = 0$',
          'Quando $s(t) = 0$',
          'Quando $v(t) = a(t)$'
        ],
        correta: 0,
        gab: '$v(t) = 0$',
        res: 'Os extremos de $s(t)$ ocorrem onde sua derivada se anula: $\\frac{ds}{dt} = v(t) = 0$ (tangente horizontal).'
      },
      {
        id: 'm1r6',
        nivel: 'intermediario',
        tema: 'Extremo de velocidade',
        q: 'Com $v(t) = -t^2 + 6t$ (SI), em que instante a velocidade atinge seu valor máximo?',
        alternativas: [
          '$t = 0\\,\\text{s}$',
          '$t = 2\\,\\text{s}$',
          '$t = 3\\,\\text{s}$',
          '$t = 6\\,\\text{s}$'
        ],
        correta: 2,
        gab: '$t = 3\\,\\text{s}$',
        res: 'Velocidade máxima ocorre quando $a(t) = \\frac{dv}{dt} = 0$: $-2t + 6 = 0 \\implies t = 3\\,\\text{s}$.'
      },
      {
        id: 'm1r7',
        nivel: 'basico',
        tema: 'Deslocamento vs. distância',
        q: 'Partindo de $s(0)=0$, um corpo vai até $s(2)=8\\,\\text{m}$ e volta até $s(5)=2\\,\\text{m}$. Quais são $\\Delta s$ e a distância total $d$?',
        alternativas: [
          '$\\Delta s = 2\\,\\text{m}$ e $d = 2\\,\\text{m}$',
          '$\\Delta s = 2\\,\\text{m}$ e $d = 14\\,\\text{m}$',
          '$\\Delta s = 14\\,\\text{m}$ e $d = 2\\,\\text{m}$',
          '$\\Delta s = 8\\,\\text{m}$ e $d = 14\\,\\text{m}$'
        ],
        correta: 1,
        gab: '$\\Delta s = 2\\,\\text{m}$; $d = 14\\,\\text{m}$',
        res: 'Deslocamento: $\\Delta s = s(5) - s(0) = 2\\,\\text{m}$. Distância soma módulos: $d = |8-0| + |2-8| = 8 + 6 = 14\\,\\text{m}$.'
      },
      {
        id: 'm1r8',
        nivel: 'basico',
        tema: 'Pegadinha: parada momentânea',
        q: 'No ponto mais alto de uma trajetória vertical (inversão de sentido), valem:',
        alternativas: [
          '$v = 0$ e $a = 0$',
          '$v \\neq 0$ e $a = 0$',
          '$v = 0$ e $a = -g \\neq 0$',
          '$v \\neq 0$ e $a = -g \\neq 0$'
        ],
        correta: 2,
        gab: '$v = 0$ e $a = -g$',
        res: 'Na inversão, a velocidade instantânea zera ($v=0$), mas a gravidade continua atuando ($a = -g \\neq 0$)!'
      }
    ],

    m2: [
      {
        id: 'm2r1',
        nivel: 'basico',
        tema: 'Área do triângulo',
        q: 'Num gráfico $v\\text{–}t$, a velocidade sobe linearmente de $0$ a $12\\,\\text{m/s}$ em $4\\,\\text{s}$. O deslocamento $\\Delta s$ é:',
        alternativas: ['$12\\,\\text{m}$', '$24\\,\\text{m}$', '$48\\,\\text{m}$', '$3\\,\\text{m}$'],
        correta: 1,
        gab: '$24\\,\\text{m}$',
        res: 'Área do triângulo: $\\Delta s = \\frac{b \\cdot h}{2} = \\frac{4 \\times 12}{2} = 24\\,\\text{m}$.'
      },
      {
        id: 'm2r2',
        nivel: 'basico',
        tema: 'Área do trapézio',
        q: 'Um trapézio sob $v\\text{–}t$ tem bases $v_1 = 4\\,\\text{m/s}$, $v_2 = 10\\,\\text{m/s}$ e intervalo $\\Delta t = 5\\,\\text{s}$. Sua área vale:',
        alternativas: ['$35\\,\\text{m}$', '$70\\,\\text{m}$', '$25\\,\\text{m}$', '$50\\,\\text{m}$'],
        correta: 0,
        gab: '$35\\,\\text{m}$',
        res: 'Área do trapézio: $\\frac{(B+b)\\cdot h}{2} = \\frac{(10+4)\\times 5}{2} = 35\\,\\text{m}$.'
      },
      {
        id: 'm2r3',
        nivel: 'basico',
        tema: 'Sinal da área',
        q: 'Num gráfico $v\\text{–}t$, uma região de área $10\\,\\text{m}$ está <em>abaixo</em> do eixo do tempo. Para o deslocamento $\\Delta s$, ela contribui com:',
        alternativas: ['$+10\\,\\text{m}$', '$0\\,\\text{m}$', '$-10\\,\\text{m}$', 'Depende de $a(t)$'],
        correta: 2,
        gab: '$-10\\,\\text{m}$',
        res: 'Abaixo do eixo ($v<0$) a partícula recua: subtrai no deslocamento ($-10\\,\\text{m}$), mas soma na distância total ($+10\\,\\text{m}$).'
      },
      {
        id: 'm2r4',
        nivel: 'basico',
        tema: 'Concavidade em $s\\text{–}t$',
        q: 'Quando a curva $s(t)$ apresenta concavidade voltada para <em>baixo</em> (como $\\cap$), o sinal da aceleração é:',
        alternativas: ['$a > 0$', '$a = 0$', '$a < 0$', 'Indefinido'],
        correta: 2,
        gab: '$a < 0$',
        res: 'A segunda derivada $a = d^2s/dt^2$ controla a concavidade: para baixo indica $a < 0$.'
      },
      {
        id: 'm2r5',
        nivel: 'basico',
        tema: 'Ponto de inflexão',
        q: 'No ponto de inflexão de um gráfico $s\\text{–}t$ (onde a concavidade muda de sinal), temos:',
        alternativas: ['$s = 0$', '$v = 0$', '$a = 0$', '$v$ é mínimo nulo'],
        correta: 2,
        gab: '$a = 0$',
        res: 'A troca de concavidade em $s\\text{–}t$ ocorre onde $a(t) = d^2s/dt^2 = 0$ (extremo de velocidade).'
      },
      {
        id: 'm2r6',
        nivel: 'intermediario',
        tema: 'Continuidade entre trechos',
        q: 'Se em $t=3\\,\\text{s}$ um trecho acaba com $v = 12\\,\\text{m/s}$, qual deve ser $v_0$ do trecho seguinte (movimento contínuo)?',
        alternativas: ['$0\\,\\text{m/s}$', '$12\\,\\text{m/s}$', '$-12\\,\\text{m/s}$', 'A inclinação do trecho 1'],
        correta: 1,
        gab: '$12\\,\\text{m/s}$',
        res: 'Em movimentos por partes, o valor final de um trecho é sempre a condição inicial do próximo.'
      }
    ],

    m3: [
      {
        id: 'm3r1',
        nivel: 'basico',
        tema: 'Convenção de sinais',
        q: 'Fixando direita ($+$), um corpo de $2\\,\\text{kg}$ movendo-se a $4\\,\\text{m/s}$ para a <em>esquerda</em> tem momento linear:',
        alternativas: ['$+8\\,\\text{kg}\\cdot\\text{m/s}$', '$-8\\,\\text{kg}\\cdot\\text{m/s}$', '$+2\\,\\text{kg}\\cdot\\text{m/s}$', '$-2\\,\\text{kg}\\cdot\\text{m/s}$'],
        correta: 1,
        gab: '$-8\\,\\text{kg}\\cdot\\text{m/s}$',
        res: '$p = mv = 2\\cdot(-4) = -8\\,\\text{kg}\\cdot\\text{m/s}$. O sinal é obrigatório em colisões 1D!'
      },
      {
        id: 'm3r2',
        nivel: 'basico',
        tema: 'Energia cinética na colisão',
        q: 'Em qual tipo de colisão a energia cinética total $K$ do sistema se conserva?',
        alternativas: ['Em qualquer colisão', 'Somente se $e = 0$', 'Somente se $e = 1$ (elástica)', 'Somente se $m_A = m_B$'],
        correta: 2,
        gab: 'Somente se $e = 1$',
        res: 'O momento linear se conserva sem forças externas; já $K = \\frac{1}{2}mv^2$ só se conserva em colisões elásticas ($e=1$).'
      },
      {
        id: 'm3r3',
        nivel: 'basico',
        tema: 'Troca de velocidades ($e=1$)',
        q: 'Duas esferas de <em>mesma massa</em> sofrem colisão frontal elástica ($e=1$). Se $v_{A1}=+5\\,\\text{m/s}$ e $v_{B1}=-2\\,\\text{m/s}$, após o choque:',
        alternativas: [
          '$v_{A2}=+5,\\; v_{B2}=-2$',
          '$v_{A2}=-2,\\; v_{B2}=+5$',
          '$v_{A2}=v_{B2}=+1{,}5$',
          '$v_{A2}=0,\\; v_{B2}=+3$'
        ],
        correta: 1,
        gab: '$v_{A2}=-2,\\; v_{B2}=+5$',
        res: 'Para $e=1$ e $m_A=m_B$, os corpos simplesmente trocam suas velocidades!'
      },
      {
        id: 'm3r4',
        nivel: 'basico',
        tema: 'Coeficiente de restituição',
        q: 'Quando dois corpos ficam grudados após o impacto (colisão perfeitamente inelástica), vale:',
        alternativas: ['$e = 1$', '$0 < e < 1$', '$e = 0$', '$e = -1$'],
        correta: 2,
        gab: '$e = 0$',
        res: 'Se ficam juntos, $v_{B2} = v_{A2}$, logo $e = \\frac{v_{B2}-v_{A2}}{v_{A1}-v_{B1}} = 0$.'
      },
      {
        id: 'm3r5',
        nivel: 'basico',
        tema: 'Unidade de momento linear',
        q: 'No Sistema Internacional (SI), a unidade de momento linear $p = mv$ é:',
        alternativas: ['$\\text{kg}\\cdot\\text{m/s}^2$', '$\\text{kg}\\cdot\\text{m/s}$', '$\\text{J}$', '$\\text{W}$'],
        correta: 1,
        gab: '$\\text{kg}\\cdot\\text{m/s}$',
        res: '$[p] = [m][v] = \\text{kg}\\cdot\\text{m/s}$ (equivalente a $\\text{N}\\cdot\\text{s}$).'
      },
      {
        id: 'm3r6',
        nivel: 'intermediario',
        tema: 'Cálculo de $K$',
        q: 'Se a velocidade de uma partícula triplica (mantendo a massa $m$), sua energia cinética $K$:',
        alternativas: ['Triplica', 'Aumenta $6\\times$', 'Aumenta $9\\times$', 'Permanece igual'],
        correta: 2,
        gab: 'Aumenta $9\\times$',
        res: '$K = \\frac{1}{2}mv^2$: $(3v)^2 = 9v^2$, portanto $K$ fica $9$ vezes maior.'
      }
    ],

    m4: [
      {
        id: 'm4r1',
        nivel: 'basico',
        tema: 'Rebote e sinal',
        q: 'Uma bola de massa $m$ atinge a parede a $+v$ e retorna a $-v$. A variação do momento linear $\\Delta p$ é:',
        alternativas: ['$0$', '$-mv$', '$-2mv$', '$+2mv$'],
        correta: 2,
        gab: '$-2mv$',
        res: '$\\Delta p = m(-v) - m(+v) = -2mv$. O rebote dobra o módulo do impulso!'
      },
      {
        id: 'm4r2',
        nivel: 'basico',
        tema: 'Conversão ms → s',
        q: 'Um impacto dura $\\Delta t = 25\\,\\text{ms}$. Em segundos (SI), isso vale:',
        alternativas: ['$2{,}5\\,\\text{s}$', '$0{,}25\\,\\text{s}$', '$0{,}025\\,\\text{s}$', '$0{,}0025\\,\\text{s}$'],
        correta: 2,
        gab: '$0{,}025\\,\\text{s}$',
        res: 'Dividimos por $1000$: $25\\,\\text{ms} = 25 \\times 10^{-3}\\,\\text{s} = 0{,}025\\,\\text{s}$.'
      },
      {
        id: 'm4r3',
        nivel: 'basico',
        tema: 'Pulso triangular',
        q: 'Num pulso de força triangular ($F\\text{–}t$) de duração $\\Delta t$, a força de pico $F_{\\max}$ relaciona-se com $F_{\\text{méd}}$ por:',
        alternativas: ['$F_{\\max} = F_{\\text{méd}}$', '$F_{\\max} = 2F_{\\text{méd}}$', '$F_{\\max} = \\frac{1}{2}F_{\\text{méd}}$', '$F_{\\max} = 4F_{\\text{méd}}$'],
        correta: 1,
        gab: '$F_{\\max} = 2F_{\\text{méd}}$',
        res: '$J = \\frac{1}{2}F_{\\max}\\Delta t = F_{\\text{méd}}\\Delta t \\implies F_{\\max} = 2F_{\\text{méd}}$.'
      },
      {
        id: 'm4r4',
        nivel: 'basico',
        tema: 'Segurança / amortecimento',
        q: 'Para um mesmo $\\Delta p$, dobrar o tempo de contato $\\Delta t$ (ex.: airbag ou zona de deformação) faz a força média $F_{\\text{méd}}$:',
        alternativas: ['Dobrar', 'Cair pela metade', 'Quadruplicar', 'Não mudar'],
        correta: 1,
        gab: 'Cair pela metade',
        res: '$F_{\\text{méd}} = \\Delta p / \\Delta t$: é inversamente proporcional ao tempo de impacto.'
      },
      {
        id: 'm4r5',
        nivel: 'basico',
        tema: 'Unidade de impulso',
        q: 'No SI, a unidade do impulso linear $J = \\int F\\,dt$ é $\\text{N}\\cdot\\text{s}$, equivalente a:',
        alternativas: ['$\\text{kg}\\cdot\\text{m/s}$', '$\\text{kg}\\cdot\\text{m/s}^2$', '$\\text{J}\\cdot\\text{s}$', '$\\text{N/s}$'],
        correta: 0,
        gab: '$\\text{kg}\\cdot\\text{m/s}$',
        res: '$\\text{N}\\cdot\\text{s} = (\\text{kg}\\cdot\\text{m/s}^2)\\cdot\\text{s} = \\text{kg}\\cdot\\text{m/s}$ (mesma unidade de $\\Delta p$).'
      },
      {
        id: 'm4r6',
        nivel: 'intermediario',
        tema: 'Queda vertical (força líquida)',
        q: 'Num impacto vertical contra o solo, só desprezamos o peso $P\\Delta t$ no teorema do impulso quando:',
        alternativas: ['$F_{\\text{imp}} \\ll P$', '$F_{\\text{imp}} \\gg P$', '$\\Delta t$ é muito grande', 'O corpo não quica'],
        correta: 1,
        gab: '$F_{\\text{imp}} \\gg P$',
        res: 'A equação exata é $J_{\\text{solo}} - P\\Delta t = \\Delta p$; desprezamos o peso apenas se a força impulsiva for muito maior que $P$.'
      }
    ],

    m5: [
      {
        id: 'm5r1',
        nivel: 'basico',
        tema: 'Conversão rpm → rad/s',
        q: 'Um rotor gira a $N = 60\\,\\text{rpm}$. Sua velocidade angular $\\omega$ em $\\text{rad/s}$ é:',
        alternativas: ['$1\\,\\text{rad/s}$', '$2\\pi\\,\\text{rad/s}$', '$60\\,\\text{rad/s}$', '$30\\pi\\,\\text{rad/s}$'],
        correta: 1,
        gab: '$2\\pi\\,\\text{rad/s}$',
        res: '$\\omega = \\frac{2\\pi N}{60} = \\frac{2\\pi \\cdot 60}{60} = 2\\pi\\,\\text{rad/s}$.'
      },
      {
        id: 'm5r2',
        nivel: 'basico',
        tema: 'Voltas em radianos',
        q: 'Quantos radianos correspondem a $3$ voltas completas?',
        alternativas: ['$3\\pi\\,\\text{rad}$', '$6\\pi\\,\\text{rad}$', '$1{,}5\\pi\\,\\text{rad}$', '$1080\\,\\text{rad}$'],
        correta: 1,
        gab: '$6\\pi\\,\\text{rad}$',
        res: 'Cada volta equivale a $2\\pi\\,\\text{rad}$: $3 \\times 2\\pi = 6\\pi\\,\\text{rad}$.'
      },
      {
        id: 'm5r3',
        nivel: 'basico',
        tema: 'Erro comum em $v = \\omega r$',
        q: 'Para aplicar corretamente $v = \\omega r$ e $a_c = \\omega^2 r$ no SI, $\\omega$ e $r$ devem estar em:',
        alternativas: ['rpm e cm', 'graus/s e m', 'rad/s e m', 'Hz e mm'],
        correta: 2,
        gab: 'rad/s e m',
        res: 'Nunca use rpm ou graus diretamente! Converta sempre para $\\text{rad/s}$ e metros.'
      },
      {
        id: 'm5r4',
        nivel: 'basico',
        tema: 'Direção de $\\vec{a}_c$',
        q: 'Num movimento circular, a aceleração centrípeta $\\vec{a}_c$ aponta sempre:',
        alternativas: ['Tangente à trajetória', 'Para fora da curva', 'Para o centro da trajetória', 'Oposta ao deslocamento'],
        correta: 2,
        gab: 'Para o centro da trajetória',
        res: '$\\vec{a}_c$ varia a direção de $\\vec{v}$ e aponta sempre radialmente para o centro.'
      },
      {
        id: 'm5r5',
        nivel: 'basico',
        tema: 'MCU: $a_t$ e $a_c$',
        q: 'No Movimento Circular Uniforme (MCU, $\\omega = \\text{cte}$), temos:',
        alternativas: ['$a_t = 0$ e $a_c = 0$', '$a_t \\neq 0$ e $a_c = 0$', '$a_t = 0$ e $a_c \\neq 0$', '$a_t \\neq 0$ e $a_c \\neq 0$'],
        correta: 2,
        gab: '$a_t = 0$ e $a_c \\neq 0$',
        res: 'O módulo de $v$ é constante ($a_t = 0$), mas sua direção muda continuamente ($a_c = \\omega^2 r \\neq 0$).'
      },
      {
        id: 'm5r6',
        nivel: 'intermediario',
        tema: 'Módulo da aceleração total',
        q: 'Se em certo instante $a_t = 3\\,\\text{m/s}^2$ e $a_c = 4\\,\\text{m/s}^2$, o módulo da aceleração resultante é:',
        alternativas: ['$7\\,\\text{m/s}^2$', '$5\\,\\text{m/s}^2$', '$1\\,\\text{m/s}^2$', '$12\\,\\text{m/s}^2$'],
        correta: 1,
        gab: '$5\\,\\text{m/s}^2$',
        res: 'Como $\\vec{a}_t \\perp \\vec{a}_c$: $a = \\sqrt{3^2 + 4^2} = \\sqrt{25} = 5\\,\\text{m/s}^2$.'
      }
    ],

    m6: [
      {
        id: 'm6r1',
        nivel: 'basico',
        tema: 'Sentido em engrenagens',
        q: 'Duas engrenagens externas engrenadas diretamente giram:',
        alternativas: ['No mesmo sentido', 'Em sentidos opostos', 'Com mesma velocidade angular', 'Só uma se move'],
        correta: 1,
        gab: 'Em sentidos opostos',
        res: 'Engrenagens externas (e correia cruzada) invertem o sentido de giro; correia aberta mantém.'
      },
      {
        id: 'm6r2',
        nivel: 'basico',
        tema: 'Eixo coaxial',
        q: 'Duas polias de raios diferentes fixas no <em>mesmo eixo</em> rígido compartilham:',
        alternativas: ['Mesma velocidade linear $v$', 'Mesma velocidade angular $\\omega$', 'Nenhuma grandeza', 'Mesma aceleração centrípeta'],
        correta: 1,
        gab: 'Mesma velocidade angular $\\omega$',
        res: 'No mesmo eixo, $\\omega_1 = \\omega_2$ e $\\alpha_1 = \\alpha_2$; já $v_i = \\omega r_i$ varia com o raio.'
      },
      {
        id: 'm6r3',
        nivel: 'basico',
        tema: 'Correia aberta',
        q: 'Duas polias ligadas por correia aberta (sem deslizamento) têm:',
        alternativas: ['Mesma $\\omega$ e sentidos opostos', 'Mesma $v$ periférica e mesmo sentido', 'Mesma $\\omega$ e mesmo sentido', 'Mesma $v$ e sentidos opostos'],
        correta: 1,
        gab: 'Mesma $v$ e mesmo sentido',
        res: 'Correia sem deslizar impõe $v_1 = v_2$ ($\\omega_1 r_1 = \\omega_2 r_2$); se aberta, mantém o sentido.'
      },
      {
        id: 'm6r4',
        nivel: 'basico',
        tema: 'Engrenagem ociosa',
        q: 'Inserir uma engrenagem intermediária (ociosa) entre entrada e saída:',
        alternativas: ['Dobra a razão de velocidades', 'Zera o torque', 'Inverte o sentido final sem alterar a razão', 'Divide a velocidade por 2'],
        correta: 2,
        gab: 'Inverte o sentido sem mudar a razão',
        res: 'O número de dentes da engrenagem ociosa se cancela na razão $i = \\omega_1/\\omega_3 = Z_3/Z_1$.'
      },
      {
        id: 'm6r5',
        nivel: 'intermediario',
        tema: 'Trem composto',
        q: 'Num redutor de dois estágios com razões $i_1 = 3$ e $i_2 = 4$, a razão total $i_{\\text{total}}$ é:',
        alternativas: ['$7$', '$12$', '$1{,}33$', '$3{,}5$'],
        correta: 1,
        gab: '$12$',
        res: 'Em trens compostos multiplicamos as razões: $i_{\\text{total}} = i_1 \\cdot i_2 = 3 \\times 4 = 12$.'
      },
      {
        id: 'm6r6',
        nivel: 'basico',
        tema: 'Número de voltas',
        q: 'Se um disco sofre deslocamento angular $\\Delta\\theta = 10\\pi\\,\\text{rad}$, quantas voltas completas ele deu?',
        alternativas: ['$10$ voltas', '$5$ voltas', '$20$ voltas', '$31{,}4$ voltas'],
        correta: 1,
        gab: '$5$ voltas',
        res: '$n = \\Delta\\theta / (2\\pi) = 10\\pi / (2\\pi) = 5$ voltas.'
      }
    ],

    m7: [
      {
        id: 'm7r1',
        nivel: 'basico',
        tema: 'Dependência do eixo',
        q: 'O momento de inércia $I$ de um corpo rígido:',
        alternativas: ['É fixo como a massa $m$', 'Depende da posição e direção do eixo', 'Não depende da distribuição de massa', 'Só depende do volume'],
        correta: 1,
        gab: 'Depende do eixo de rotação',
        res: 'Como $I = \\int r^2\\,dm$, mudar o eixo muda as distâncias $r$ e, portanto, o valor de $I$.'
      },
      {
        id: 'm7r2',
        nivel: 'basico',
        tema: 'Ranking de inércia',
        q: 'Para corpos de <em>mesma massa $m$ e raio $R$</em> girando pelo CM, qual tem o <strong>menor</strong> momento de inércia?',
        alternativas: ['Anel fino', 'Disco maciço', 'Casca esférica', 'Esfera maciça'],
        correta: 3,
        gab: 'Esfera maciça',
        res: 'Esfera maciça ($0{,}4mR^2$) < disco ($0{,}5$) < casca esférica ($0{,}67$) < anel ($1{,}0$).'
      },
      {
        id: 'm7r3',
        nivel: 'basico',
        tema: 'Unidade no SI',
        q: 'A unidade do momento de inércia $I$ no Sistema Internacional é:',
        alternativas: ['$\\text{kg}\\cdot\\text{m}$', '$\\text{kg}\\cdot\\text{m}^2$', '$\\text{kg}\\cdot\\text{m}^2/\\text{s}$', '$\\text{N}\\cdot\\text{m}$'],
        correta: 1,
        gab: '$\\text{kg}\\cdot\\text{m}^2$',
        res: 'De $I = \\sum m_i r_i^2$: $[I] = \\text{kg}\\cdot\\text{m}^2$.'
      },
      {
        id: 'm7r4',
        nivel: 'basico',
        tema: 'Raio de giração',
        q: 'O raio de giração $k$ de um corpo com massa $m$ e inércia $I$ é definido por:',
        alternativas: ['$k = I/m$', '$k = \\sqrt{I/m}$', '$k = \\sqrt{m/I}$', '$k = I\\cdot m$'],
        correta: 1,
        gab: '$k = \\sqrt{I/m}$',
        res: 'Por definição $I = mk^2$, logo $k = \\sqrt{I/m}$ (unidade: metro).'
      },
      {
        id: 'm7r5',
        nivel: 'basico',
        tema: 'Partícula pontual',
        q: 'Uma massa de $2\\,\\text{kg}$ gira a $r = 3\\,\\text{m}$ de um eixo. Seu momento de inércia vale:',
        alternativas: ['$6\\,\\text{kg}\\cdot\\text{m}^2$', '$12\\,\\text{kg}\\cdot\\text{m}^2$', '$18\\,\\text{kg}\\cdot\\text{m}^2$', '$36\\,\\text{kg}\\cdot\\text{m}^2$'],
        correta: 2,
        gab: '$18\\,\\text{kg}\\cdot\\text{m}^2$',
        res: '$I = mr^2 = 2 \\times 3^2 = 18\\,\\text{kg}\\cdot\\text{m}^2$. Não esqueça de elevar $r$ ao quadrado!'
      },
      {
        id: 'm7r6',
        nivel: 'intermediario',
        tema: 'Disco maciço vs. anel',
        q: 'Comparando um anel e um disco maciço de mesmos $m$ e $R$ pelo CM, qual é a relação?',
        alternativas: ['$I_{\\text{disco}} = I_{\\text{anel}}$', '$I_{\\text{disco}} = \\frac{1}{2}I_{\\text{anel}}$', '$I_{\\text{disco}} = 2I_{\\text{anel}}$', '$I_{\\text{disco}} = \\frac{2}{5}I_{\\text{anel}}$'],
        correta: 1,
        gab: '$I_{\\text{disco}} = \\frac{1}{2}I_{\\text{anel}}$',
        res: 'Disco maciço tem $I = \\frac{1}{2}mR^2$ e o anel tem $I = mR^2$.'
      }
    ],

    m8: [
      {
        id: 'm8r1',
        nivel: 'basico',
        tema: 'Condição de Steiner',
        q: 'O Teorema de Steiner ($I_O = I_{\\text{cm}} + Md^2$) exige obrigatoriamente que:',
        alternativas: [
          'Os dois eixos sejam perpendiculares',
          'Um dos eixos paralelos passe pelo centro de massa (CM)',
          'O corpo seja esférico',
          'O eixo passe fora do corpo'
        ],
        correta: 1,
        gab: 'Um eixo deve passar pelo CM',
        res: 'Steiner vale somente entre um eixo pelo CM e outro eixo paralelo a ele à distância $d$.'
      },
      {
        id: 'm8r2',
        nivel: 'basico',
        tema: 'Mínimo absoluto de $I$',
        q: 'Entre todos os eixos paralelos possíveis para um corpo rígido, o momento de inércia é <strong>mínimo</strong> quando o eixo:',
        alternativas: ['Tangencia a borda', 'Passa pelo CM', 'Fica a $d=R$', 'Passa pelo vértice'],
        correta: 1,
        gab: 'Passa pelo CM',
        res: 'Como $Md^2 \\ge 0$, o menor valor possível ocorre em $d = 0$, ou seja, $I_{\\text{cm}}$.'
      },
      {
        id: 'm8r3',
        nivel: 'basico',
        tema: 'Cálculo com Steiner',
        q: 'Um corpo de $M = 4\\,\\text{kg}$ tem $I_{\\text{cm}} = 2\\,\\text{kg}\\cdot\\text{m}^2$. Para um eixo paralelo a $d = 0{,}5\\,\\text{m}$ do CM, $I_O$ é:',
        alternativas: ['$3\\,\\text{kg}\\cdot\\text{m}^2$', '$4\\,\\text{kg}\\cdot\\text{m}^2$', '$6\\,\\text{kg}\\cdot\\text{m}^2$', '$2{,}5\\,\\text{kg}\\cdot\\text{m}^2$'],
        correta: 0,
        gab: '$3\\,\\text{kg}\\cdot\\text{m}^2$',
        res: '$I_O = I_{\\text{cm}} + Md^2 = 2 + 4(0{,}5)^2 = 2 + 1 = 3\\,\\text{kg}\\cdot\\text{m}^2$.'
      },
      {
        id: 'm8r4',
        nivel: 'basico',
        tema: 'Peça com furo',
        q: 'Para calcular $I_O$ de uma chapa com furo circular, fazemos $I_{\\text{cheio},O} - I_{\\text{furo},O}$ com ambos referidos:',
        alternativas: ['Aos seus próprios CMs', 'Ao mesmo eixo $O$', 'À borda externa', 'À massa total da chapa furada'],
        correta: 1,
        gab: 'Ao mesmo eixo $O$',
        res: 'Só podemos somar ou subtrair momentos de inércia quando todos estão transladados para o mesmo eixo $O$.'
      },
      {
        id: 'm8r5',
        nivel: 'intermediario',
        tema: 'Translação entre eixos $A \\to B$',
        q: 'Conhecendo $I_A$ (fora do CM), como obter $I_B$ para outro eixo paralelo (sem saber $I_{\\text{cm}}$)?',
        alternativas: [
          '$I_B = I_A + Md_{AB}^2$',
          '$I_B = I_A - Md_A^2 + Md_B^2$',
          '$I_B = I_A - Md_{AB}^2$',
          '$I_B = I_A$'
        ],
        correta: 1,
        gab: '$I_B = I_A - Md_A^2 + Md_B^2$',
        res: 'Nunca aplique Steiner direto de $A$ para $B$! Passe sempre pelo CM: $I_{\\text{cm}} = I_A - Md_A^2$, depois some $Md_B^2$.'
      },
      {
        id: 'm8r6',
        nivel: 'intermediario',
        tema: 'Linearização $I \\times d^2$',
        q: 'No gráfico linearizado de $I_O$ em função de $d^2$, a inclinação e o intercepto representam:',
        alternativas: [
          'Inclinação $= I_{\\text{cm}}$, intercepto $= M$',
          'Inclinação $= M$, intercepto $= I_{\\text{cm}}$',
          'Inclinação $= 2M$, intercepto $= 0$',
          'Inclinação $= M^2$, intercepto $= I_{\\text{cm}}$'
        ],
        correta: 1,
        gab: 'Inclinação $= M$; intercepto $= I_{\\text{cm}}$',
        res: 'Comparando $I_O = I_{\\text{cm}} + M\\,d^2$ com $y = b + ax$: $a = M$ e $b = I_{\\text{cm}}$.'
      }
    ],

    m9: [
      {
        id: 'm9r1',
        nivel: 'basico',
        tema: 'Braço de alavanca',
        q: 'Uma força de $20\\,\\text{N}$ atua perpendicularmente a uma barra a $0{,}5\\,\\text{m}$ do pino. O torque vale:',
        alternativas: ['$40\\,\\text{N}\\cdot\\text{m}$', '$10\\,\\text{N}\\cdot\\text{m}$', '$20{,}5\\,\\text{N}\\cdot\\text{m}$', '$5\\,\\text{N}\\cdot\\text{m}$'],
        correta: 1,
        gab: '$10\\,\\text{N}\\cdot\\text{m}$',
        res: '$\\tau = F\\,d_\\perp = 20 \\times 0{,}5 = 10\\,\\text{N}\\cdot\\text{m}$.'
      },
      {
        id: 'm9r2',
        nivel: 'basico',
        tema: 'Polia real (com massa)',
        q: 'Quando uma polia possui massa e gira acelerada, as trações $T_1$ e $T_2$ nos dois ramos da corda são:',
        alternativas: ['Sempre iguais', 'Diferentes ($T_1 \\neq T_2$)', 'Ambas nulas', 'Sempre iguais ao peso'],
        correta: 1,
        gab: 'Diferentes ($T_1 \\neq T_2$)',
        res: 'É a diferença de trações que gera torque líquido para acelerar a polia: $(T_1 - T_2)R = I\\alpha$.'
      },
      {
        id: 'm9r3',
        nivel: 'basico',
        tema: 'Potência rotacional',
        q: 'Um motor entrega torque constante $\\tau = 10\\,\\text{N}\\cdot\\text{m}$ girando a $\\omega = 50\\,\\text{rad/s}$. A potência mecânica é:',
        alternativas: ['$5\\,\\text{W}$', '$60\\,\\text{W}$', '$500\\,\\text{W}$', '$250\\,\\text{W}$'],
        correta: 2,
        gab: '$500\\,\\text{W}$',
        res: '$P = \\tau\\omega = 10 \\times 50 = 500\\,\\text{W}$. Lembre de converter rpm para rad/s antes!'
      },
      {
        id: 'm9r4',
        nivel: 'basico',
        tema: 'Conversão cv → W',
        q: 'Aproximadamente, $1\\,\\text{cv}$ (cavalo-vapor) equivale a:',
        alternativas: ['$100\\,\\text{W}$', '$735{,}5\\,\\text{W}$', '$1000\\,\\text{W}$', '$550\\,\\text{W}$'],
        correta: 1,
        gab: '$735{,}5\\,\\text{W}$',
        res: 'Convenção de engenharia: $1\\,\\text{cv} \\approx 735{,}5\\,\\text{W}$ (e $1\\,\\text{hp} \\approx 745{,}7\\,\\text{W}$).'
      },
      {
        id: 'm9r5',
        nivel: 'basico',
        tema: 'Convenção de sinal do torque',
        q: 'Na convenção padrão da regra da mão direita no plano $xy$, torque no sentido <em>anti-horário</em> tem sinal:',
        alternativas: ['Negativo ($-$)', 'Positivo ($+$)', 'Nulo ($0$)', 'Imaginário'],
        correta: 1,
        gab: 'Positivo ($+$)',
        res: 'Anti-horário é convencionado como positivo ($+$) e horário como negativo ($-$).'
      },
      {
        id: 'm9r6',
        nivel: 'intermediario',
        tema: 'Rolamento puro',
        q: 'Num cilindro rolando <em>sem deslizar</em> sobre o solo horizontal, vale sempre:',
        alternativas: ['$v_{\\text{cm}} = 0$', '$v_{\\text{cm}} = \\omega R$', '$v_{\\text{cm}} = \\frac{1}{2}\\omega R$', '$K = \\frac{1}{2}I\\omega^2$ apenas'],
        correta: 1,
        gab: '$v_{\\text{cm}} = \\omega R$',
        res: 'Sem deslizamento, $v_{\\text{cm}} = \\omega R$ e a energia cinética soma translação + rotação.'
      }
    ],

    m10: [
      {
        id: 'm10r1',
        nivel: 'intermediario',
        tema: '$L$ constante vs. $K_{\\text{rot}}$',
        q: 'Um patinador fecha os braços e reduz sua inércia $I$ pela metade (sem torque externo). Sua energia cinética $K_{\\text{rot}}$:',
        alternativas: ['Permanece constante', 'Cai pela metade', 'Dobra', 'Quadruplica'],
        correta: 2,
        gab: 'Dobra',
        res: 'Como $L$ conserva e $K_{\\text{rot}} = \\frac{L^2}{2I}$, se $I \\to I/2$, então $K_{\\text{rot}}$ dobra (trabalho muscular interno!).'
      },
      {
        id: 'm10r2',
        nivel: 'basico',
        tema: 'Conservação de $L$',
        q: 'Um rotor isolado ($\\sum \\tau_{\\text{ext}} = 0$) reduz $I$ de $6$ para $2\\,\\text{kg}\\cdot\\text{m}^2$. Se $\\omega_i = 4\\,\\text{rad/s}$, qual é $\\omega_f$?',
        alternativas: ['$1{,}33\\,\\text{rad/s}$', '$4\\,\\text{rad/s}$', '$8\\,\\text{rad/s}$', '$12\\,\\text{rad/s}$'],
        correta: 3,
        gab: '$12\\,\\text{rad/s}$',
        res: '$I_i\\omega_i = I_f\\omega_f \\implies 6 \\times 4 = 2\\,\\omega_f \\implies \\omega_f = 12\\,\\text{rad/s}$.'
      },
      {
        id: 'm10r3',
        nivel: 'basico',
        tema: 'Partícula em linha reta',
        q: 'Uma partícula movendo-se em linha reta pode ter momento angular $L \\neq 0$ em relação a um ponto $O$?',
        alternativas: [
          'Não, $L$ só existe em curvas',
          'Sim, se $O$ estiver fora da reta da trajetória ($d_\\perp > 0$)',
          'Sim, mas somente se acelerar',
          'Não, pois $\\theta = 0$'
        ],
        correta: 1,
        gab: 'Sim, se $O$ estiver fora da reta',
        res: '$L = mvr\\sin\\theta = mv\\,d_\\perp$. Qualquer ponto fora da linha de ação tem $d_\\perp > 0 \\implies L \\neq 0$.'
      },
      {
        id: 'm10r4',
        nivel: 'basico',
        tema: 'Unidade de $L$',
        q: 'No Sistema Internacional (SI), a unidade de momento angular $L = I\\omega$ é:',
        alternativas: ['$\\text{kg}\\cdot\\text{m/s}$', '$\\text{kg}\\cdot\\text{m}^2/\\text{s}$', '$\\text{N}\\cdot\\text{m}$', '$\\text{J}\\cdot\\text{m}$'],
        correta: 1,
        gab: '$\\text{kg}\\cdot\\text{m}^2/\\text{s}$',
        res: '$[L] = [I][\\omega] = (\\text{kg}\\cdot\\text{m}^2)(\\text{rad/s}) = \\text{kg}\\cdot\\text{m}^2/\\text{s}$.'
      },
      {
        id: 'm10r5',
        nivel: 'basico',
        tema: 'Acoplamento coaxial',
        q: 'O acoplamento de dois discos coaxiais sem torque externo (embreagem) é análogo a qual colisão linear?',
        alternativas: ['Elástica ($e=1$)', 'Perfeitamente inelástica ($e=0$)', 'Sem conservação de $L$', 'Com ganho de $K$'],
        correta: 1,
        gab: 'Perfeitamente inelástica ($e=0$)',
        res: '$\\omega_f = \\frac{I_1\\omega_1 + I_2\\omega_2}{I_1 + I_2}$: conserva $L$, mas dissipa parte de $K_{\\text{rot}}$.'
      },
      {
        id: 'm10r6',
        nivel: 'basico',
        tema: 'Cálculo rápido $L=I\\omega$',
        q: 'Um volante com $I = 3\\,\\text{kg}\\cdot\\text{m}^2$ gira a $\\omega = 10\\,\\text{rad/s}$. Seu momento angular é:',
        alternativas: ['$30\\,\\text{kg}\\cdot\\text{m}^2/\\text{s}$', '$150\\,\\text{kg}\\cdot\\text{m}^2/\\text{s}$', '$3{,}3\\,\\text{kg}\\cdot\\text{m}^2/\\text{s}$', '$13\\,\\text{kg}\\cdot\\text{m}^2/\\text{s}$'],
        correta: 0,
        gab: '$30\\,\\text{kg}\\cdot\\text{m}^2/\\text{s}$',
        res: '$L = I\\omega = 3 \\times 10 = 30\\,\\text{kg}\\cdot\\text{m}^2/\\text{s}$. (Cuidado para não confundir com $K = \\frac{1}{2}I\\omega^2 = 150\\,\\text{J}$!)'
      }
    ],

    m11: [
      {
        id: 'm11r1',
        nivel: 'basico',
        tema: 'Conservação em pino',
        q: 'Quando uma bola atinge uma barra articulada num pino $O$, por que $L_O$ se conserva mas o momento linear $p$ <strong>não</strong>?',
        alternativas: [
          'Porque a gravidade é nula',
          'Porque a força impulsiva do pino tem braço nulo em $O$ ($\\tau_O = 0$)',
          'Porque a barra não tem massa',
          'Porque a colisão é elástica'
        ],
        correta: 1,
        gab: 'O pino gera força externa com $\\tau_O = 0$',
        res: 'A reação no pino é força externa ($\\Delta p \\neq 0$), mas seu braço em relação a $O$ é zero ($\\tau_O = 0$), preservando $L_O$!'
      },
      {
        id: 'm11r2',
        nivel: 'basico',
        tema: 'Sinal do torque frenante',
        q: 'Se um disco gira com $\\omega_0 > 0$ e um freio atua contra o giro, o torque $\\tau$ e o impulso angular $\\mathcal{J}_\\theta$ têm sinal:',
        alternativas: ['Ambos positivos ($+$)', 'Ambos negativos ($-$)', 'Torque $+$, impulso $-$', 'Ambos nulos'],
        correta: 1,
        gab: 'Ambos negativos ($-$)',
        res: 'Se opõe ao sentido positivo de rotação: $\\tau < 0$ e $\\mathcal{J}_\\theta = \\Delta L < 0$, reduzindo $L$.'
      },
      {
        id: 'm11r3',
        nivel: 'basico',
        tema: 'Unidade de impulso angular',
        q: 'No SI, a unidade do impulso angular $\\mathcal{J}_\\theta = \\int \\tau\\,dt$ é:',
        alternativas: ['$\\text{N}\\cdot\\text{m}$', '$\\text{N}\\cdot\\text{m}\\cdot\\text{s}$', '$\\text{N}\\cdot\\text{s}$', '$\\text{J/s}$'],
        correta: 1,
        gab: '$\\text{N}\\cdot\\text{m}\\cdot\\text{s}$',
        res: '$[\\mathcal{J}_\\theta] = [\\tau][t] = \\text{N}\\cdot\\text{m}\\cdot\\text{s} = \\text{kg}\\cdot\\text{m}^2/\\text{s}$ (mesma unidade de $\\Delta L$).'
      },
      {
        id: 'm11r4',
        nivel: 'basico',
        tema: 'Área sob $\\tau\\text{–}t$',
        q: 'Num gráfico torque vs. tempo ($\\tau\\text{–}t$), a área líquida sob a curva entre $t_1$ e $t_2$ representa:',
        alternativas: ['O trabalho $W$', 'A potência $P$', 'O impulso angular $\\mathcal{J}_\\theta = \\Delta L$', 'A aceleração angular $\\alpha$'],
        correta: 2,
        gab: '$\\mathcal{J}_\\theta = \\Delta L$',
        res: '$\\mathcal{J}_\\theta = \\int_{t_1}^{t_2} \\tau(t)\\,dt = \\Delta L = I(\\omega_f - \\omega_i)$.'
      },
      {
        id: 'm11r5',
        nivel: 'basico',
        tema: 'Torque médio de frenagem',
        q: 'Um rotor sofre variação $|\\Delta L| = 40\\,\\text{kg}\\cdot\\text{m}^2/\\text{s}$ em $2\\,\\text{s}$. O módulo do torque médio vale:',
        alternativas: ['$80\\,\\text{N}\\cdot\\text{m}$', '$20\\,\\text{N}\\cdot\\text{m}$', '$42\\,\\text{N}\\cdot\\text{m}$', '$10\\,\\text{N}\\cdot\\text{m}$'],
        correta: 1,
        gab: '$20\\,\\text{N}\\cdot\\text{m}$',
        res: '$\\tau_{\\text{méd}} = \\Delta L / \\Delta t = 40 / 2 = 20\\,\\text{N}\\cdot\\text{m}$.'
      },
      {
        id: 'm11r6',
        nivel: 'intermediario',
        tema: 'Pulso angular retangular',
        q: 'Um torque constante de $15\\,\\text{N}\\cdot\\text{m}$ age por $4\\,\\text{s}$ sobre um disco parado com $I = 6\\,\\text{kg}\\cdot\\text{m}^2$. Qual é $\\omega_f$?',
        alternativas: ['$2{,}5\\,\\text{rad/s}$', '$10\\,\\text{rad/s}$', '$24\\,\\text{rad/s}$', '$60\\,\\text{rad/s}$'],
        correta: 1,
        gab: '$10\\,\\text{rad/s}$',
        res: '$\\mathcal{J}_\\theta = 15 \\times 4 = 60\\,\\text{N}\\cdot\\text{m}\\cdot\\text{s}$; $\\omega_f = \\mathcal{J}_\\theta / I = 60/6 = 10\\,\\text{rad/s}$.'
      }
    ]
  };
})();
