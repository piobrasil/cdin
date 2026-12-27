/* =========================================================================
   CDIN — Módulo M8 • Teorema dos Eixos Paralelos (Steiner)
   Fonte: LISTAS.pdf (Momento de Inércia) & Awano Cap. 5.1.3 & Aula #9
   ========================================================================= */
(function () {
  'use strict';

  window.M8_QUESTOES = {
    professor: [
      { id: 'm8p1', origem: 'Aula #9 • Placa Excêntrica (M8EP1)', enunciado: 'Uma placa retangular metálica ($M=8\\,\\text{kg}$, $1{,}20\\,\\text{m}\\times 0{,}40\\,\\text{m}$) gira em torno de eixo paralelo ao centroidal, deslocado $d=0{,}50\\,\\text{m}$ do CM. Calcule $I_{\\text{cm}}$ e $I$.', gab: '$I_{\\text{cm}}=1{,}067\\,\\text{kg}\\cdot\\text{m}^2$; $I=3{,}067\\,\\text{kg}\\cdot\\text{m}^2$', res: '$I_{\\text{cm}}=\\frac{8(1{,}44+0{,}16)}{12}=1{,}067$. Steiner: $I = 1{,}067 + 8(0{,}25) = 3{,}067\\,\\text{kg}\\cdot\\text{m}^2$.' },
      { id: 'm8p2', origem: 'Lista Inérc. Ex. 4 (M8EP2)', enunciado: 'Uma barra BCA de $2{,}5\\,\\text{kg}$ e comprimento $L$ suporta dois discos de $5\\,\\text{kg}$ cada em suas extremidades. Explique como aplicar Steiner para achar $I_C$ ($11{,}15\\,\\text{kg}\\cdot\\text{m}^2$).', gab: '$I_C = I_{\\text{barra,C}} + 2(I_{\\text{disco,cm}} + m_d d^2)$', res: 'Cada disco contribui com seu momento próprio $\\frac{1}{2}mr^2$ somado ao termo de translação $md^2$ até o pino C!' },
      { id: 'm8p3', origem: 'Disco pela Borda (M8EP3)', enunciado: 'Determine o momento de inércia de um disco homogêneo ($M$, $R$) em torno de um eixo perpendicular passando pela sua borda.', gab: '$I = \\frac{3}{2}MR^2$', res: '$I = \\frac{1}{2}MR^2 + MR^2 = \\frac{3}{2}MR^2$.' },
      { id: 'm8p4', origem: 'Esfera Tangente (M8EP4)', enunciado: 'Ache $I$ de uma esfera maciça ($M=5\\,\\text{kg}$, $R=0{,}2\\,\\text{m}$) em torno de um eixo tangente à sua superfície.', gab: '$I = \\frac{7}{5}MR^2 = 0{,}28\\,\\text{kg}\\cdot\\text{m}^2$', res: '$I = \\frac{2}{5}MR^2 + MR^2 = \\frac{7}{5}(5)(0{,}04) = 0{,}28\\,\\text{kg}\\cdot\\text{m}^2$.' },
      { id: 'm8p5', origem: 'Pêndulo Composto (M8EP5)', enunciado: 'Um pêndulo tem barra fina ($3\\,\\text{kg}, 1\\,\\text{m}$) articulada na ponta e disco ($5\\,\\text{kg}, R=0{,}2\\,\\text{m}$) soldado na outra extremidade. Ache $I$ no pivô.', gab: '$I = 6{,}10\\,\\text{kg}\\cdot\\text{m}^2$', res: 'Barra: $\\frac{1}{3}(3)(1)=1{,}0$. Disco: $\\frac{1}{2}(5)(0{,}04) + 5(1^2) = 0{,}1+5{,}0=5{,}1$. Total: $6{,}10\\,\\text{kg}\\cdot\\text{m}^2$.' }
    ],
    aluno: [
      { id: 'm8a1', origem: 'Steiner Barra (M8EA1)', enunciado: 'Uma barra ($M=4\\,\\text{kg}, L=2\\,\\text{m}$) tem $I_{\\text{cm}}=1{,}33\\,\\text{kg}\\cdot\\text{m}^2$. Ache $I$ a $d=0{,}5\\,\\text{m}$ do centro.', gab: '$2{,}33\\,\\text{kg}\\cdot\\text{m}^2$', res: '$I = 1{,}33 + 4(0{,}25) = 2{,}33$.' },
      { id: 'm8a2', origem: 'Anel pela Borda (M8EA2)', enunciado: 'Calcule $I$ de um anel fino ($M=2\\,\\text{kg}, R=0{,}5\\,\\text{m}$) em torno de um eixo perpendicular passando pela borda.', gab: '$1{,}0\\,\\text{kg}\\cdot\\text{m}^2$', res: '$I = MR^2 + MR^2 = 2MR^2 = 1{,}0$.' },
      { id: 'm8a3', origem: 'Inverso de Steiner (M8EA3)', enunciado: 'Um corpo de $10\\,\\text{kg}$ tem $I=5{,}0\\,\\text{kg}\\cdot\\text{m}^2$ num eixo a $d=0{,}5\\,\\text{m}$ do CM. Ache $I_{\\text{cm}}$.', gab: '$2{,}5\\,\\text{kg}\\cdot\\text{m}^2$', res: '$I_{\\text{cm}} = I - Md^2 = 5{,}0 - 10(0{,}25) = 2{,}5$.' },
      { id: 'm8a4', origem: 'Conceitual (M8EA4)', enunciado: 'É possível usar $I_2 = I_1 + Md^2$ entre dois eixos paralelos que NÃO passam pelo CM?', gab: 'Não!', res: 'Um dos eixos deve obrigatoriamente passar pelo centro de massa.' },
      { id: 'm8a5', nivel: 'basico', origem: 'Mínimo (M8EA5)', enunciado: 'Entre todos os eixos paralelos a uma direção, onde $I$ é mínimo?', gab: 'No centro de massa (CM)', res: 'Pois $Md^2 \\ge 0$ sempre.' }
    ],
    situacoesProblema: [
      {
        id: 'm8sp1', tag: 'SP1 • Módulo de Inspeção (Aula #9)', titulo: 'Impacto da Excentricidade em Placa Rotativa', bloom: 'Análise & Projeto',
        texto: 'Na placa ($1{,}20\\times 0{,}40\\,\\text{m}$, $M=8\\,\\text{kg}$), deslocar o eixo em $0{,}50\\,\\text{m}$ aumentou $I$ de $1{,}067$ para $3{,}067\\,\\text{kg}\\cdot\\text{m}^2$ ($+188\\%$). Calcule o novo torque exigido para $\\alpha=2\\,\\text{rad/s}^2$ e discuta os esforços no mancal.',
        parecer: 'No CM: $\\tau = 2{,}13\\,\\text{N}\\cdot\\text{m}$. Excêntrico: $\\tau = \\mathbf{6{,}13\\,\\text{N}\\cdot\\text{m}}$ (quase $3\\times$ maior!), além de gerar força centrífuga desbalanceada $F = M\\omega^2 d$ sobre o eixo e vibração mecânica.'
      },
      {
        id: 'm8sp2', tag: 'SP2 • Corpo com Furo Excêntrico', titulo: 'Remoção de Massa e Redução de Inércia', bloom: 'Síntese & Modelagem',
        texto: 'Um disco cheio de $R=0{,}4\\,\\text{m}$ e massa superficial $\\sigma=10\\,\\text{kg/m}^2$ recebe um furo circular de raio $r=0{,}1\\,\\text{m}$ centrado a $d=0{,}2\\,\\text{m}$ do centro. Use Steiner + superposição para achar $I$ no centro do disco grande.',
        parecer: 'Disco cheio: $M_1=5{,}03\\,\\text{kg}$, $I_1=0{,}402$. Furo: $M_2=0{,}314\\,\\text{kg}$, $I_{2,\\text{centro}} = \\frac{1}{2}M_2 r^2 + M_2 d^2 = 0{,}00157 + 0{,}01257 = 0{,}0141$. Assim $I_{\\text{liq}} = I_1 - I_2 \\approx \\mathbf{0{,}388\\,\\text{kg}\\cdot\\text{m}^2}$.'
      }
    ],
    banco: [
      { id: 'm8b1', nivel: 'basico', q: 'Escreva a fórmula do Teorema dos Eixos Paralelos (Steiner).', gab: '$I = I_{\\text{cm}} + Md^2$', res: 'Relaciona eixo no CM com eixo paralelo a distância $d$.' },
      { id: 'm8b2', nivel: 'basico', q: 'O que representa a variável $d$ em Steiner?', gab: 'Distância perpendicular entre os dois eixos', res: 'Nunca a distância diagonal.' },
      { id: 'm8b3', nivel: 'basico', q: 'Steiner serve para eixos perpendiculares entre si?', gab: 'Não (apenas paralelos)', res: 'Por isso chama-se Teorema dos Eixos Paralelos.' },
      { id: 'm8b4', nivel: 'basico', q: 'Quando $d = 0$, quanto vale $I$?', gab: '$I_{\\text{cm}}$', res: 'Valor mínimo possível.' },
      { id: 'm8b5', nivel: 'basico', q: 'Aumentando $d$, $I$ sempre aumenta ou pode diminuir?', gab: 'Sempre aumenta', res: '$Md^2$ é sempre positivo.' },
      { id: 'm8b6', nivel: 'basico', q: 'Barra ($M, L$): usando Steiner, quanto vale $I$ numa ponta?', gab: '$\\frac{1}{3}ML^2$', res: '$\\frac{1}{12} + \\frac{1}{4} = \\frac{1}{3}$.' },
      { id: 'm8b7', nivel: 'basico', q: 'Disco ($M, R$): usando Steiner, quanto vale $I$ na borda?', gab: '$\\frac{3}{2}MR^2$', res: '$\\frac{1}{2} + 1 = \\frac{3}{2}$.' },
      { id: 'm8b8', nivel: 'basico', q: 'Esfera maciça ($M, R$): $I$ num eixo tangente vale:', gab: '$\\frac{7}{5}MR^2$', res: '$\\frac{2}{5} + 1 = \\frac{7}{5}$.' },
      { id: 'm8b9', nivel: 'basico', q: 'Anel fino ($M, R$): $I$ num eixo perpendicular na borda vale:', gab: '$2MR^2$', res: '$1 + 1 = 2$.' },
      { id: 'm8b10', nivel: 'basico', q: 'Para furos em corpos compostos, o termo $I_{\\text{furo}}$ é somado ou subtraído?', gab: 'Subtraído', res: 'Princípio da superposição.' },
      { id: 'm8b11', nivel: 'basico', q: 'Qual a unidade do termo $Md^2$?', gab: '$\\text{kg}\\cdot\\text{m}^2$', res: 'Mesma unidade de $I_{\\text{cm}}$.' },
      { id: 'm8i1', nivel: 'intermediario', q: 'Disco de $6\\,\\text{kg}$ e $R=0{,}3\\,\\text{m}$ gira em eixo a $0{,}2\\,\\text{m}$ do centro. Ache $I$.', gab: '$0{,}51\\,\\text{kg}\\cdot\\text{m}^2$', res: '$0{,}27 + 6(0{,}04) = 0{,}51$.' },
      { id: 'm8i2', nivel: 'intermediario', q: 'Barra ($2\\,\\text{kg}, 1{,}2\\,\\text{m}$) gira em eixo a $0{,}3\\,\\text{m}$ do CM. Ache $I$.', gab: '$0{,}42\\,\\text{kg}\\cdot\\text{m}^2$', res: '$0{,}24 + 2(0{,}09) = 0{,}42$.' },
      { id: 'm8i3', nivel: 'intermediario', q: 'Se $I$ na borda de um cilindro é $12\\,\\text{kg}\\cdot\\text{m}^2$, qual é $I_{\\text{cm}}$?', gab: '$4\\,\\text{kg}\\cdot\\text{m}^2$', res: '$I_{\\text{borda}} = 3 I_{\\text{cm}}$.' },
      { id: 'm8i4', nivel: 'intermediario', q: 'Qual distância $d$ faz $I$ de um disco dobrar em relação a $I_{\\text{cm}}$?', gab: '$d = R/\\sqrt{2}$', res: '$Md^2 = \\frac{1}{2}MR^2 \\implies d = R/\\sqrt{2}$.' },
      { id: 'm8i5', nivel: 'intermediario', q: 'Se $I_A = 10$ ($d_A=1\\,\\text{m}$ do CM) e $M=4\\,\\text{kg}$, qual $I_B$ ($d_B=2\\,\\text{m}$ do CM)?', gab: '$22\\,\\text{kg}\\cdot\\text{m}^2$', res: '$I_{\\text{cm}}=10-4=6$; $I_B = 6 + 4(4) = 22$.' },
      { id: 'm8i6', nivel: 'intermediario', q: 'Placa quadrada ($M, a$) gira por um canto perpendicular à placa. Ache $I$.', gab: '$\\frac{2}{3}Ma^2$', res: '$I_{\\text{cm}}=\\frac{1}{6}Ma^2$, $d^2=\\frac{a^2}{2} \\implies \\frac{1}{6}+\\frac{1}{2}=\\frac{2}{3}$.' },
      { id: 'm8d1', nivel: 'desafiador', q: 'Demonstre por que $\\int r\\,dm = 0$ na dedução do Teorema de Steiner.', gab: 'Por definição do Centro de Massa', res: 'O eixo inicial passa no CM, logo o primeiro momento de massa se anula.' },
      { id: 'm8d2', nivel: 'desafiador', q: 'Pêndulo físico: barra ($L=1\\,\\text{m}$) suspensa a distância $d$ do CM. Para qual $d$ o período é mínimo?', gab: '$d = L/\\sqrt{12} \\approx 0{,}289\\,\\text{m}$', res: 'Minimiza $I/(Md) = k_{\\text{cm}}^2/d + d \\implies d = k_{\\text{cm}}$.' },
      { id: 'm8d3', nivel: 'desafiador', q: 'Disco ($M=5\\,\\text{kg}, R=0{,}4\\,\\text{m}$) com furo ($r=0{,}1\\,\\text{m}$) no próprio centro: ache $I$ sem confundir as massas.', gab: '$0{,}425\\,\\text{kg}\\cdot\\text{m}^2$ (se $\\sigma$ fixo, use proporção)', res: 'Com $M$ do disco inteiro: $I = \\frac{1}{2}M_{\\text{liq}}(R^2+r^2)$.' },
      { id: 'm8d4', nivel: 'desafiador', q: 'Um cilindro rola sobre uma mesa horizontal. Em relação ao ponto instantâneo de contato no chão, qual seu $I$?', gab: '$\\frac{3}{2}MR^2$', res: 'Por Steiner, é igual ao eixo na borda.' }
    ]
  };
})();
