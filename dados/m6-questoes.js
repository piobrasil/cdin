/* =========================================================================
   CDIN — Módulo M6 • Rotação de Corpos Rígidos & Transmissões
   Fonte: LISTAS.pdf (Rotação parte 2) & Awano Cap. 4.1.7 & Aula #7
   ========================================================================= */
(function () {
  'use strict';

  window.M6_QUESTOES = {
    professor: [
      { id: 'm6p1', origem: 'Lista Rot.2 Ex. 4 (M6EP1)', enunciado: 'O motor da engrenagem A ($r_A = 0{,}05\\,\\text{m}$) acelera do repouso até $3000\\,\\text{rpm}$ em $200$ voltas. Acoplada à engrenagem D ($r_D = 0{,}15\\,\\text{m}$), determine $\\omega_D$ após $3\\,\\text{s}$.', gab: '$\\alpha_A=39{,}27\\,\\text{rad/s}^2$; $\\omega_D(3) = 39{,}27\\,\\text{rad/s}$', res: '$\\omega_A=100\\pi=314{,}16\\,\\text{rad/s}$; $\\Delta\\theta=400\\pi \\implies \\alpha_A = 39{,}27\\,\\text{rad/s}^2$. Em $3\\,\\text{s}$: $\\omega_A=117{,}8\\,\\text{rad/s} \\implies \\omega_D = 117{,}8/3 = 39{,}27\\,\\text{rad/s}$.' },
      { id: 'm6p2', origem: 'Correia Aberta (M6EP2)', enunciado: 'Um motor gira polia motora ($r_1 = 8\\,\\text{cm}$) a $1800\\,\\text{rpm}$ ligada por correia à polia movida ($r_2 = 24\\,\\text{cm}$). Determine $N_2$ (rpm), $\\omega_2$ e a velocidade da correia.', gab: '$600\\,\\text{rpm}$; $62{,}8\\,\\text{rad/s}$; $15{,}1\\,\\text{m/s}$', res: '$N_2 = 1800(8/24) = 600\\,\\text{rpm}$; $v = \\omega_1 r_1 = 188{,}5(0{,}08) = 15{,}08\\,\\text{m/s}$.' },
      { id: 'm6p3', origem: 'Eixo Coaxial + Engrenagem (M6EP3)', enunciado: 'A engrenagem A ($r_A=5\\,\\text{cm}$, $120\\,\\text{rad/s}$) aciona B ($r_B=20\\,\\text{cm}$). No mesmo eixo de B está C ($r_C=10\\,\\text{cm}$), que aciona D ($r_D=25\\,\\text{cm}$). Ache $\\omega_D$.', gab: '$\\omega_D = 12\\,\\text{rad/s}$ (mesmo sentido de A)', res: '$\\omega_B=120(5/20)=30$ (inv.); $\\omega_C=30$; $\\omega_D=30(10/25)=12\\,\\text{rad/s}$ (inverte novamente!).' },
      { id: 'm6p4', origem: 'Razão por Dentes (M6EP4)', enunciado: 'Um pinhão de $18$ dentes a $1200\\,\\text{rpm}$ aciona uma coroa de $54$ dentes. Determine a rotação e o sentido da coroa.', gab: '$400\\,\\text{rpm}$ (sentido oposto)', res: '$N_2 = 1200(18/54) = 400\\,\\text{rpm}$.' },
      { id: 'm6p5', origem: 'Acel. Angular Transmissão (M6EP5)', enunciado: 'Duas polias ($r_1=10\\,\\text{cm}$, $r_2=40\\,\\text{cm}$) estão ligadas por correia. Se $\\alpha_1 = 8\\,\\text{rad/s}^2$, determine $\\alpha_2$ e $a_t$ da correia.', gab: '$\\alpha_2 = 2\\,\\text{rad/s}^2$; $a_t = 0{,}8\\,\\text{m/s}^2$', res: '$a_t = \\alpha_1 r_1 = \\alpha_2 r_2 = 0{,}8\\,\\text{m/s}^2$.' }
    ],
    aluno: [
      { id: 'm6a1', origem: 'Bicicleta (M6EA1)', enunciado: 'A coroa da bike tem $r_1 = 12\\,\\text{cm}$ ($\\omega_1 = 5\\,\\text{rad/s}$) ligada por corrente à catraca de $r_2 = 4\\,\\text{cm}$. Ache $\\omega_2$.', gab: '$15\\,\\text{rad/s}$', res: '$\\omega_2 = 5(12/4) = 15\\,\\text{rad/s}$.' },
      { id: 'm6a2', origem: 'Engrenagens (M6EA2)', enunciado: 'Duas engrenagens externas de $20$ e $60$ dentes: se a menor gira no sentido horário a $90\\,\\text{rpm}$, como gira a maior?', gab: '$30\\,\\text{rpm}$ anti-horário', res: 'Inverte o sentido e reduz por $3:1$.' },
      { id: 'm6a3', origem: 'Eixo Comum (M6EA3)', enunciado: 'Duas polias soldadas no mesmo eixo têm $r_1=10\\,\\text{cm}$ e $r_2=30\\,\\text{cm}$. Se $\\omega_1=10\\,\\text{rad/s}$, ache $v_1$ e $v_2$.', gab: '$1\\,\\text{m/s}$ e $3\\,\\text{m/s}$', res: 'Mesma $\\omega$: $v=\\omega r$.' },
      { id: 'm6a4', origem: 'Correia Cruzada (M6EA4)', enunciado: 'Qual a diferença no sentido de giro entre correia aberta e correia cruzada?', gab: 'Aberta: mesmo sentido; cruzada: sentidos opostos', res: 'A velocidade tangencial permanece igual nos dois casos.' },
      { id: 'm6a5', origem: 'Relação Velocidades (M6EA5)', enunciado: 'Em corpo rígido girando em torno de eixo fixo, dois pontos a $r$ e $2r$ têm razão $v_2/v_1$ igual a:', gab: '$2$', res: '$v$ cresce linearmente com $r$.' }
    ],
    situacoesProblema: [
      {
        id: 'm6sp1', tag: 'SP1 • Caixa Redutora (Aula #7)', titulo: 'Escolha entre Correia e Engrenagens (3:1)', bloom: 'Avaliação & Decisão',
        texto: 'Um motor ($1800\\,\\text{rpm}$) precisa acionar um misturador a $600\\,\\text{rpm}$. Compare as alternativas de transmissão por correia vs. engrenagens cilíndricas externas quanto a sincronismo, distância entre eixos, ruído e sentido de rotação.',
        parecer: 'Ambas garantem redução $3:1$ ($r_2/r_1 = 3$). <strong>Correia:</strong> maior distância entre eixos, absorve choques, baixo ruído, mantém sentido, sujeita a leve escorregamento. <strong>Engrenagens:</strong> sincronismo exato, compacta, alta capacidade de torque, inverte o sentido, exige lubrificação.'
      },
      {
        id: 'm6sp2', tag: 'SP2 • Trem Composto (Lista Rot.2)', titulo: 'Redutor de Dois Estágios para Elevação', bloom: 'Projeto & Síntese',
        texto: 'Projete um redutor de dois estágios para reduzir $1800\\,\\text{rpm}$ até $150\\,\\text{rpm}$ (razão total $12:1$) mantendo cada estágio compacto ($\\le 4:1$).',
        parecer: 'Como $i_{\\text{total}} = i_1 \\times i_2 = 12$, escolha por exemplo $i_1 = 3:1$ (ex.: $20 \\to 60$ dentes) e $i_2 = 4:1$ (ex.: $18 \\to 72$ dentes), mantendo o mesmo sentido de entrada e saída com excelente compacidade!'
      }
    ],
    banco: [
      { id: 'm6b1', nivel: 'basico', q: 'Em polias ligadas por correia (sem escorregar), o que é igual nas duas?', gab: 'Velocidade linear $v$', res: '$v_1 = v_2$.' },
      { id: 'm6b2', nivel: 'basico', q: 'Em discos soldados no mesmo eixo, o que é igual nos dois?', gab: 'Velocidade angular $\\omega$', res: '$\\omega_1 = \\omega_2$.' },
      { id: 'm6b3', nivel: 'basico', q: 'Engrenagens externas acopladas giram no mesmo sentido?', gab: 'Não (sentidos opostos)', res: 'Invertem o sentido a cada contato externo.' },
      { id: 'm6b4', nivel: 'basico', q: 'Correia aberta faz as polias girarem no mesmo sentido?', gab: 'Sim', res: 'Sem inversão.' },
      { id: 'm6b5', nivel: 'basico', q: 'Se $r_2 = 2r_1$ numa correia, $\\omega_2$ vale:', gab: '$\\omega_1 / 2$', res: 'Polia maior gira mais devagar.' },
      { id: 'm6b6', nivel: 'basico', q: 'Se $N_1 = 10$ e $N_2 = 30$ dentes, qual a razão de redução?', gab: '$3:1$', res: '$\\omega_1/\\omega_2 = N_2/N_1 = 3$.' },
      { id: 'm6b7', nivel: 'basico', q: 'Num corpo rígido em rotação pura, todos os pontos têm mesma:', gab: '$\\omega$ e $\\alpha$', res: 'Apenas $v, a_t, a_c$ dependem do raio.' },
      { id: 'm6b8', nivel: 'basico', q: 'Qual equação relaciona $\\omega, \\omega_0, \\alpha$ no MCUV?', gab: '$\\omega = \\omega_0 + \\alpha t$', res: 'Análoga a $v = v_0 + at$.' },
      { id: 'm6b9', nivel: 'basico', q: 'Equação de Torricelli angular:', gab: '$\\omega^2 = \\omega_0^2 + 2\\alpha\\Delta\\theta$', res: 'Sem o tempo.' },
      { id: 'm6b10', nivel: 'basico', q: 'Um pinhão com $r=5\\,\\text{cm}$ toca coroa com $r=10\\,\\text{cm}$. Qual tem maior $a_c$ na borda?', gab: 'O pinhão ($r$ menor)', res: '$a_c = v^2/r$: mesma $v$, menor $r$ dá maior $a_c$!' },
      { id: 'm6b11', nivel: 'basico', q: 'Na transmissão por corrente (bicicleta), a relação é análoga à:', gab: 'Correia aberta', res: 'Mesma $v$ e mesmo sentido.' },
      { id: 'm6i1', nivel: 'intermediario', q: 'Correia liga $r_1=6\\,\\text{cm}$ ($300\\,\\text{rpm}$) a $r_2=18\\,\\text{cm}$. Ache $N_2$.', gab: '$100\\,\\text{rpm}$', res: '$300 \\times 6 / 18 = 100\\,\\text{rpm}$.' },
      { id: 'm6i2', nivel: 'intermediario', q: 'Num par de engrenagens ($i=4$), se $\\tau_1 = 10\\,\\text{N}\\cdot\\text{m}$ (ideal), qual o torque na saída $\\tau_2$?', gab: '$40\\,\\text{N}\\cdot\\text{m}$', res: 'Potência conservada: $\\tau_1\\omega_1 = \\tau_2\\omega_2$.' },
      { id: 'm6i3', nivel: 'intermediario', q: 'Três engrenagens em fila (A–B–C): se A gira horário, qual o sentido de C?', gab: 'Horário', res: 'A(H) → B(AH) → C(H).' },
      { id: 'm6i4', nivel: 'intermediario', q: 'Polia A ($r=0{,}1\\,\\text{m}$) parte do repouso com $\\alpha_A=6\\,\\text{rad/s}^2$, acoplada a B ($r=0{,}3\\,\\text{m}$). Ache $\\omega_B(5\\,\\text{s})$.', gab: '$10\\,\\text{rad/s}$', res: '$\\omega_A(5)=30 \\implies \\omega_B = 30/3 = 10\\,\\text{rad/s}$.' },
      { id: 'm6i5', nivel: 'intermediario', q: 'Um pneu de carro ($r=0{,}35\\,\\text{m}$) rola sem escorregar a $72\\,\\text{km/h}$ ($20\\,\\text{m/s}$). Ache $\\omega$.', gab: '$57{,}1\\,\\text{rad/s}$', res: '$\\omega = v/r = 20/0{,}35 = 57{,}14\\,\\text{rad/s}$.' },
      { id: 'm6i6', nivel: 'intermediario', q: 'Em dois estágios com reduções $2:1$ e $5:1$, qual a redução total?', gab: '$10:1$', res: '$2 \\times 5 = 10$.' },
      { id: 'm6d1', nivel: 'desafiador', q: 'Na transmissão por polia em degraus (A aciona B; B coaxial a C; C aciona D), $r_A=4, r_B=12, r_C=5, r_D=20\\,\\text{cm}$. Ache $\\omega_D/\\omega_A$.', gab: '$1/12 \\approx 0{,}083$', res: '$(4/12)\\times(5/20) = 1/3 \\times 1/4 = 1/12$.' },
      { id: 'm6d2', nivel: 'desafiador', q: 'Engrenagem motora ($r_1=0{,}1\\,\\text{m}$) tem $\\alpha_1=4t\\,\\text{rad/s}^2$. Ache $\\omega_2(3\\,\\text{s})$ se $r_2=0{,}25\\,\\text{m}$ (repouso).', gab: '$7{,}2\\,\\text{rad/s}$', res: '$\\omega_1(3)=[2t^2]_0^3=18 \\implies \\omega_2 = 18(0{,}1/0{,}25)=7{,}2$.' },
      { id: 'm6d3', nivel: 'desafiador', q: 'Em um disco de raio $R$ que rola sem deslizar a velocidade $v_{\\text{cm}}$, qual a velocidade do ponto mais alto?', gab: '$2 v_{\\text{cm}}$', res: 'Soma de translação $+v_{\\text{cm}}$ e rotação $+\\omega R = +v_{\\text{cm}}$.' },
      { id: 'm6d4', nivel: 'desafiador', q: 'Para a polia motora $r_1=0{,}1\\,\\text{m}$, $r_2=0{,}3\\,\\text{m}$ com escorregamento de $5\\%$ na correia, ache $\\omega_2$ se $\\omega_1=60\\,\\text{rad/s}$.', gab: '$19\\,\\text{rad/s}$', res: '$\\omega_2 = 0{,}95 \\times 60 \\times (0{,}1/0{,}3) = 19\\,\\text{rad/s}$.' }
    ]
  };
})();
