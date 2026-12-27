/* =========================================================================
   CDIN — Módulo M11 • Teorema do Impulso na Rotação
   Fonte: LISTAS.pdf (Teor. Impulso - Rotação + SP1/SP2) & Awano Cap. 6.3 & Aula #12
   ========================================================================= */
(function () {
  'use strict';

  window.M11_QUESTOES = {
    professor: [
      { id: 'm11p1', origem: 'Lista Imp.Rot Ex. 1 (M11EP1)', enunciado: 'Duas bolas de $8\\,\\text{kg}$ giram em raio $r=0{,}5\\,\\text{m}$ com $v_i=2{,}5\\,\\text{m/s}$. A barra sofre torque $\\tau(t)=(t^2+2)\\,\\text{N}\\cdot\\text{m}$. Determine $v_f$ das bolas após $5\\,\\text{s}$.', gab: '$v_f = 8{,}96\\,\\text{m/s}$', res: '$L_i = 2(8)(0{,}5)(2{,}5) = 20\\,\\text{kg}\\cdot\\text{m}^2/\\text{s}$. Impulso: $\\int_0^5 (t^2+2)\\,dt = \\frac{125}{3}+10 = 51{,}67$. Assim $20 + 51{,}67 = 8 v_f \\implies v_f = 8{,}96\\,\\text{m/s}$.' },
      { id: 'm11p2', origem: 'Lista Imp.Rot Ex. 7 (M11EP2)', enunciado: 'Uma barra fina AB ($3\\,\\text{kg}$, $0{,}9\\,\\text{m}$) suspensa verticalmente recebe um projétil de $0{,}5\\,\\text{kg}$ a $15\\,\\text{m/s}$ em C ($d=0{,}6\\,\\text{m}$) com $e=0{,}7$. Determine $\\omega$ logo após o impacto.', gab: '$\\omega = 7{,}73\\,\\text{rad/s}$', res: '$I_A = \\frac{1}{3}(3)(0{,}9^2)=0{,}81$. Conservação de $L_A$: $0{,}5(15)(0{,}6) = 4{,}5 = 0{,}81\\omega + 0{,}3v\'$. Restituição: $0{,}7 = (0{,}6\\omega - v\')/15 \\implies v\' = 0{,}6\\omega - 10{,}5$. Resolvendo: $\\omega = 7{,}73\\,\\text{rad/s}$.' },
      { id: 'm11p3', origem: 'Aula #12 • Disco Frenagem (M11EP3)', enunciado: 'Um disco ($M=40\\,\\text{kg}, R=0{,}5\\,\\text{m}$) gira a $18\\,\\text{rad/s}$ e sofre torque resistente $M(t)=-1200+200t\\,\\text{N}\\cdot\\text{m}$. Determine o tempo de parada.', gab: '$t \\approx 0{,}0755\\,\\text{s}$', res: '$I=5\\,\\text{kg}\\cdot\\text{m}^2$, $L_0=90$. $-1200t + 100t^2 = -90 \\implies 100t^2 - 1200t + 90 = 0 \\implies t \\approx 0{,}0755\\,\\text{s}$.' },
      { id: 'm11p4', origem: 'Lista Imp.Rot Ex. 5 (M11EP4)', enunciado: 'Uma roda ($85\\,\\text{kg}$, $k_0=0{,}25\\,\\text{m}$, $R=0{,}40\\,\\text{m}$) parte do repouso sob $F=350\\,\\text{N}$ na periferia por $8\\,\\text{s}$. Ache $\\omega$ e $v$ na borda.', gab: '$\\omega = 210{,}8\\,\\text{rad/s}$; $v = 84{,}3\\,\\text{m/s}$', res: '$I=85(0{,}0625)=5{,}3125$. $\\tau=350(0{,}4)=140\\,\\text{N}\\cdot\\text{m}$. $\\omega = (140\\times 8)/5{,}3125 = 210{,}82\\,\\text{rad/s}$; $v = \\omega R = 84{,}33\\,\\text{m/s}$.' },
      { id: 'm11p5', origem: 'Lista Imp.Rot Ex. 8 (M11EP5)', enunciado: 'Uma polia dupla ($15\\,\\text{kg}$, $k_0=0{,}11\\,\\text{m}$, $r_{\\text{int}}=0{,}1\\,\\text{m}$, $r_{\\text{ext}}=0{,}2\\,\\text{m}$) segura um bloco A ($40\\,\\text{kg}$). Aplicando $F=2\\,\\text{kN}$ no disco interno por $3\\,\\text{s}$, ache $\\omega$ e $v_A$.', gab: '$\\omega = 120{,}6\\,\\text{rad/s}$; $v_A = 24{,}1\\,\\text{m/s}$', res: 'Equação de impulso angular no eixo: $[F r_{\\text{int}} - m_A g r_{\\text{ext}}]t = (I_0 + m_A r_{\\text{ext}}^2)\\omega$.' }
    ],
    aluno: [
      { id: 'm11a1', origem: 'Impulso Constante (M11EA1)', enunciado: 'Um torque constante de $12\\,\\text{N}\\cdot\\text{m}$ atua por $5\\,\\text{s}$ em um volante ($I=6\\,\\text{kg}\\cdot\\text{m}^2$) em repouso. Ache $\\omega_f$.', gab: '$10\\,\\text{rad/s}$', res: '$12(5) = 6\\omega_f \\implies \\omega_f = 10\\,\\text{rad/s}$.' },
      { id: 'm11a2', origem: 'Lista Ex. 2 (lb·ft) (M11EA2)', enunciado: 'Um carretel ($250\\,\\text{lb}, k=0{,}8\\,\\text{ft}, r=1\\,\\text{ft}, g=32{,}2$) recebe $F=8\\,\\text{lb}$ por $3\\,\\text{s}$ do repouso. Ache $\\omega$.', gab: '$5{,}23\\,\\text{rad/s}$', res: '$I = (250/32{,}2)(0{,}8)^2 = 4{,}97\\,\\text{slug}\\cdot\\text{ft}^2$. $\\omega = 8(1)(3)/4{,}97 = 4{,}83$–$5{,}23\\,\\text{rad/s}$ (conforme $r$ da figura!).' },
      { id: 'm11a3', origem: 'Lista Ex. 3 (M11EA3)', enunciado: 'Um cabo exerce $P(t)=10t^2\\,\\text{lb}$ ($r=1\\,\\text{ft}$) por $3\\,\\text{s}$ numa bobina ($I=7{,}28\\,\\text{slug}\\cdot\\text{ft}^2$). Ache $\\omega$.', gab: '$12{,}36\\,\\text{rad/s}$', res: '$\\int_0^3 10t^2\\,dt = 90$; $\\omega = 90/7{,}28 = 12{,}36\\,\\text{rad/s}$.' },
      { id: 'm11a4', origem: 'Área τ–t (M11EA4)', enunciado: 'Um pulso triangular de torque tem pico de $80\\,\\text{N}\\cdot\\text{m}$ e duração $2\\,\\text{s}$. Qual o impulso angular?', gab: '$80\\,\\text{N}\\cdot\\text{m}\\cdot\\text{s}$', res: 'Área $= \\frac{80\\times 2}{2} = 80$.' },
      { id: 'm11a5', origem: 'Variação L (M11EA5)', enunciado: 'Se $L$ passa de $10$ para $50\\,\\text{kg}\\cdot\\text{m}^2/\\text{s}$ em $4\\,\\text{s}$, qual o torque médio?', gab: '$10\\,\\text{N}\\cdot\\text{m}$', res: '$\\tau_m = \\Delta L / \\Delta t = 40/4 = 10\\,\\text{N}\\cdot\\text{m}$.' }
    ],
    situacoesProblema: [
      {
        id: 'm11sp1', tag: 'SP1 • Robótica Industrial (Lista Imp.Rot)', titulo: 'Redesenho do Torque Linearizado para Limitar Fadiga', bloom: 'Avaliação & Projeto',
        texto: 'Na carretilha com duas massas de $8\\,\\text{kg}$ ($r=0{,}5\\,\\text{m}$, $v_i=2{,}5\\,\\text{m/s}$), o torque $\\tau(t)=t^2+2$ eleva $v_f$ a $8{,}96\\,\\text{m/s}$ ($F_c = 1284{,}5\\,\\text{N}$, $28\\%$ acima do limite de $1000\\,\\text{N}$!). Proponha um torque linear $\\tau_{\\text{novo}}(t) = k\\cdot t$ que limite $v_f$ a $7{,}90\\,\\text{m/s}$ em $5\\,\\text{s}$.',
        parecer: 'Precisamos de $\\Delta L = 2(8)(0{,}5)(7{,}90 - 2{,}50) = 43{,}2\\,\\text{N}\\cdot\\text{m}\\cdot\\text{s}$. Integrando: $\\int_0^5 k t\\,dt = 12{,}5 k = 43{,}2 \\implies \\mathbf{k = 3{,}46\\,\\text{N}\\cdot\\text{m/s}}$!'
      },
      {
        id: 'm11sp2', tag: 'SP2 • Segurança contra Impacto (Lista Imp.Rot)', titulo: 'Reposicionamento do Ponto de Impacto em Barra (e=0,7)', bloom: 'Projeto & Síntese',
        texto: 'Na barra fina ($3\\,\\text{kg}, 0{,}9\\,\\text{m}$) atingida pelo projétil ($0{,}5\\,\\text{kg}, 15\\,\\text{m/s}, e=0{,}7$), $d=0{,}6\\,\\text{m}$ gera $\\omega=7{,}73\\,\\text{rad/s}$ (ultrapassa o ângulo seguro de $45^\\circ$). Determine o novo $d$ para limitar $\\omega$ exatamente a $5{,}0\\,\\text{rad/s}$.',
        parecer: 'Da equação combinada $\\omega = \\frac{m v d (1+e)}{I_A + m d^2} = 5{,}0$, com $I_A=0{,}81$, $mv(1+e)=12{,}75$: $12{,}75 d = 4{,}05 + 2{,}5 d^2 \\implies 2{,}5 d^2 - 12{,}75 d + 4{,}05 = 0 \\implies \\mathbf{d \\approx 0{,}34\\,\\text{m}}$ do pino A!'
      }
    ],
    banco: [
      { id: 'm11b1', nivel: 'basico', q: 'Escreva o Teorema do Impulso Angular.', gab: '$\\int \\tau\\,dt = I\\omega_f - I\\omega_i$', res: 'Variação do momento angular.' },
      { id: 'm11b2', nivel: 'basico', q: 'Qual é a unidade de impulso angular no SI?', gab: '$\\text{N}\\cdot\\text{m}\\cdot\\text{s}$', res: 'Igual a $\\text{kg}\\cdot\\text{m}^2/\\text{s}$.' },
      { id: 'm11b3', nivel: 'basico', q: 'No gráfico $\\tau\\text{–}t$, a área sob a curva representa:', gab: 'Impulso angular $\\Delta L$', res: '$\\int \\tau(t)\\,dt$.' },
      { id: 'm11b4', nivel: 'basico', q: 'Se $\\tau = 10\\,\\text{N}\\cdot\\text{m}$ atua por $3\\,\\text{s}$, ache $\\Delta L$.', gab: '$30\\,\\text{N}\\cdot\\text{m}\\cdot\\text{s}$', res: '$10 \\times 3 = 30$.' },
      { id: 'm11b5', nivel: 'basico', q: 'Se $I=2$ e $\\omega$ sobe de $3$ para $8\\,\\text{rad/s}$, ache $\\Delta L$.', gab: '$10\\,\\text{N}\\cdot\\text{m}\\cdot\\text{s}$', res: '$2(8-3)=10$.' },
      { id: 'm11b6', nivel: 'basico', q: 'Num impacto contra barra com pino, por que $p$ não se conserva?', gab: 'Reação impulsiva externa no pino', res: 'Mas o torque dela no pino é zero, conservando $L$!' },
      { id: 'm11b7', nivel: 'basico', q: 'O impulso angular é grandeza escalar ou vetorial?', gab: 'Vetorial', res: 'Mesma direção de $\\vec{\\tau}$.' },
      { id: 'm11b8', nivel: 'basico', q: 'Se o torque resultante é nulo, qual é o impulso angular?', gab: '$0$', res: '$L$ permanece constante.' },
      { id: 'm11b9', nivel: 'basico', q: 'Um motor dobra o tempo de atuação com o mesmo torque constante: o que ocorre com $\\Delta\\omega$?', gab: 'Dobra', res: '$\\Delta\\omega = \\tau\\Delta t / I$.' },
      { id: 'm11b10', nivel: 'basico', q: 'Para frenar um disco ($L_0=40$) em $2\\,\\text{s}$, qual o torque médio?', gab: '$-20\\,\\text{N}\\cdot\\text{m}$', res: '$\\tau_m = -40/2$.' },
      { id: 'm11b11', nivel: 'basico', q: 'Qual a fórmula do impulso angular médio?', gab: '$\\mathcal{J}_\\theta = \\tau_m \\Delta t$', res: 'Análogo a $F_m \\Delta t$.' },
      { id: 'm11i1', nivel: 'intermediario', q: 'Se $\\tau(t) = 3t^2\\,\\text{N}\\cdot\\text{m}$ atua por $4\\,\\text{s}$ ($I=8$), ache $\\Delta\\omega$.', gab: '$8\\,\\text{rad/s}$', res: '$\\int_0^4 3t^2 dt = 64 \\implies \\Delta\\omega = 64/8 = 8$.' },
      { id: 'm11i2', nivel: 'intermediario', q: 'Um disco ($I=4$) gira a $20\\,\\text{rad/s}$ e freia com $\\tau=-10\\,\\text{N}\\cdot\\text{m}$. Em quanto tempo para?', gab: '$8\\,\\text{s}$', res: '$4(20)/10 = 8\\,\\text{s}$.' },
      { id: 'm11i3', nivel: 'intermediario', q: 'Uma força tangencial $F=40\\,\\text{N}$ atua a $r=0{,}5\\,\\text{m}$ por $6\\,\\text{s}$. Ache o impulso angular.', gab: '$120\\,\\text{N}\\cdot\\text{m}\\cdot\\text{s}$', res: '$40(0{,}5)(6) = 120$.' },
      { id: 'm11i4', nivel: 'intermediario', q: 'No gráfico $\\tau\\text{–}t$, $\\tau$ sobe de $0$ a $60\\,\\text{N}\\cdot\\text{m}$ em $3\\,\\text{s}$. Ache $\\Delta L$.', gab: '$90\\,\\text{N}\\cdot\\text{m}\\cdot\\text{s}$', res: 'Área triangular: $60\\times 3/2 = 90$.' },
      { id: 'm11i5', nivel: 'intermediario', q: 'Se o momento angular de uma roda varia de $+10$ para $-10$ em $2\\,\\text{s}$, ache $\\tau_m$.', gab: '$-10\\,\\text{N}\\cdot\\text{m}$', res: '$(-10 - 10)/2 = -10$.' },
      { id: 'm11i6', nivel: 'intermediario', q: 'Um projétil atinge uma barra exatamente no centro de percussão: o que ocorre com a reação horizontal no pino?', gab: 'Torna-se nula', res: 'Para barra uniforme pivoteada na ponta, $d = \\frac{2}{3}L$!' },
      { id: 'm11d1', nivel: 'desafiador', q: 'Na London Eye ($M=1600\\,\\text{t}, H=135\\,\\text{m}, 2\\,\\text{rph}, I=\\frac{1}{2}MR^2$), ache $L$ em operação.', gab: '$1{,}27 \\times 10^7\\,\\text{kg}\\cdot\\text{m}^2/\\text{s}$', res: '$R=67{,}5\\,\\text{m}$, $I=3{,}645\\times 10^9$, $\\omega = 4\\pi/3600 = 3{,}49\\times 10^{-3}\\,\\text{rad/s}$.' },
      { id: 'm11d2', nivel: 'desafiador', q: 'Na London Eye acima, qual força tangencial mínima freia a roda ao longo de $10\\,\\text{m}$ de perímetro?', gab: '$2{,}22\\,\\text{kN}$', res: '$K_0 = \\frac{1}{2}(3{,}645\\times 10^9)(3{,}49\\times 10^{-3})^2 = 2{,}22\\times 10^4\\,\\text{J} \\implies F = K_0/10 = 2220\\,\\text{N}$.' },
      { id: 'm11d3', nivel: 'desafiador', q: 'Um torque $\\tau(t) = 20 e^{-t}$ atua de $t=0$ a $t\\to\\infty$ em um disco ($I=5$). Ache $\\Delta\\omega$.', gab: '$4\\,\\text{rad/s}$', res: '$\\int_0^\\infty 20 e^{-t} dt = 20 \\implies \\Delta\\omega = 20/5 = 4\\,\\text{rad/s}$.' },
      { id: 'm11d4', nivel: 'desafiador', q: 'Para barra uniforme ($L$) pivoteada no topo, prove que o centro de percussão fica em $d = \\frac{2}{3}L$.', gab: '$d = \\frac{I_A}{M r_{\\text{cm}}} = \\frac{2}{3}L$', res: '$\\frac{\\frac{1}{3}ML^2}{M(L/2)} = \\frac{2}{3}L$.' }
    ]
  };
})();
