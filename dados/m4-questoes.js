/* =========================================================================
   CDIN — Módulo M4 • Teorema do Impulso Linear
   Fonte: LISTAS.pdf (Momento Linear + SP1/SP2) & Awano Cap. 3.2–3.3 & Aula #5
   ========================================================================= */
(function () {
  'use strict';

  window.M4_QUESTOES = {
    professor: [
      { id: 'm4p1', origem: 'Aula #5 • Amortecedor (M4EP1)', enunciado: 'Uma caixa de $12\\,\\text{kg}$ move-se a $4{,}5\\,\\text{m/s}$ e é freada até o repouso por um amortecedor em $0{,}18\\,\\text{s}$. Determine o impulso recebido e a força média exercida.', gab: '$J = -54\\,\\text{N}\\cdot\\text{s}$; $F_m = -300\\,\\text{N}$', res: '$J = m(v_f-v_i) = 12(0-4{,}5) = -54\\,\\text{N}\\cdot\\text{s}$. Logo $F_m = -54/0{,}18 = -300\\,\\text{N}$.' },
      { id: 'm4p2', origem: 'Lista Mom. Ex. 6 (M4EP2)', enunciado: 'Uma força variável triangular atua em um bloco de $10\\,\\text{kg}$ subindo de $0$ a $40\\,\\text{N}$ em $1{,}5\\,\\text{s}$, descendo a $0$ em $3\\,\\text{s}$, e indo a $-40\\,\\text{N}$ em $4{,}5\\,\\text{s}$. Calcule o impulso de $0$–$1{,}5$, $0$–$3$, $3$–$4{,}5$ e $1{,}5$–$4{,}5\\,\\text{s}$.', gab: '$30$; $60$; $-30$; $0\\,\\text{N}\\cdot\\text{s}$', res: 'Áreas triangulares: $\\frac{1{,}5\\times 40}{2} = 30\\,\\text{N}\\cdot\\text{s}$ cada uma (positiva antes de $3\\,\\text{s}$, negativa depois).' },
      { id: 'm4p3', origem: 'Awano Cap. 3 Ex. 4 (M4EP3)', enunciado: 'Uma força $F(t) = (6t^2 + 4)\\,\\text{N}$ atua sobre uma partícula de $5\\,\\text{kg}$ inicialmente em repouso durante $3\\,\\text{s}$. Ache o impulso e a velocidade final.', gab: '$J = 66\\,\\text{N}\\cdot\\text{s}$; $v_f = 13{,}2\\,\\text{m/s}$', res: '$J = \\int_0^3 (6t^2+4)\\,dt = [2t^3+4t]_0^3 = 54+12 = 66\\,\\text{N}\\cdot\\text{s}$. $v_f = 66/5 = 13{,}2\\,\\text{m/s}$.' },
      { id: 'm4p4', origem: 'Lista Mom. Ex. 13 (M4EP4)', enunciado: 'Um bloco de $2\\,\\text{kg}$ desliza a $6\\,\\text{m/s}$ quando sofre um impulso contrário de $-20\\,\\text{N}\\cdot\\text{s}$. Qual sua velocidade final?', gab: '$-4{,}0\\,\\text{m/s}$ (inverteu sentido)', res: '$2v_f - 2(6) = -20 \\implies 2v_f = -8 \\implies v_f = -4\\,\\text{m/s}$.' },
      { id: 'm4p5', origem: 'Rebote vs Parada (M4EP5)', enunciado: 'Compare o impulso recebido por uma parede quando uma bola de $0{,}5\\,\\text{kg}$ a $20\\,\\text{m/s}$ (a) gruda na parede ou (b) ricocheteia a $-15\\,\\text{m/s}$.', gab: '(a) $10\\,\\text{N}\\cdot\\text{s}$; (b) $17{,}5\\,\\text{N}\\cdot\\text{s}$', res: '(a) $|\\Delta p|=0{,}5(20)=10$; (b) $|\\Delta p|=0{,}5|-15-20|=17{,}5\\,\\text{N}\\cdot\\text{s}$.' }
    ],
    aluno: [
      { id: 'm4a1', origem: 'Impulso Constante (M4EA1)', enunciado: 'Uma força constante de $250\\,\\text{N}$ atua por $0{,}4\\,\\text{s}$. Qual é o impulso?', gab: '$100\\,\\text{N}\\cdot\\text{s}$', res: '$J = F\\Delta t = 250 \\times 0{,}4 = 100\\,\\text{N}\\cdot\\text{s}$.' },
      { id: 'm4a2', origem: 'Variação de v (M4EA2)', enunciado: 'Um corpo de $4\\,\\text{kg}$ recebe impulso de $+24\\,\\text{N}\\cdot\\text{s}$ partindo do repouso. Ache $v_f$.', gab: '$6\\,\\text{m/s}$', res: '$v_f = J/m = 24/4 = 6\\,\\text{m/s}$.' },
      { id: 'm4a3', origem: 'Força Média (M4EA3)', enunciado: 'Uma bola de tênis ($0{,}06\\,\\text{kg}$) vai de $-25\\,\\text{m/s}$ a $+25\\,\\text{m/s}$ em $0{,}01\\,\\text{s}$ de contato com a raquete. Ache $F_m$.', gab: '$300\\,\\text{N}$', res: '$J = 0{,}06(50)=3\\,\\text{N}\\cdot\\text{s}$; $F_m = 3/0{,}01 = 300\\,\\text{N}$.' },
      { id: 'm4a4', origem: 'Ciclista (Lista Mom. Ex. 2) (M4EA4)', enunciado: 'Calcule o momento linear de um ciclista de $70\\,\\text{kg}$ se $v$ cai de $15$ a $8{,}75$ a $2{,}5\\,\\text{m/s}$ em $t=10, 15, 20\\,\\text{s}$.', gab: '$1050$; $612{,}5$; $175\\,\\text{kg}\\cdot\\text{m/s}$', res: '$p = mv$ em cada instante.' },
      { id: 'm4a5', origem: 'Área F–t (M4EA5)', enunciado: 'Um pulso triangular tem pico de $600\\,\\text{N}$ e duração de $0{,}20\\,\\text{s}$. Qual é o impulso total?', gab: '$60\\,\\text{N}\\cdot\\text{s}$', res: 'Área $= \\frac{600 \\times 0{,}20}{2} = 60\\,\\text{N}\\cdot\\text{s}$.' }
    ],
    situacoesProblema: [
      {
        id: 'm4sp1', tag: 'SP1 • Amortecimento Industrial (Aula #5)', titulo: 'Limitação de Força de Impacto em Batente', bloom: 'Avaliação & Projeto',
        texto: 'A caixa de $12\\,\\text{kg}$ a $4{,}5\\,\\text{m/s}$ para em $0{,}18\\,\\text{s}$ ($F_m = 300\\,\\text{N}$). Como o sensor interno suporta no máximo $150\\,\\text{N}$ médios, reprojete o tempo $\\Delta t$ e explique o efeito se o pulso for triangular.',
        parecer: 'Com $F_m \\le 150\\,\\text{N}$: $\\Delta t \\ge \\frac{54}{150} = \\mathbf{0{,}36\\,\\text{s}}$ (dobro do tempo!). Para um pulso triangular, $F_{\\text{pico}} = 2 F_m$: para manter também o <em>pico</em> abaixo de $150\\,\\text{N}$, seriam necessários $\\mathbf{0{,}72\\,\\text{s}}$!'
      },
      {
        id: 'm4sp2', tag: 'SP2 • Segurança Viária (Airbag)', titulo: 'Comparação com e sem Airbag em Colisão a 54 km/h', bloom: 'Análise & Argumentação',
        texto: 'Um passageiro de $70\\,\\text{kg}$ em colisão a $54\\,\\text{km/h}$ ($15\\,\\text{m/s}$) para em $0{,}02\\,\\text{s}$ sem airbag vs. $0{,}12\\,\\text{s}$ com airbag. Calcule o impulso, a força média e a desaceleração em múltiplos de $g$ nos dois casos.',
        parecer: 'Impulso igual: $|J| = 70\\times 15 = \\mathbf{1050\\,\\text{N}\\cdot\\text{s}}$.<br><strong>Sem airbag:</strong> $F_m = 52{,}5\\,\\text{kN}$ ($\\approx 76\\,g$, fatal!).<br><strong>Com airbag:</strong> $F_m = 8{,}75\\,\\text{kN}$ ($\\approx 12{,}7\\,g$, redução de <strong>6×</strong> na força!).'
      }
    ],
    banco: [
      { id: 'm4b1', nivel: 'basico', q: 'Qual é a definição de impulso constante?', gab: '$J = F\\Delta t$', res: 'Produto da força pelo intervalo de atuação.' },
      { id: 'm4b2', nivel: 'basico', q: 'Qual é o enunciado do Teorema do Impulso?', gab: '$\\vec{J} = \\Delta\\vec{p}$', res: 'Impulso resultante = variação do momento linear.' },
      { id: 'm4b3', nivel: 'basico', q: 'Qual a unidade de impulso no SI?', gab: '$\\text{N}\\cdot\\text{s}$', res: 'Equivalente a $\\text{kg}\\cdot\\text{m/s}$.' },
      { id: 'm4b4', nivel: 'basico', q: 'O impulso corresponde à área de qual gráfico?', gab: 'Força $\\times$ Tempo ($F\\text{–}t$)', res: '$J = \\int F(t)\\,dt$.' },
      { id: 'm4b5', nivel: 'basico', q: 'Aumentando $\\Delta t$ para o mesmo $\\Delta p$, a força média aumenta ou diminui?', gab: 'Diminui', res: 'Base do funcionamento de airbags e capacetes.' },
      { id: 'm4b6', nivel: 'basico', q: 'Uma força de $50\\,\\text{N}$ atua por $3\\,\\text{s}$. Ache $J$.', gab: '$150\\,\\text{N}\\cdot\\text{s}$', res: '$50 \\times 3 = 150$.' },
      { id: 'm4b7', nivel: 'basico', q: 'Qual o impulso necessário para acelerar $2\\,\\text{kg}$ de $0$ a $10\\,\\text{m/s}$?', gab: '$20\\,\\text{N}\\cdot\\text{s}$', res: '$\\Delta p = 2(10-0)=20$.' },
      { id: 'm4b8', nivel: 'basico', q: 'Se $F_{\\text{pico}} = 100\\,\\text{N}$ em pulso triangular de $2\\,\\text{s}$, ache $J$.', gab: '$100\\,\\text{N}\\cdot\\text{s}$', res: '$\\frac{100\\times 2}{2} = 100$.' },
      { id: 'm4b9', nivel: 'basico', q: 'O impulso é grandeza vetorial?', gab: 'Sim', res: 'Mesma direção e sentido de $\\vec{F}$ (ou $\\Delta\\vec{p}$).' },
      { id: 'm4b10', nivel: 'basico', q: 'Qual a razão $F_{\\text{pico}}/F_m$ num pulso triangular?', gab: '$2$', res: 'Área do triângulo é metade do retângulo envolvente.' },
      { id: 'm4b11', nivel: 'basico', q: 'Se uma partícula está em MRU, qual é o impulso resultante sobre ela?', gab: '$0$', res: '$\\Delta p = 0 \\implies J = 0$.' },
      { id: 'm4i1', nivel: 'intermediario', q: 'Uma força $F(t) = 10t\\,\\text{N}$ atua de $t=0$ a $t=4\\,\\text{s}$. Ache $J$.', gab: '$80\\,\\text{N}\\cdot\\text{s}$', res: '$\\int_0^4 10t\\,dt = [5t^2]_0^4 = 80$.' },
      { id: 'm4i2', nivel: 'intermediario', q: 'Um martelo de $1\\,\\text{kg}$ atinge um prego a $8\\,\\text{m/s}$ e para em $0{,}004\\,\\text{s}$. Ache $F_m$.', gab: '$2000\\,\\text{N}$', res: '$F_m = 8 / 0{,}004 = 2000\\,\\text{N}$.' },
      { id: 'm4i3', nivel: 'intermediario', q: 'Uma bola de $0{,}2\\,\\text{kg}$ cai e bate no chão a $10\\,\\text{m/s}$, voltando a $8\\,\\text{m/s}$. Qual o módulo de $J$?', gab: '$3{,}6\\,\\text{N}\\cdot\\text{s}$', res: '$0{,}2|8 - (-10)| = 3{,}6\\,\\text{N}\\cdot\\text{s}$.' },
      { id: 'm4i4', nivel: 'intermediario', q: 'Em um gráfico $F\\text{–}t$, $F=+20\\,\\text{N}$ ($0$–$2\\,\\text{s}$) e $F=-10\\,\\text{N}$ ($2$–$5\\,\\text{s}$). Ache $J$ líquido.', gab: '$+10\\,\\text{N}\\cdot\\text{s}$', res: '$40 - 30 = +10\\,\\text{N}\\cdot\\text{s}$.' },
      { id: 'm4i5', nivel: 'intermediario', q: 'Qual a razão $F_{\\text{pico}}/F_m$ para um pulso meio-senoide $F_p\\sin(\\pi t/\\Delta t)$?', gab: '$\\pi/2 \\approx 1{,}57$', res: 'Média de $\\sin$ em $[0,\\pi]$ vale $2/\\pi$.' },
      { id: 'm4i6', nivel: 'intermediario', q: 'Um corpo de $5\\,\\text{kg}$ a $3\\,\\text{m/s}$ sofre $F(t)=2t+4$ por $2\\,\\text{s}$. Ache $v_f$.', gab: '$5{,}4\\,\\text{m/s}$', res: '$J = [t^2+4t]_0^2 = 12$; $v_f = 3 + 12/5 = 5{,}4\\,\\text{m/s}$.' },
      { id: 'm4d1', nivel: 'desafiador', q: 'Uma força $F(t)=120\\sin(10\\pi t)\\,\\text{N}$ atua por $0{,}1\\,\\text{s}$. Calcule $J$.', gab: '$7{,}64\\,\\text{N}\\cdot\\text{s}$', res: '$[-12\\cos(10\\pi t)/\\pi]_0^{0{,}1} = 24/\\pi \\approx 7{,}64\\,\\text{N}\\cdot\\text{s}$.' },
      { id: 'm4d2', nivel: 'desafiador', q: 'Um carrinho de $10\\,\\text{kg}$ sob $F=100\\,\\text{N}$ e atrito $\\mu_c=0{,}2$ ($g=10$) parte do repouso. Ache $v(5\\,\\text{s})$ por impulso.', gab: '$40\\,\\text{m/s}$', res: '$F_{\\text{liq}} = 100 - 20 = 80\\,\\text{N}$; $J = 400$; $v = 40\\,\\text{m/s}$.' },
      { id: 'm4d3', nivel: 'desafiador', q: 'Um jato de água de $\\rho=1000\\,\\text{kg/m}^3$, área $0{,}002\\,\\text{m}^2$ e $v=10\\,\\text{m/s}$ atinge parede plana e para ($v_f=0$). Ache a força exercida.', gab: '$200\\,\\text{N}$', res: '$\\dot{m}=\\rho A v = 20\\,\\text{kg/s}$; $F=\\dot{m}v=200\\,\\text{N}$.' },
      { id: 'm4d4', nivel: 'desafiador', q: 'Para que o jato acima rebata com mesma velocidade ($-10\\,\\text{m/s}$), qual seria a força?', gab: '$400\\,\\text{N}$', res: 'Dobra a variação de momento: $2\\dot{m}v = 400\\,\\text{N}$.' }
    ]
  };
})();
