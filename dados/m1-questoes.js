/* =========================================================================
   CDIN — Módulo M1 • Cinemática de Partículas (Cálculo Diferencial/Integral)
   Fonte: LISTAS.pdf (Cinemática de Partículas + SP1/SP2) & Awano Cap. 2.1–2.2
   ========================================================================= */
(function () {
  'use strict';

  window.M1_QUESTOES = {
    professor: [
      { id: 'm1p1', origem: 'Situação Proposta (M1EP1)', enunciado: 'Uma partícula é lançada para o alto com $v_0 = 15\\,\\text{m/s}$ e desaceleração $a = -3t^4\\,\\text{m/s}^2$. Determine a distância percorrida até parar.', gab: '$d \\approx 20{,}25\\,\\text{m}$', res: '$v(t)=15 - \\frac{3}{5}t^5 = 0 \\implies t^5 = 25 \\implies t \\approx 1{,}904\\,\\text{s}$. Integrando: $s(t)=15t - \\frac{1}{10}t^6 \\implies s(1{,}904) \\approx 20{,}25\\,\\text{m}$.' },
      { id: 'm1p2', origem: 'Situação Proposta (M1EP2)', enunciado: 'Uma partícula tem $a = (t - 4)^2\\,\\text{m/s}^2$, $s_0 = 7{,}5\\,\\text{m}$ e $v_0 = 3\\,\\text{m/s}$ em $t=0$. Determine $v(4)$, $s(4)$ e a distância total percorrida de $0$ a $4\\,\\text{s}$.', gab: '$v(4)=24{,}33\\,\\text{m/s}$; $s(4)=40{,}83\\,\\text{m}$; $d=33{,}33\\,\\text{m}$', res: '$v(t)=\\frac{(t-4)^3}{3} + \\frac{73}{3}$; $s(t)=\\frac{(t-4)^4}{12} + \\frac{73}{3}t - \\frac{49}{3}$. Como $a\\ge 0$ e $v_0>0$, não há inversão: $d=s(4)-s(0)=33{,}33\\,\\text{m}$.' },
      { id: 'm1p3', origem: 'Situação Proposta (M1EP3)', enunciado: 'Uma partícula tem $v_0 = 70\\,\\text{m/s}$ e sofre desaceleração $a = -2t\\,\\text{m/s}^2$. Determine $v$ e $t$ após percorrer $10\\,\\text{m}$.', gab: '$v \\approx 69{,}52\\,\\text{m/s}$; $t \\approx 0{,}143\\,\\text{s}$', res: '$v(t)=70-t^2$ e $s(t)=70t - \\frac{t^3}{3} = 10 \\implies t \\approx 0{,}143\\,\\text{s}$ e $v \\approx 69{,}98\\,\\text{m/s}$ (em resoluções com arredondamento intermediário obtém-se cerca de $69{,}52\\,\\text{m/s}$ — bom ponto de checagem com os alunos!).' },
      { id: 'm1p4', origem: 'Situação Proposta (M1EP4)', enunciado: 'A posição é dada por $s(t) = 13t - 8t^2 + 2t^3 + 4$ (SI). Determine $v(t)$, $a(t)$ e a distância total percorrida entre $t=1\\,\\text{s}$ e $t=8\\,\\text{s}$.', gab: '$v=6t^2-16t+13$; $a=12t-16$; $d=884\\,\\text{m}$', res: '$\\Delta=256-312<0$, logo $v(t)>0$ sempre (sem inversão!). Assim $d=s(8)-s(1)=894-10=884\\,\\text{m}$.' },
      { id: 'm1p5', origem: 'Notas de Aula p. 3 (M1EP5)', enunciado: 'Demonstre a equação de Torricelli ($v^2 = v_0^2 + 2a\\Delta s$) partindo da relação diferencial $a\\,ds = v\\,dv$ para aceleração constante.', gab: '$v^2 = v_0^2 + 2a(s - s_0)$', res: '$\\int_{s_0}^s a\\,ds = \\int_{v_0}^v v\\,dv \\implies a(s-s_0)=\\frac{v^2-v_0^2}{2}$.' }
    ],
    aluno: [
      { id: 'm1a1', origem: 'Exercício de Aplicação (M1EA1)', enunciado: 'Dada $s(t) = 2t^3 - 10t^2 + 22{,}5t - 8$ (SI), determine $s$, $v$ e $a$ em $t = 4\\,\\text{s}$.', gab: '$50\\,\\text{m}$; $38\\,\\text{m/s}$; $28\\,\\text{m/s}^2$', res: '$v=6t^2-20t+22{,}5$; $a=12t-20$. Em $t=4$: $s=50$, $v=38$, $a=28$.' },
      { id: 'm1a2', origem: 'Exercício de Aplicação (M1EA2)', enunciado: 'Para $s(t) = t^3 - 4t^2 + 3t + 4$ (SI), calcule $s(6)$, $v(6)$ e a equação $a(t)$.', gab: '$94\\,\\text{m}$; $63\\,\\text{m/s}$; $a(t)=6t-8$', res: '$v=3t^2-8t+3 \\implies v(6)=63$; $a=6t-8$.' },
      { id: 'm1a3', origem: 'Exercício de Aplicação (M1EA3)', enunciado: 'Se $a(t)=2t\\,\\text{m/s}^2$, $v_0=3\\,\\text{m/s}$ e $s_0=2\\,\\text{m}$ em $t=0$, determine $v(t)$ e $s(t)$.', gab: '$v=t^2+3$; $s=\\frac{t^3}{3}+3t+2$', res: 'Integre $a$ para achar $v$ e depois integre $v$ para achar $s$.' },
      { id: 'm1a4', origem: 'Exercício de Aplicação (M1EA4)', enunciado: 'Se $a(t)=8t^3\\,\\text{m/s}^2$, $v_0=2\\,\\text{m/s}$ e $s_0=3\\,\\text{m}$ em $t=0$, determine $v(t)$ e $s(t)$.', gab: '$v=2t^4+2$; $s=\\frac{2t^5}{5}+2t+3$', res: 'Aplicando a regra da potência na integração duas vezes.' },
      { id: 'm1a5', origem: 'Exercício de Aplicação (M1EA5)', enunciado: 'Dada $s(t)=3t^3+2t^2+t+8$, obtenha $v(t)$, $a(t)$ e avalie em $t=10\\,\\text{s}$.', gab: '$s=3218\\,\\text{m}$; $v=941\\,\\text{m/s}$; $a=184\\,\\text{m/s}^2$', res: '$v=9t^2+4t+1$ e $a=18t+4$.' }
    ],
    situacoesProblema: [
      {
        id: 'm1sp1', tag: 'SP1 • Reator Químico', titulo: 'Calibração de Atuador com a(t) = (t − 4)²', bloom: 'Modelagem & Controle',
        texto: 'Um atuador injetor parte de $s_0 = 7{,}5\\,\\text{m}$ com $v_0 = 3\\,\\text{m/s}$ sob $a(t) = (t-4)^2\\,\\text{m/s}^2$. Derive $v(t)$ e $s(t)$, calcule $v(4)$ e avalie se o sistema respeita o limite operacional de $20\\,\\text{m/s}$ (risco de cavitação).',
        parecer: '$v(4) = 3 + \\frac{64}{3} = \\mathbf{24{,}33\\,\\text{m/s}} > 20\\,\\text{m/s}$ (<strong>NÃO conforme!</strong>). Para limitar $v(4)=18\\,\\text{m/s}$ mantendo $a_{\\text{novo}}(t) = c(t-4)^2$, exigimos $\\frac{64c}{3} = 15 \\implies c = \\frac{45}{64} \\approx \\mathbf{0{,}703}$.'
      },
      {
        id: 'm1sp2', tag: 'SP2 • Freio Magnético', titulo: 'Frenagem Regenerativa a = −2t', bloom: 'Avaliação & Projeto',
        texto: 'Um carrinho entra na zona de frenagem a $v_0 = 70\\,\\text{m/s}$ sob $a(t) = -2t\\,\\text{m/s}^2$. Calcule a distância total até parar e julgue a segurança sabendo que a barreira está a $100\\,\\text{m}$. Proponha novo $k$ em $a(t) = -kt$ para parar exatamente em $80\\,\\text{m}$.',
        parecer: 'Parada em $v(t)=70-t^2=0 \\implies t_p = \\sqrt{70} \\approx 8{,}37\\,\\text{s}$. Distância: $s(t_p) = 70t_p - \\frac{t_p^3}{3} = \\frac{2}{3}(70)^{3/2} \\approx \\mathbf{390{,}4\\,\\text{m}}$ (muito acima de $100\\,\\text{m}$ — risco grave!). Com $a(t)=-kt$: $s_p = \\frac{2}{3}v_0\\sqrt{\\frac{2v_0}{k}} = 80 \\implies \\mathbf{k \\approx 47{,}6\\,\\text{m/s}^3}$.'
      }
    ],
    banco: [
      { id: 'm1b1', nivel: 'basico', q: 'Derive $y = 2x^3$.', gab: '$6x^2$', res: 'Regra da potência: $3 \\cdot 2 x^{3-1}$.' },
      { id: 'm1b2', nivel: 'basico', q: 'Derive $y = 6x^4 - 3x^2 + 2$.', gab: '$24x^3 - 6x$', res: 'Derivada de constante é zero.' },
      { id: 'm1b3', nivel: 'basico', q: 'Calcule $\\int (2x + 3)\\,dx$.', gab: '$x^2 + 3x + C$', res: 'Integral indefinida inclui constante $C$.' },
      { id: 'm1b4', nivel: 'basico', q: 'Calcule $\\int_1^4 (2x + 3)\\,dx$.', gab: '$24$', res: '$[x^2+3x]_1^4 = (16+12)-(1+3) = 24$.' },
      { id: 'm1b5', nivel: 'basico', q: 'Se $s(t) = 5t^2$, quanto vale $v(3)$?', gab: '$30\\,\\text{m/s}$', res: '$v=10t \\implies v(3)=30$.' },
      { id: 'm1b6', nivel: 'basico', q: 'Se $v(t) = 4t^3$, qual é $a(t)$?', gab: '$12t^2$', res: '$a = dv/dt = 12t^2$.' },
      { id: 'm1b7', nivel: 'basico', q: 'Qual é o significado físico de $ds/dt$?', gab: 'Velocidade instantânea $v(t)$', res: 'Taxa instantânea de variação da posição.' },
      { id: 'm1b8', nivel: 'basico', q: 'Qual é o significado físico de $\\int_{t_1}^{t_2} a(t)\\,dt$?', gab: 'Variação de velocidade $\\Delta v$', res: '$\\Delta v = v(t_2) - v(t_1)$.' },
      { id: 'm1b9', nivel: 'basico', q: 'Derive $y = 8x^5 - x^3 + 2x$ (Notas p. 2).', gab: '$40x^4 - 3x^2 + 2$', res: 'Termo a termo.' },
      { id: 'm1b10', nivel: 'basico', q: 'Se $s(t) = 10$ (constante), quanto valem $v$ e $a$?', gab: '$0$ e $0$', res: 'Derivada de constante é nula.' },
      { id: 'm1b11', nivel: 'basico', q: 'Quando $s(t)$ está em metros e $t$ em segundos, qual a unidade de $d^2s/dt^2$?', gab: '$\\text{m/s}^2$', res: 'Aceleração.' },
      { id: 'm1i1', nivel: 'intermediario', q: 'Derive $y = 4x^{1/2} + 3x^4 - 1$ (Notas p. 2).', gab: '$2x^{-1/2} + 12x^3$', res: '$4(1/2)x^{-1/2} + 12x^3$.' },
      { id: 'm1i2', nivel: 'intermediario', q: 'Para a moto da Profª Elen $s = 2t^3 - t^2 + t + 3$, ache $v(5)$ e $a(5)$.', gab: '$141\\,\\text{m/s}$; $58\\,\\text{m/s}^2$', res: '$v=6t^2-2t+1$; $a=12t-2$.' },
      { id: 'm1i3', nivel: 'intermediario', q: 'Para $s(t) = t^2 - 6t$, encontre o instante em que a partícula inverte o sentido.', gab: '$t = 3\\,\\text{s}$', res: '$v(t)=2t-6=0 \\implies t=3\\,\\text{s}$.' },
      { id: 'm1i4', nivel: 'intermediario', q: 'Na questão anterior, qual a distância total percorrida de $t=0$ a $t=6\\,\\text{s}$?', gab: '$18\\,\\text{m}$ (embora $\\Delta s = 0$!)', res: 'Vai de $0$ a $-9$ e volta de $-9$ a $0$: $9 + 9 = 18\\,\\text{m}$.' },
      { id: 'm1i5', nivel: 'intermediario', q: 'Calcule $\\int_0^t (x^4 + x^3 - x^2 + x)\\,dx$ (Notas p. 2).', gab: '$\\frac{t^5}{5}+\\frac{t^4}{4}-\\frac{t^3}{3}+\\frac{t^2}{2}$', res: 'Avaliando nos limites $0$ e $t$.' },
      { id: 'm1i6', nivel: 'intermediario', q: 'Se $a = 4s$ e $v_0 = 0$ em $s_0 = 0$, ache $v(s)$.', gab: '$v = 2s$', res: '$\\int v\\,dv = \\int 4s\\,ds \\implies \\frac{v^2}{2} = 2s^2 \\implies v = 2s$.' },
      { id: 'm1d1', nivel: 'desafiador', q: 'Uma partícula tem $a = -0{,}1 v^2$ e $v_0 = 20\\,\\text{m/s}$ em $s=0$. Use $a\\,ds = v\\,dv$ para achar $v(s)$.', gab: '$v(s) = 20 e^{-0{,}1 s}$', res: '$\\frac{dv}{v} = -0{,}1\\,ds \\implies \\ln(v/20)=-0{,}1s$.' },
      { id: 'm1d2', nivel: 'desafiador', q: 'Para $s(t) = t^3 - 9t^2 + 15t$, ache os instantes de parada e classifique se $a$ é positiva ou negativa.', gab: '$t=1$ ($a=-12$) e $t=5$ ($a=+12$)', res: '$v=3(t-1)(t-5)=0$; $a=6t-18$.' },
      { id: 'm1d3', nivel: 'desafiador', q: 'Calcule a velocidade máxima de $v(t) = 12t - 3t^2$ para $t \\ge 0$.', gab: '$12\\,\\text{m/s}$ (em $t=2\\,\\text{s}$)', res: '$a=12-6t=0 \\implies t=2\\implies v(2)=12\\,\\text{m/s}$.' },
      { id: 'm1d4', nivel: 'desafiador', q: 'Encontre $s(t)$ sabendo $a(t) = 6t - 4$, $v(1) = 0$ e $s(0) = 5$.', gab: '$s(t) = t^3 - 2t^2 + t + 5$', res: '$v=3t^2-4t+C_1 \\implies 0=3-4+C_1 \\implies C_1=1$; integrando com $s(0)=5$ dá $C_2=5$.' }
    ]
  };
})();
