/* =========================================================================
   CDIN — Módulo M9 • Torque, 2ª Lei de Newton & Energia na Rotação
   Fonte: LISTAS.pdf (Torque) & Awano Cap. 5.2–5.6 & Aula #10
   ========================================================================= */
(function () {
  'use strict';

  window.M9_QUESTOES = {
    professor: [
      { id: 'm9p1', origem: 'Lista Torque Ex. 1 (M9EP1)', enunciado: 'Um toca-discos tem energia cinética $K = 0{,}055\\,\\text{J}$ quando gira a $78{,}0\\,\\text{rpm}$. Determine o momento de inércia do prato.', gab: '$I = 1{,}65 \\times 10^{-3}\\,\\text{kg}\\cdot\\text{m}^2$', res: '$\\omega = 2\\pi(78)/60 = 8{,}168\\,\\text{rad/s}$. $I = 2K/\\omega^2 = 0{,}11 / 66{,}72 = 1{,}65\\times 10^{-3}\\,\\text{kg}\\cdot\\text{m}^2$.' },
      { id: 'm9p2', origem: 'Lista Torque Ex. 2 (M9EP2)', enunciado: 'Um disco com $K_0 = 750\\,\\text{J}$ desacelera de $900\\,\\text{rpm}$ para $750\\,\\text{rpm}$. Determine o momento de inércia $I$ do disco.', gab: '$I = 0{,}169\\,\\text{kg}\\cdot\\text{m}^2$', res: '$\\omega_0 = 30\\pi = 94{,}25\\,\\text{rad/s}$. $I = 2(750)/(94{,}25)^2 = 0{,}169\\,\\text{kg}\\cdot\\text{m}^2$.' },
      { id: 'm9p3', origem: 'Polia Real (M9EP3)', enunciado: 'Um bloco de $4\\,\\text{kg}$ pende de uma corda enrolada em uma polia de disco ($M=8\\,\\text{kg}, R=0{,}30\\,\\text{m}$). Determine $a$, $\\alpha$ e a tração $T$ ($g=9{,}81\\,\\text{m/s}^2$).', gab: '$a = 4{,}91\\,\\text{m/s}^2$; $\\alpha = 16{,}4\\,\\text{rad/s}^2$; $T = 19{,}6\\,\\text{N}$', res: '$a = mg / (m + M/2) = 39{,}24 / 8 = 4{,}905\\,\\text{m/s}^2$; $T = m(g-a) = 19{,}62\\,\\text{N}$; $\\alpha = a/R = 16{,}35\\,\\text{rad/s}^2$.' },
      { id: 'm9p4', origem: 'Aula #10 • Barra Articulada (M9EP4)', enunciado: 'Uma barra uniforme ($M=6\\,\\text{kg}, L=1{,}2\\,\\text{m}$) está articulada numa extremidade e é solta da horizontal. Ache $\\alpha$ inicial.', gab: '$\\alpha = 12{,}3\\,\\text{rad/s}^2$', res: '$\\tau = Mg(L/2) = I\\alpha = (\\frac{1}{3}ML^2)\\alpha \\implies \\alpha = \\frac{3g}{2L} = \\frac{3(9{,}81)}{2{,}4} = 12{,}26\\,\\text{rad/s}^2$.' },
      { id: 'm9p5', origem: 'Potência de Eixo (M9EP5)', enunciado: 'Um motor entrega torque constante de $45\\,\\text{N}\\cdot\\text{m}$ a $1800\\,\\text{rpm}$. Calcule a potência mecânica em $\\text{kW}$.', gab: '$P = 8{,}48\\,\\text{kW}$', res: '$\\omega = 60\\pi = 188{,}5\\,\\text{rad/s}$; $P = \\tau\\omega = 45 \\times 188{,}5 = 8482\\,\\text{W} = 8{,}48\\,\\text{kW}$.' }
    ],
    aluno: [
      { id: 'm9a1', origem: 'Torque (M9EA1)', enunciado: 'Uma força de $80\\,\\text{N}$ perpendicular atua a $0{,}25\\,\\text{m}$ de um parafuso. Qual o torque?', gab: '$20\\,\\text{N}\\cdot\\text{m}$', res: '$\\tau = F d = 80 \\times 0{,}25 = 20\\,\\text{N}\\cdot\\text{m}$.' },
      { id: 'm9a2', origem: '2ª Lei Rotação (M9EA2)', enunciado: 'Um volante de $I=4\\,\\text{kg}\\cdot\\text{m}^2$ recebe torque líquido de $12\\,\\text{N}\\cdot\\text{m}$. Qual é $\\alpha$?', gab: '$3\\,\\text{rad/s}^2$', res: '$\\alpha = \\tau/I = 12/4 = 3\\,\\text{rad/s}^2$.' },
      { id: 'm9a3', origem: 'Energia Cinética (M9EA3)', enunciado: 'Calcule $K_{\\text{rot}}$ de um disco ($I=2\\,\\text{kg}\\cdot\\text{m}^2$) girando a $10\\,\\text{rad/s}$.', gab: '$100\\,\\text{J}$', res: '$K = \\frac{1}{2}(2)(10^2) = 100\\,\\text{J}$.' },
      { id: 'm9a4', origem: 'Trabalho (M9EA4)', enunciado: 'Um torque constante de $15\\,\\text{N}\\cdot\\text{m}$ gira um eixo em $20\\,\\text{rad}$. Qual o trabalho realizado?', gab: '$300\\,\\text{J}$', res: '$W = \\tau\\Delta\\theta = 15 \\times 20 = 300\\,\\text{J}$.' },
      { id: 'm9a5', origem: 'Braço com Ângulo (M9EA5)', enunciado: 'Uma força de $50\\,\\text{N}$ atua a $0{,}6\\,\\text{m}$ formando $30^\\circ$ com a barra. Ache $\\tau$.', gab: '$15\\,\\text{N}\\cdot\\text{m}$', res: '$\\tau = 0{,}6(50)\\sin 30^\\circ = 15\\,\\text{N}\\cdot\\text{m}$.' }
    ],
    situacoesProblema: [
      {
        id: 'm9sp1', tag: 'SP1 • Acionamento Industrial (Aula #10)', titulo: 'Comparação Polia Ideal vs. Polia Real', bloom: 'Análise & Avaliação',
        texto: 'Um bloco de $4\\,\\text{kg}$ cai preso a um cabo enrolado em uma polia de disco ($M=8\\,\\text{kg}, R=0{,}30\\,\\text{m}$). Compare a aceleração $a$ e a tração $T$ nos modelos ideal ($I=0$) e real ($I=\\frac{1}{2}MR^2$).',
        parecer: '<strong>Ideal ($I=0$):</strong> queda livre ($a=9{,}81\\,\\text{m/s}^2$, $T=0$).<br><strong>Real:</strong> $a = \\mathbf{4{,}91\\,\\text{m/s}^2}$ (metade!) e $T = \\mathbf{19{,}6\\,\\text{N}}$. Desprezar a inércia do tambor subestima severamente a carga dinâmica no cabo e o tempo de ciclo.'
      },
      {
        id: 'm9sp2', tag: 'SP2 • Dimensionamento de Motor', titulo: 'Torque e Potência para Tambor de Elevação', bloom: 'Projeto & Síntese',
        texto: 'Um motor precisa acelerar um volante ($I = 12\\,\\text{kg}\\cdot\\text{m}^2$) do repouso a $30\\,\\text{rad/s}$ em $6\\,\\text{s}$, vencendo um atrito constante de $10\\,\\text{N}\\cdot\\text{m}$. Calcule o torque do motor e a potência máxima no final da rampa.',
        parecer: '$\\alpha = 30/6 = 5\\,\\text{rad/s}^2$. $\\tau_{\\text{motor}} = I\\alpha + \\tau_{\\text{at}} = 12(5) + 10 = \\mathbf{70\\,\\text{N}\\cdot\\text{m}}$. Potência máxima em $\\omega=30\\,\\text{rad/s}$: $P = 70 \\times 30 = \\mathbf{2{,}1\\,\\text{kW}}$.'
      }
    ],
    banco: [
      { id: 'm9b1', nivel: 'basico', q: 'Qual a fórmula escalar do torque?', gab: '$\\tau = rF\\sin\\theta$', res: 'Ou $F\\,d_\\perp$.' },
      { id: 'm9b2', nivel: 'basico', q: 'Qual a unidade de torque no SI?', gab: '$\\text{N}\\cdot\\text{m}$', res: 'Não confundir com Joule (trabalho).' },
      { id: 'm9b3', nivel: 'basico', q: 'Para que ângulo $\\theta$ o torque é máximo?', gab: '$90^\\circ$', res: '$\\sin 90^\\circ = 1$.' },
      { id: 'm9b4', nivel: 'basico', q: 'Escreva a 2ª Lei de Newton para rotação.', gab: '$\\sum \\tau = I\\alpha$', res: 'Análoga a $\\sum F = ma$.' },
      { id: 'm9b5', nivel: 'basico', q: 'Fórmula da energia cinética rotacional:', gab: '$K = \\frac{1}{2}I\\omega^2$', res: 'Em Joules.' },
      { id: 'm9b6', nivel: 'basico', q: 'Fórmula do trabalho de um torque constante:', gab: '$W = \\tau\\Delta\\theta$', res: 'Com $\\Delta\\theta$ em radianos.' },
      { id: 'm9b7', nivel: 'basico', q: 'Fórmula da potência rotacional:', gab: '$P = \\tau\\omega$', res: 'Em Watts.' },
      { id: 'm9b8', nivel: 'basico', q: 'Quando uma força aponta diretamente para o pivô, seu torque vale:', gab: '$0$', res: 'Braço de alavanca nulo.' },
      { id: 'm9b9', nivel: 'basico', q: 'Se $\\tau = 20\\,\\text{N}\\cdot\\text{m}$ e $\\alpha = 4\\,\\text{rad/s}^2$, ache $I$.', gab: '$5\\,\\text{kg}\\cdot\\text{m}^2$', res: '$I = \\tau/\\alpha$.' },
      { id: 'm9b10', nivel: 'basico', q: 'Em equilíbrio rotacional estático, $\\sum \\tau$ vale:', gab: '$0$', res: '$\\alpha = 0$.' },
      { id: 'm9b11', nivel: 'basico', q: 'Qual o trabalho de $10\\,\\text{N}\\cdot\\text{m}$ em $1$ volta completa?', gab: '$20\\pi \\approx 62{,}8\\,\\text{J}$', res: '$\\Delta\\theta = 2\\pi\\,\\text{rad}$.' },
      { id: 'm9i1', nivel: 'intermediario', q: 'Motor entrega $5\\,\\text{kW}$ a $100\\,\\text{rad/s}$. Qual o torque no eixo?', gab: '$50\\,\\text{N}\\cdot\\text{m}$', res: '$\\tau = P/\\omega = 5000/100$.' },
      { id: 'm9i2', nivel: 'intermediario', q: 'Disco ($I=2\\,\\text{kg}\\cdot\\text{m}^2$) gira a $20\\,\\text{rad/s}$. Qual torque constante o para em $4\\,\\text{s}$?', gab: '$-10\\,\\text{N}\\cdot\\text{m}$', res: '$\\alpha=-5 \\implies \\tau = 2(-5)=-10$.' },
      { id: 'm9i3', nivel: 'intermediario', q: 'Pelo teorema trabalho-energia, qual trabalho para o disco acima?', gab: '$-400\\,\\text{J}$', res: '$W = -K_0 = -0{,}5(2)(400) = -400\\,\\text{J}$.' },
      { id: 'm9i4', nivel: 'intermediario', q: 'Em polia real com dois blocos $m_1 > m_2$ (Atwood), qual tração é maior?', gab: '$T_1 > T_2$', res: 'Pois $(T_1 - T_2)R = I\\alpha > 0$.' },
      { id: 'm9i5', nivel: 'intermediario', q: 'Se $\\tau(t) = 6t$ e $I=3$, ache $\\alpha(4)$ e $\\omega(4)$ (repouso).', gab: '$8\\,\\text{rad/s}^2$; $16\\,\\text{rad/s}$', res: '$\\alpha=2t \\implies \\omega=t^2$.' },
      { id: 'm9i6', nivel: 'intermediario', q: 'Um disco ($K_0=200\\,\\text{J}$) reduz $\\omega$ à metade. Quanta energia foi dissipada?', gab: '$150\\,\\text{J}$', res: '$K_f = K_0/4 = 50\\,\\text{J}$.' },
      { id: 'm9d1', nivel: 'desafiador', q: 'Barra ($L=1\\,\\text{m}$) solta da horizontal: ache a velocidade angular ao passar pela vertical ($g=9{,}81$).', gab: '$5{,}42\\,\\text{rad/s}$', res: '$mg(L/2) = \\frac{1}{2}(\\frac{1}{3}mL^2)\\omega^2 \\implies \\omega = \\sqrt{3g/L}$.' },
      { id: 'm9d2', nivel: 'desafiador', q: 'No instante inicial da questão anterior, qual a aceleração tangencial da ponta livre?', gab: '$\\frac{3}{2}g = 14{,}7\\,\\text{m/s}^2$ (maior que $g$!)', res: '$a_t = \\alpha L = \\frac{3g}{2L} L = 1{,}5g$.' },
      { id: 'm9d3', nivel: 'desafiador', q: 'Qual o trabalho de um torque variável $\\tau(\\theta) = 10 + 4\\theta$ entre $0$ e $5\\,\\text{rad}$?', gab: '$100\\,\\text{J}$', res: '$[10\\theta + 2\\theta^2]_0^5 = 50 + 50 = 100\\,\\text{J}$.' },
      { id: 'm9d4', nivel: 'desafiador', q: 'Em Atwood com polia de disco ($m_1=6, m_2=4, M_p=4\\,\\text{kg}, g=10$), ache $a$.', gab: '$1{,}67\\,\\text{m/s}^2$', res: '$a = (6-4)(10) / (6+4+2) = 20/12 = 1{,}67\\,\\text{m/s}^2$.' }
    ]
  };
})();
