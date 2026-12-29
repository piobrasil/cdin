/* =========================================================================
   CDIN — Banco Enxuto de Resgate de Pré-Requisitos (Check-in/Revisão)
   Foco: micro-questões cirúrgicas de cálculo, unidades, sinais e pegadinhas
   clássicas alinhadas a REVISAO_POR_MODULO (estrutura-fisica.js).
   Piloto inicial: M1 (8 questões). Outros módulos entram sob demanda.
   ========================================================================= */
(function () {
  'use strict';

  window.CDIN_RESGATE_QUESTOES = {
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
    ]
  };
})();
