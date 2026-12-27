/* =========================================================================
   CDIN — Módulo M3 • Momento Linear, Conservação & Colisões
   Fonte: LISTAS.pdf (Colisões + SP1/SP2) & Awano Cap. 3.1, 3.4 & Aula #4
   ========================================================================= */
(function () {
  'use strict';

  window.M3_QUESTOES = {
    professor: [
      { id: 'm3p1', origem: 'Situação Proposta (M3EP1)', enunciado: 'O carro A ($2250\\,\\text{kg}$) vai para a direita a $10\\,\\text{m/s}$ e o carro B ($1500\\,\\text{kg}$) vai para a esquerda a $20\\,\\text{m/s}$. Eles colidem e ficam grudados. Determine a velocidade comum após o choque.', gab: '$v_f = -2{,}0\\,\\text{m/s}$ (esquerda)', res: '$2250(10) + 1500(-20) = (2250+1500)v_f \\implies -7500 = 3750 v_f \\implies v_f = -2\\,\\text{m/s}$.' },
      { id: 'm3p2', origem: 'Aula #4 • Contenção (M3EP2)', enunciado: 'Um carro industrial de $420\\,\\text{kg}$ a $1{,}8\\,\\text{m/s}$ acopla-se a um módulo móvel de $280\\,\\text{kg}$ em repouso. Ache $v_f$ e a energia cinética dissipada.', gab: '$v_f = 1{,}08\\,\\text{m/s}$; $\\Delta K = -272{,}2\\,\\text{J}$ (40%)', res: '$v_f = 756/700 = 1{,}08\\,\\text{m/s}$. $K_i = 680{,}4\\,\\text{J}$, $K_f = 408{,}2\\,\\text{J}$.' },
      { id: 'm3p3', origem: 'Situação Proposta (M3EP3)', enunciado: 'Um corpo de $0{,}4\\,\\text{kg}$ a $4{,}2\\,\\text{m/s}$ colide de forma perfeitamente inelástica com outro de $0{,}25\\,\\text{kg}$ a $1{,}8\\,\\text{m/s}$ no mesmo sentido. Determine $v_f$.', gab: '$v_f = 3{,}28\\,\\text{m/s}$', res: '$p = 0{,}4(4{,}2) + 0{,}25(1{,}8) = 1{,}68 + 0{,}45 = 2{,}13$; $v_f = 2{,}13/0{,}65 = 3{,}28\\,\\text{m/s}$.' },
      { id: 'm3p4', origem: 'Awano Ex. Col. 5 (M3EP4)', enunciado: 'Um disco A de $4\\,\\text{kg}$ a $+6\\,\\text{m/s}$ colide frontalmente com disco B de $2\\,\\text{kg}$ a $-2\\,\\text{m/s}$ com $e = 0{,}5$. Determine $v_A\'$ e $v_B\'$.', gab: '$v_A\' = 2{,}0\\,\\text{m/s}$; $v_B\' = 6{,}0\\,\\text{m/s}$', res: 'Conservação: $4(6)+2(-2)=20 = 4v_A\'+2v_B\'$. Restituição: $0{,}5 = (v_B\'-v_A\')/(6-(-2)) \\implies v_B\'-v_A\'=4$. Resolvendo: $v_A\'=2$, $v_B\'=6\\,\\text{m/s}$.' },
      { id: 'm3p5', origem: 'Situação Proposta (M3EP5)', enunciado: 'Um carro de $1{,}7\\,\\text{toneladas}$ a $120\\,\\text{km/h}$ possui qual momento linear?', gab: '$p = 5{,}67 \\times 10^4\\,\\text{kg}\\cdot\\text{m/s}$', res: '$v = 120/3{,}6 = 33{,}33\\,\\text{m/s}$; $p = 1700 \\times 33{,}33 = 56.667\\,\\text{kg}\\cdot\\text{m/s}$.' }
    ],
    aluno: [
      { id: 'm3a1', origem: 'Conceitual • Momento (M3EA1)', enunciado: 'Qual o momento linear de um ciclista de $70\\,\\text{kg}$ a $15\\,\\text{m/s}$?', gab: '$1050\\,\\text{kg}\\cdot\\text{m/s}$', res: '$p = mv = 70 \\times 15 = 1050\\,\\text{kg}\\cdot\\text{m/s}$.' },
      { id: 'm3a2', origem: 'Colisão Elástica (M3EA2)', enunciado: 'Duas esferas de massas iguais sofrem colisão elástica frontal ($e=1$): A a $+8\\,\\text{m/s}$ e B em repouso. Quais as velocidades finais?', gab: '$v_A\'=0$; $v_B\'=+8\\,\\text{m/s}$', res: 'Em massas iguais e $e=1$, elas trocam completamente as velocidades.' },
      { id: 'm3a3', origem: 'Coef. Restituição (M3EA3)', enunciado: 'Uma bola é solta de $h_0 = 2{,}0\\,\\text{m}$ e repica até $h_1 = 1{,}28\\,\\text{m}$. Calcule $e$.', gab: '$e = 0{,}80$', res: '$e = \\sqrt{h_1/h_0} = \\sqrt{1{,}28/2} = \\sqrt{0{,}64} = 0{,}80$.' },
      { id: 'm3a4', origem: 'Pêndulo Balístico (M3EA4)', enunciado: 'Um projétil de $20\\,\\text{g}$ a $300\\,\\text{m/s}$ crava-se em um bloco de madeira de $2{,}98\\,\\text{kg}$ em repouso. Ache $v_f$.', gab: '$v_f = 2{,}0\\,\\text{m/s}$', res: '$0{,}02(300) = 3{,}00 v_f \\implies v_f = 2\\,\\text{m/s}$.' },
      { id: 'm3a5', origem: 'Conservação (M3EA5)', enunciado: 'Em um sistema isolado, se a velocidade de uma partícula dobra numa explosão interna, o que acontece com o momento linear TOTAL?', gab: 'Permanece constante', res: 'Forças internas não alteram o momento linear total do sistema.' }
    ],
    situacoesProblema: [
      {
        id: 'm3sp1', tag: 'SP1 • Segurança Veicular (Aula #4)', titulo: 'Engate e Dissipação em Contenção Industrial', bloom: 'Avaliação & Projeto',
        texto: 'Um carro de carga de $420\\,\\text{kg}$ a $1{,}8\\,\\text{m/s}$ acopla-se a um módulo de $280\\,\\text{kg}$ em repouso ($e=0$). Calcule $v_f$, a energia dissipada e compare com uma colisão elástica ($e=1$).',
        parecer: '<strong>Inelástica ($e=0$):</strong> $v_f = 1{,}08\\,\\text{m/s}$; dissipa $272{,}2\\,\\text{J}$ (40% de $K_i$).<br><strong>Elástica ($e=1$):</strong> $v_A\' = 0{,}36\\,\\text{m/s}$ e $v_B\' = 2{,}16\\,\\text{m/s}$ (0% dissipada, gerando rebote indesejado!). Portanto, zonas de deformação e travas com baixo $e$ reduzem choques secundários.'
      },
      {
        id: 'm3sp2', tag: 'SP2 • Perícia Técnica', titulo: 'Reconstrução de Colisão Frontal de Veículos', bloom: 'Análise & Síntese',
        texto: 'Um carro A ($2250\\,\\text{kg}$) e um carro B ($1500\\,\\text{kg}$) chocam-se frontalmente e permanecem engatados deslizando para o lado de B a $2\\,\\text{m/s}$. Se A vinha a $10\\,\\text{m/s}$, reconstrua a velocidade de B imediatamente antes do choque.',
        parecer: '$2250(10) + 1500 v_B = (2250+1500)(-2) = -7500 \\implies 1500 v_B = -30.000 \\implies v_B = \\mathbf{-20\\,\\text{m/s}}$ ($72\\,\\text{km/h}$ no sentido contrário!).'
      }
    ],
    banco: [
      { id: 'm3b1', nivel: 'basico', q: 'Qual é a fórmula do momento linear $\\vec{p}$?', gab: '$\\vec{p} = m\\vec{v}$', res: 'Produto da massa pela velocidade.' },
      { id: 'm3b2', nivel: 'basico', q: 'O momento linear é escalar ou vetorial?', gab: 'Vetorial', res: 'Possui direção e sentido de $\\vec{v}$.' },
      { id: 'm3b3', nivel: 'basico', q: 'Qual a unidade de $p$ no SI?', gab: '$\\text{kg}\\cdot\\text{m/s}$', res: 'Equivalente a $\\text{N}\\cdot\\text{s}$.' },
      { id: 'm3b4', nivel: 'basico', q: 'Qual o valor de $e$ numa colisão perfeitamente elástica?', gab: '$e = 1$', res: 'Conserva energia cinética.' },
      { id: 'm3b5', nivel: 'basico', q: 'Qual o valor de $e$ numa colisão perfeitamente inelástica?', gab: '$e = 0$', res: 'Corpos seguem juntos após o choque.' },
      { id: 'm3b6', nivel: 'basico', q: 'O que significa $0 < e < 1$?', gab: 'Colisão parcialmente inelástica', res: 'Parte da energia cinética é dissipada.' },
      { id: 'm3b7', nivel: 'basico', q: 'Um objeto de $3\\,\\text{kg}$ a $4\\,\\text{m/s}$ tem qual momento linear?', gab: '$12\\,\\text{kg}\\cdot\\text{m/s}$', res: '$p = 3 \\times 4 = 12$.' },
      { id: 'm3b8', nivel: 'basico', q: 'Em toda colisão isolada, conserva-se a energia cinética?', gab: 'Não (só se $e=1$)', res: 'Apenas o momento linear conserva-se sempre.' },
      { id: 'm3b9', nivel: 'basico', q: 'Um corpo parado possui momento linear igual a:', gab: '$0$', res: '$v=0 \\implies p=0$.' },
      { id: 'm3b10', nivel: 'basico', q: 'Dois corpos iguais vêm com $+v$ e $-v$ e grudam. Qual a velocidade final?', gab: '$0$', res: '$mv - mv = 0$.' },
      { id: 'm3b11', nivel: 'basico', q: 'Quais grandezas influenciam no momento linear?', gab: 'Massa e velocidade', res: 'Pela definição $\\vec{p} = m\\vec{v}$, dependem da massa e da velocidade.' },
      { id: 'm3i1', nivel: 'intermediario', q: 'Um canhão de $500\\,\\text{kg}$ dispara projétil de $5\\,\\text{kg}$ a $200\\,\\text{m/s}$. Ache o recuo do canhão.', gab: '$-2{,}0\\,\\text{m/s}$', res: '$500v_c + 5(200) = 0 \\implies v_c = -2\\,\\text{m/s}$.' },
      { id: 'm3i2', nivel: 'intermediario', q: 'Uma bola de $2\\,\\text{kg}$ a $+5\\,\\text{m/s}$ choca-se com outra de $3\\,\\text{kg}$ parada ($e=0$). Ache $v_f$.', gab: '$2{,}0\\,\\text{m/s}$', res: '$10 = 5v_f \\implies v_f=2\\,\\text{m/s}$.' },
      { id: 'm3i3', nivel: 'intermediario', q: 'Na questão anterior, quanta energia cinética foi perdida?', gab: '$15\\,\\text{J}$ (60%)', res: '$K_i = 25\\,\\text{J}$; $K_f = 0{,}5(5)(4)=10\\,\\text{J}$.' },
      { id: 'm3i4', nivel: 'intermediario', q: 'Uma bola cai de $4\\,\\text{m}$ sobre piso rígido ($e=0{,}5$). Qual altura atinge após o 1º rebote?', gab: '$1{,}0\\,\\text{m}$', res: '$h_1 = e^2 h_0 = 0{,}25 \\times 4 = 1\\,\\text{m}$.' },
      { id: 'm3i5', nivel: 'intermediario', q: 'Dois vagões ($20\\,\\text{t}$ a $4\\,\\text{m/s}$ e $30\\,\\text{t}$ parado) acoplam-se. Ache $v_f$.', gab: '$1{,}6\\,\\text{m/s}$', res: '$80/50 = 1{,}6\\,\\text{m/s}$.' },
      { id: 'm3i6', nivel: 'intermediario', q: 'Se $v_{A1}=+10$, $v_{B1}=-5$, $v_{A2}=-2$ e $v_{B2}=+7\\,\\text{m/s}$, calcule $e$.', gab: '$e = 0{,}60$', res: '$e = (7-(-2))/(10-(-5)) = 9/15 = 0{,}60$.' },
      { id: 'm3d1', nivel: 'desafiador', q: 'A ($1\\,\\text{kg}, +10\\,\\text{m/s}$) bate elasticamente em B ($3\\,\\text{kg}, 0$). Calcule $v_A\'$ e $v_B\'$.', gab: '$v_A\' = -5\\,\\text{m/s}$; $v_B\' = +5\\,\\text{m/s}$', res: '$10 = v_A\'+3v_B\'$ e $v_B\'-v_A\'=10 \\implies 4v_B\'=20$.' },
      { id: 'm3d2', nivel: 'desafiador', q: 'Uma bola solta de $h_0$ bate $n$ vezes com coef. $e$. Qual a altura após o $n$-ésimo rebote?', gab: '$h_n = e^{2n} h_0$', res: 'Cada impacto reduz a velocidade por $e$ e a altura por $e^2$.' },
      { id: 'm3d3', nivel: 'desafiador', q: 'Em uma colisão oblíqua lisa 2D, qual componente do momento conserva-se em cada corpo?', gab: 'A componente tangencial ao plano de contato', res: 'A força impulsiva age apenas na linha de impacto (normal).' },
      { id: 'm3d4', nivel: 'desafiador', q: 'Mostre a fração perdida de $K$ quando A em movimento bate em B em repouso com $e=0$.', gab: '$\\frac{\\Delta K}{K_i} = \\frac{m_B}{m_A + m_B}$', res: '$K_f/K_i = m_A/(m_A+m_B) \\implies$ perda $= m_B/(m_A+m_B)$.' }
    ]
  };
})();
