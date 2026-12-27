/* =========================================================================
   CDIN — Módulo M10 • Momento Angular & Conservação
   Fonte: LISTAS.pdf (Momento Angular) & Awano Cap. 6.1–6.2 & Aula #11
   ========================================================================= */
(function () {
  'use strict';

  window.M10_QUESTOES = {
    professor: [
      { id: 'm10p1', origem: 'Aula #11 • Plataforma (M10EP1)', enunciado: 'Um volante ($I_p=4\\,\\text{kg}\\cdot\\text{m}^2$) gira a $2{,}0\\,\\text{rad/s}$ com duas massas de $3\\,\\text{kg}$ a $r_0=1{,}2\\,\\text{m}$. Quando puxadas para $r_f=0{,}4\\,\\text{m}$, determine $\\omega_f$ e $\\Delta K$.', gab: '$\\omega_f = 5{,}10\\,\\text{rad/s}$; $\\Delta K = +39{,}2\\,\\text{J}$', res: '$I_0 = 4 + 6(1{,}44)=12{,}64$; $L=25{,}28$; $I_f = 4 + 6(0{,}16)=4{,}96$; $\\omega_f = 25{,}28/4{,}96 = 5{,}10\\,\\text{rad/s}$; $K_0=25{,}3\\,\\text{J}$, $K_f=64{,}5\\,\\text{J}$.' },
      { id: 'm10p2', origem: 'Awano Cap. 6 Ex. 1 (M10EP2)', enunciado: 'Um disco ($I_1=2\\,\\text{kg}\\cdot\\text{m}^2$) gira a $10\\,\\text{rad/s}$ sem atrito. Solta-se sobre ele um segundo disco parado ($I_2=3\\,\\text{kg}\\cdot\\text{m}^2$). Ache $\\omega_f$ e a energia dissipada.', gab: '$\\omega_f = 4\\,\\text{rad/s}$; $\\Delta K = -60\\,\\text{J}$', res: '$2(10) = (2+3)\\omega_f \\implies \\omega_f = 4\\,\\text{rad/s}$. $K_i = 100\\,\\text{J}$, $K_f = 40\\,\\text{J}$.' },
      { id: 'm10p3', origem: 'Partícula 3D (Lista Ex. 2) (M10EP3)', enunciado: 'Uma partícula de $2\\,\\text{kg}$ move-se com $\\vec{v} = (-2\\hat{i} - 4\\hat{j} + 3\\hat{k})\\,\\text{m/s}$ na posição $\\vec{r} = (1\\hat{i} + 2\\hat{j})\\,\\text{m}$. Calcule $\\vec{L} = \\vec{r}\\times m\\vec{v}$.', gab: '$\\vec{L} = (12\\hat{i} - 6\\hat{j})\\,\\text{kg}\\cdot\\text{m}^2/\\text{s}$', res: '$m\\vec{v}=(-4,-8,6)$; produto vetorial $(2\\cdot 6 - 0, 0 - 1\\cdot 6, 1(-8)-2(-4)) = (12, -6, 0)$.' },
      { id: 'm10p4', origem: 'Patinador (M10EP4)', enunciado: 'Um patinador com braços abertos ($I=4{,}5\\,\\text{kg}\\cdot\\text{m}^2$) gira a $1{,}2\\,\\text{rev/s}$. Ao fechá-los ($I=1{,}5\\,\\text{kg}\\cdot\\text{m}^2$), qual sua nova rotação?', gab: '$3{,}6\\,\\text{rev/s}$ ($22{,}6\\,\\text{rad/s}$)', res: '$4{,}5(1{,}2) = 1{,}5 f_f \\implies f_f = 3{,}6\\,\\text{rev/s}$.' },
      { id: 'm10p5', origem: 'Órbita / Kepler (M10EP5)', enunciado: 'Um satélite em órbita elíptica está $2\\times$ mais rápido no perigeu que no apogeu. Qual a razão das distâncias $r_{\\text{apogeu}}/r_{\\text{perigeu}}$?', gab: '$2$', res: 'Por conservação de $L = mvr$, $v_p r_p = v_a r_a$.' }
    ],
    aluno: [
      { id: 'm10a1', origem: 'Definição Escalar (M10EA1)', enunciado: 'Um volante de $I=3\\,\\text{kg}\\cdot\\text{m}^2$ gira a $8\\,\\text{rad/s}$. Qual seu momento angular $L$?', gab: '$24\\,\\text{kg}\\cdot\\text{m}^2/\\text{s}$', res: '$L = I\\omega = 3\\times 8 = 24$.' },
      { id: 'm10a2', origem: 'Partícula (M10EA2)', enunciado: 'Uma massa de $2\\,\\text{kg}$ move-se a $5\\,\\text{m/s}$ em linha reta a distância perpendicular de $3\\,\\text{m}$ de um pino O. Ache $L_O$.', gab: '$30\\,\\text{kg}\\cdot\\text{m}^2/\\text{s}$', res: '$L_O = mv d_\\perp = 2(5)(3) = 30$.' },
      { id: 'm10a3', origem: 'Conservação (M10EA3)', enunciado: 'Se $I$ dobra num sistema isolado rotativo, o que acontece com $\\omega$?', gab: 'Cai pela metade', res: '$L = I\\omega$ constante.' },
      { id: 'm10a4', origem: 'Lista Ex. 1 (M10EA4)', enunciado: 'O momento angular de um sistema permanece constante quando:', gab: 'A resultante dos torques externos é nula', res: '$\\sum \\vec{\\tau}_{\\text{ext}} = d\\vec{L}/dt = 0$.' },
      { id: 'm10a5', origem: 'Energia (M10EA5)', enunciado: 'Se $L=10\\,\\text{kg}\\cdot\\text{m}^2/\\text{s}$ e $I=2\\,\\text{kg}\\cdot\\text{m}^2$, ache $K_{\\text{rot}}$.', gab: '$25\\,\\text{J}$', res: '$K = L^2 / (2I) = 100/4 = 25\\,\\text{J}$.' }
    ],
    situacoesProblema: [
      {
        id: 'm10sp1', tag: 'SP1 • Volante Industrial (Aula #11)', titulo: 'Carro de Inspeção em Deslocamento Radial', bloom: 'Avaliação & Segurança',
        texto: 'Se as massas móveis ($2\\times 3\\,\\text{kg}$) forem trazidas de $r_0=1{,}2\\,\\text{m}$ para $r_f=0{,}4\\,\\text{m}$ num volante ($I_p=4\\,\\text{kg}\\cdot\\text{m}^2$, $\\omega_0=2\\,\\text{rad/s}$), verifique se $\\omega_f$ respeita o limite de $4{,}5\\,\\text{rad/s}$ e ache o raio mínimo seguro.',
        parecer: 'Em $r_f=0{,}4\\,\\text{m}$, $\\omega_f = \\mathbf{5{,}10\\,\\text{rad/s}} > 4{,}5\\,\\text{rad/s}$ (<strong>excede!</strong>). Para limitar em $4{,}5\\,\\text{rad/s}$: $I_{\\min} = L/4{,}5 = 25{,}28/4{,}5 = 5{,}62\\,\\text{kg}\\cdot\\text{m}^2 \\implies 4 + 6r^2 = 5{,}62 \\implies \\mathbf{r_{\\min} = 0{,}52\\,\\text{m}}$.'
      },
      {
        id: 'm10sp2', tag: 'SP2 • Embreagem Rotativa', titulo: 'Acoplamento de Dois Discos Coaxiais', bloom: 'Análise & Energia',
        texto: 'Quando o disco motor ($I_1=2$, $\\omega_1=10$) acopla-se por atrito ao disco parado ($I_2=3$), a energia cai de $100\\,\\text{J}$ para $40\\,\\text{J}$ ($60\\%$ perdida!). Explique para onde foi essa energia e por que o atrito interno não impediu a conservação de $L$.',
        parecer: 'Os torques de atrito entre os discos são <strong>internos</strong> (par ação–reação, soma nula!), logo $L$ conserva-se. Já a energia perdida ($60\\,\\text{J}$) transforma-se em calor na superfície da embreagem!'
      }
    ],
    banco: [
      { id: 'm10b1', nivel: 'basico', q: 'Escreva a fórmula escalar de $L$ para corpo rígido.', gab: '$L = I\\omega$', res: 'Análogo a $p = mv$.' },
      { id: 'm10b2', nivel: 'basico', q: 'Fórmula vetorial de $L$ para uma partícula:', gab: '$\\vec{L} = \\vec{r}\\times\\vec{p}$', res: 'Produto vetorial.' },
      { id: 'm10b3', nivel: 'basico', q: 'Unidade de $L$ no SI:', gab: '$\\text{kg}\\cdot\\text{m}^2/\\text{s}$', res: 'Igual a $\\text{N}\\cdot\\text{m}\\cdot\\text{s}$.' },
      { id: 'm10b4', nivel: 'basico', q: 'Relação entre torque externo e $L$:', gab: '$\\vec{\\tau}_{\\text{ext}} = d\\vec{L}/dt$', res: '2ª Lei na forma angular geral.' },
      { id: 'm10b5', nivel: 'basico', q: 'Quando $\\sum \\vec{\\tau}_{\\text{ext}} = 0$, o que se conserva?', gab: 'Momento angular $\\vec{L}$', res: '$L_i = L_f$.' },
      { id: 'm10b6', nivel: 'basico', q: 'Reduzindo $I$ pela metade ($\\tau_{\\text{ext}}=0$), $\\omega$:', gab: 'Dobra', res: '$I\\omega$ cte.' },
      { id: 'm10b7', nivel: 'basico', q: 'Na situação acima, a energia cinética $K$:', gab: 'Dobra', res: '$K = L^2 / (2I)$.' },
      { id: 'm10b8', nivel: 'basico', q: 'Qual é o sentido do vetor $\\vec{L}$ na rotação anti-horária (no plano da tela)?', gab: 'Saindo da tela (regra da mão direita)', res: 'Eixo perpendicular ao plano.' },
      { id: 'm10b9', nivel: 'basico', q: 'Uma partícula movendo-se em linha reta pode ter $L \\neq 0$?', gab: 'Sim (se a linha não passar pela origem)', res: '$L = mv d_\\perp$.' },
      { id: 'm10b10', nivel: 'basico', q: 'Se $I=5$ e $\\omega=6\\,\\text{rad/s}$, ache $L$.', gab: '$30\\,\\text{kg}\\cdot\\text{m}^2/\\text{s}$', res: '$5\\times 6=30$.' },
      { id: 'm10b11', nivel: 'basico', q: 'Qual grandeza de rotação é análoga à massa na translação?', gab: 'Momento de inércia $I$', res: 'Inércia rotacional.' },
      { id: 'm10i1', nivel: 'intermediario', q: 'Disco A ($I=1, \\omega=12$) acopla em B ($I=3, \\omega=0$). Ache $\\omega_f$.', gab: '$3\\,\\text{rad/s}$', res: '$12 / (1+3) = 3$.' },
      { id: 'm10i2', nivel: 'intermediario', q: 'Na questão anterior, qual fração de $K$ foi perdida?', gab: '$75\\%$', res: '$K_i=72\\,\\text{J}$; $K_f=18\\,\\text{J}$.' },
      { id: 'm10i3', nivel: 'intermediario', q: 'Se $L(t) = 4t^2 + 3t$, ache o torque $\\tau(2)$.', gab: '$19\\,\\text{N}\\cdot\\text{m}$', res: '$\\tau = dL/dt = 8t+3 \\implies 19$.' },
      { id: 'm10i4', nivel: 'intermediario', q: 'Pessoa ($I=6$) gira a $2\\,\\text{rad/s}$ e fecha os braços ($I=2$). Ache $\\omega_f$.', gab: '$6\\,\\text{rad/s}$', res: '$6(2)/2 = 6$.' },
      { id: 'm10i5', nivel: 'intermediario', q: 'Um satélite reduz seu raio orbital em $3\\times$ sob força central. Sua velocidade:', gab: 'Triplica', res: 'Força central gera torque nulo!' },
      { id: 'm10i6', nivel: 'intermediario', q: 'Bola de $0{,}5\\,\\text{kg}$ a $4\\,\\text{m/s}$ atinge e gruda na borda de disco parado ($I=0{,}8, R=0{,}4$). Ache $\\omega_f$.', gab: '$0{,}91\\,\\text{rad/s}$', res: '$0{,}5(4)(0{,}4) = (0{,}8 + 0{,}5\\times 0{,}16)\\omega_f \\implies 0{,}8/0{,}88$.' },
      { id: 'm10d1', nivel: 'desafiador', q: 'Dois discos ($I_1=2, \\omega_1=+8$ e $I_2=4, \\omega_2=-2$) acoplam-se. Ache $\\omega_f$.', gab: '$+1{,}33\\,\\text{rad/s}$', res: '$(16-8)/6 = 8/6 = 1{,}33\\,\\text{rad/s}$.' },
      { id: 'm10d2', nivel: 'desafiador', q: 'Mostre que $K = L^2 / (2I)$ e explique por que $\\Delta K > 0$ quando o patinador fecha os braços.', gab: 'Trabalho interno radial positivo', res: 'Puxar as massas contra a tendência centrífuga injeta energia.' },
      { id: 'm10d3', nivel: 'desafiador', q: 'Um projétil ($m, v$) gruda na ponta de uma barra vertical ($M, L$) pivoteada no topo. Ache $\\omega_f$.', gab: '$\\omega_f = \\frac{mvL}{\\frac{1}{3}ML^2 + mL^2}$', res: 'Conservação de $L$ em torno do pino.' },
      { id: 'm10d4', nivel: 'desafiador', q: 'Se $\\vec{r}=(2,0,0)$ e $\\vec{F}=(0,10,0)$, qual é a direção de $\\vec{\\tau}=d\\vec{L}/dt$?', gab: '$+\\hat{k}$ ($20\\hat{k}\\,\\text{N}\\cdot\\text{m}$)', res: 'Produto vetorial $\\hat{i}\\times\\hat{j}=+\\hat{k}$.' }
    ]
  };
})();
