/* =========================================================================
   CDIN — Central de Dinâmica • Atividades da Bancada / Situações-Problema
   Aquecimento rápido (loop no início da aba 3) + SPs e Roteiros das 12 Aulas
   Fonte integral: ___CRON-EXP-DINAMICA.pdf (Aulas #1–#12) & LISTAS.pdf
   Prof. Dr. Pedro Ivo Brasil & Prof. Bruno Zaniboni Saggioro
   ========================================================================= */
(function () {
  'use strict';

  window.CFIS_BANCADA_ATIVIDADES = {
    m0: {
      tituloDeck: 'Revisão de Cinemática & Leis de Newton — Situações-Problema',
      fonte: 'Cronograma Expandido • Aula #1',
      aquecimento: [
        { id: 'm0-aq-1', tag: 'Diagnóstico • Conversão', enunciado: 'A velocidade de $96\\,\\text{km/h}$ equivale, no SI, a aproximadamente:', opcoes: ['$22{,}5\\,\\text{m/s}$', '$26{,}7\\,\\text{m/s}$', '$34{,}6\\,\\text{m/s}$', '$9{,}6\\,\\text{m/s}$'], correta: 1, explicacao: '$96 / 3{,}6 = 26{,}67\\,\\text{m/s}$.' },
        { id: 'm0-aq-2', tag: 'Diagnóstico • MRUV', enunciado: 'Um carro a $15\\,\\text{m/s}$ freia uniformemente e para em $50\\,\\text{m}$. Qual é sua desaceleração?', opcoes: ['$-1{,}5\\,\\text{m/s}^2$', '$-2{,}25\\,\\text{m/s}^2$', '$-3{,}0\\,\\text{m/s}^2$', '$-4{,}5\\,\\text{m/s}^2$'], correta: 1, explicacao: 'Torricelli: $0 = 15^2 + 2a(50) \\implies a = -225/100 = -2{,}25\\,\\text{m/s}^2$.' },
        { id: 'm0-aq-3', tag: 'Diagnóstico • DCL', enunciado: 'Na 2ª Lei de Newton ($\\vec{F}_R = m\\vec{a}$), um corpo com velocidade constante tem força resultante:', opcoes: ['Constante e não nula', 'Crescente no tempo', 'Nula ($\\vec{F}_R = \\vec{0}$)', 'Igual ao peso'], correta: 2, explicacao: 'Velocidade constante implica $\\vec{a} = \\vec{0}$, portanto $\\vec{F}_R = \\vec{0}$.' }
      ],
      slides: [
        { id: 'm0-sp-1', tipo: 'sp', tag: 'SP Aula #1 • Carrinho Industrial', titulo: 'Tração e Frenagem em Linha de Transporte', enunciado: 'Um carrinho industrial parte do repouso em piso horizontal, é acelerado por uma força de tração controlada até atingir velocidade operacional e depois freia até parar. Modele o DCL em cada fase, calcule a aceleração e discuta limites de segurança.', dica: 'Separe o movimento em aceleração, cruzeiro e frenagem; identifique peso, normal, tração e atrito em cada DCL.' },
        { id: 'm0-sp-2', tipo: 'sp', tag: 'SP Aplicada • Assistência à Condução', titulo: 'Frenagem com Tempo de Reação (96 km/h)', enunciado: 'Um veículo a $96\\,\\text{km/h}$ vê o sinal amarelo a $150\\,\\text{m}$. Compare a desaceleração ideal ($-2{,}37\\,\\text{m/s}^2$) com o cenário real incluindo $0{,}8\\,\\text{s}$ de atraso eletrônico e avalie o limite de conforto de $-3{,}0\\,\\text{m/s}^2$.', dica: 'Durante $0{,}8\\,\\text{s}$ o carro anda em MRU: $\\Delta s_r = 26{,}67 \\times 0{,}8 \\approx 21{,}3\\,\\text{m}$.' }
      ]
    },
    m1: {
      tituloDeck: 'Cinemática de Partículas (Cálculo) — Situações-Problema',
      fonte: 'Cronograma Expandido • Aula #2',
      aquecimento: [
        { id: 'm1-aq-1', tag: 'Cálculo • Derivada', enunciado: 'Se $s(t) = 3t^3 + 2t^2 + t + 8$ (SI), a velocidade $v(t)$ é:', opcoes: ['$9t^2 + 4t + 1$', '$6t^2 + 4t$', '$9t^3 + 4t^2$', '$3t^2 + 2t + 1$'], correta: 0, explicacao: 'Derivando termo a termo: $v(t) = ds/dt = 9t^2 + 4t + 1$.' },
        { id: 'm1-aq-2', tag: 'Cálculo • Integral', enunciado: 'Se $a(t) = 2t\\,\\text{m/s}^2$ e $v_0 = 3\\,\\text{m/s}$, então $v(t)$ vale:', opcoes: ['$t^2 + 3$', '$2t^2 + 3$', '$t^2$', '$2 + 3t$'], correta: 0, explicacao: '$\\int 2t\\,dt = t^2 + C$; como $v(0)=3$, $C=3$.' },
        { id: 'm1-aq-3', tag: 'Cinemática • Inversão', enunciado: 'Uma partícula inverte o sentido do movimento quando:', opcoes: ['$s(t) = 0$', '$v(t) = 0$ com troca de sinal', '$a(t) = 0$', '$s(t)$ é linear'], correta: 1, explicacao: 'A inversão exige parada instantânea ($v=0$) seguida de mudança de sinal da velocidade.' }
      ],
      slides: [
        { id: 'm1-sp-1', tipo: 'sp', tag: 'SP Aula #2 • Veículo de Inspeção', titulo: 'Ciclo Completo em Corredor Industrial', enunciado: 'Um veículo de inspeção parte de $x=0$ com $v_0=2\\,\\text{m/s}$, acelera a $1{,}5\\,\\text{m/s}^2$ por $8\\,\\text{s}$, mantém cruzeiro por $12\\,\\text{s}$ e freia até parar diante de faixa de pedestres. Determine as equações e distâncias de cada etapa.', dica: 'Em $t=8\\,\\text{s}$: $v=14\\,\\text{m/s}$ e $x=64\\,\\text{m}$. Durante os $12\\,\\text{s}$ de cruzeiro percorre mais $168\\,\\text{m}$.' },
        { id: 'm1-sp-2', tipo: 'sp', tag: 'SP Aplicada • Freio Magnético', titulo: 'Desaceleração Variável a = −2t', enunciado: 'Um carrinho de testes entra em frenagem regenerativa a $70\\,\\text{m/s}$ com $a(t)=-2t\\,\\text{m/s}^2$. Calcule $v$ após $10\\,\\text{m}$ e a distância total de parada. Ele para antes da barreira a $100\\,\\text{m}$?', dica: 'Use $a\\,dt = dv \\implies v(t)=70-t^2$ e pare quando $t=\\sqrt{70}\\approx 8{,}37\\,\\text{s}$.' }
      ]
    },
    m2: {
      tituloDeck: 'Método Gráfico (s–t, v–t, a–t) — Situações-Problema',
      fonte: 'Cronograma Expandido • Aula #3',
      aquecimento: [
        { id: 'm2-aq-1', tag: 'Gráficos • Área', enunciado: 'A área sob o gráfico $v\\times t$ entre $t_1$ e $t_2$ representa:', opcoes: ['A aceleração média', 'O deslocamento $\\Delta s$', 'A velocidade final', 'O jerk'], correta: 1, explicacao: '$\\Delta s = \\int_{t_1}^{t_2} v(t)\\,dt$ é numericamente igual à área com sinal.' },
        { id: 'm2-aq-2', tag: 'Gráficos • Inclinação', enunciado: 'A inclinação da reta tangente ao gráfico $v\\times t$ fornece:', opcoes: ['Posição $s$', 'Deslocamento $\\Delta s$', 'Aceleração $a$', 'Impulso $J$'], correta: 2, explicacao: '$a = dv/dt$ é a inclinação do gráfico $v\\text{–}t$.' },
        { id: 'm2-aq-3', tag: 'Gráficos • Sinal', enunciado: 'Se a curva $v(t)$ está abaixo do eixo horizontal ($v < 0$), a área acumulada representa:', opcoes: ['Deslocamento positivo', 'Deslocamento negativo (retorno)', 'Aceleração positiva', 'Repouso'], correta: 1, explicacao: 'Velocidade negativa significa movimento no sentido oposto ao referencial.' }
      ],
      slides: [
        { id: 'm2-sp-1', tipo: 'sp', tag: 'SP Aula #3 • Carrinho Autônomo', titulo: 'Análise de Ciclo com Retorno Parcial', enunciado: 'Um AGV de manufatura realiza aceleração, cruzeiro, frenagem, pausa operacional, retorno parcial ($v<0$) e parada. A partir do gráfico $v\\text{–}t$, construa $a\\text{–}t$ e $s\\text{–}t$, diferenciando deslocamento final de distância total percorrida.', dica: 'Some os módulos das áreas para a distância total; mantenha os sinais para o deslocamento resultante.' },
        { id: 'm2-sp-2', tipo: 'sp', tag: 'SP Aplicada • Pouso em Pista Curta', titulo: 'Frenagem de Aeronave em Dois Estágios', enunciado: 'A aeronave toca a pista a $70\\,\\text{m/s}$, sofre $a=-10\\,\\text{m/s}^2$ por $5\\,\\text{s}$ e depois $a=-4\\,\\text{m/s}^2$ até atingir $5\\,\\text{m/s}$. Calcule $t\'$, a pista consumida e reprojete o 2º estágio para parar em $380\\,\\text{m}$.', dica: 'Em $t=5\\,\\text{s}$, $v=20\\,\\text{m/s}$ e $s=225\\,\\text{m}$. Restam $155\\,\\text{m}$ para cair de $20$ a $5\\,\\text{m/s}$!' }
      ]
    },
    m3: {
      tituloDeck: 'Momento Linear & Colisões — Situações-Problema',
      fonte: 'Cronograma Expandido • Aula #4',
      aquecimento: [
        { id: 'm3-aq-1', tag: 'Colisões • Conservação', enunciado: 'Em qualquer colisão em sistema mecanicamente isolado, conserva-se sempre:', opcoes: ['A energia cinética total', 'O momento linear total', 'A velocidade relativa', 'A aceleração'], correta: 1, explicacao: 'Sem resultante externa, $\\sum \\vec{p}_i = \\sum \\vec{p}_f$ vale para colisões elásticas e inelásticas.' },
        { id: 'm3-aq-2', tag: 'Colisões • Restituição', enunciado: 'Em uma colisão perfeitamente inelástica ($e = 0$), os corpos após o choque:', opcoes: ['Invertem as velocidades', 'Movem-se unidos com a mesma velocidade', 'Conservam toda a energia cinética', 'Ficam sempre parados'], correta: 1, explicacao: 'Para $e=0$, a velocidade relativa de afastamento é zero: $v_A\' = v_B\'$.' },
        { id: 'm3-aq-3', tag: 'Cálculo • Engate', enunciado: 'Um carro de $420\\,\\text{kg}$ a $1{,}8\\,\\text{m/s}$ engata em outro de $280\\,\\text{kg}$ em repouso. A velocidade final vale:', opcoes: ['$0{,}72\\,\\text{m/s}$', '$1{,}08\\,\\text{m/s}$', '$1{,}35\\,\\text{m/s}$', '$1{,}80\\,\\text{m/s}$'], correta: 1, explicacao: '$v_f = \\frac{420\\times 1{,}8}{420+280} = \\frac{756}{700} = 1{,}08\\,\\text{m/s}$.' }
      ],
      slides: [
        { id: 'm3-sp-1', tipo: 'sp', tag: 'SP Aula #4 • Contenção de Cargas', titulo: 'Engate Mecânico de Carro Industrial', enunciado: 'Um carro de $420\\,\\text{kg}$ a $1{,}8\\,\\text{m/s}$ acopla-se a um módulo móvel de $280\\,\\text{kg}$ em repouso. Determine a velocidade final do conjunto, a fração de energia cinética dissipada e avalie requisitos de segurança do batente.', dica: 'Compare $K_i = \\frac{1}{2}(420)(1{,}8)^2 = 680{,}4\\,\\text{J}$ com $K_f = \\frac{1}{2}(700)(1{,}08)^2 = 408{,}2\\,\\text{J}$ (40% dissipada!).' },
        { id: 'm3-sp-2', tipo: 'sp', tag: 'SP Aplicada • Colisão Frontal', titulo: 'Perícia de Acidente com Restituição e', enunciado: 'Analise uma colisão entre dois veículos variando o coeficiente de restituição $e$ entre $0$ e $1$ e justifique como zonas de deformação programada dissipam energia protegendo os ocupantes.', dica: 'Quanto menor $e$, maior a energia transformada em deformação plástica da estrutura.' }
      ]
    },
    m4: {
      tituloDeck: 'Teorema do Impulso Linear — Situações-Problema',
      fonte: 'Cronograma Expandido • Aula #5',
      aquecimento: [
        { id: 'm4-aq-1', tag: 'Impulso • Unidade', enunciado: 'A unidade de impulso no SI ($\\text{N}\\cdot\\text{s}$) é equivalente a:', opcoes: ['$\\text{kg}\\cdot\\text{m/s}^2$', '$\\text{kg}\\cdot\\text{m/s}$', '$\\text{J}\\cdot\\text{s}$', '$\\text{N/m}$'], correta: 1, explicacao: '$1\\,\\text{N}\\cdot\\text{s} = 1\\,(\\text{kg}\\cdot\\text{m/s}^2)\\cdot\\text{s} = 1\\,\\text{kg}\\cdot\\text{m/s}$.' },
        { id: 'm4-aq-2', tag: 'Impulso • Airbag', enunciado: 'Para uma mesma variação de momento $\\Delta p$, aumentar o tempo de colisão $\\Delta t$ faz a força média:', opcoes: ['Aumentar', 'Diminuir', 'Permanecer igual', 'Anular-se'], correta: 1, explicacao: '$F_m = \\Delta p / \\Delta t$: inversamente proporcional ao tempo de contato!' },
        { id: 'm4-aq-3', tag: 'Impulso • Rebote', enunciado: 'Uma bola de $0{,}5\\,\\text{kg}$ atinge a parede a $+10\\,\\text{m/s}$ e volta a $-10\\,\\text{m/s}$. O módulo do impulso recebido é:', opcoes: ['$0\\,\\text{N}\\cdot\\text{s}$', '$5\\,\\text{N}\\cdot\\text{s}$', '$10\\,\\text{N}\\cdot\\text{s}$', '$20\\,\\text{N}\\cdot\\text{s}$'], correta: 2, explicacao: '$|J| = m|-10 - 10| = 0{,}5 \\times 20 = 10\\,\\text{N}\\cdot\\text{s}$.' }
      ],
      slides: [
        { id: 'm4-sp-1', tipo: 'sp', tag: 'SP Aula #5 • Amortecedor de Carga', titulo: 'Redimensionamento de Impacto (Caixa 12 kg)', enunciado: 'Uma caixa de $12\\,\\text{kg}$ a $4{,}5\\,\\text{m/s}$ é parada por um amortecedor em $0{,}18\\,\\text{s}$. Calcule o impulso e a força média. Se o limite estrutural for $150\\,\\text{N}$, qual o tempo mínimo de amortecimento necessário?', dica: '$J = 54\\,\\text{N}\\cdot\\text{s}$; $F_m = 300\\,\\text{N}$. Para limitar a $150\\,\\text{N}$, é preciso dobrar $\\Delta t$ para $0{,}36\\,\\text{s}$!' },
        { id: 'm4-sp-2', tipo: 'sp', tag: 'SP Aplicada • Força Variável F(t)', titulo: 'Integração de Pulso em Batente', enunciado: 'Compare um pulso retangular e um triangular com mesmo impulso $J$ e mesma duração $\\Delta t$. Demonstre por que a força de pico do pulso triangular é o dobro da força média.', dica: 'Área do triângulo: $J = \\frac{1}{2} F_{\\text{pico}} \\Delta t \\implies F_{\\text{pico}} = 2 F_m$.' }
      ]
    },
    m5: {
      tituloDeck: 'Rotação de Partículas — Situações-Problema',
      fonte: 'Cronograma Expandido • Aula #6',
      aquecimento: [
        { id: 'm5-aq-1', tag: 'Conversão • RPM', enunciado: 'Uma rotação de $2400\\,\\text{rpm}$ equivale, em radianos por segundo, a aproximadamente:', opcoes: ['$40\\,\\text{rad/s}$', '$125{,}7\\,\\text{rad/s}$', '$251{,}3\\,\\text{rad/s}$', '$628\\,\\text{rad/s}$'], correta: 2, explicacao: '$\\omega = \\frac{2\\pi \\times 2400}{60} = 80\\pi \\approx 251{,}3\\,\\text{rad/s}$.' },
        { id: 'm5-aq-2', tag: 'Circular • Aceleração', enunciado: 'Em um MCU (velocidade angular constante), a aceleração tangencial e a centrípeta valem:', opcoes: ['$a_t \\neq 0, a_c = 0$', '$a_t = 0, a_c = \\omega^2 r$', '$a_t = 0, a_c = 0$', '$a_t = \\omega^2 r, a_c = 0$'], correta: 1, explicacao: 'No MCU $\\alpha=0 \\implies a_t=0$, mas a direção de $\\vec{v}$ muda continuamente: $a_c = \\omega^2 r$.' },
        { id: 'm5-aq-3', tag: 'Linear–Angular', enunciado: 'Dobrando o raio $r$ de uma partícula mantendo $\\omega$ constante, sua velocidade linear $v$:', opcoes: ['Cai pela metade', 'Não muda', 'Dobra', 'Quadruplica'], correta: 2, explicacao: '$v = \\omega r$: diretamente proporcional ao raio.' }
      ],
      slides: [
        { id: 'm5-sp-1', tipo: 'sp', tag: 'SP Aula #6 • Centrífuga de Laboratório', titulo: 'Análise Cinemática até 2400 rpm', enunciado: 'Uma centrífuga mantém amostras a $r = 0{,}18\\,\\text{m}$ do eixo, partindo do repouso até $2400\\,\\text{rpm}$ em $20\\,\\text{s}$. Calcule $\\omega$, $\\alpha$, o número de voltas na partida, $v$, $a_t$ e $a_c$ (em múltiplos de $g$!).', dica: '$\\omega = 251{,}3\\,\\text{rad/s}$, $a_c = \\omega^2 r \\approx 11.370\\,\\text{m/s}^2 \\approx 1159\\,g$!' },
        { id: 'm5-sp-2', tipo: 'sp', tag: 'SP Aplicada • Rotação Parte 1', titulo: 'Aceleração Resultante em Rotor', enunciado: 'Avalie a transição de um rotor de aceleração tangencial dominante (início da partida) para aceleração centrípeta dominante (alta rotação) e explique como isso afeta o projeto de fixação das pás.', dica: '$|\\vec{a}| = \\sqrt{a_t^2 + a_c^2}$: em regime, $a_c$ cresce com $\\omega^2$!' }
      ]
    },
    m6: {
      tituloDeck: 'Rotação de Corpos Rígidos & Transmissões — Situações-Problema',
      fonte: 'Cronograma Expandido • Aula #7',
      aquecimento: [
        { id: 'm6-aq-1', tag: 'Transmissão • Correia', enunciado: 'Duas polias conectadas por uma correia sem escorregamento compartilham obrigatoriamente:', opcoes: ['A mesma velocidade angular $\\omega$', 'A mesma frequência $f$', 'A mesma velocidade linear tangencial $v$', 'O mesmo raio $r$'], correta: 2, explicacao: 'A correia impõe $v_1 = v_2$, logo $\\omega_1 r_1 = \\omega_2 r_2$.' },
        { id: 'm6-aq-2', tag: 'Transmissão • Engrenagens', enunciado: 'Um pinhão ($r_1 = 5\\,\\text{cm}$) aciona uma coroa ($r_2 = 15\\,\\text{cm}$) a $\\omega_1 = 60\\,\\text{rad/s}$. A coroa gira a:', opcoes: ['$180\\,\\text{rad/s}$ no mesmo sentido', '$20\\,\\text{rad/s}$ no sentido oposto', '$20\\,\\text{rad/s}$ no mesmo sentido', '$60\\,\\text{rad/s}$ no sentido oposto'], correta: 1, explicacao: '$\\omega_2 = \\omega_1(r_1/r_2) = 20\\,\\text{rad/s}$, e engrenagens externas invertem o sentido!' },
        { id: 'm6-aq-3', tag: 'Transmissão • Eixo', enunciado: 'Polias soldadas no mesmo eixo rígido possuem:', opcoes: ['Mesma $v$', 'Mesma $\\omega$ e $\\alpha$', 'Sentidos opostos', 'Mesma $a_c$'], correta: 1, explicacao: 'Num corpo rígido em torno de eixo fixo, todos os pontos giram juntos com mesma $\\omega$ e $\\alpha$.' }
      ],
      slides: [
        { id: 'm6-sp-1', tipo: 'sp', tag: 'SP Aula #7 • Caixa Redutora', titulo: 'Comparação de Duas Alternativas de Transmissão', enunciado: 'Compare uma transmissão por correia e um par de engrenagens externas para reduzir a rotação de um motor em razão 3:1. Analise velocidades lineares, sentidos de giro, manutenção, perdas por escorregamento e segurança.', dica: 'Correia absorve choques e permite maior distância entre eixos; engrenagens garantem sincronismo exato sem escorregamento.' },
        { id: 'm6-sp-2', tipo: 'sp', tag: 'SP Aplicada • Rotação Parte 2', titulo: 'Trem de Engrenagens em Redução', enunciado: 'Em um sistema motor–polia–eixo–engrenagem, rastreie $\\omega$ e $\\alpha$ passo a passo desde o eixo de entrada até o tambor de saída, verificando a compatibilidade com o limite de rotação da carga.', dica: 'Use $v_A = v_B$ em cada contato/correia e $\\omega_B = \\omega_C$ em cada eixo compartilhado.' }
      ]
    },
    m7: {
      tituloDeck: 'Momento de Inércia de Massa — Situações-Problema',
      fonte: 'Cronograma Expandido • Aula #8',
      aquecimento: [
        { id: 'm7-aq-1', tag: 'Inércia • Comparação', enunciado: 'Dois corpos têm mesma massa $M$ e raio $R$: um anel e um disco maciço. Qual tem MAIOR momento de inércia?', opcoes: ['Disco maciço ($\\frac{1}{2}MR^2$)', 'Anel ($MR^2$)', 'São iguais', 'Depende de $\\omega$'], correta: 1, explicacao: 'No anel toda a massa está concentrada à distância máxima $R$ do eixo.' },
        { id: 'm7-aq-2', tag: 'Inércia • Giração', enunciado: 'Um rotor de $15\\,\\text{kg}$ tem raio de giração $k = 0{,}20\\,\\text{m}$. Seu momento de inércia é:', opcoes: ['$0{,}60\\,\\text{kg}\\cdot\\text{m}^2$', '$3{,}00\\,\\text{kg}\\cdot\\text{m}^2$', '$0{,}30\\,\\text{kg}\\cdot\\text{m}^2$', '$6{,}00\\,\\text{kg}\\cdot\\text{m}^2$'], correta: 0, explicacao: '$I = m k^2 = 15 \\times 0{,}04 = 0{,}60\\,\\text{kg}\\cdot\\text{m}^2$.' },
        { id: 'm7-aq-3', tag: 'Inércia • Dependência', enunciado: 'O momento de inércia de um corpo rígido depende:', opcoes: ['Da velocidade angular', 'Do torque aplicado', 'Da massa, geometria e eixo de rotação', 'Apenas da massa total'], correta: 2, explicacao: '$I = \\int r^2\\,dm$ depende apenas da distribuição espacial da massa em relação ao eixo.' }
      ],
      slides: [
        { id: 'm7-sp-1', tipo: 'sp', tag: 'SP Aula #8 • Tambor Transportador', titulo: 'Seleção de Geometria para Eficiência Energética', enunciado: 'Um transportador industrial precisa acelerar e frear um tambor/rolete frequentemente. Compare um cilindro maciço, um cilindro vazado e um anel fino de mesma massa e raio externo. Qual minimiza a energia consumida na partida?', dica: 'Menor $I$ significa menor torque e menor energia $K = \\frac{1}{2}I\\omega^2$ exigida a cada partida.' },
        { id: 'm7-sp-2', tipo: 'sp', tag: 'SP Aplicada • Momento de Inércia', titulo: 'Cálculo em Sistemas de Partículas e Barras', enunciado: 'Modele um rotor com massas discretas fixadas em uma haste delgada e determine $I$ e o raio de giração equivalente $k$.', dica: 'Lembre-se de somar a contribuição da haste ($\\frac{1}{12}mL^2$ ou $\\frac{1}{3}mL^2$) com $\\sum m_i r_i^2$!' }
      ]
    },
    m8: {
      tituloDeck: 'Teorema dos Eixos Paralelos (Steiner) — Situações-Problema',
      fonte: 'Cronograma Expandido • Aula #9',
      aquecimento: [
        { id: 'm8-aq-1', tag: 'Steiner • Fórmula', enunciado: 'No Teorema de Steiner ($I = I_{\\text{cm}} + Md^2$), o termo $I_{\\text{cm}}$ deve ser calculado em relação a um eixo que passa:', opcoes: ['Por qualquer vértice', 'Pelo centro de massa (CM)', 'Na extremidade mais pesada', 'A $1\\,\\text{m}$ do corpo'], correta: 1, explicacao: 'A fórmula só vale entre um eixo no CM e outro paralelo a ele.' },
        { id: 'm8-aq-2', tag: 'Steiner • Barra', enunciado: 'Uma barra delgada tem $I_{\\text{cm}} = \\frac{1}{12}ML^2$. Pelo teorema de Steiner, em uma extremidade ($d = L/2$), $I$ vale:', opcoes: ['$\\frac{1}{6}ML^2$', '$\\frac{1}{4}ML^2$', '$\\frac{1}{3}ML^2$', '$\\frac{5}{12}ML^2$'], correta: 2, explicacao: '$\\frac{1}{12}ML^2 + M(L/2)^2 = \\frac{1}{12} + \\frac{3}{12} = \\frac{1}{3}ML^2$.' },
        { id: 'm8-aq-3', tag: 'Steiner • Mínimo', enunciado: 'Ao deslocar o eixo paralelamente afastando-o do CM, o momento de inércia:', opcoes: ['Diminui', 'Permanece constante', 'Cresce quadraticamente com $d$', 'Cresce linearmente com $d$'], correta: 2, explicacao: 'A curva $I(d) = I_{\\text{cm}} + Md^2$ é uma parábola com mínimo em $d=0$.' }
      ],
      slides: [
        { id: 'm8-sp-1', tipo: 'sp', tag: 'SP Aula #9 • Placa Rotativa Excêntrica', titulo: 'Módulo de Inspeção (1,20 m × 0,40 m)', enunciado: 'Uma placa retangular metálica delgada de $1{,}20\\,\\text{m} \\times 0{,}40\\,\\text{m}$ gira em torno de um eixo perpendicular deslocado $d = 0{,}50\\,\\text{m}$ do CM. Calcule $I_{\\text{cm}} = \\frac{1}{12}M(a^2+b^2)$, aplique Steiner e avalie o impacto da excentricidade.', dica: 'Note que $Md^2$ pode dominar sobre $I_{\\text{cm}}$ mesmo com deslocamentos moderados!' },
        { id: 'm8-sp-2', tipo: 'sp', tag: 'SP Aplicada • Corpo Composto', titulo: 'Haste com Disco e Furo Excêntrico', enunciado: 'Determine o momento de inércia total de um conjunto soldado usando Steiner em cada peça — lembrando de subtrair furos vazados (com sua própria parcela $I_{\\text{cm}} + M_{\\text{furo}}d^2$).', dica: 'Princípio da superposição: $I_{\\text{total}} = I_{\\text{base}} + I_{\\text{adicional}} - I_{\\text{furo}}$.' }
      ]
    },
    m9: {
      tituloDeck: 'Torque, 2ª Lei & Energia na Rotação — Situações-Problema',
      fonte: 'Cronograma Expandido • Aula #10',
      aquecimento: [
        { id: 'm9-aq-1', tag: 'Torque • Braço', enunciado: 'Uma força de $40\\,\\text{N}$ atua a $0{,}5\\,\\text{m}$ de um pivô formando $30^\\circ$ com a barra. O torque vale:', opcoes: ['$10\\,\\text{N}\\cdot\\text{m}$', '$17{,}3\\,\\text{N}\\cdot\\text{m}$', '$20\\,\\text{N}\\cdot\\text{m}$', '$40\\,\\text{N}\\cdot\\text{m}$'], correta: 0, explicacao: '$\\tau = rF\\sin 30^\\circ = 0{,}5 \\times 40 \\times 0{,}5 = 10\\,\\text{N}\\cdot\\text{m}$.' },
        { id: 'm9-aq-2', tag: 'Polia Real', enunciado: 'Quando uma polia real tem massa (inércia $I \\neq 0$), as trações $T_1$ e $T_2$ nos dois lados do cabo:', opcoes: ['São sempre iguais', 'São diferentes para gerar torque líquido', 'São nulas', 'Somam zero'], correta: 1, explicacao: '$(T_1 - T_2)R = I\\alpha$; sem diferença de tração a polia não acelera.' },
        { id: 'm9-aq-3', tag: 'Potência', enunciado: 'A potência mecânica desenvolvida por um eixo sob torque $\\tau$ girando a $\\omega$ é:', opcoes: ['$P = \\tau / \\omega$', '$P = \\tau \\omega$', '$P = \\frac{1}{2}\\tau \\omega^2$', '$P = I\\alpha$'], correta: 1, explicacao: '$P = dW/dt = \\tau(d\\theta/dt) = \\tau\\omega$ (em watts, com $\\omega$ em rad/s).' }
      ],
      slides: [
        { id: 'm9-sp-1', tipo: 'sp', tag: 'SP Aula #10 • Barra Articulada', titulo: 'Múltiplas Forças e Aceleração Angular', enunciado: 'Uma barra rígida articulada em uma extremidade recebe múltiplas forças em pontos e ângulos distintos. Calcule o torque de cada força (com sinal!), o torque resultante, $\\alpha$ e a potência instantânea.', dica: 'Escolha o sentido anti-horário como positivo e sempre projete $F_\\perp = F\\sin\\theta$.' },
        { id: 'm9-sp-2', tipo: 'sp', tag: 'SP Aplicada • Torque & Potência', titulo: 'Acionamento de Tambor / Elevador', enunciado: 'Dimensione o torque e a potência mínima de um motor elétrico para elevar uma carga usando polia de inércia não desprezível dentro de um tempo de aceleração especificado.', dica: 'Some o torque necessário para vencer o peso ($mgR$) ao torque de aceleração ($I\\alpha + maR$).' }
      ]
    },
    m10: {
      tituloDeck: 'Momento Angular & Conservação — Situações-Problema',
      fonte: 'Cronograma Expandido • Aula #11',
      aquecimento: [
        { id: 'm10-aq-1', tag: 'Angular • Conservação', enunciado: 'Sem torque externo resultante, se o raio de rotação de uma massa cai pela metade ($I_f = I_i/4$), a velocidade angular $\\omega_f$:', opcoes: ['Cai pela metade', 'Dobra', 'Quadruplica', 'Não muda'], correta: 2, explicacao: '$I_i\\omega_i = I_f\\omega_f \\implies \\omega_f = (I_i / (I_i/4))\\omega_i = 4\\omega_i$.' },
        { id: 'm10-aq-2', tag: 'Angular • Energia', enunciado: 'Quando um patinador fecha os braços e gira mais rápido (sem torque externo), sua energia cinética rotacional:', opcoes: ['Conserva-se', 'Diminui', 'Aumenta', 'Anula-se'], correta: 2, explicacao: '$K = L^2 / (2I)$; com $L$ cte e $I$ menor, $K$ aumenta devido ao trabalho muscular interno!' },
        { id: 'm10-aq-3', tag: 'Angular • Condição', enunciado: 'O momento angular $L$ de um sistema conserva-se quando:', opcoes: ['$\\sum \\vec{F}_{\\text{ext}} = 0$ apenas', '$\\sum \\vec{\\tau}_{\\text{ext}} = 0$', '$\\omega = 0$', '$I$ é constante'], correta: 1, explicacao: 'Como $\\vec{\\tau}_{\\text{ext}} = d\\vec{L}/dt$, a conservação exige torque externo nulo.' }
      ],
      slides: [
        { id: 'm10-sp-1', tipo: 'sp', tag: 'SP Aula #11 • Volante de Inércia', titulo: 'Carro de Inspeção em Deslocamento Radial', enunciado: 'Um volante de inércia gira livremente enquanto um carro de inspeção move-se radialmente sobre sua estrutura. Determine a nova velocidade angular $\\omega_f$, verifique o limite de segurança de rotação e proponha recomendações operacionais.', dica: 'Lembre-se: $I_{\\text{total}}(r) = I_{\\text{volante}} + m_{\\text{carro}} r^2$.' },
        { id: 'm10-sp-2', tipo: 'sp', tag: 'SP Aplicada • Plataforma Giratória', titulo: 'Aproximação de Operador ao Eixo', enunciado: 'Analise a mudança de $\\omega$ e de $K_{\\text{rot}}$ quando massas são deslocadas radialmente em uma plataforma industrial e explique de onde vem a energia adicional quando $\\omega$ cresce.', dica: 'A energia adicional provém do trabalho realizado pelas forças internas radiais.' }
      ]
    },
    m11: {
      tituloDeck: 'Impulso Angular — Situações-Problema',
      fonte: 'Cronograma Expandido • Aula #12',
      aquecimento: [
        { id: 'm11-aq-1', tag: 'Impulso Ang. • Equação', enunciado: 'O Teorema do Impulso aplicado à rotação escreve-se:', opcoes: ['$\\int F\\,dt = I\\Delta\\omega$', '$\\int \\tau\\,dt = I\\omega_f - I\\omega_i$', '$\\tau \\Delta\\theta = \\Delta L$', '$\\int \\tau\\,d\\theta = \\Delta p$'], correta: 1, explicacao: 'Integrando $\\tau = dL/dt$ no tempo, obtém-se $\\int \\tau(t)\\,dt = \\Delta L = I\\omega_f - I\\omega_i$.' },
        { id: 'm11-aq-2', tag: 'Impulso Ang. • Pino', enunciado: 'No choque excêntrico de um projétil contra uma barra suspensa por um pino liso, conserva-se em torno do pino:', opcoes: ['O momento linear', 'A energia cinética', 'O momento angular $L_A$', 'A velocidade do projétil'], correta: 2, explicacao: 'A reação impulsiva do pino não gera torque em relação ao próprio pino!' },
        { id: 'm11-aq-3', tag: 'Impulso Ang. • Unidade', enunciado: 'No SI, a unidade do impulso angular ($\\int \\tau\\,dt$) é:', opcoes: ['$\\text{N}\\cdot\\text{m}$', '$\\text{N}\\cdot\\text{m}\\cdot\\text{s}$', '$\\text{kg}\\cdot\\text{m/s}$', '$\\text{rad/s}^2$'], correta: 1, explicacao: '$\\text{N}\\cdot\\text{m}\\cdot\\text{s} = \\text{kg}\\cdot\\text{m}^2/\\text{s}$ (mesma dimensão de $L$).' }
      ],
      slides: [
        { id: 'm11-sp-1', tipo: 'sp', tag: 'SP Aula #12 • Frenagem Controlada', titulo: 'Disco Industrial sob Torque Variável M(t) = −1200 + 200t', enunciado: 'Um disco homogêneo ($M=40\\,\\text{kg}, R=0{,}50\\,\\text{m}$) gira a $18\\,\\text{rad/s}$ e sofre um torque resistente $M(t) = -1200 + 200t\\,\\text{N}\\cdot\\text{m}$. Modele $\\Delta L = \\int M(t)\\,dt$ e determine o instante exato de parada.', dica: '$I = \\frac{1}{2}(40)(0{,}5)^2 = 5\\,\\text{kg}\\cdot\\text{m}^2$, logo $L_0 = 90\\,\\text{N}\\cdot\\text{m}\\cdot\\text{s}$. Resolva $-1200t + 100t^2 = -90$!' },
        { id: 'm11-sp-2', tipo: 'sp', tag: 'SP Aplicada • Impacto Excêntrico', titulo: 'Barra de Proteção contra Impactos (e = 0,7)', enunciado: 'Uma barra fina de $3\\,\\text{kg}$ e $0{,}9\\,\\text{m}$ suspensa em A é atingida por uma bola de $0{,}5\\,\\text{kg}$ a $15\\,\\text{m/s}$ em $d=0{,}6\\,\\text{m}$ ($e=0{,}7$). Encontre $\\omega=7{,}73\\,\\text{rad/s}$ e reprojete $d$ para limitar $\\omega$ a $5{,}0\\,\\text{rad/s}$.', dica: 'Monte a conservação de $L_A$ junto com $e = (\\omega d - v\')/v$!' }
      ]
    }
  };
})();
