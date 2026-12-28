/* =========================================================================
   CDIN — Guru (Tutor de Dinâmica integrado ao módulo e à seção atual)
   Modo Híbrido: Proxy Google Apps Script (Gemini) + Tutor Local de Dinâmica
   Prof. Dr. Pedro Ivo Brasil
   ========================================================================= */
(function () {
  'use strict';

  var historico = [];
  var interactionId = '';
  var aberto = false;
  var enviando = false;
  var ultimaChaveCtx = '';
  var usuarioJaInteragiu = false;
  var ultimaRespostaChip = {};

  var ROTULOS_SECAO = {
    conceito: 'Conceitos & Síntese',
    lab: 'Laboratório Interativo',
    bancada: 'Bancada & SPs',
    pratica: 'Exercícios & Prática'
  };

  /* =======================================================================
     BASE DE CONHECIMENTO DO GURU POR MÓDULO (M0–M11) × SEÇÃO
     Cada seção possui: saudação focalizada + 4 sugestões com resposta guiada
     ======================================================================= */
  var BANCO_MODULOS = {
    m0: {
      saudacoes: {
        conceito: 'Em <strong>M0</strong>, revisamos a base que sustenta toda a Dinâmica: cinemática retilínea (MRU/MRUV), vetores e 2ª Lei de Newton com DCL. Quer destravar uma equação ou revisar uma armadilha de sinal?',
        lab: 'Você está no <strong>Laboratório de M0</strong> (Frenagem, Encontro de AGVs e DCL na Rampa). Mexa nos controles e me chame para interpretar os gráficos ou testar casos-limite!',
        bancada: 'Na <strong>Bancada de M0</strong>, o foco é modelar o carrinho industrial e a frenagem autônoma em fases (atraso eletrônico + desaceleração) com critério de conforto de $-3{,}0\\,\\text{m/s}^2$.',
        pratica: 'Hora de treinar <strong>MRU, MRUV e Newton</strong>! Se travar em alguma questão, me diga os dados já no SI ou clique em <em>Perguntar ao Guru</em> no próprio card.'
      },
      chips: {
        conceito: [
          {
            rotulo: 'MRU vs MRUV',
            pergunta: 'Quando usar MRU e quando usar as equações do MRUV?',
            resposta: 'O critério é a **aceleração $a$**:\n• Se $a = 0$ (velocidade constante): use **MRU** → $s(t) = s_0 + vt$.\n• Se $a \\neq 0$ e **constante**: use **MRUV** → $v = v_0 + at$, $s = s_0 + v_0 t + \\frac{1}{2}at^2$ e $v^2 = v_0^2 + 2a\\Delta s$.\n\nSe $a$ variar no tempo, você já entra no **M1 (Cálculo)**. No seu problema, há força resultante constante ou variável?'
          },
          {
            rotulo: 'Como montar o DCL',
            pergunta: 'Qual é o passo a passo para montar um Diagrama de Corpo Livre sem esquecer forças?',
            resposta: 'Monte o **DCL** em 4 passos rápidos:\n1. Isole o corpo e defina os eixos $(x, y)$ alinhados ao movimento (em rampas, $x$ ao longo do plano).\n2. Desenhe o peso $\\vec{P} = m\\vec{g}$ sempre para baixo e decomponha: $P_x = mg\\sin\\theta$, $P_y = mg\\cos\\theta$.\n3. Adicione todas as forças de **contato**: normal $N$, tração $T$, atrito $f_a$ (contra o deslizamento).\n4. Aplique $\\sum F_x = ma_x$ e $\\sum F_y = 0$.\n\nQuer conferir as forças de um plano inclinado ou de um bloco tracionado?'
          },
          {
            rotulo: 'Sinais e referencial',
            pergunta: 'Por que erramos tantos sinais em aceleração e frenagem?',
            resposta: 'Porque **aceleração negativa nem sempre é frenagem**! Tudo depende da comparação entre os sinais de $v$ e $a$:\n• Mesmo sinal ($v\\cdot a > 0$): **acelerado** (módulo de $v$ cresce).\n• Sinais opostos ($v\\cdot a < 0$): **retardado / frenagem**.\n\nAntes de qualquer conta, desenhe a seta do eixo $+s$ e respeite esse sentido até o final!'
          },
          {
            rotulo: 'Converter km/h ↔ m/s',
            pergunta: 'Como nunca errar conversão de unidades para o SI em Dinâmica?',
            resposta: 'No **SI**, trabalhamos com $\\text{m}$, $\\text{s}$, $\\text{kg}$ e $\\text{N}$:\n$$\\text{km/h} \\xrightarrow{\\div 3{,}6} \\text{m/s} \\qquad \\text{m/s} \\xrightarrow{\\times 3{,}6} \\text{km/h}$$\nDica de ouro: faça todas as conversões na **primeira linha** da resolução (ex.: $96\\,\\text{km/h} = 26{,}67\\,\\text{m/s}$). Qual unidade apareceu no seu enunciado?'
          }
        ],
        lab: [
          {
            rotulo: 'Tempo de reação',
            pergunta: 'No simulador de Frenagem, como o tempo de reação muda a distância total?',
            resposta: 'Durante o tempo de reação $t_r$, o veículo ainda anda em **MRU** com $v_0$!\n$$\\Delta s_{\\text{total}} = \\underbrace{v_0\\,t_r}_{\\text{reação (MRU)}} + \\underbrace{\\frac{v_0^2}{2|a|}}_{\\text{frenagem (MRUV)}}$$\nRepare no simulador: dobrar $v_0$ **dobra** $\\Delta s_{\\text{reação}}$, mas **quadruplica** $\\Delta s_{\\text{frenagem}}$! Teste dobrar $v_0$ e observe o KPI $a_{\\text{nec}}$.'
          },
          {
            rotulo: 'Encontro de AGVs',
            pergunta: 'Como modelar o encontro dos dois AGVs quando um acelera e o outro tem v constante?',
            resposta: 'Separe em duas fases para o AGV $A$:\n1. **Aceleração** ($0 \\le t \\le t_1$): $t_1 = v_{A,\\max}/a_A$ e $s_A(t_1) = \\frac{1}{2}a_A t_1^2$.\n2. **Cruzeiro** ($t > t_1$): $s_A(t) = s_A(t_1) + v_{A,\\max}(t - t_1)$.\n\nNo encontro, iguale $s_A(t) = s_B(t)$. O primeiro teste sempre é checar se $A$ já passou $B$ antes de $t_1$!'
          },
          {
            rotulo: 'Ângulo na rampa',
            pergunta: 'Na bancada DCL Rampa, o que acontece quando aumento θ ou o atrito μ?',
            resposta: 'Com o eixo $x$ descendo a rampa:\n$$\\sum F_x = mg\\sin\\theta - \\mu N = ma \\quad \\text{com } N = mg\\cos\\theta$$\nSimplificando a massa: $a = g(\\sin\\theta - \\mu\\cos\\theta)$. A massa $m$ **não muda a aceleração** (só muda $P_x$ e $N$!). Experimente variar $m$ e confirme no KPI.'
          },
          {
            rotulo: 'Testar limite μ = tan θ',
            pergunta: 'Quando o bloco fica exatamente na iminência de escorregar na rampa?',
            resposta: 'A iminência ocorre quando $a = 0$, ou seja:\n$$\\sin\\theta = \\mu\\cos\\theta \\implies \\mu = \\tan\\theta$$\nNo simulador, coloque $\\theta = 30^\\circ$ e aproxime $\\mu$ de $\\tan 30^\\circ \\approx 0{,}58$: veja a aceleração zerar!'
          }
        ],
        bancada: [
          {
            rotulo: 'Hipóteses do carrinho',
            pergunta: 'Quais hipóteses físicas devemos registrar na Situação-Problema do carrinho industrial?',
            resposta: 'Para um relatório técnico sólido, explicite:\n• Carrinho modelado como **partícula** (dimensões desprezadas frente ao corredor);\n• Atrito de rolamento/piso **constante** na frenagem;\n• Tempo de atraso eletrônico $t_r$ com velocidade **constante** ($a = 0$);\n• Critério de conforto/segurança: $|a| \\le 3{,}0\\,\\text{m/s}^2$.'
          },
          {
            rotulo: 'Critério de -3,0 m/s²',
            pergunta: 'Como verificar se a frenagem autônoma respeita o limite de conforto de -3,0 m/s²?',
            resposta: 'Calcule a desaceleração mínima para parar na distância disponível $d$:\n$$a_{\\text{nec}} = -\\frac{v_0^2}{2(d - v_0 t_r)}$$\nCompare $|a_{\\text{nec}}|$ com $3{,}0\\,\\text{m/s}^2$. Se $|a_{\\text{nec}}| > 3{,}0$, o sistema precisará frear **mais forte** que o limite — logo, é preciso reduzir $v_0$, reduzir $t_r$ ou aumentar $d$!'
          },
          {
            rotulo: 'Validar no Lab',
            pergunta: 'Como validar os cálculos do grupo usando as 3 bancadas de M0?',
            resposta: 'Use o Lab como **prova real**:\n1. Digite os mesmos $v_0$, $t_r$ e distância $d$ na bancada **1. Frenagem** e compare $\\Delta s_{\\text{total}}$ e $a_{\\text{nec}}$;\n2. Na **2. Encontro AGVs**, confira $t_1$ e o instante de encontro;\n3. Na **3. DCL Rampa**, valide $P_x$, $N$ e $a$ frente ao seu DCL no papel.\nSe divergir acima de $2\\%$, revise conversão $\\text{km/h} \\to \\text{m/s}$ ou sinais.'
          },
          {
            rotulo: 'Limites do modelo',
            pergunta: 'O que deixamos de fora ao modelar a frenagem com aceleração constante?',
            resposta: 'Excelente análise crítica para a etapa (4) do roteiro! Em veículos reais:\n• O atrito pneu–piso muda com umidade, carga e ABS;\n• A força de frenagem não é um degrau instantâneo (há *jerk*);\n• A resistência do ar varia com $v^2$.\nIsso explica por que projetos reais aplicam **fator de segurança** e usam cálculo (**M1**) e gráficos (**M2**).'
          }
        ],
        pratica: [
          {
            rotulo: 'Qual equação escolher?',
            pergunta: 'Como saber rápido se uso Torricelli, v(t) ou s(t) em uma questão de MRUV?',
            resposta: 'Identifique **qual variável NÃO aparece** no problema:\n• Sem $\\Delta s$ → use $v = v_0 + at$.\n• Sem $v_f$ → use $s = s_0 + v_0 t + \\frac{1}{2}at^2$.\n• Sem tempo $t$ → use **Torricelli**: $v^2 = v_0^2 + 2a\\Delta s$.\n\nEscreva os dados conhecidos em lista e risque a variável ausente!'
          },
          {
            rotulo: 'Erros comuns em M0',
            pergunta: 'Quais os erros mais frequentes em exercícios de revisão e Newton?',
            resposta: 'Top 4 armadilhas:\n1. Esquecer de dividir $\\text{km/h}$ por $3{,}6$ antes de aplicar Torricelli;\n2. Usar $N = mg$ automaticamente na rampa (o correto é $N = mg\\cos\\theta$);\n3. Ignorar o deslocamento na fase de **reação** ($v_0 t_r$);\n4. Errar o sinal de $a$ quando o corpo está freando.'
          },
          {
            rotulo: 'Estratégia p/ SP1 & SP2',
            pergunta: 'Como organizar a resolução das Situações-Problema de M0?',
            resposta: 'Siga o esqueleto em 4 blocos:\n**(1)** Converta todos os dados para SI;\n**(2)** Separe o movimento por fases (reação, aceleração, cruzeiro, frenagem);\n**(3)** Monte a equação de cada fase com condição inicial contínua;\n**(4)** Feche com uma frase interpretando segurança/viabilidade física!'
          },
          {
            rotulo: 'Revisar decomposição',
            pergunta: 'Sempre confundo sen θ e cos θ ao decompor o peso na rampa. Como lembrar?',
            resposta: 'Use o **teste do limite** $\\theta \\to 0^\\circ$ (chão horizontal):\n• No plano reto, o peso **puxa ao longo do plano?** Não → $P_x = mg\\sin\\theta$ (pois $\\sin 0^\\circ = 0$!).\n• Ele **aperta contra o chão?** Totalmente → $P_y = mg\\cos\\theta$ (pois $\\cos 0^\\circ = 1$!).\nNunca mais decora errado!'
          }
        ]
      },
      dicaGeral: 'Liste os dados já no SI ($\\text{m}$, $\\text{s}$, $\\text{kg}$), desenhe o eixo positivo (e o DCL se houver forças) e me diga em qual passo travou.'
    },

    m1: {
      saudacoes: {
        conceito: 'Em <strong>M1</strong>, saímos do MRUV e entramos no <strong>Cálculo aplicado ao movimento</strong>: $v = ds/dt$, $a = dv/dt$, integrais e $a\\,ds = v\\,dv$. Qual passagem ou derivada você quer revisar passo a passo?',
        lab: 'No <strong>Laboratório de M1</strong>, você visualiza <em>Derivadas</em> ($s\\to v\\to a$), <em>Integrais</em> ($a\\to v\\to s$) e o <em>Freio $a=-kt$</em>. Altere os coeficientes e pergunte sobre inversão de sentido ou parada!',
        bancada: 'Na <strong>Bancada de M1</strong>, modelamos o veículo de inspeção por integração sucessiva e avaliamos o freio magnético $a(t) = -2t$ frente à barreira de segurança.',
        pratica: 'Praticando <strong>cinemática por cálculo</strong>! Lembre-se de checar sempre $v(t) = 0$ para distância total e nunca esquecer $v_0$ e $s_0$ nas integrais.'
      },
      chips: {
        conceito: [
          {
            rotulo: 'Derivar vs integrar',
            pergunta: 'Como saber se devo derivar ou integrar em um problema de M1?',
            resposta: 'Pense na escada $s \\rightleftarrows v \\rightleftarrows a$:\n• **Descer** ($s \\to v \\to a$): **derive** em $t$ ($v = ds/dt$, $a = dv/dt$).\n• **Subir** ($a \\to v \\to s$): **integre** em $t$ — e some sempre as condições iniciais $(v_0, s_0)$!\n\nQual função o enunciado te entregou?'
          },
          {
            rotulo: 'Quando usar a·ds = v·dv',
            pergunta: 'Quando preciso usar a·ds = v·dv em vez de integrar no tempo?',
            resposta: 'Use a **regra da cadeia** sempre que a aceleração depender de **$s$** ou **$v$** (ex.: $a = 4s$ ou $a = -0{,}5v^2$) — nunca integre $a(s)$ em relação a $t$!\n$$\\int_{s_0}^{s} a(s)\\,ds = \\int_{v_0}^{v} v\\,dv = \\frac{v^2 - v_0^2}{2}$$\nSe $a = a(v)$, separe como $\\int \\frac{v}{a(v)}\\,dv = \\int ds$.'
          },
          {
            rotulo: 'Inversão de sentido',
            pergunta: 'Qual a diferença entre deslocamento Δs e distância total percorrida?',
            resposta: '• **Deslocamento:** $\\Delta s = s(t_2) - s(t_1)$ (só importa início e fim, pode ser zero ou negativo).\n• **Distância total:** $d = \\int_{t_1}^{t_2} |v(t)|\\,dt$.\n\nProcedimento: **(1)** resolva $v(t)=0$; **(2)** pegue só as raízes dentro de $(t_1, t_2)$; **(3)** calcule $s$ no início, nas raízes e no fim e **some os módulos** $|\\Delta s_k|$.'
          },
          {
            rotulo: 'Constantes v₀ e s₀',
            pergunta: 'Como nunca esquecer as constantes de integração v₀ e s₀?',
            resposta: 'Use sempre **integral definida** em vez de indefinida!\n$$v(t) = v_0 + \\int_{0}^{t} a(\\tau)\\,d\\tau, \\qquad s(t) = s_0 + \\int_{0}^{t} v(\\tau)\\,d\\tau$$\nProva real infalível: derive sua expressão final de $s(t)$ duas vezes e confira se volta para $a(t)$, e substitua $t = 0$ para checar $s(0)=s_0$ e $v(0)=v_0$.'
          }
        ],
        lab: [
          {
            rotulo: 'Pico de s(t) e v = 0',
            pergunta: 'Na bancada Derivadas, o que acontece nos gráficos quando a curva s(t) muda de subida para descida?',
            resposta: 'Exatamente no topo/vale de $s(t)$, a reta tangente fica horizontal — logo **$v(t)$ cruza o eixo zero**!\nMas repare: naquele mesmo instante, $a(t)$ **não precisa ser zero** (é a concavidade de $s(t)$). Olhe a diferença entre $\\Delta s$ e $d_{\\text{total}}$ no KPI quando há inversão!'
          },
          {
            rotulo: 'Efeito de v₀ e s₀',
            pergunta: 'Na bancada Integrais, mudar s₀ altera v(t) ou a(t)?',
            resposta: 'Não! Mudar $s_0$ apenas **desloca $s(t)$ verticalmente** (a derivada de uma constante é zero), sem alterar $v(t)$ nem $a(t)$.\nJá mudar $v_0$ desloca $v(t)$ para cima e **inclina** $s(t)$ (somando $+v_0 t$). Teste no simulador e veja o alerta do limite de $20\\,\\text{m/s}$!'
          },
          {
            rotulo: 'Freio a(t) = -kt',
            pergunta: 'No simulador Freio a = -kt, como se calcula o tempo e a distância de parada?',
            resposta: 'Integre duas vezes com $a(t) = -kt$:\n1. $v(t) = v_0 - \\frac{k}{2}t^2 \\implies$ parada em $v(t_p) = 0 \\implies t_p = \\sqrt{\\frac{2v_0}{k}}$.\n2. $s(t) = v_0 t - \\frac{k}{6}t^3 \\implies$ substitua $t_p$ para achar $s_p$!\n\nRepare no KPI: qual valor mínimo de $k$ evita colidir com a barreira de $100\\,\\text{m}$?'
          },
          {
            rotulo: 'Por que s(t) é cúbica?',
            pergunta: 'Por que o freio magnético com a(t) = -kt gera uma curva cúbica em s(t)?',
            resposta: 'Cada integração **sobe o grau em 1**:\n• $a(t) = -kt$ → **grau 1** (reta decrescente)\n• $v(t) = v_0 - \\frac{k}{2}t^2$ → **grau 2** (parábola)\n• $s(t) = v_0 t - \\frac{k}{6}t^3$ → **grau 3** (cúbica)\nA frenagem começa suave e fica cada vez mais brusca com o tempo!'
          }
        ],
        bancada: [
          {
            rotulo: 'Roteiro SP1 (Reator)',
            pergunta: 'Como abordar a verificação do limite de velocidade do veículo de inspeção na SP1?',
            resposta: 'Siga a cadeia de integração:\n1. Escreva $a(t)$ com as constantes dadas e integre até $v(t)$, incluindo $v_0$;\n2. Avalie $v(t)$ no instante limite (ex.: $t = 4\\,\\text{s}$) e compare com $20\\,\\text{m/s}$;\n3. Integre novamente para $s(t)$ com $s_0$ e valide na bancada **2. Integrais**!'
          },
          {
            rotulo: 'Roteiro SP2 (Freio)',
            pergunta: 'Como decidir se o freio magnético para antes da barreira na SP2?',
            resposta: 'Etapas diretas:\n1. Obtenha $v(t) = v_0 - \\frac{k}{2}t^2$ e imponha $v(t_p)=0$ para achar $t_p$;\n2. Substitua $t_p$ em $s(t) = v_0 t - \\frac{k}{6}t^3$;\n3. Compare $s(t_p)$ com $100\\,\\text{m}$ (ou calcule o $k_{\\min}$ que faz $s(t_p) \\le 100\\,\\text{m}$).\nValide o valor exato na bancada **3. Freio $a=-kt$**.'
          },
          {
            rotulo: 'Checagem dimensional',
            pergunta: 'Qual é a unidade correta de k em a(t) = -kt?',
            resposta: 'Como $a$ está em $\\text{m/s}^2$ e $t$ em $\\text{s}$:\n$$[k] = \\frac{[a]}{[t]} = \\frac{\\text{m/s}^2}{\\text{s}} = \\text{m/s}^3$$\nÉ o *jerk* (arrancada/variação da aceleração)! Sempre cheque as unidades de cada coeficiente polinomial.'
          },
          {
            rotulo: 'Comparar c/ MRUV',
            pergunta: 'Por que erraríamos se usássemos Torricelli no freio a(t) = -2t?',
            resposta: 'Porque Torricelli ($v^2 = v_0^2 + 2a\\Delta s$) só vale para **$a$ constante**! Usar a aceleração inicial $a(0)=0$ diria que o veículo *nunca* para; usar a final superestimaria a frenagem. A integral exata é indispensável quando $a = a(t)$.'
          }
        ],
        pratica: [
          {
            rotulo: 'Erros comuns em M1',
            pergunta: 'Quais as maiores armadilhas nas listas de Cinemática por Cálculo?',
            resposta: 'Fique atento a 4 erros clássicos:\n1. Confundir **deslocamento** com **distância total** quando $v(t)$ troca de sinal;\n2. Esquecer $+v_0$ ou $+s_0$ na integração;\n3. Usar MRUV quando $a$ depende de $t$, $s$ ou $v$;\n4. Calcular $v(t)$ errando o sinal da potência na derivada.'
          },
          {
            rotulo: 'Regra da potência',
            pergunta: 'Pode revisar rápido a derivada e integral de polinômios?',
            resposta: 'Para qualquer $c\\,t^n$:\n• **Derivada:** $\\frac{d}{dt}(c\\,t^n) = c\\cdot n\\,t^{n-1}$ (constante vira $0$).\n• **Integral:** $\\int c\\,t^n\\,dt = \\frac{c\\,t^{n+1}}{n+1} + C$ ($n \\neq -1$).\n\nExemplo: $\\int (2t - 6)\\,dt = t^2 - 6t + C$. Quer testar com o polinômio da sua questão?'
          },
          {
            rotulo: 'Raízes de v(t) = 0',
            pergunta: 'Achei uma raiz negativa de t ao resolver v(t) = 0. O que faço?',
            resposta: 'Descarte raízes fora do intervalo analisado $[t_1, t_2]$ (em geral $t < 0$ não faz sentido físico no problema). Use **apenas** os instantes de inversão pertencentes ao intervalo pedido para quebrar o cálculo da distância total!'
          },
          {
            rotulo: 'Separar variáveis',
            pergunta: 'Como resolver quando o exercício dá a(v) em função da velocidade?',
            resposta: 'Escolha conforme o que o problema pede:\n• Pede **$v(t)$**: use $a(v) = \\frac{dv}{dt} \\implies \\int \\frac{dv}{a(v)} = \\int dt$.\n• Pede **$v(s)$**: use $a(v) = v\\frac{dv}{ds} \\implies \\int \\frac{v\\,dv}{a(v)} = \\int ds$.\nMe diga a expressão de $a(v)$ que destravamos juntos!'
          }
        ]
      },
      dicaGeral: 'Identifique primeiro qual função foi dada ($s$, $v$ ou $a$) e de qual variável ela depende ($t$, $s$ ou $v$). Aí escolhemos entre derivar, integrar em $t$ ou usar $a\\,ds = v\\,dv$.'
    },

    m2: {
      saudacoes: {
        conceito: 'Em <strong>M2</strong>, resolvemos movimentos irregulares pelo <strong>Método Gráfico</strong> (funções por partes): inclinação para derivar e área para integrar entre $s\\text{–}t$, $v\\text{–}t$ e $a\\text{–}t$.',
        lab: 'No <strong>Laboratório de M2</strong>, explore os <em>3 Estágios</em>, o <em>Pouso do Avião</em> e a <em>Tangente/Concavidade</em>. Observe como uma reta em $a\\text{–}t$ vira parábola em $v\\text{–}t$!',
        bancada: 'Na <strong>Bancada de M2</strong>, construímos os diagramas por partes para o AGV no corredor e para a desaceleração de pouso da aeronave, garantindo continuidade entre trechos.',
        pratica: 'Nos exercícios de <strong>Método Gráfico</strong>, sempre verifique primeiro os **eixos** e o **sinal das áreas** abaixo do eixo do tempo!'
      },
      chips: {
        conceito: [
          {
            rotulo: 'Inclinação vs área',
            pergunta: 'Quando leio a inclinação e quando calculo a área no método gráfico?',
            resposta: 'Regra de ouro da escada $s \\rightleftarrows v \\rightleftarrows a$:\n• **Descer** ($s\\text{–}t \\to v$ ou $v\\text{–}t \\to a$): calcule a **inclinação** $\\frac{\\Delta y}{\\Delta x}$.\n• **Subir** ($a\\text{–}t \\to v$ ou $v\\text{–}t \\to s$): calcule a **área** (com sinal!).\n\nOlhe sempre o rótulo do eixo vertical antes de começar.'
          },
          {
            rotulo: 'Continuidade por partes',
            pergunta: 'Como conectar corretamente os trechos de um gráfico por partes?',
            resposta: 'A velocidade $v$ e a posição $s$ não dão "saltos" instantâneos!\n• O valor **final** de um estágio vira o valor **inicial** do próximo ($v_{f,1} = v_{0,2}$ e $s_{f,1} = s_{0,2}$).\n• Monte uma tabela acumulando $\\Delta v$ e $\\Delta s$ trecho a trecho para não perder a soma!'
          },
          {
            rotulo: 'Concavidade em s–t',
            pergunta: 'Como saber os sinais de v e a olhando só para a curva s–t?',
            resposta: 'Leia dois detalhes visuais:\n• **Sinal de $v$** = inclinação (subindo → $v>0$; descendo → $v<0$; horizontal → $v=0$).\n• **Sinal de $a$** = concavidade ("sorriso" $\\cup$ → $a>0$; "triste" $\\cap$ → $a<0$; reta → $a=0$).\n\nSe sobe desacelerando, está subindo com concavidade para baixo!'
          },
          {
            rotulo: 'Área negativa',
            pergunta: 'O que significa uma área abaixo do eixo t no gráfico v–t ou a–t?',
            resposta: 'Áreas abaixo do eixo horizontal entram com **sinal negativo**:\n• Em **$a\\text{–}t$**: área negativa = redução de velocidade ($\\Delta v < 0$).\n• Em **$v\\text{–}t$**: área negativa = recuo ($\\Delta s < 0$).\n\n*Cuidado:* para **distância total**, some os módulos das áreas; para **deslocamento**, some com sinal!'
          }
        ],
        lab: [
          {
            rotulo: '3 Estágios (piecewise)',
            pergunta: 'Na bancada 3 Estágios, por que s–t vira parábola no trecho de aceleração constante?',
            resposta: 'Porque no trecho em que $a$ é uma **constante** (reta horizontal):\n• $v(t)$ é uma **reta inclinada** (área do retângulo);\n• $s(t)$ é uma **parábola** (área acumulada do trapézio/triângulo).\nQuando $a = 0$, $v$ fica horizontal e $s$ vira reta inclinada!'
          },
          {
            rotulo: 'Pouso do Avião',
            pergunta: 'Como calcular a distância de parada no simulador de Pouso de Avião?',
            resposta: 'Construa o gráfico $v\\text{–}t$ a partir de $a\\text{–}t$:\n1. Cada área sob $a\\text{–}t$ reduz a velocidade inicial $v_0$ até $v = 0$.\n2. A distância total de pista é a **área total sob $v\\text{–}t$** (soma de trapézios e triângulos).\nVarie a frenagem no simulador e compare a curva com o comprimento da pista!'
          },
          {
            rotulo: 'Leitura da Tangente',
            pergunta: 'O que a reta tangente móvel mostra na bancada 3 (Tangente)?',
            resposta: 'Ela mostra a **velocidade instantânea** $v = ds/dt$ em cada instante! Deslize o tempo e observe:\n• Reta mais íngreme → maior $|v|$;\n• Reta horizontal → inversão de sentido ($v = 0$);\n• Se a inclinação vai aumentando → $a > 0$ (concavidade para cima).'
          },
          {
            rotulo: 'Trapézio ou triângulo?',
            pergunta: 'Qual fórmula geométrica usar para a área em cada estágio do gráfico?',
            resposta: 'Resumo rápido para não errar conta:\n• **Retângulo:** $A = b\\cdot h$ (valor constante).\n• **Triângulo:** $A = \\frac{b\\cdot h}{2}$ (parte do zero ou chega no zero).\n• **Trapézio:** $A = \\frac{(B + b)\\cdot h}{2}$ (rampa entre dois valores não nulos).'
          }
        ],
        bancada: [
          {
            rotulo: 'AGV em 3 estágios',
            pergunta: 'Como estruturar os gráficos a–t, v–t e s–t do AGV no corredor?',
            resposta: 'Construa em cascata:\n1. Desenhe **$a\\text{–}t$** (aceleração $+$, cruzeiro $0$, frenagem $-$);\n2. Calcule as áreas para marcar os vértices de **$v\\text{–}t$** ($v_0, v_1, v_2, v_f$);\n3. Calcule as áreas de **$v\\text{–}t$** para obter os valores de **$s\\text{–}t$** com curvas suaves (parábolas/retas).'
          },
          {
            rotulo: 'Checagem da pista',
            pergunta: 'Como verificar a segurança do pouso da aeronave na Situação-Problema?',
            resposta: 'Some as áreas de cada estágio no gráfico $v\\text{–}t$ até o instante em que $v = 0$. Esse valor é a distância de frenagem $s_{\\text{parada}}$. Compare com o comprimento disponível da pista deixando margem de segurança!'
          },
          {
            rotulo: 'Grau das curvas',
            pergunta: 'Como saber se devo desenhar reta, parábola ou cúbica em cada trecho?',
            resposta: 'Olhe o grau do gráfico imediatamente abaixo:\n• $a = 0$ → $v$ horizontal → $s$ **reta inclinada**;\n• $a =$ cte → $v$ reta inclinada → $s$ **parábola**;\n• $a$ linear ($kt$) → $v$ parábola → $s$ **cúbica**.\nEssa checagem visual pega 90% dos erros de esboço!'
          },
          {
            rotulo: 'Por que usar gráficos?',
            pergunta: 'Qual a vantagem do método gráfico frente ao cálculo analítico em engenharia?',
            resposta: 'Sensores industriais (encoders, acelerômetros, IMU) geram **dados discretos e por partes**. O método gráfico permite estimar rapidamente $\\Delta v$ e $\\Delta s$ por área/inclinação e enxergar visualmente picos, falhas de continuidade e inversões de sentido!'
          }
        ],
        pratica: [
          {
            rotulo: 'Atenção aos eixos!',
            pergunta: 'Qual o erro nº 1 nos exercícios de método gráfico?',
            resposta: 'Confundir **$s\\text{–}t$ com $v\\text{–}t$**! Em $s\\text{–}t$, uma reta horizontal significa **repouso** ($v=0$). Em $v\\text{–}t$, uma reta horizontal significa **MRU** ($v=$ cte $\\neq 0$). Sempre circule o símbolo do eixo $y$ antes de ler o gráfico!'
          },
          {
            rotulo: 'Posição inicial s₀ ≠ 0',
            pergunta: 'A área do gráfico v–t dá a posição final s ou o deslocamento Δs?',
            resposta: 'Ela dá apenas o **deslocamento** $\\Delta s$! Para achar a posição final, some sempre a condição inicial:\n$$s_f = s_0 + \\text{Área}(v\\text{–}t)$$\nO mesmo vale para $a\\text{–}t$: $v_f = v_0 + \\text{Área}(a\\text{–}t)$.'
          },
          {
            rotulo: 'Trecho em rampa',
            pergunta: 'Como achar o instante exato em que v(t) cruza zero em um trecho inclinado?',
            resposta: 'Use **semelhança de triângulos** ou a reta do trecho!\nSe $v$ cai de $v_1$ (em $t_1$) a uma inclinação constante $a$, então:\n$$t^* = t_1 + \\frac{|v_1|}{|a|}$$\nDepois divida o gráfico em dois triângulos (um acima e um abaixo de zero).'
          },
          {
            rotulo: 'Conferir contas',
            pergunta: 'Como conferir se meu gráfico s–t final está coerente?',
            resposta: 'Faça 3 testes rápidos:\n1. Onde $v = 0$, $s\\text{–}t$ tem tangente horizontal?\n2. Onde $a > 0$, $s\\text{–}t$ é côncava para cima ($\\cup$)?\n3. Não existem "degraus" nem saltos bruscos em $s(t)$?'
          }
        ]
      },
      dicaGeral: 'Diga-me qual gráfico o enunciado fornece ($s\\text{–}t$, $v\\text{–}t$ ou $a\\text{–}t$) e qual pede. Lembre: **descer = inclinação**, **subir = área com sinal**!'
    },

    m3: {
      saudacoes: {
        conceito: 'Em <strong>M3</strong>, estudamos <strong>Momento Linear ($p = mv$), Conservação e Colisões</strong> (incluindo o coeficiente de restituição $e$ e perda de energia cinética). Quer revisar sinais ou tipos de colisão?',
        lab: 'No <strong>Laboratório de M3</strong>, teste <em>Colisão 1D</em>, <em>Rebotes</em> e <em>Engate</em>. Ajuste massas e $e$ para ver na hora como $p$ se conserva e $K$ muda!',
        bancada: 'Na <strong>Bancada de M3</strong>, investigamos engate de carga industrial e perícia de colisões usando conservação do momento e restituição.',
        pratica: 'Nos exercícios de <strong>Colisões</strong>, adote primeiro um sentido positivo fixo ($+$ direita / $-$ esquerda) — 80% dos erros aqui são de sinal!'
      },
      chips: {
        conceito: [
          {
            rotulo: 'Tipos de colisão (e)',
            pergunta: 'Como diferenciar colisão elástica, inelástica e perfeitamente inelástica?',
            resposta: 'Use o **coeficiente de restituição $e$**:\n• **$e = 1$ (elástica):** conserva $p$ **e** conserva energia cinética $K$.\n• **$0 < e < 1$ (inelástica):** conserva $p$, perde parte de $K$.\n• **$e = 0$ (perf. inelástica):** corpos seguem **juntos** ($v_f$ único), perda máxima de $K$.\n\nQual é o valor de $e$ no seu problema?'
          },
          {
            rotulo: 'Sinais no coef. e',
            pergunta: 'Como montar a fórmula do coeficiente de restituição sem errar a ordem dos sinais?',
            resposta: 'Guarde como razão de velocidades **relativas** (afastamento / aproximação):\n$$e = \\frac{v_{B2} - v_{A2}}{v_{A1} - v_{B1}}$$\nRepare na troca de ordem: $B - A$ **depois** dividido por $A - B$ **antes**! Assim, para qualquer colisão frontal física, $0 \\le e \\le 1$.'
          },
          {
            rotulo: 'Quando p se conserva?',
            pergunta: 'Em toda colisão o momento linear total se conserva?',
            resposta: 'Sim, **na direção em que não há impulso externo significativo** ($\\sum F_{\\text{ext}} = 0$ ou forças internas de impacto muito maiores que o atrito/peso durante $\\Delta t$ curto).\n$$m_A v_{A1} + m_B v_{B1} = m_A v_{A2} + m_B v_{B2}$$\n*Atenção:* se bater em uma parede fixa ao solo, o solo exerce impulso externo!'
          },
          {
            rotulo: 'Perda de energia K',
            pergunta: 'Para onde vai a energia cinética perdida quando e < 1?',
            resposta: 'Ela é transformada em **deformação plástica, calor e som**. A conservação de energia cinética **não vale** quando $e < 1$, mas você pode calcular exatamente quanto foi dissipado:\n$$\\Delta K = K_f - K_i = \\sum \\frac{1}{2}mv_f^2 - \\sum \\frac{1}{2}mv_i^2 < 0$$'
          }
        ],
        lab: [
          {
            rotulo: 'Testar e = 1 e m₁ = m₂',
            pergunta: 'Na bancada Colisão 1D, o que acontece quando duas massas iguais colidem com e = 1?',
            resposta: 'Elas **trocam completamente suas velocidades**! Se $B$ estava parado, $A$ para e $B$ sai exatamente com $v_{A1}$. Teste no simulador e confira que tanto $p_{\\text{total}}$ quanto $K_{\\text{total}}$ permanecem idênticos antes e depois.'
          },
          {
            rotulo: 'Altura dos rebotes',
            pergunta: 'Na bancada Rebotes, como a altura cai a cada quique em função de e?',
            resposta: 'Como $v = \\sqrt{2gh}$ e a velocidade cai por um fator $e$ a cada quique:\n$$h_n = e^{2n}\\,h_0$$\nOu seja, com $e = 0{,}8$, a altura cai para $0{,}8^2 = 64\\%$ no primeiro quique! Experimente variar $e$ no simulador.'
          },
          {
            rotulo: 'Engate (e = 0)',
            pergunta: 'Na bancada Engate, como achar a velocidade final dos dois vagões acoplados?',
            resposta: 'Com $e = 0$, ambos saem com a mesma velocidade $v_f$:\n$$v_f = \\frac{m_A v_{A1} + m_B v_{B1}}{m_A + m_B}$$\nObserve o KPI de **energia dissipada**: se eles vêm em sentidos opostos com momentos iguais, $v_f = 0$ e **100% de $K$ vira deformação/calor**!'
          },
          {
            rotulo: 'Colisão frontal',
            pergunta: 'Qual é o sinal de v_B1 quando os dois carros vêm um de encontro ao outro?',
            resposta: 'Defina direita como $+$: então $v_{A1} > 0$ e **$v_{B1} < 0$**. Na fórmula de $p$, o termo $m_B v_{B1}$ entra **negativo** — e na fórmula de $e$, $v_{A1} - v_{B1}$ vira uma *soma* de módulos (aproximação rápida!).'
          }
        ],
        bancada: [
          {
            rotulo: 'Perícia de colisão',
            pergunta: 'Como estimar as velocidades antes do engate a partir dos rastros de frenagem?',
            resposta: 'Trabalhe de **trás para frente**:\n1. Use atrito/frenagem ($v_f^2 = v_{\\text{após}}^2 - 2\\mu g d$) para achar a velocidade **logo após** o choque;\n2. Aplique **conservação do momento** ($\\sum mv_1 = \\sum mv_2$) para descobrir a velocidade **antes** do impacto!\nEssa é exatamente a lógica da perícia rodoviária.'
          },
          {
            rotulo: 'Sistema 2×2',
            pergunta: 'Quando e ≠ 0 e as duas velocidades finais são incógnitas, como resolver?',
            resposta: 'Monte o sistema linear com **2 equações**:\n1. **Momento:** $m_A v_{A2} + m_B v_{B2} = m_A v_{A1} + m_B v_{B1}$\n2. **Restituição:** $v_{B2} - v_{A2} = e(v_{A1} - v_{B1})$\nIsole $v_{B2}$ na (2) e substitua na (1) — muito mais rápido que usar equação de 2º grau!'
          },
          {
            rotulo: 'Por que evitar K?',
            pergunta: 'Por que é mais fácil usar a equação de e do que ½mv² mesmo quando e = 1?',
            resposta: 'Porque $e = 1$ dá uma equação **linear** ($v_{B2} - v_{A2} = v_{A1} - v_{B1}$), evitando quadráticas e raízes falsas! E ela já vem deduzida da combinação de conservação de $p$ e $K$.'
          },
          {
            rotulo: 'Segurança no engate',
            pergunta: 'Qual dado da análise de engate importa mais para dimensionar o para-choque industrial?',
            resposta: 'A **energia dissipada $|\\Delta K|$** (que precisa ser absorvida sem danificar a carga) e o **pico de força** — que depende do tempo de contato $\\Delta t$, tema que aprofundamos logo no **M4 (Impulso Linear)**!'
          }
        ],
        pratica: [
          {
            rotulo: 'Erros comuns em M3',
            pergunta: 'Quais erros derrubam a maioria das questões de colisões?',
            resposta: 'Top 4 armadilhas:\n1. Esquecer o **sinal negativo** em velocidades para a esquerda;\n2. Aplicar conservação de $K$ em colisão inelástica ($e < 1$);\n3. Inverter numerador/denominador em $e = \\frac{v_{B2}-v_{A2}}{v_{A1}-v_{B1}}$;\n4. Somar massas antes de aplicar $p$ quando os corpos *não* ficam grudados.'
          },
          {
            rotulo: 'Conferir resposta',
            pergunta: 'Como saber na hora se minhas velocidades finais v_A2 e v_B2 fazem sentido?',
            resposta: 'Faça 3 testes rápidos:\n1. Substitua na soma $m_A v_{A2} + m_B v_{B2}$: deu igual ao inicial?\n2. Recalcule $\\frac{v_{B2}-v_{A2}}{v_{A1}-v_{B1}}$: bate com $e$?\n3. Cheque se $K_f \\le K_i$ (nunca pode aparecer energia do nada!).'
          },
          {
            rotulo: 'Achar e pela altura',
            pergunta: 'Como encontrar e quando uma esfera cai de h₀ e quica até h₁?',
            resposta: 'Use a queda livre para obter as velocidades antes e depois do chão parado ($v_{\\text{solo}} = 0$):\n$$e = \\frac{|v_1|}{|v_0|} = \\sqrt{\\frac{h_1}{h_0}}$$\nConfirme sempre se $h_0$ e $h_1$ estão na mesma unidade!'
          },
          {
            rotulo: 'Massa muito maior',
            pergunta: 'Se um caminhão bate num carro leve parado, o que acontece intuitivamente?',
            resposta: 'Como $m_A \\gg m_B$, a velocidade do caminhão quase não muda, enquanto o carro é arremessado para frente (até quase **$2v_{A1}$** se $e=1$!). Esse teste mental ajuda muito a detectar sinal trocado.'
          }
        ]
      },
      dicaGeral: 'Adote um sentido positivo fixo, liste $(m_A, v_{A1}, m_B, v_{B1}, e)$ com sinais e escreva as duas equações: $\\sum p_i = \\sum p_f$ e $e = (v_{B2}-v_{A2})/(v_{A1}-v_{B1})$.'
    },

    m4: {
      saudacoes: {
        conceito: 'Em <strong>M4</strong>, conectamos força e tempo ao momento pelo <strong>Teorema do Impulso Linear</strong>: $J = \\int F(t)\\,dt = \\Delta p$. Quer entender rebote, áreas $F\\text{–}t$ ou amortecimento?',
        lab: 'No <strong>Laboratório de M4</strong>, explore <em>Pulso $F(t)$</em>, <em>Airbag</em> e <em>Rebote na Parede</em>. Veja como aumentar $\\Delta t$ derruba a força de pico!',
        bancada: 'Na <strong>Bancada de M4</strong>, dimensionamos amortecedor industrial e airbag para manter a força média abaixo do limite de lesão ou falha estrutural.',
        pratica: 'Nos exercícios de <strong>Impulso</strong>, o segredo é acertar o sinal de $\\Delta p = m(v_f - v_i)$ e calcular com calma a área sob o gráfico $F\\text{–}t$!'
      },
      chips: {
        conceito: [
          {
            rotulo: 'Teorema J = Δp',
            pergunta: 'Como aplicar o Teorema do Impulso Linear passo a passo?',
            resposta: 'Ele liga diretamente a **área do gráfico $F\\text{–}t$** à variação de velocidade:\n$$\\vec{J} = \\int_{t_1}^{t_2} \\vec{F}(t)\\,dt = \\vec{F}_m\\Delta t = m\\vec{v}_f - m\\vec{v}_i$$\nUnidades: $\\text{N}\\cdot\\text{s} = \\text{kg}\\cdot\\text{m/s}$. Como é uma equação **vetorial**, respeite os sinais!'
          },
          {
            rotulo: 'Por que rebote dobra J?',
            pergunta: 'Por que uma bola que bate e volta exerce quase o dobro de impulso?',
            resposta: 'Compare os dois casos para uma bola chegando com $+v$:\n• **Para grudada** ($v_f = 0$): $\\Delta p = m(0 - v) = -mv$.\n• **Rebate com $-v$**: $\\Delta p = m(-v - v) = \\mathbf{-2mv}$!\n\nA parede precisa primeiro *frear* ($-mv$) e depois *arremessar de volta* ($-mv$).'
          },
          {
            rotulo: 'Força média vs pico',
            pergunta: 'Qual a diferença entre força média F_m e força de pico F_max num pulso?',
            resposta: 'A área sob o gráfico $F\\text{–}t$ define o impulso $J$:\n• Em um **retângulo**: $F_m = F_{\\max}$.\n• Em um **pulso triangular**: $J = \\frac{F_{\\max}\\cdot \\Delta t}{2}$, logo **$F_{\\max} = 2 F_m$**!\nNa engenharia estrutural, quem quebra o componente costuma ser o **$F_{\\max}$**!'
          },
          {
            rotulo: 'Papel do airbag',
            pergunta: 'Como o airbag reduz a força no motorista se Δp é o mesmo?',
            resposta: 'O motorista precisa parar de $v_0$ até $0$, então $\\Delta p = -mv_0$ está **fixado**! Isolando a força média:\n$$|F_m| = \\frac{|\\Delta p|}{\\Delta t}$$\nSe o airbag/zona de deformação multiplica $\\Delta t$ por $10$, a força média cai **10 vezes**!'
          }
        ],
        lab: [
          {
            rotulo: 'Pulso F(t)',
            pergunta: 'Na bancada Pulso F(t), mudar a forma do pulso altera v_f se a área for igual?',
            resposta: 'Não! O que determina $\\Delta v = J/m$ é a **área total** sob $F(t)$. Um pulso estreito e alto ou um pulso largo e baixo com a mesma área entregam o **mesmo $\\Delta p$**, mas com forças de pico totalmente diferentes!'
          },
          {
            rotulo: 'Simular Airbag',
            pergunta: 'Na bancada Airbag, quanto precisamos aumentar Δt para cortar F_m pela metade?',
            resposta: 'Como $F_m$ é inversamente proporcional a $\\Delta t$ (para $m$ e $v_0$ fixos):\n**Dobrar $\\Delta t$ corta $F_m$ pela metade!** Teste no simulador em qual $\\Delta t$ o alerta de força segura fica verde.'
          },
          {
            rotulo: 'Rebote na Parede',
            pergunta: 'Na bancada Rebote, como o coeficiente e altera o impulso J recebido pela parede?',
            resposta: 'Com $v_f = -e\\,v_i$:\n$$|J| = m v_i (1 + e)$$\n• Se $e = 0$ (massa plástica): $|J| = mv_i$.\n• Se $e = 1$ (rebote elástico): $|J| = 2mv_i$.\nMexa em $e$ e observe o vetor impulso crescer!'
          },
          {
            rotulo: 'Integral do pulso',
            pergunta: 'Como calcular o impulso quando F(t) é dado por uma função do tempo?',
            resposta: 'Faça a **integral definida** no intervalo de atuação da força:\n$$J = \\int_{t_1}^{t_2} F(t)\\,dt$$\nDepois divida por $m$ para achar $\\Delta v$, e some $v_0$ para encontrar $v_f$!'
          }
        ],
        bancada: [
          {
            rotulo: 'Dimensionar amortecedor',
            pergunta: 'Qual é o roteiro para dimensionar o amortecedor industrial na Bancada de M4?',
            resposta: 'Siga 3 etapas:\n1. Calcule $|\\Delta p| = m|v_f - v_i|$ (com atenção ao rebote se $e > 0$);\n2. Use a força admissível $F_{\\max}$ (e o fator de forma do pulso, ex.: $2\\times$ no triângulo) para achar o $\\Delta t_{\\min}$;\n3. Estime o curso mínimo do amortecedor ($\\approx v_m \\Delta t$).'
          },
          {
            rotulo: 'Tempo de impacto (ms)',
            pergunta: 'Atenção à unidade: o que fazer quando Δt vem em milissegundos (ms)?',
            resposta: 'Converta sempre para **segundos** antes de dividir:\n$$\\Delta t(\\text{s}) = \\frac{\\Delta t(\\text{ms})}{1000} = \\Delta t\\times 10^{-3}$$\nEx.: $50\\,\\text{ms} = 0{,}05\\,\\text{s}$. Esquecer isso erra a força por um fator de **$1000\\times$**!'
          },
          {
            rotulo: 'Força em g\'s',
            pergunta: 'Por que a engenharia de segurança expressa a desaceleração do impacto em "g"?',
            resposta: 'Para comparar com o peso do corpo/equipamento: $n_g = \\frac{|F_m|}{mg} = \\frac{|a_m|}{g}$. Em colisões automotivas, manter a desaceleração abaixo de limites em $g$ evita lesões internas e ruptura de fixações.'
          },
          {
            rotulo: 'Limite do modelo',
            pergunta: 'Por que o pulso triangular ainda é uma aproximação de um amortecedor real?',
            resposta: 'Em amortecedores hidráulicos, molas e espumas, a força depende tanto da deformação $x$ quanto da velocidade $\\dot{x}$, gerando curvas assimétricas. Mesmo assim, o triângulo/seno já estima com ótima precisão o **pico** e o **$\\Delta t$ necessário**!'
          }
        ],
        pratica: [
          {
            rotulo: 'Erros comuns em M4',
            pergunta: 'Quais os erros mais comuns em questões de Impulso Linear?',
            resposta: 'Fique ligado em:\n1. Escrever $\\Delta p = m(v_f - v_i)$ **sem** trocar o sinal quando o sentido inverte;\n2. Esquecer de converter **ms → s** ou **km/h → m/s**;\n3. Confundir $F_m$ com $F_{\\max}$ em gráficos triangulares;\n4. Ignorar o impulso do **peso** ($mg\\Delta t$) quando o contato não é instantâneo.'
          },
          {
            rotulo: 'Força constante vs var.',
            pergunta: 'Como saber quando usar F·Δt e quando integrar F(t)?',
            resposta: 'Se o enunciado fala em "força constante" ou pede a **força média**, use $F_m \\Delta t = \\Delta p$. Se fornece uma **curva gráfica** ou expressão $F(t)$ (ex.: $F = 200t$), calcule a **área / integral definida**!'
          },
          {
            rotulo: 'Gráfico em 2 estágios',
            pergunta: 'O gráfico F–t tem parte positiva e parte negativa. Como achar o impulso total?',
            resposta: 'Calcule cada área separadamente e **mantenha o sinal**:\n$$J_{\\text{total}} = A_+ - |A_-| = m(v_f - v_i)$$\nSe $J_{\\text{total}} = 0$, o corpo termina com a **mesma velocidade** que começou!'
          },
          {
            rotulo: 'Módulo de v_f',
            pergunta: 'Achei v_f negativo após aplicar o teorema do impulso. Errei?',
            resposta: 'Provavelmente **não**! Um $v_f < 0$ indica apenas que o corpo **inverteu o sentido** e passou a se mover contra o eixo positivo adotado. Confira o sentido da força aplicada: ela apontava contra $v_i$?'
          }
        ]
      },
      dicaGeral: 'Defina o sentido $+$, converta $\\text{ms}\\to\\text{s}$ e $\\text{km/h}\\to\\text{m/s}$, calcule a área $F\\text{–}t$ (ou integral) e iguale a $m(v_f - v_i)$.'
    },

    m5: {
      saudacoes: {
        conceito: 'Em <strong>M5</strong>, entramos no mundo da <strong>Rotação de Partículas</strong>: $\\theta, \\omega, \\alpha$, conversão RPM→rad/s e as acelerações tangencial ($a_t$) e centrípeta ($a_c$).',
        lab: 'No <strong>Laboratório de M5</strong>, explore os <em>Vetores Circulares</em>, o <em>Tacômetro</em> e o <em>Perfil Radial</em> ($v=\\omega r$ e $a_c = \\omega^2 r$ crescendo do centro para a borda!).',
        bancada: 'Na <strong>Bancada de M5</strong>, analisamos a <strong>Centrífuga de Laboratório (2400 rpm)</strong>: conversão angular, força centrípeta e aceleração em múltiplos de $g$ (RCF).',
        pratica: 'Praticando <strong>Cinemática Angular</strong>! Nunca entre com graus ou RPM direto em $v = \\omega r$ — converta sempre para $\\text{rad/s}$!'
      },
      chips: {
        conceito: [
          {
            rotulo: 'RPM → rad/s',
            pergunta: 'Qual a fórmula rápida e infalível para converter RPM em Hz e rad/s?',
            resposta: 'Lembre que $1\\,\\text{volta} = 2\\pi\\,\\text{rad}$ e $1\\,\\text{min} = 60\\,\\text{s}$:\n$$f = \\frac{N_{\\text{rpm}}}{60}\\;(\\text{Hz}), \\qquad \\omega = 2\\pi f = \\frac{2\\pi\\,N_{\\text{rpm}}}{60}\\;(\\text{rad/s})$$\nE o período é $T = 1/f$. Qual rotação você quer converter agora?'
          },
          {
            rotulo: 'aₜ vs a_c',
            pergunta: 'Qual a diferença física entre aceleração tangencial e centrípeta?',
            resposta: 'As duas são **perpendiculares** entre si:\n• **$a_t = \\alpha r$** (tangente): muda o **módulo** da velocidade (acelera ou freia o giro).\n• **$a_c = \\omega^2 r = \\frac{v^2}{r}$** (para o centro): muda a **direção** da velocidade.\n\nA aceleração resultante é $a = \\sqrt{a_t^2 + a_c^2}$ (Pitágoras!).'
          },
          {
            rotulo: 'Linear ↔ Angular',
            pergunta: 'Como conectar s, v e a com θ, ω e α?',
            resposta: 'Basta multiplicar pelo raio **$r$** (com ângulos sempre em **radianos**!):\n$$s = \\theta r, \\qquad v = \\omega r, \\qquad a_t = \\alpha r$$\nA única exceção é a centrípeta: $a_c = \\omega^2 r$ (note o quadrado em $\\omega$!).'
          },
          {
            rotulo: 'MCU tem aceleração?',
            pergunta: 'Se a velocidade angular ω é constante, ainda existe aceleração?',
            resposta: '**Sim!** No MCU, $\\alpha = 0$ (então $a_t = 0$), mas a direção do vetor $\\vec{v}$ muda o tempo todo — logo existe **$a_c = \\omega^2 r \\neq 0$** apontando sempre para o centro da trajetória!'
          }
        ],
        lab: [
          {
            rotulo: 'Vetores girantes',
            pergunta: 'Na bancada Vetores Circular, quando a seta verde (aₜ) desaparece?',
            resposta: 'Ela zera sempre que **$\\alpha = 0$** (rotação uniforme, MCU)! Mesmo assim, a seta de $a_c$ continua apontando para o centro e cresce com o **quadrado** de $\\omega$!'
          },
          {
            rotulo: 'Tacômetro e RCF',
            pergunta: 'Na bancada Tacômetro, por que dobrar os RPM multiplica a aceleração centrípeta por 4?',
            resposta: 'Porque $a_c = \\omega^2 r$ depende de **$\\omega$ ao quadrado**! Dobrar $N$ (rpm) dobra $\\omega$, mas **quadruplica $a_c$** — é por isso que pequenas altas de RPM exigem rotores muito mais resistentes.'
          },
          {
            rotulo: 'Perfil Radial v(r)',
            pergunta: 'Na bancada Perfil Radial, todos os pontos do disco têm a mesma ω e v?',
            resposta: 'Todos os pontos de um corpo rígido têm a **mesma $\\omega$** (e o mesmo $T$ e $f$), mas a velocidade linear **$v = \\omega r$** cresce linearmente com o raio: no centro $v = 0$, na borda $v$ é máxima!'
          },
          {
            rotulo: 'Checar radianos',
            pergunta: 'Como saber na prática se a minha conta usou graus em vez de radianos por engano?',
            resposta: 'O resultado explode! Exemplo: $1\\,\\text{volta} = 360^\\circ \\approx 6{,}28\\,\\text{rad}$. Se você calcular $v = \\omega r$ usando graus/s, a velocidade sai **$57{,}3\\times$ maior** que a real!'
          }
        ],
        bancada: [
          {
            rotulo: 'Centrífuga 2400 rpm',
            pergunta: 'Como calcular ω, v e a_c para a centrífuga de 2400 rpm?',
            resposta: 'Passo a passo:\n1. $f = 2400/60 = 40\\,\\text{Hz}$;\n2. $\\omega = 2\\pi\\cdot 40 = 80\\pi \\approx 251{,}3\\,\\text{rad/s}$;\n3. Converta o raio $r$ de **cm → m** e aplique $v = \\omega r$ e $a_c = \\omega^2 r$;\n4. Para o fator $g$ (RCF), divida $a_c$ por $9{,}81\\,\\text{m/s}^2$.'
          },
          {
            rotulo: 'Força no tubo',
            pergunta: 'Qual é a força centrípeta exigida pelo suporte de um tubo na centrífuga?',
            resposta: 'Pela 2ª Lei de Newton na direção radial:\n$$F_c = m\\,a_c = m\\,\\omega^2 r$$\nConverta a massa do tubo para **kg** e o raio até o **centro de massa do tubo** para **m**!'
          },
          {
            rotulo: 'Aceleração de partida',
            pergunta: 'Se a centrífuga acelera de 0 a 2400 rpm em Δt segundos, como achar α e voltas?',
            resposta: 'Com $\\alpha$ constante: $\\alpha = \\frac{\\omega_f - 0}{\\Delta t}$ (em $\\text{rad/s}^2$). E o número de voltas é $N_v = \\frac{\\Delta\\theta}{2\\pi} = \\frac{\\frac{1}{2}\\alpha\\Delta t^2}{2\\pi}$!'
          },
          {
            rotulo: 'Desbalanceamento',
            pergunta: 'Por que centrífugas exigem tubos com massas iguais em lados opostos?',
            resposta: 'Para que a soma vetorial das forças centrípetas se anule no eixo! Um pequeno desbalanceamento em $2400\\,\\text{rpm}$ gera força radial vibratória enorme sobre os rolamentos ($F_c \\propto \\omega^2$).'
          }
        ],
        pratica: [
          {
            rotulo: 'Erros comuns em M5',
            pergunta: 'Quais as maiores armadilhas em exercícios de rotação de partículas?',
            resposta: 'Top 4:\n1. Usar **RPM** direto em $v = \\omega r$ sem converter para $\\text{rad/s}$;\n2. Esquecer de passar o raio de **cm/mm para m**;\n3. Confundir **diâmetro $D$** com **raio $r = D/2$**;\n4. Esquecer de fazer Pitágoras $\\sqrt{a_t^2 + a_c^2}$ quando pede aceleração total!'
          },
          {
            rotulo: 'Voltas ↔ radianos',
            pergunta: 'Como converter rapidamente entre número de voltas (rev) e radianos?',
            resposta: 'Use a regra simples:\n$$\\Delta\\theta\\,(\\text{rad}) = 2\\pi \\cdot N_{\\text{voltas}} \\qquad N_{\\text{voltas}} = \\frac{\\Delta\\theta}{2\\pi}$$\nEx.: $10\\,\\text{voltas} = 20\\pi \\approx 62{,}83\\,\\text{rad}$.'
          },
          {
            rotulo: 'Direção de a total',
            pergunta: 'Como achar o ângulo entre a aceleração resultante e o raio?',
            resposta: 'Como $a_t \\perp a_c$:\n$$\\tan\\phi = \\frac{a_t}{a_c}$$\nSe só existe $a_c$ (MCU), $\\phi = 0^\\circ$ (aponta direto para o centro). Se $a_t$ é grande na partida, a seta se inclina bem na direção do movimento!'
          },
          {
            rotulo: 'Derivadas angulares',
            pergunta: 'E se o enunciado der θ(t) como função do tempo (ex.: θ = 2t³)?',
            resposta: 'A lógica é idêntica ao **M1**!\n$$\\omega(t) = \\frac{d\\theta}{dt}, \\qquad \\alpha(t) = \\frac{d\\omega}{dt}$$\nDepois de achar $\\omega$ e $\\alpha$ no instante pedido, multiplique por $r$ para obter $v$, $a_t$ e $a_c = \\omega^2 r$.'
          }
        ]
      },
      dicaGeral: 'Converta tudo primeiro: **diâmetro → raio (m)** e **RPM → rad/s** ($\\omega = 2\\pi N/60$). Depois ligue ao movimento linear com $v = \\omega r$, $a_t = \\alpha r$ e $a_c = \\omega^2 r$.'
    },

    m6: {
      saudacoes: {
        conceito: 'Em <strong>M6</strong>, combinamos as equações do <strong>MCUV</strong> com <strong>transmissões mecânicas</strong>: correias/correntes, engrenagens externas e eixos coaxiais (redutores).',
        lab: 'No <strong>Laboratório de M6</strong>, teste <em>Correias</em>, <em>Engrenagens</em>, <em>Redutor 2 Estágios</em> e <em>Caixas de Redução</em>. Compare velocidade e sentido de giro em cada acoplamento!',
        bancada: 'Na <strong>Bancada de M6</strong>, projetamos e verificamos a <strong>Caixa Redutora (3:1) &amp; Trem Composto</strong> ligando motor, eixos intermediários e saída.',
        pratica: 'Nos exercícios de <strong>Transmissões</strong>, pergunte sempre antes de equacionar: *estão no mesmo eixo ($\\omega$ igual) ou ligados na borda ($v$ igual)?*'
      },
      chips: {
        conceito: [
          {
            rotulo: 'Correia vs eixo comum',
            pergunta: 'Quando igualo ω e quando igualo v em uma transmissão mecânica?',
            resposta: 'Regra de ouro em 2 linhas:\n• **Eixo comum (coaxial):** mesma rotação → **$\\omega_1 = \\omega_2$** (mesmo sentido).\n• **Correia, corrente ou engrenagens na borda:** mesma velocidade linear no contato → **$v_1 = v_2 \\implies \\omega_1 r_1 = \\omega_2 r_2$**.\n\n*Sentido:* correia aberta mantém; **engrenagens externas e correia cruzada invertem**!'
          },
          {
            rotulo: 'Equações do MCUV',
            pergunta: 'Quais são as equações do MCUV para α constante?',
            resposta: 'São idênticas ao MRUV, trocando $(s, v, a) \\to (\\theta, \\omega, \\alpha)$:\n• $\\omega = \\omega_0 + \\alpha t$\n• $\\theta = \\theta_0 + \\omega_0 t + \\frac{1}{2}\\alpha t^2$\n• $\\omega^2 = \\omega_0^2 + 2\\alpha\\Delta\\theta$\n\nSempre em $\\text{rad}$, $\\text{rad/s}$ e $\\text{rad/s}^2$!'
          },
          {
            rotulo: 'Dentes das engrenagens',
            pergunta: 'Como usar o número de dentes Z (ou N) numa relação de engrenagens?',
            resposta: 'Como o passo dos dentes é igual, $r$ é proporcional ao número de dentes $N$:\n$$\\frac{\\omega_1}{\\omega_2} = \\frac{r_2}{r_1} = \\frac{N_2}{N_1}$$\nEngrenagem **menor gira mais rápido**; engrenagem **maior gira mais devagar** (e com mais torque!).'
          },
          {
            rotulo: 'Razão total (trem)',
            pergunta: 'Como calcular a razão de transmissão total num redutor composto?',
            resposta: 'Multiplique as razões de **cada par engrenado** (lembrando que no eixo comum $\\omega$ não muda!):\n$$i_{\\text{total}} = \\frac{\\omega_{\\text{entrada}}}{\\omega_{\\text{saída}}} = \\frac{N_2}{N_1}\\cdot\\frac{N_4}{N_3}\\cdots$$\nSe $i = 12$, a saída gira $12\\times$ mais devagar que o motor.'
          }
        ],
        lab: [
          {
            rotulo: 'Correias aberta/cruzada',
            pergunta: 'Na bancada Correias, o que muda no sentido e na velocidade entre polia pequena e grande?',
            resposta: 'Se a polia motora é menor ($r_1 < r_2$), a movida gira mais devagar ($\\omega_2 = \\omega_1 r_1/r_2$) e a **correia tem a mesma velocidade $v$** em todo o perímetro. Só o **sentido de giro** inverte se a correia for cruzada!'
          },
          {
            rotulo: 'Engrenagens externas',
            pergunta: 'Por que duas engrenagens externas giram sempre em sentidos opostos?',
            resposta: 'No ponto de contato, os dentes empurram um ao outro na mesma direção tangencial $\\vec{v}$. Como o centro de uma está à esquerda e o da outra à direita do contato, uma gira **horário** e a outra **anti-horário**!'
          },
          {
            rotulo: 'Redutor 2 estágios',
            pergunta: 'No Redutor 2 Estágios, quais engrenagens têm a mesma velocidade angular?',
            resposta: 'As duas engrenagens montadas no **mesmo eixo intermediário** (tipicamente 2 e 3) giram solidárias — logo **$\\omega_2 = \\omega_3$**! Já nos pares em contato (1–2 e 3–4), vale $\\omega_i r_i = \\omega_j r_j$.'
          },
          {
            rotulo: 'Caixas de Redução',
            pergunta: 'Qual a vantagem de usar dois estágios em vez de uma única engrenagem gigante?',
            resposta: 'Com 2 estágios de $3:1$ você obtém redução **$9:1$** com peças **muito mais compactas**! Uma única engrenagem $9:1$ ocuparia espaço excessivo, teria inércia altíssima e custaria muito mais.'
          }
        ],
        bancada: [
          {
            rotulo: 'Validar caixa 3:1',
            pergunta: 'Como conferir passo a passo a rotação e a aceleração α na caixa redutora 3:1?',
            resposta: 'Em um estágio $3:1$ ($r_2 = 3 r_1$):\n• $\\omega_2 = \\omega_1 / 3$ (e sentido oposto se externo);\n• $\\alpha_2 = \\alpha_1 / 3$ (mesma razão, pois $a_t$ no contato é igual!);\n• A potência ideal se mantém → o torque ideal **triplica** ($\\tau_2 = 3\\tau_1$).'
          },
          {
            rotulo: 'Aceleração da correia',
            pergunta: 'Quando um motor acelera com α₁, como achar a aceleração linear da correia?',
            resposta: 'Sem escorregamento, a aceleração tangencial da borda é igual à da correia:\n$$a_{\\text{correia}} = \\alpha_1 r_1 = \\alpha_2 r_2$$\nE a velocidade da correia após $t$ segundos é $v = \\omega_1 r_1 = \\omega_2 r_2$!'
          },
          {
            rotulo: 'Sentido de saída',
            pergunta: 'Em um trem composto de 3 eixos (2 pares externos), a saída gira no mesmo sentido do motor?',
            resposta: '**Sim!** Cada par externo inverte uma vez: $1\\text{ª}$ inversão ($-$), $2\\text{ª}$ inversão ($+$). Número **par** de engrenamentos externos = **mesmo sentido** da entrada; número **ímpar** = **oposto**!'
          },
          {
            rotulo: 'Engrenagem intermediária',
            pergunta: 'O que faz uma engrenagem louca (idler) entre a motora e a movida?',
            resposta: 'Ela **não altera a razão final** $\\omega_3/\\omega_1 = r_1/r_3$ (seu raio se cancela!), mas **inverte o sentido** de rotação da saída e ajuda a vencer a distância entre eixos.'
          }
        ],
        pratica: [
          {
            rotulo: 'Erros comuns em M6',
            pergunta: 'Quais os erros mais comuns em questões de MCUV e transmissões?',
            resposta: 'Fique atento a:\n1. Igualar $\\omega_1 = \\omega_2$ em polias com correia (o certo é $v_1 = v_2$);\n2. Inverter a fração na razão de dentes ($\\omega_1/\\omega_2 = N_2/N_1$, **não** $N_1/N_2$);\n3. Esquecer de checar o **sinal/sentido** de giro da saída;\n4. Misturar voltas com radianos em $\\omega^2 = \\omega_0^2 + 2\\alpha\\Delta\\theta$.'
          },
          {
            rotulo: 'Achar nº de voltas',
            pergunta: 'Como encontrar quantas voltas o eixo faz até atingir ω_f (ou parar)?',
            resposta: 'Sem o tempo $t$, use a Torricelli angular:\n$$\\omega_f^2 = \\omega_0^2 + 2\\alpha\\Delta\\theta \\implies \\Delta\\theta = \\frac{\\omega_f^2 - \\omega_0^2}{2\\alpha}$$\nDepois converta para voltas dividindo por **$2\\pi$**!'
          },
          {
            rotulo: 'Aceleração da borda',
            pergunta: 'Num ponto na borda da polia movida, a_c também é igual à da motora?',
            resposta: '**Não!** A correia iguala $v$ e $a_t$, mas **$a_c = v^2/r$** é **maior na polia menor** (pois $r$ está no denominador)! Ótima pegadinha de prova.'
          },
          {
            rotulo: 'Sinal de frenagem α',
            pergunta: 'Um rotor freia de 600 rpm até parar em 5 s. Qual o sinal de α?',
            resposta: 'Se $\\omega_0 = +\\frac{2\\pi\\cdot 600}{60} = +20\\pi\\,\\text{rad/s}$ e $\\omega_f = 0$, então:\n$$\\alpha = \\frac{0 - 20\\pi}{5} = -4\\pi \\approx -12{,}57\\,\\text{rad/s}^2$$\nSinal oposto ao de $\\omega_0$!'
          }
        ]
      },
      dicaGeral: 'Identifique primeiro cada par: **eixo comum → $\\omega$ igual**; **correia/engrenagem → $\\omega_1 r_1 = \\omega_2 r_2$** (e $\\alpha_1 r_1 = \\alpha_2 r_2$). Depois aplique MCUV em $\\text{rad/s}$.'
    },

    m7: {
      saudacoes: {
        conceito: 'Em <strong>M7</strong>, medimos a resistência à rotação: <strong>Momento de Inércia de Massa ($I$)</strong> para partículas ($\\sum mr^2$), corpos contínuos ($\\int r^2 dm$), tabela de fatores $c$ e raio de giração $k$.',
        lab: 'No <strong>Laboratório de M7</strong>, compare <em>Geometrias</em>, veja a <em>Corrida na Rampa</em> e monte sistemas de <em>Partículas</em>. Repare como a massa perto da borda domina $I$!',
        bancada: 'Na <strong>Bancada de M7</strong>, analisamos o <strong>Tambor Transportador &amp; Corrida na Rampa</strong> para entender como o fator $c$ em $I = cMR^2$ decide quem desce mais rápido.',
        pratica: 'Nos exercícios de <strong>Momento de Inércia</strong>, cheque sempre **qual é o eixo de rotação** antes de puxar a fórmula da tabela!'
      },
      chips: {
        conceito: [
          {
            rotulo: 'Significado de I',
            pergunta: 'O que o momento de inércia I mede fisicamente (comparado à massa)?',
            resposta: 'Ele é o análogo rotacional da massa, mas depende da **distribuição espacial** da massa em relação ao eixo:\n$$I = \\sum m_i r_i^2 \\quad \\text{ou} \\quad I = \\int r^2\\,dm \\quad (\\text{kg}\\cdot\\text{m}^2)$$\nComo $r$ está **ao quadrado**, afastar a massa do eixo multiplica drasticamente $I$!'
          },
          {
            rotulo: 'Tabela I = c·M·R²',
            pergunta: 'Quais são os momentos de inércia clássicos pelo CM que mais caem?',
            resposta: 'Decore a ordem crescente do fator **$c$** (mesma massa $M$ e raio $R$):\n• **Esfera maciça:** $\\frac{2}{5}MR^2$ ($c=0{,}40$)\n• **Disco / cilindro maciço:** $\\frac{1}{2}MR^2$ ($c=0{,}50$)\n• **Casca esférica:** $\\frac{2}{3}MR^2$ ($c\\approx 0{,}67$)\n• **Anel / casca cilíndrica:** $1\\,MR^2$ ($c=1{,}00$)\n• **Barra fina:** $\\frac{1}{12}ML^2$ no CM | $\\frac{1}{3}ML^2$ na ponta.'
          },
          {
            rotulo: 'Raio de giração k',
            pergunta: 'O que é e para que serve o raio de giração k?',
            resposta: 'É a distância radial equivalente onde toda a massa $M$ poderia se concentrar mantendo o **mesmo $I$**:\n$$I = M k^2 \\implies k = \\sqrt{\\frac{I}{M}}$$\nCatálogos de volantes e rodas fornecem $k$ para você achar $I$ na hora — sem integrar geometrias complexas!'
          },
          {
            rotulo: 'Cilindro maciço vs oco',
            pergunta: 'Para mesma massa e raio, por que um cilindro oco tem I maior que um maciço?',
            resposta: 'Porque no cilindro oco (anel), **toda** a massa está na distância máxima $r = R$ ($I = MR^2$). No maciço, boa parte da massa está perto do eixo, reduzindo $r^2$ médio à metade ($I = \\frac{1}{2}MR^2$).'
          }
        ],
        lab: [
          {
            rotulo: 'Corrida na Rampa',
            pergunta: 'Na bancada Corrida na Rampa, quem chega primeiro: esfera maciça, disco ou anel?',
            resposta: 'Quem tem o **menor fator $c$**! A aceleração de rolamento sem deslizamento é:\n$$a = \\frac{g\\sin\\theta}{1 + c}$$\nLogo: **1º Esfera ($c=0{,}4$)** → **2º Disco ($c=0{,}5$)** → **3º Anel ($c=1{,}0$)** — independente da massa $M$ e do raio $R$!'
          },
          {
            rotulo: 'Comparar Geometrias',
            pergunta: 'Na bancada Geometrias, por que dobrar R quadruplica I?',
            resposta: 'Porque em $I = c M R^2$, o raio está **ao quadrado**! Dobrar $M$ apenas dobra $I$, mas dobrar $R$ multiplica $I$ por **$4\\times$**. Teste mexer em $M$ e depois em $R$ para ver o contraste!'
          },
          {
            rotulo: 'Partículas discretas',
            pergunta: 'Na bancada Partículas, o que muda quando movo uma massa perto do eixo?',
            resposta: 'A contribuição dela é $m_i r_i^2$. Se ela fica **em cima do eixo** ($r_i = 0$), sua contribuição para $I$ é **zero** — mesmo que seja muito pesada!'
          },
          {
            rotulo: 'Por que M e R somem?',
            pergunta: 'Por que uma esfera gigante e uma esfera pequena (ambas maciças) empatam na rampa?',
            resposta: 'Na conservação de energia, $Mgh = \\frac{1}{2}Mv^2 + \\frac{1}{2}(cMR^2)(v/R)^2$. Tanto **$M$ quanto $R^2$ se cancelam**! Só o fator geométrico $c$ decide a corrida!'
          }
        ],
        bancada: [
          {
            rotulo: 'Tambor transportador',
            pergunta: 'Como modelar o momento de inércia de um tambor oco com espessura (R_int e R_ext)?',
            resposta: 'Use a fórmula do cilindro espesso:\n$$I = \\frac{1}{2}M\\left(R_{\\text{ext}}^2 + R_{\\text{int}}^2\\right)$$\nTeste os limites: se $R_{\\text{int}} = 0$ vira disco ($\\frac{1}{2}MR^2$); se $R_{\\text{int}} \\to R_{\\text{ext}}$ vira anel ($MR^2$)! (Atenção ao sinal **$+$** entre os raios!)'
          },
          {
            rotulo: 'Massa vs eficiência',
            pergunta: 'Se quero acelerar rápido um rotor, é melhor reduzir a massa ou reduzir o raio?',
            resposta: 'Reduzir o **raio** (ou trazer massa para perto do eixo) é **muito mais eficaz**, pois $I \\propto R^2$ enquanto $I \\propto M$. Já para um *volante de energia* (armazenar giro), fazemos o oposto: concentramos massa na borda!'
          },
          {
            rotulo: 'Validar corrida',
            pergunta: 'Como prever o tempo de descida na rampa para comparar com o simulador?',
            resposta: 'Use $a = \\frac{g\\sin\\theta}{1+c}$ e depois $L = \\frac{1}{2}at^2 \\implies t = \\sqrt{\\frac{2L}{a}}$. Compare os tempos previstos de esfera, disco e anel com a bancada **2. Corrida Rampa**!'
          },
          {
            rotulo: 'Energia no rolamento',
            pergunta: 'Na descida sem escorregar, que fração da energia vai para a rotação?',
            resposta: 'Com $K_{\\text{trans}} = \\frac{1}{2}Mv^2$ e $K_{\\text{rot}} = c\\cdot\\frac{1}{2}Mv^2$:\n$$\\frac{K_{\\text{rot}}}{K_{\\text{total}}} = \\frac{c}{1+c}$$\nPara o anel ($c=1$), **50%** da energia fica girando em vez de empurrar para frente!'
          }
        ],
        pratica: [
          {
            rotulo: 'Erros comuns em M7',
            pergunta: 'Quais são os erros mais comuns em exercícios de momento de inércia?',
            resposta: 'Top 4:\n1. Trocar **raio $R$** por **diâmetro $D$** (errando $I$ por $4\\times$!);\n2. Usar $I_{\\text{barra}} = \\frac{1}{12}ML^2$ quando o eixo está na **ponta** ($\\frac{1}{3}ML^2$);\n3. No cilindro oco, usar sinal **$-$** em vez de **$+$** em $\\frac{1}{2}M(R_{\\text{ext}}^2 + R_{\\text{int}}^2)$;\n4. Esquecer de converter cm/mm para **m** antes de elevar ao quadrado.'
          },
          {
            rotulo: 'Sistema de partículas',
            pergunta: 'Como calcular I de 3 ou 4 massas presas por hastes leves?',
            resposta: 'Basta somar individualmente: $I = m_1 r_1^2 + m_2 r_2^2 + \\cdots$, onde $r_i$ é a **distância perpendicular** de cada massa até o **eixo de rotação** (cuidado em 2D: use Pitágoras $r^2 = x^2 + y^2$ se o eixo for $z$!).'
          },
          {
            rotulo: 'Achar I a partir de k',
            pergunta: 'O problema deu massa m e raio de giração k. Qual é o momento de inércia?',
            resposta: 'É direto: $I = m k^2$ (com $m$ em kg e $k$ em m). Lembre: $k$ **nunca** é igual ao raio externo $R$ (para um disco maciço, por exemplo, $k = R/\\sqrt{2} \\approx 0{,}707R$).'
          },
          {
            rotulo: 'Integral ∫r² dm',
            pergunta: 'Como montar dm quando o exercício pede I por integração direta?',
            resposta: 'Escolha o elemento infinitesimal conforme a geometria:\n• **Barra fina:** $dm = \\lambda\\,dx = \\frac{M}{L}dx$;\n• **Disco/anel:** anéis concêntricos de raio $r$ e espessura $dr$ → $dm = \\sigma (2\\pi r\\,dr)$.\nDepois integre $\\int r^2\\,dm$ sobre todo o corpo!'
          }
        ]
      },
      dicaGeral: 'Identifique o eixo exato, converta dimensões para **m** (nunca confunda $D$ com $R$) e some as contribuições $m_i r_i^2$ ou o fator $c$ de cada corpo.'
    },

    m8: {
      saudacoes: {
        conceito: 'Em <strong>M8</strong>, dominamos o <strong>Teorema dos Eixos Paralelos (Steiner)</strong>: $I = I_{\\text{cm}} + Md^2$ — indispensável para eixos fora do CM, corpos compostos e peças com furos.',
        lab: 'No <strong>Laboratório de M8</strong>, mova o eixo em <em>Placa Excêntrica</em>, <em>Barra Móvel</em> e <em>Furo Excêntrico</em>. Observe a parábola $I(d)$ com mínimo exato em $d = 0$!',
        bancada: 'Na <strong>Bancada de M8</strong>, combinamos Steiner com soma/subtração de geometrias na <strong>Placa Rotativa Excêntrica &amp; Corpo Composto</strong>.',
        pratica: 'Nos exercícios de <strong>Steiner</strong>, confira sempre: *um dos eixos passa pelo centro de massa (CM)?* Nunca pule direto de uma borda para outra!'
      },
      chips: {
        conceito: [
          {
            rotulo: 'Regra de Steiner',
            pergunta: 'Qual é a condição obrigatória para aplicar o Teorema de Steiner?',
            resposta: 'A fórmula $I = I_{\\text{cm}} + Md^2$ exige **duas condições**:\n1. Os dois eixos devem ser **paralelos**;\n2. **$I_{\\text{cm}}$** deve ser **obrigatoriamente** em relação ao eixo que passa pelo **Centro de Massa (CM)**.\n\n*Cuidado:* para ir de um eixo qualquer $A$ até outro eixo $B$, passe sempre pelo CM ($A \\to \\text{CM} \\to B$)!'
          },
          {
            rotulo: 'Mínimo no CM',
            pergunta: 'Por que o menor momento de inércia possível sempre ocorre no centro de massa?',
            resposta: 'Porque $Md^2 \\ge 0$ sempre! Assim, $I(d) = I_{\\text{cm}} + Md^2$ é uma **parábola com vértice em $d = 0$**.\nQualquer deslocamento do eixo (para a esquerda **ou** para a direita) **aumenta** $I$!'
          },
          {
            rotulo: 'Eixos na borda',
            pergunta: 'Como calcular rápido I na borda do disco, anel, esfera e ponta da barra?',
            resposta: 'Some $+Md^2$ ao $I_{\\text{cm}}$ (com $d = R$ ou $d = L/2$):\n• **Disco na borda:** $\\frac{1}{2}MR^2 + MR^2 = \\mathbf{\\frac{3}{2}MR^2}$\n• **Anel na borda:** $MR^2 + MR^2 = \\mathbf{2MR^2}$\n• **Esfera na borda:** $\\frac{2}{5}MR^2 + MR^2 = \\mathbf{\\frac{7}{5}MR^2}$\n• **Barra na ponta:** $\\frac{1}{12}ML^2 + M(L/2)^2 = \\mathbf{\\frac{1}{3}ML^2}$'
          },
          {
            rotulo: 'Corpos com furos',
            pergunta: 'Como calcular o momento de inércia de uma placa ou disco com um furo?',
            resposta: 'Use **superposição negativa** (sempre em relação ao **mesmo eixo $O$**!):\n$$I_{\\text{total}} = I_{\\text{cheio}, O} - I_{\\text{furo}, O}$$\nSe o furo for excêntrico, aplique Steiner **também no furo**: $I_{\\text{furo},O} = I_{\\text{cm,furo}} + m_{\\text{furo}} d^2$ (calculando $m_{\\text{furo}}$ pela razão das áreas!).'
          }
        ],
        lab: [
          {
            rotulo: 'Curva I(d) na Placa',
            pergunta: 'Na bancada Placa Excêntrica, por que a curva I(d) sobe tão rápido com d?',
            resposta: 'Porque o termo de Steiner **$Md^2$ cresce quadraticamente**! Quando $d$ é grande, o termo de translação $Md^2$ passa a dominar totalmente o valor intrínseco $I_{\\text{cm}}$. Veja no gráfico em que $d$ eles se igualam!'
          },
          {
            rotulo: 'Barra Móvel',
            pergunta: 'Na bancada Barra Móvel, quanto vale I quando o pino está em L/2 (ponta)?',
            resposta: 'Substituindo $d = L/2$:\n$$I = \\frac{1}{12}ML^2 + M\\left(\\frac{L}{2}\\right)^2 = \\left(\\frac{1}{12}+\\frac{3}{12}\\right)ML^2 = \\frac{1}{3}ML^2$$\nOu seja, girar a barra pela ponta exige **$4\\times$ mais torque** para a mesma aceleração angular que girá-la pelo centro!'
          },
          {
            rotulo: 'Furo Excêntrico',
            pergunta: 'Na bancada Furo Excêntrico, o que acontece quando afasto o furo do eixo?',
            resposta: 'Como o furo **subtrai** $m_{\\text{furo}} d^2$, afastar o furo do centro **reduz ainda mais $I_{\\text{total}}$**! É exatamente por isso que engenheiros fazem furos de alívio perto da borda de discos e volantes para reduzir inércia.'
          },
          {
            rotulo: 'Desbalanceamento',
            pergunta: 'Um furo excêntrico muda só I ou também desloca o centro de massa?',
            resposta: 'Muda **os dois**! Como o sistema perde massa de um lado, o CM se desloca para o lado oposto — gerando vibração e carga cíclica nos mancais quando a peça gira rápido.'
          }
        ],
        bancada: [
          {
            rotulo: 'Massa do furo',
            pergunta: 'Como achar corretamente a massa retirada m_furo numa placa de espessura uniforme?',
            resposta: 'Com densidade e espessura constantes, a massa é proporcional à **área**:\n$$m_{\\text{furo}} = M_{\\text{cheia}}\\cdot\\frac{A_{\\text{furo}}}{A_{\\text{cheia}}}$$\n*Cuidado:* use $M_{\\text{cheia}}$ (antes de furar) na conta de $I_{\\text{cheio}}$ e subtraia $I_{\\text{furo}}$ calculado com $m_{\\text{furo}}$!'
          },
          {
            rotulo: 'Compor peças',
            pergunta: 'Qual o roteiro para calcular I de um corpo composto (ex.: barra + discos)?',
            resposta: 'Organize numa tabela por parte ($i = 1, 2, \\dots$):\n1. Massa $m_i$ (negativa se for furo);\n2. $I_{\\text{cm}, i}$ no CM próprio da peça;\n3. Distância $d_i$ do CM da peça até o **eixo comum**;\n4. $I_i = I_{\\text{cm}, i} + m_i d_i^2$.\nPor fim, some a última coluna: $I_{\\text{total}} = \\sum I_i$.'
          },
          {
            rotulo: 'CM antes de Steiner',
            pergunta: 'Se o problema der o furo e pedir I em torno do NOVO centro de massa, o que muda?',
            resposta: 'Você faz **2 etapas**:\n1. Ache a posição $x_{\\text{cm}}$ do corpo composto;\n2. Calcule $I_O$ num eixo fácil e **volte ao CM** usando Steiner ao contrário: $I_{\\text{cm}} = I_O - M_{\\text{liq}} d_{\\text{cm}}^2$!'
          },
          {
            rotulo: 'Alívio estrutural',
            pergunta: 'Qual a lição prática da bancada para projetos de engenharia mecânica?',
            resposta: 'Remover massa **longe do eixo** reduz muito $I$ com pouca perda de rigidez; já deslocar um eixo de montagem para longe do CM eleva $I$ por $Md^2$, exigindo motores maiores na partida/frenagem.'
          }
        ],
        pratica: [
          {
            rotulo: 'Erros comuns em M8',
            pergunta: 'Quais os erros mais comuns ao aplicar o Teorema de Steiner?',
            resposta: 'Top 4 armadilhas:\n1. Aplicar $I_B = I_A + Md_{AB}^2$ quando **$A$ não é o CM**;\n2. Subtrair $I_{\\text{furo}}$ sem incluir $+m_{\\text{furo}} d^2$ (quando o furo é excêntrico);\n3. Somar $I_i$ de partes diferentes calculadas em **eixos diferentes**;\n4. Confundir a massa **restante** com a massa **cheia** na subtração.'
          },
          {
            rotulo: 'Eixo A → Eixo B',
            pergunta: 'Tenho I em relação à ponta esquerda da barra e quero em relação a L/4. Como faço?',
            resposta: 'Passe sempre pelo **CM** primeiro:\n1. Ache $I_{\\text{cm}} = I_A - M d_A^2$ (subtraia voltando ao CM!);\n2. Depois desloque para $B$: $I_B = I_{\\text{cm}} + M d_B^2$.\nNunca pule direto de $A$ para $B$!'
          },
          {
            rotulo: 'Verificar sinal',
            pergunta: 'Como saber rápido se estou somando ou subtraindo Md² corretamente?',
            resposta: 'Lembre da regra física: **$I_{\\text{cm}}$ é sempre o MENOR valor**!\n• Saindo do CM → outro eixo: **soma $+Md^2$**.\n• Voltando de outro eixo → CM: **subtrai $-Md^2$**.'
          },
          {
            rotulo: 'Distância d em 2D',
            pergunta: 'A peça está deslocada em x e em y do eixo z. Quanto vale d²?',
            resposta: 'É a distância **perpendicular** ao eixo $z$:\n$$d^2 = \\Delta x^2 + \\Delta y^2$$\nVocê nem precisa tirar a raiz quadrada para colocar em $Md^2$!'
          }
        ]
      },
      dicaGeral: 'Monte uma tabela com $(m_i, I_{\\text{cm},i}, d_i, I_i)$ referenciada ao **mesmo eixo**, lembrando que $I_{\\text{cm}}$ é sempre o mínimo e furos entram com sinal negativo.'
    },

    m9: {
      saudacoes: {
        conceito: 'Em <strong>M9</strong>, fechamos a dinâmica da rotação: <strong>Torque ($\\tau = rF\\sin\\theta$), 2ª Lei ($\\sum\\tau = I\\alpha$), Energia ($K = \\frac{1}{2}I\\omega^2$) e Potência ($P = \\tau\\omega$)</strong>.',
        lab: 'No <strong>Laboratório de M9</strong>, simule a <em>Polia Real</em> ($T_1 \\neq T_2$), a <em>Alavanca</em> e o <em>Motor $P = \\tau\\omega$</em>. Compare o torque necessário e a energia em cada caso!',
        bancada: 'Na <strong>Bancada de M9</strong>, resolvemos a <strong>Barra Articulada &amp; Dimensionamento de Motor</strong> ligando $\\sum\\tau = I\\alpha$, trabalho $W = \\tau\\Delta\\theta$ e potência $P = \\tau\\omega$.',
        pratica: 'Nos exercícios de <strong>Torque &amp; Energia</strong>, fique atento às **polias com massa** ($T_1 \\neq T_2$) e converta sempre RPM para $\\text{rad/s}$ antes de calcular potência!'
      },
      chips: {
        conceito: [
          {
            rotulo: 'Braço de torque',
            pergunta: 'Como calcular o torque τ = rF sin θ sem errar o ângulo θ?',
            resposta: 'Use a forma que for mais visual no desenho:\n• $\\tau = r\\cdot (F\\sin\\theta)$ → raio × componente **perpendicular** da força;\n• $\\tau = F\\cdot d_\\perp$ → força × **menor distância** do pivô até a linha de ação da força.\n\nSe a linha de ação da força **passa pelo pivô**, $\\tau = 0$!'
          },
          {
            rotulo: 'Polia real (T₁ ≠ T₂)',
            pergunta: 'Por que as trações T₁ e T₂ são diferentes em uma polia com massa?',
            resposta: 'Se $T_1 = T_2$, o torque resultante seria zero e a polia **não aceleraria angularmente**! Como ela tem inércia $I \\neq 0$:\n$$(T_1 - T_2)R = I\\alpha \\quad \\text{com } a = \\alpha R$$\nCombine essa equação com o DCL de cada bloco ($m_i g - T_i = m_i a$) para resolver o sistema!'
          },
          {
            rotulo: 'Potência P = τ·ω',
            pergunta: 'Como calcular potência de motor em W, kW e cv a partir de torque e RPM?',
            resposta: '1. Converta RPM para $\\text{rad/s}$: $\\omega = \\frac{2\\pi N}{60}$.\n2. Multiplique pelo torque em $\\text{N}\\cdot\\text{m}$:\n$$P = \\tau\\cdot\\omega \\;(\\text{W})$$\nConversões úteis: $1\\,\\text{kW} = 1000\\,\\text{W}$ e $1\\,\\text{cv} \\approx 735{,}5\\,\\text{W}$ ($1\\,\\text{HP} \\approx 745{,}7\\,\\text{W}$).'
          },
          {
            rotulo: 'Energia rotacional',
            pergunta: 'Como funciona o Teorema Trabalho–Energia na rotação?',
            resposta: 'O trabalho de um torque constante é $W = \\tau\\Delta\\theta$ (em Joules, com $\\Delta\\theta$ em **rad**!):\n$$W_{\\text{total}} = \\Delta K_{\\text{rot}} = \\frac{1}{2}I\\omega_f^2 - \\frac{1}{2}I\\omega_i^2$$\nQuando um corpo **rola** ou desce ligado a polia, some $K_{\\text{trans}} + K_{\\text{rot}}$!'
          }
        ],
        lab: [
          {
            rotulo: 'Polia Real no Lab',
            pergunta: 'Na bancada Polia Real, o que acontece com a aceleração a quando aumento a massa da polia?',
            resposta: 'Quanto maior a inércia $I$ da polia, mais "pesado" fica colocá-la para girar — logo **$(T_1 - T_2)$ aumenta** e a aceleração linear **$a$ dos blocos diminui**! Compare com o caso ideal $I = 0$ no simulador.'
          },
          {
            rotulo: 'Alavanca e ângulo θ',
            pergunta: 'Na bancada Alavanca, para qual ângulo θ o torque é máximo?',
            resposta: 'Em **$\\theta = 90^\\circ$** ($\\sin 90^\\circ = 1$), quando toda a força atua perpendicularmente ao braço! Em $0^\\circ$ ou $180^\\circ$, toda a força só puxa/empurra o pino e **$\\tau = 0$**.'
          },
          {
            rotulo: 'Curva do Motor P = τω',
            pergunta: 'Na bancada Motor, para a mesma potência P, o que acontece com τ se aumento ω?',
            resposta: 'Eles são **inversamente proporcionais**: $\\tau = P/\\omega$! É exatamente por isso que uma caixa redutora (M6) **diminui $\\omega$** para **aumentar o torque $\\tau$** na roda de um carro ou eixo de máquina.'
          },
          {
            rotulo: 'Polia com I no sistema',
            pergunta: 'Como entra a polia no denominador da aceleração a na Máquina de Atwood real?',
            resposta: 'Somando a **massa equivalente** $I/R^2$ da polia às massas dos blocos:\n$$a = \\frac{(m_1 - m_2)g}{m_1 + m_2 + I/R^2}$$\nPara um disco maciço ($I = \\frac{1}{2}MR^2$), entra $+\\frac{1}{2}M$ no denominador!'
          }
        ],
        bancada: [
          {
            rotulo: 'Barra articulada',
            pergunta: 'Qual o erro clássico ao calcular α inicial de uma barra solta na horizontal?',
            resposta: 'A barra tem massa distribuída, logo:\n• O peso $mg$ age no **CM** ($d = L/2$) → $\\tau = mg(L/2)$;\n• O momento de inércia em torno do **pino** é $I_{\\text{pino}} = \\frac{1}{3}mL^2$!\nEntão $\\alpha = \\frac{mg(L/2)}{\\frac{1}{3}mL^2} = \\frac{3g}{2L}$ (a ponta cai com $a_t = \\frac{3}{2}g > g$!).'
          },
          {
            rotulo: 'Dimensionar motor',
            pergunta: 'Qual o roteiro para dimensionar a potência do motor na Bancada de M9?',
            resposta: 'Em 4 passos:\n1. Determine $I_{\\text{total}}$ do conjunto girante;\n2. Calcule a aceleração angular exigida $\\alpha = \\Delta\\omega/\\Delta t$;\n3. Some torque dinâmico ($I\\alpha$) + torque de carga/atrito → $\\tau_{\\text{req}}$;\n4. Calcule $P_{\\text{pico}} = \\tau_{\\text{req}}\\cdot\\omega_{\\max}$ (e divida pelo rendimento $\\eta$ do motor/redutor!).'
          },
          {
            rotulo: 'Rendimento η',
            pergunta: 'Quando o motor/redutor tem rendimento η = 80%, multiplico ou divido P por 0,8?',
            resposta: '**Divide!** A potência elétrica/entrada precisa ser **maior** que a potência mecânica entregue na saída:\n$$P_{\\text{entrada}} = \\frac{P_{\\text{útil}}}{\\eta}$$\nChecagem: $P_{\\text{entrada}} > P_{\\text{útil}}$ sempre!'
          },
          {
            rotulo: 'Pico vs regime',
            pergunta: 'Por que um motor pode queimar na partida mesmo tendo potência certa em cruzeiro?',
            resposta: 'Em cruzeiro ($\\alpha = 0$), ele só vence atrito/carga. Na partida, precisa fornecer também **$I\\alpha$** para acelerar a inércia — exigindo torque e potência de pico bem maiores!'
          }
        ],
        pratica: [
          {
            rotulo: 'Erros comuns em M9',
            pergunta: 'Quais as maiores armadilhas em exercícios de Torque, 2ª Lei e Potência?',
            resposta: 'Top 4:\n1. Assumir $T_1 = T_2$ numa polia que **tem massa**;\n2. Usar $P = \\tau\\cdot N_{\\text{rpm}}$ sem converter para $\\text{rad/s}$;\n3. Usar $I_{\\text{cm}}$ em vez de $I_{\\text{pino}}$ numa barra articulada;\n4. Esquecer de incluir o braço $L/2$ no torque do peso.'
          },
          {
            rotulo: 'Sinal do torque',
            pergunta: 'Como padronizar o sinal dos torques em ∑τ = Iα?',
            resposta: 'Escolha um sentido positivo (ex.: **sentido de movimento esperado** ou **anti-horário $+$**). Todos os torques que giram nesse sentido entram com $+$, os contrários com $-$, e a mesma convenção vale para $\\alpha$ e $a$!'
          },
          {
            rotulo: 'Aceleração pelo W',
            pergunta: 'Quando usar Energia (K = ½Iω²) em vez de ∑τ = Iα?',
            resposta: 'Use **Energia** sempre que o problema pedir **velocidade angular após um ângulo $\\Delta\\theta$ ou altura $h$** (especialmente quando o torque do peso varia com $\\theta$, como numa barra caindo!). Use **$\\sum\\tau = I\\alpha$** quando pedir aceleração ou trações.'
          },
          {
            rotulo: 'Conversão W ↔ cv',
            pergunta: 'Como converter potência entre W, kW e HP/cv rapidamente?',
            resposta: 'Valores de referência:\n• $1\\,\\text{kW} = 1000\\,\\text{W}$\n• $1\\,\\text{cv} \\approx 735{,}5\\,\\text{W}$\n• $1\\,\\text{HP} \\approx 745{,}7\\,\\text{W}$\nEntão, para achar cv, divida $P$ (em W) por $735{,}5$.'
          }
        ]
      },
      dicaGeral: 'Isole cada corpo com seu DCL: blocos usam $\\sum F = ma$, polia/barra usam $\\sum\\tau = I\\alpha$ (em torno do eixo real!), e potência usa $\\omega$ em $\\text{rad/s}$.'
    },

    m10: {
      saudacoes: {
        conceito: 'Em <strong>M10</strong>, estudamos o <strong>Momento Angular ($L = I\\omega$ e $\\vec{L} = \\vec{r}\\times\\vec{p}$)</strong> e sua conservação quando $\\sum\\tau_{\\text{ext}} = 0$ — incluindo o porquê de $K_{\\text{rot}}$ aumentar quando $I$ diminui!',
        lab: 'No <strong>Laboratório de M10</strong>, teste a <em>Plataforma Giratória</em>, a <em>Embreagem</em> e a <em>Partícula $L_O$</em>. Observe $L$ constante enquanto $\\omega$ e $K_{\\text{rot}}$ disparam!',
        bancada: 'Na <strong>Bancada de M10</strong>, analisamos <strong>Volante de Inércia &amp; Embreagem</strong> (acoplamento de discos com conservação de $L$ e perda térmica de energia).',
        pratica: 'Nos exercícios de <strong>Momento Angular</strong>, confira sempre se $\\sum\\tau_{\\text{ext}} = 0$ em torno do eixo escolhido — e cuidado ao calcular $\\Delta K$!'
      },
      chips: {
        conceito: [
          {
            rotulo: 'Conservação Lᵢ = Lf',
            pergunta: 'Quando o momento angular total se conserva em um sistema?',
            resposta: 'Como $\\sum\\vec{\\tau}_{\\text{ext}} = \\frac{d\\vec{L}}{dt}$, sempre que o **torque externo resultante** sobre o eixo for zero:\n$$L_i = L_f \\implies I_i\\omega_i = I_f\\omega_f$$\nÉ o que acontece com o patinador fechando os braços, satélites e embreagens isoladas!'
          },
          {
            rotulo: 'Partícula: L = r × p',
            pergunta: 'Uma partícula andando em linha reta tem momento angular?',
            resposta: '**Sim!** Se a linha de movimento **não passa** pelo ponto de referência $O$:\n$$L_O = m\\,v\\,r\\sin\\theta = m\\,v\\,d_\\perp$$\nonde $d_\\perp$ é a menor distância (perpendicular) de $O$ até a reta da velocidade! Se a reta passa por $O$, $d_\\perp = 0 \\implies L_O = 0$.'
          },
          {
            rotulo: 'Por que K aumenta?',
            pergunta: 'Se L se conserva quando I diminui, por que a energia cinética K aumenta?',
            resposta: 'Escreva $K$ em função de $L$ (que é constante):\n$$K_{\\text{rot}} = \\frac{1}{2}I\\omega^2 = \\frac{L^2}{2I}$$\nSe $I$ cai pela metade, $\\omega$ **dobra**, mas $K$ **dobra também**! De onde veio essa energia extra? Do **trabalho interno** (ex.: os músculos do patinador puxando os braços contra a tendência centrífuga)!'
          },
          {
            rotulo: 'Unidade de L',
            pergunta: 'Qual é a unidade correta de momento angular no SI?',
            resposta: 'Tanto por $I\\omega$ quanto por $mvd_\\perp$:\n$$[L] = \\text{kg}\\cdot\\text{m}^2/\\text{s} = \\text{N}\\cdot\\text{m}\\cdot\\text{s} = \\text{J}\\cdot\\text{s}$$\nRepare: é diferente do momento linear ($\\text{kg}\\cdot\\text{m/s}$) por um fator de metro!'
          }
        ],
        lab: [
          {
            rotulo: 'Plataforma Giratória',
            pergunta: 'Na bancada Plataforma, o que acontece com ω e K quando puxo as massas para o centro?',
            resposta: 'Como $I = I_0 + 2mr^2$ cai rapidamente quando $r$ diminui, a conservação $I_i\\omega_i = I_f\\omega_f$ faz **$\\omega$ e $K_{\\text{rot}}$ dispararem** — mantendo $L$ exatamente constante! Confira as barras de $L$ e $K$ no simulador.'
          },
          {
            rotulo: 'Embreagem de Discos',
            pergunta: 'Na bancada Embreagem, por que a energia K cai quando os dois discos se acoplam?',
            resposta: 'Porque há **atrito interno de deslizamento** durante o acoplamento! O torque de atrito é interno (logo $L$ se conserva: $\\omega_f = \\frac{I_1\\omega_1 + I_2\\omega_2}{I_1 + I_2}$), mas **parte de $K$ vira calor** nos discos!'
          },
          {
            rotulo: 'Partícula L_O',
            pergunta: 'Na bancada Partícula L_O, L muda enquanto ela passa em linha reta com v constante?',
            resposta: '**Não!** Embora a distância $r$ mude a cada instante, o produto $r\\sin\\theta = d_\\perp$ (a distância perpendicular ao pivô) permanece **constante** — logo $L_O = mv\\,d_\\perp$ não muda!'
          },
          {
            rotulo: 'Sentido de ω (sinais)',
            pergunta: 'Na embreagem, e se os dois discos girarem em sentidos opostos antes do acoplamento?',
            resposta: 'Adote um sentido $+$ (ex.: anti-horário): um entra com $+\\omega_1$ e o outro com $-\\omega_2$!\n$$\\omega_f = \\frac{I_1\\omega_1 - I_2\\omega_2}{I_1 + I_2}$$\nO sinal de $\\omega_f$ já te diz para qual lado o conjunto vai girar!'
          }
        ],
        bancada: [
          {
            rotulo: 'Embreagem industrial',
            pergunta: 'Como calcular o calor dissipado durante o acoplamento de uma embreagem?',
            resposta: 'Em 3 passos:\n1. Ache $\\omega_f = \\frac{I_1\\omega_1 + I_2\\omega_2}{I_1 + I_2}$ (com sinais!);\n2. Calcule $K_i = \\frac{1}{2}I_1\\omega_1^2 + \\frac{1}{2}I_2\\omega_2^2$ e $K_f = \\frac{1}{2}(I_1+I_2)\\omega_f^2$;\n3. O calor dissipado é **$Q = K_i - K_f > 0$** (é esse calor que aquece os discos de embreagem!).'
          },
          {
            rotulo: 'Volante de inércia',
            pergunta: 'Qual a função de um volante de inércia em motores e prensas?',
            resposta: 'Ele armazena energia cinética $K = \\frac{1}{2}I\\omega^2$ e **suaviza flutuações** de velocidade angular ($L = I\\omega$). Quanto maior $I$ (massa na borda), menor a queda de RPM quando a máquina recebe um pico de carga!'
          },
          {
            rotulo: 'Validar no Lab',
            pergunta: 'Como conferir os cálculos de embreagem com a bancada 2?',
            resposta: 'Insira $I_1, \\omega_1, I_2, \\omega_2$ na bancada **2. Embreagem** e compare $\\omega_f$, $L_{\\text{total}}$ (antes = depois) e a porcentagem de energia dissipada em calor!'
          },
          {
            rotulo: 'Por que p não vale?',
            pergunta: 'Numa pessoa que cai em uma plataforma com pino, por que não conservamos o momento linear?',
            resposta: 'Porque o **eixo/pino central** exerce força externa horizontal durante o acoplamento (impedindo a plataforma de deslizar), mas o braço dessa força no pino é zero — logo **não há torque externo**, conservando **$L$**!'
          }
        ],
        pratica: [
          {
            rotulo: 'Erros comuns em M10',
            pergunta: 'Quais erros derrubam a maioria das questões de Momento Angular?',
            resposta: 'Top 4:\n1. Igualar $K_i = K_f$ quando dois discos se acoplam (**há perda por atrito!**);\n2. Esquecer de somar **$I_{\\text{pessoa}} = mr^2$** ao $I$ da plataforma;\n3. Esquecer o **sinal** de $\\omega$ quando os corpos giram em sentidos opostos;\n4. Não usar a distância perpendicular $d_\\perp$ em $L = mvd_\\perp$.'
          },
          {
            rotulo: 'Pessoa na plataforma',
            pergunta: 'Como calcular ω_f quando uma pessoa caminha da borda até o centro de um disco?',
            resposta: 'Use $I_{\\text{total}} = I_{\\text{disco}} + m_{\\text{pessoa}} r^2$ antes e depois:\n$$\\left(I_{\\text{disco}} + m r_i^2\\right)\\omega_i = \\left(I_{\\text{disco}} + m r_f^2\\right)\\omega_f$$\nNo centro ($r_f = 0$), a pessoa contribui com $0$ para $I_f$!'
          },
          {
            rotulo: 'Atenção às unidades',
            pergunta: 'Preciso converter RPM para rad/s na equação I_i ω_i = I_f ω_f?',
            resposta: 'Para achar só $\\omega_f$ em RPM, o fator $2\\pi/60$ se cancela dos dois lados. **Porém**, para calcular $L$ ($\\text{kg}\\cdot\\text{m}^2/\\text{s}$) ou energia $K$ (Joules), converta **obrigatoriamente** para $\\text{rad/s}$!'
          },
          {
            rotulo: 'Checar ΔK',
            pergunta: 'Na plataforma fechando os braços, ΔK é positivo ou negativo?',
            resposta: '**Positivo** ($K_f > K_i$, pois $I_f < I_i$ e trabalho interno entra). Já numa embreagem ou corpo grudando no disco, $I_f > I_i$, e **$\\Delta K$ é negativo** (energia vira calor!).'
          }
        ]
      },
      dicaGeral: 'Identifique o eixo sem torque externo, some todos os $I$ no início e no fim (incluindo $mr^2$ de partículas), respeite sinais de $\\omega$ e só depois avalie $\\Delta K$.'
    },

    m11: {
      saudacoes: {
        conceito: 'Em <strong>M11</strong>, encerramos o curso unindo torque, tempo e momento angular pelo <strong>Teorema do Impulso na Rotação</strong>: $\\int\\tau(t)\\,dt = \\Delta L$, polias duplas e impacto excêntrico em barra com pino.',
        lab: 'No <strong>Laboratório de M11</strong>, teste <em>Torque $\\tau(t)$</em>, <em>Frenagem $M(t)$</em> e <em>Barra c/ Pino</em>. Veja como a posição de impacto $d$ muda $\\omega_f$ e a reação impulsiva!',
        bancada: 'Na <strong>Bancada de M11</strong>, estudamos <strong>Frenagem de Disco &amp; Barra de Proteção ($e = 0{,}7$)</strong> integrando torque variável e conservando $L_A$ em torno do pino.',
        pratica: 'Nos exercícios de <strong>Impulso Angular</strong>, atenção redobrada à **reação impulsiva no pino**: conserve **$L$** em torno do pino, nunca $p$ linear!'
      },
      chips: {
        conceito: [
          {
            rotulo: 'Teorema ∫τ dt = ΔL',
            pergunta: 'Como aplicar o Teorema do Impulso Angular passo a passo?',
            resposta: 'É o análogo exato do M4 para rotação:\n$$\\mathcal{J}_\\theta = \\int_{t_1}^{t_2} \\tau(t)\\,dt = \\tau_m\\Delta t = I\\omega_f - I\\omega_i$$\nA **área sob o gráfico $\\tau\\text{–}t$** (ou a integral de $\\tau(t)$) dá diretamente a variação $\\Delta L$!'
          },
          {
            rotulo: 'Torque variável τ(t)',
            pergunta: 'Como calcular ω_f quando o torque é uma função polinomial do tempo?',
            resposta: 'Integre termo a termo entre $t_1$ e $t_2$:\n$$\\int_{t_1}^{t_2} \\tau(t)\\,dt = I(\\omega_f - \\omega_i) \\implies \\omega_f = \\omega_i + \\frac{1}{I}\\int_{t_1}^{t_2}\\tau(t)\\,dt$$\nSe houver também torque de atrito/frenagem oposto, integre $\\tau_{\\text{resultante}}(t)$!'
          },
          {
            rotulo: 'Barra c/ pino (L_A)',
            pergunta: 'No impacto excêntrico em uma barra com pino, por que conservamos L_A e não p?',
            resposta: 'Porque durante a batida o pino exerce uma **reação impulsiva externa** desconhecida $F_A$! Tomando momentos **em torno do próprio pino $A$**, o braço de $F_A$ é **zero** — logo $\\sum\\tau_A = 0$ e **$L_A$ se conserva**:\n$$m v_1 d = I_A \\omega_2 + m v_2 d$$'
          },
          {
            rotulo: 'Restituição angular',
            pergunta: 'Como aplicar o coeficiente e no choque excêntrico entre partícula e barra?',
            resposta: 'Aplique $e$ usando as **velocidades lineares no ponto exato do impacto** (distância $d$ do pino):\n$$v_{\\text{barra,imp}} = \\omega\\,d \\implies e = \\frac{\\omega_2 d - v_2}{v_1 - 0}$$\nCombine essa equação com a conservação de $L_A$ para achar $\\omega_2$ e $v_2$!'
          }
        ],
        lab: [
          {
            rotulo: 'Torque τ(t) no Lab',
            pergunta: 'Na bancada Torque τ(t), como a área sob τ(t) se relaciona com ω_f?',
            resposta: 'A área total $\\int \\tau(t)\\,dt$ dividida por $I$ é exatamente **$\\Delta\\omega$**! Se o torque muda de sinal (freando), a área negativa subtrai de $\\omega$. Teste aumentar $I$ e veja $\\omega_f$ responder menos!'
          },
          {
            rotulo: 'Frenagem M(t)',
            pergunta: 'Na bancada Frenagem M(t), como determinar o instante em que o disco para totalmente?',
            resposta: 'Imponha **$\\omega(t_p) = 0$**, isto é:\n$$\\int_{0}^{t_p} M(t)\\,dt = I\\omega_0$$\nNo simulador, verifique quando a área do torque de frenagem iguala exatamente o momento angular inicial $L_0 = I\\omega_0$!'
          },
          {
            rotulo: 'Barra c/ Pino e posição d',
            pergunta: 'Na bancada Barra c/ Pino, onde o impacto transfere mais rotação ω₂?',
            resposta: 'O termo $m v_1 d$ cresce com a distância $d$ ao pino — bater **mais perto da ponta** gera muito mais impulso angular $\\tau\\Delta t$ e aumenta $\\omega_2$! Observe também como o valor de $e$ altera o rebote da esfera.'
          },
          {
            rotulo: 'Centro de percussão',
            pergunta: 'Existe um ponto de impacto onde o pino não sente tranco lateral?',
            resposta: '**Sim!** É o **centro de percussão** (para uma barra uniforme articulada na ponta, fica em **$d = \\frac{2}{3}L$** — o famoso "sweet spot" de raquetes e tacos!).'
          }
        ],
        bancada: [
          {
            rotulo: 'Barra com e = 0,7',
            pergunta: 'Como montar o sistema para a barra de proteção com e = 0,7?',
            resposta: 'Escreva as 2 equações (com $I_A = \\frac{1}{3}ML^2$):\n1. **Conservação de $L_A$:** $m v_1 d = \\frac{1}{3}ML^2\\omega_2 + m v_2 d$\n2. **Restituição no ponto $d$:** $e = \\frac{\\omega_2 d - v_2}{v_1} = 0{,}7$\nIsole $v_2 = \\omega_2 d - e v_1$ na (2) e substitua na (1)!'
          },
          {
            rotulo: 'Frenagem do disco',
            pergunta: 'Como calcular o tempo de parada do disco sob torque variável M(t)?',
            resposta: 'Converta $\\omega_0$ para $\\text{rad/s}$, calcule $L_0 = I\\omega_0$ e resolva $\\int_0^{t_p} M(t)\\,dt = L_0$. Depois valide o resultado direto na bancada **2. Frenagem $M(t)$**!'
          },
          {
            rotulo: 'Polia dupla',
            pergunta: 'Como tratar uma polia dupla (dois raios r_int e r_ext) no impulso angular?',
            resposta: 'Cada cabo exerce um impulso angular com **seu próprio raio** ($T_1 r_1 \\Delta t$ e $T_2 r_2 \\Delta t$), com sinal conforme o sentido de giro! Some tudo: $\\sum (\\pm T_i r_i)\\Delta t = I(\\omega_f - \\omega_i)$.'
          },
          {
            rotulo: 'Validar segurança',
            pergunta: 'Como interpretar ω₂ e a altura máxima da barra após o impacto?',
            resposta: 'Depois do impacto instantâneo, a barra sobe **conservando energia mecânica**:\n$$\\frac{1}{2}I_A\\omega_2^2 = Mg\\frac{L}{2}(1 - \\cos\\theta_{\\max})$$\nCompare $\\theta_{\\max}$ com a folga disponível da estrutura de proteção!'
          }
        ],
        pratica: [
          {
            rotulo: 'Erros comuns em M11',
            pergunta: 'Quais as maiores armadilhas em exercícios de Impulso Angular?',
            resposta: 'Top 4:\n1. Tentar conservar **momento linear $p$** em barra com pino (o certo é **$L_A$**!);\n2. Esquecer de usar **$I_A = \\frac{1}{3}ML^2$** (e usar $\\frac{1}{12}ML^2$);\n3. Na restituição $e$, usar $\\omega_2$ sem multiplicar por **$d$**;\n4. Esquecer o sinal negativo de $v_2$ quando a esfera **ricocheteia**!'
          },
          {
            rotulo: 'Polia + bloco c/ Δt',
            pergunta: 'Como resolver um bloco puxando uma polia com torque aplicado durante Δt?',
            resposta: 'Monte 2 equações de impulso no mesmo $\\Delta t$:\n1. **Bloco:** $(mg - T)\\Delta t = m(v_f - v_i)$\n2. **Polia:** $(T\\cdot R - \\tau_{\\text{res}})\\Delta t = I(\\omega_f - \\omega_i)$\nCom o vínculo $v = \\omega R$, elimine $T\\Delta t$ somando as equações (após multiplicar a 1ª por $R$)!'
          },
          {
            rotulo: 'Esfera que gruda (e=0)',
            pergunta: 'O que muda no impacto em barra com pino quando a esfera fica grudada (e = 0)?',
            resposta: 'Fica ainda mais simples! Com $e = 0$, $v_2 = \\omega_2 d$, logo:\n$$m v_1 d = \\left(I_A + m d^2\\right)\\omega_2$$\nRepare: a esfera grudada acrescenta $+md^2$ à inércia da barra!'
          },
          {
            rotulo: 'Conferir sinal de v₂',
            pergunta: 'No choque com a barra, encontrei v₂ < 0. O que significa?',
            resposta: 'Significa apenas que a esfera **rebateu para trás** (oposto a $v_1$)! Isso acontece muito quando a barra é pesada e $e$ é alto (próximo de $1$). Confira se $L_A$ antes e depois batem exatamente.'
          }
        ]
      },
      dicaGeral: 'Identifique o eixo (pino), converta $\\omega_0$ para $\\text{rad/s}$ e aplique $\\int\\tau(t)\\,dt = \\Delta L$ (ou conservação de $L_A$ no impacto excêntrico, lembrando $v_{\\text{barra}} = \\omega d$).'
    }
  };

  /* =======================================================================
     CONTEXTOS ESPECIAIS PARA PÁGINAS FORA DOS MÓDULOS
     ======================================================================= */
  var BANCO_PAGINAS = {
    'index.html': {
      titulo: 'Início — Dinâmica Aplicada à Engenharia',
      saudacao: 'Olá! Sou o <strong>Guru</strong>, seu tutor de <strong>Dinâmica Aplicada à Engenharia</strong>.<br>As 12 aulas cobrem <strong>3 trilhas</strong>: (1) Cinemática por Cálculo, Gráficos, Colisões e Impulso (M0–M4), (2) Rotação e Momento de Inércia (M5–M8) e (3) Torque, Momento Angular e Impulso Rotacional (M9–M11). Por onde quer começar?',
      chips: [
        {
          rotulo: 'Rota das 3 Unidades',
          pergunta: 'Como os módulos M0 a M11 se conectam em Dinâmica?',
          resposta: 'A disciplina constrói uma escada completa:\n• **U1 (M0–M4) — Translação:** Revisão → Derivadas/Integrais → Método Gráfico → Momento Linear/Colisões → Impulso Linear.\n• **U2 (M5–M8) — Geometria da Rotação:** Cinemática angular → Transmissões → Inércia $I$ → Steiner.\n• **U3 (M9–M11) — Dinâmica da Rotação:** Torque/$\\tau = I\\alpha$/Potência → Momento Angular → Impulso Angular.\n\nDica: domine a **U1** e depois faça o paralelo direto ($s\\to\\theta$, $m\\to I$, $F\\to\\tau$) na **U2–U3**!'
        },
        {
          rotulo: 'Analogia Linear ↔ Rot.',
          pergunta: 'Qual é o dicionário rápido entre movimento linear e rotacional?',
          resposta: 'Guarde essa tabela — ela resolve metade do curso:\n• $s \\leftrightarrow \\theta$ | $v \\leftrightarrow \\omega$ | $a \\leftrightarrow \\alpha$\n• $m \\leftrightarrow I$ | $F \\leftrightarrow \\tau = rF\\sin\\theta$\n• $p = mv \\leftrightarrow L = I\\omega$\n• $J = \\int F\\,dt = \\Delta p \\leftrightarrow \\mathcal{J}_\\theta = \\int\\tau\\,dt = \\Delta L$\n• $K = \\frac{1}{2}mv^2 \\leftrightarrow K = \\frac{1}{2}I\\omega^2$ | $P = Fv \\leftrightarrow P = \\tau\\omega$'
        },
        {
          rotulo: 'Por onde revisar?',
          pergunta: 'Estou com dificuldade na prova. Quais módulos priorizar?',
          resposta: 'As 3 chaves que mais aparecem em provas de Engenharia:\n1. **M1–M2** (derivadas/integrais e leitura de gráficos $s\\text{–}t$, $v\\text{–}t$, $a\\text{–}t$);\n2. **M3–M4** (sinais em colisões, $e$ e área $F\\text{–}t$);\n3. **M8–M11** (Steiner, polia real $\\tau=I\\alpha$, conservação de $L$ e barra com pino).\nMe diga qual desses está travando!'
        },
        {
          rotulo: 'Checklist do SI',
          pergunta: 'Quais conversões de unidade nunca posso errar em Dinâmica?',
          resposta: 'As 5 campeãs de erro:\n• $\\text{km/h} \\div 3{,}6 = \\text{m/s}$\n• $\\text{RPM} \\times \\frac{2\\pi}{60} = \\text{rad/s}$\n• $\\text{cm} \\div 100 = \\text{m}$ (e diâmetro $\\div 2 =$ raio!)\n• $\\text{ms} \\div 1000 = \\text{s}$\n• $1\\,\\text{cv} \\approx 735{,}5\\,\\text{W}$'
        }
      ]
    },
    'simulado.html': {
      titulo: 'Simulado Cronometrado',
      saudacao: 'Você está no <strong>Simulado Cronometrado</strong> de Dinâmica! Use a paleta de símbolos, rascunhe sua ideia e, se travar no meio de uma questão, clique no botão do Guru no card ou use as dicas abaixo.',
      chips: [
        {
          rotulo: 'Como revisar no tempo',
          pergunta: 'Qual a melhor estratégia para resolver o simulado sob pressão de tempo?',
          resposta: 'Em cada questão:\n1. Leia em 20 s e **converta unidades para o SI**;\n2. Escreva a **lei física certa** (MRUV, Cálculo, $p$, $J$, $\\tau=I\\alpha$, $L$);\n3. Faça uma **estimativa de ordem de grandeza** antes de bater no resultado;\n4. Travou por 2 min? Marque para revisar e siga!'
        },
        {
          rotulo: 'Checar sinais e unidades',
          pergunta: 'O que conferir antes de clicar em Revelar & Comparar?',
          resposta: 'Checklist de 10 segundos:\n• Velocidade em **m/s** ou **rad/s**?\n• Raio (não diâmetro!) em **m**?\n• Sinal negativo em frenagem/rebote?\n• A grandeza pedida é deslocamento ou **distância total**?'
        },
        {
          rotulo: 'Reta final de prova',
          pergunta: 'Quais equações de Dinâmica mais salvam em simulados mistos?',
          resposta: 'As 6 essenciais:\n• $a\\,ds = v\\,dv$ (M1)\n• $e = \\frac{v_{B2}-v_{A2}}{v_{A1}-v_{B1}}$ (M3)\n• $\\int F\\,dt = m(v_f - v_i)$ (M4)\n• $I = I_{\\text{cm}} + Md^2$ (M8)\n• $\\sum\\tau = I\\alpha$, $P = \\tau\\omega$ (M9)\n• $I_i\\omega_i = I_f\\omega_f$ e $\\int\\tau\\,dt = \\Delta L$ (M10–M11)'
        },
        {
          rotulo: 'Como ler a resolução',
          pergunta: 'Como aproveitar melhor a resolução em 5 etapas depois de responder?',
          resposta: 'Não olhe só o número final! Compare **qual etapa** divergiu da sua: se foi a escolha da lei física, a conversão de unidade, o sinal ou a álgebra. Marque como *Preciso revisar* exatamente os tipos de erro que se repetem.'
        }
      ]
    },
    'formulas.html': {
      titulo: 'Folha de Fórmulas',
      saudacao: 'Na <strong>Folha de Fórmulas</strong>, não basta decorar: o segredo é saber a <strong>hipótese de validade</strong> de cada equação (ex.: $a$ cte vs. variável, $e=1$ vs. $e<1$, eixo no CM vs. fora do CM).',
      chips: [
        {
          rotulo: 'Quando falha MRUV?',
          pergunta: 'Quando não posso usar as fórmulas do MRUV/MCUV da folha?',
          resposta: 'Elas **falham sempre que $a$ ou $\\alpha$ variar** no tempo, posição ou velocidade! Nesse caso, suba para as formas gerais de cálculo: $v = ds/dt$, $a = dv/dt$, $a\\,ds = v\\,dv$, $\\omega = d\\theta/dt$ e $\\alpha = d\\omega/dt$.'
        },
        {
          rotulo: 'Tabela de Inércias',
          pergunta: 'Como lembrar rápido os fatores c de esfera, disco, anel e barra?',
          resposta: 'Do mais concentrado no centro para a borda:\n• Esfera maciça: **$2/5$** ($0{,}4$)\n• Disco/cilindro maciço: **$1/2$** ($0{,}5$)\n• Casca esférica: **$2/3$** ($0{,}67$)\n• Anel: **$1$**\n• Barra: **$1/12$** (CM) e **$1/3$** (ponta — somando $1/4$ por Steiner!).'
        },
        {
          rotulo: 'Linear ↔ Rotação',
          pergunta: 'Como memorizar todas as fórmulas de rotação a partir das lineares?',
          resposta: 'Troque $s\\to\\theta$, $v\\to\\omega$, $a\\to\\alpha$, $m\\to I$, $F\\to\\tau$, $p\\to L$!\nExemplos: $F=ma \\to \\tau=I\\alpha$; $K=\\frac{1}{2}mv^2 \\to K=\\frac{1}{2}I\\omega^2$; $P=Fv \\to P=\\tau\\omega$; $J=\\Delta p \\to \\mathcal{J}_\\theta = \\Delta L$.'
        },
        {
          rotulo: 'Hipóteses de Steiner',
          pergunta: 'Qual a pegadinha clássica ao usar I = Icm + Md² da folha?',
          resposta: 'Um dos eixos **precisa passar pelo CM** e os dois precisam ser **paralelos**. Nunca substitua $I_{\\text{cm}}$ pelo momento de inércia de uma borda ou ponta!'
        }
      ]
    },
    'listas.html': {
      titulo: 'Gerador de Listas (PDF)',
      saudacao: 'Aqui você monta e imprime as <strong>Listas de Dinâmica</strong>. Quer ajuda para escolher exercícios por tema, revisar pré-requisitos ou conferir uma estratégia de resolução?',
      chips: [
        {
          rotulo: 'Sequência de estudo',
          pergunta: 'Qual a melhor ordem para resolver uma lista de Dinâmica?',
          resposta: 'Comece por **2 básicos** (fixar unidade e sinal), passe para **2 intermediários** (juntar duas leis, ex.: momento + restituição) e feche com **1 desafiador ou SP** (análise crítica de projeto).'
        },
        {
          rotulo: 'Como validar respostas',
          pergunta: 'Como conferir minha resolução antes de olhar o gabarito?',
          resposta: 'Três checagens rápidas:\n1. **Unidades** coerentes nos dois lados;\n2. **Sinal** condizente com o desenho do eixo;\n3. **Ordem de grandeza** realista (ex.: carro não freia em $0{,}2\\,\\text{m}$ nem gira a $10^7\\,\\text{rad/s}$).'
        },
        {
          rotulo: 'Erros que mais zeram',
          pergunta: 'Quais descuidos mais custam pontos em listas e provas?',
          resposta: '1. Não converter $\\text{km/h}$, $\\text{RPM}$, $\\text{cm}$ ou $\\text{ms}$ para o SI;\n2. Usar diâmetro no lugar do raio;\n3. Ignorar inversão de sentido ($v=0$) em distância total;\n4. Esquecer que polia com massa tem $T_1 \\neq T_2$.'
        },
        {
          rotulo: 'Organizar SP1 / SP2',
          pergunta: 'O que não pode faltar na entrega de uma Situação-Problema?',
          resposta: 'Inclua sempre: **(1)** hipóteses e diagrama (DCL/eixos); **(2)** equações em forma simbólica antes de pôr números; **(3)** resultado com unidade no SI; **(4)** validação no Lab Interativo e conclusão técnica!'
        }
      ]
    },
    'lab-dados.html': {
      titulo: 'Laboratório de Dados (MMQ)',
      saudacao: 'No <strong>Lab de Dados</strong>, conectamos medidas experimentais às equações de Dinâmica via ajuste de curvas (MMQ). Quer interpretar o coeficiente angular, o linear ou a qualidade $R^2$?',
      chips: [
        {
          rotulo: 'Ler inclinação (slope)',
          pergunta: 'O que o coeficiente angular da reta representa em gráficos de Dinâmica?',
          resposta: 'Depende dos eixos ajustados:\n• Em **$s \\times t$**: inclinação = **$v$** (velocidade).\n• Em **$v \\times t$**: inclinação = **$a$** (aceleração).\n• Em **$\\omega \\times t$**: inclinação = **$\\alpha$** (aceleração angular).\n• Em **$\\tau \\times \\alpha$**: inclinação = **$I$** (momento de inércia!).'
        },
        {
          rotulo: 'Linearizar parábola',
          pergunta: 'Como linearizar s = s₀ + ½at² para ajustar uma reta no Lab de Dados?',
          resposta: 'Plote **$s$ no eixo $y$** contra **$t^2$ no eixo $x$**! A equação vira $y = b + mx$ com:\n• Coeficiente angular **$m = \\frac{1}{2}a \\implies a = 2m$**;\n• Intercepto **$b = s_0$**.'
        },
        {
          rotulo: 'O que é R²?',
          pergunta: 'Como interpretar o coeficiente de determinação R² do ajuste?',
          resposta: 'Ele varia de $0$ a $1$ e mede o quanto o modelo explica os dados. Próximo de **$0{,}99$–$1{,}00$** indica ótimo acordo; valores menores sugerem **ruído alto**, **outlier** ou **modelo errado** (ex.: ajustar reta num MRUV!).'
        },
        {
          rotulo: 'Incerteza & SI',
          pergunta: 'Preciso converter as colunas para o SI antes de ajustar a curva?',
          resposta: 'Recomendo fortemente! Se $t$ estiver em $\\text{ms}$ ou $s$ em $\\text{cm}$, os coeficientes angulares saem fora do SI. Converta as colunas ou acompanhe a unidade de $\\frac{\\Delta y}{\\Delta x}$ com cuidado.'
        }
      ]
    },
    'como-usar.html': {
      titulo: 'Como Usar a CDIN',
      saudacao: 'Olá! Aqui você entende como aproveitar cada aba dos módulos da <strong>CDIN</strong>: Conceitos &amp; Síntese, Laboratório Interativo, Bancada &amp; SPs e Exercícios &amp; Prática — comigo adaptado à seção em que você estiver!',
      chips: [
        {
          rotulo: 'Fluxo de estudo',
          pergunta: 'Qual a ordem ideal para usar as 4 abas de cada módulo?',
          resposta: '1. **Conceitos & Síntese:** veja os 4 slides e clique nas animações passo a passo;\n2. **Laboratório Interativo:** teste os sliders para ganhar intuição física;\n3. **Bancada & SPs:** aplique em um problema real de engenharia;\n4. **Exercícios & Prática:** consolide do básico ao desafiador!'
        },
        {
          rotulo: 'Guru contextual',
          pergunta: 'O que muda quando abro o Guru em cada seção do módulo?',
          resposta: 'O Guru reconhece automaticamente **o módulo, a aba e até a bancada ativa**! As sugestões na parte inferior mudam na hora: teoria em *Conceitos*, leitura de gráficos/sliders em *Laboratório*, modelagem em *Bancada & SPs* e armadilhas/estratégia em *Exercícios*.'
        },
        {
          rotulo: 'Saiba Mais',
          pergunta: 'Para que serve o botão Saiba Mais nos slides?',
          resposta: 'Cada slide `.conceito-slide` tem um guia aprofundado 1:1 com dedução completa, exemplo resolvido comentado, erros comuns e aplicações reais de engenharia!'
        },
        {
          rotulo: 'Modo Projetor & Busca',
          pergunta: 'Quais atalhos deixam o estudo mais rápido na CDIN?',
          resposta: '• **Ctrl+K** (ou lupa no topo): busca instantânea por módulos, tópicos e equações;\n• **Botão Projetor:** apresenta os slides em tela cheia com navegação por setas;\n• **Tema claro/escuro:** no ícone de lua/sol na barra superior.'
        }
      ]
    }
  };

  /* =======================================================================
     HELPERS DE CONTEXTO (MÓDULO + ABA + SUBCONTEXTO)
     ======================================================================= */
  function getWebAppUrl() {
    var cfg = window.CFIS_CONFIG || {};
    return String(cfg.guruWebAppUrl || '').trim();
  }

  function limparTextoDom(el) {
    if (!el) return '';
    return String(el.textContent || '')
      .replace(/\$+/g, '')
      .replace(/\s+/g, ' ')
      .trim();
  }

  function detectarModKey(ctx, pagina) {
    var cod = String((ctx && ctx.codigo) || '').toLowerCase();
    if (/^m\d+$/.test(cod) && BANCO_MODULOS[cod]) return cod;
    var mPag = /modulos\/(m\d+)-/.exec(String(pagina || ''));
    if (mPag && BANCO_MODULOS[mPag[1]]) return mPag[1];
    try {
      var qp = new URLSearchParams(window.location.search || '').get('mod');
      if (qp && BANCO_MODULOS[qp.toLowerCase()]) return qp.toLowerCase();
    } catch (e) {}
    return '';
  }

  function detectarSecaoAtiva(pagina) {
    var tabBtn = document.querySelector('.tab-btn.ativo[data-tab]');
    if (tabBtn) {
      var aba = String(tabBtn.getAttribute('data-tab') || '').trim();
      if (ROTULOS_SECAO[aba]) return aba;
    }
    if (pagina === 'saiba-mais.html') return 'saiba-mais';
    return '';
  }

  function detectarSubcontexto(secao, ctx) {
    if (secao === 'lab') {
      var btnLab = document.querySelector('.tab-panel[data-panel="lab"] .lab-sel-btn.ativo');
      if (btnLab) {
        var tit = btnLab.querySelector('.lab-sel-tit');
        var txt = limparTextoDom(tit || btnLab);
        var modelBtn = document.querySelector('.tab-panel[data-panel="lab"] .lab-hero-stage:not([style*="display:none"]):not([style*="display: none"]) .lab-model-btn.ativo');
        var modelTxt = modelBtn ? limparTextoDom(modelBtn) : '';
        if (txt && modelTxt) return txt + ' · ' + modelTxt;
        if (txt) return txt;
      }
    }
    if (secao === 'pratica') {
      var btnEx = document.querySelector('.tab-panel[data-panel="pratica"] .ex-subtab.ativo');
      if (btnEx) {
        var tEx = limparTextoDom(btnEx);
        if (tEx) return tEx;
      }
    }
    if (secao === 'conceito') {
      var panelC = document.querySelector('.tab-panel[data-panel="conceito"]');
      var slideAt = panelC && panelC.querySelector('.conceito-slide.slide-atual h2');
      if (slideAt) return limparTextoDom(slideAt);
    }
    if (secao === 'saiba-mais' && ctx && ctx.topicoAtual) {
      return limparTextoDom({ textContent: ctx.topicoAtual });
    }
    return '';
  }

  function getContexto() {
    var base = window.CFIS_MODULO_CONTEXTO ? Object.assign({}, window.CFIS_MODULO_CONTEXTO) : null;
    var pagina = (document.body && document.body.getAttribute('data-pagina')) || '';
    var ehInicio = pagina === 'index.html';
    var h1 = document.querySelector('h1');

    if (!base) {
      var infoPag = BANCO_PAGINAS[pagina];
      base = {
        codigo: 'CDIN',
        titulo: (infoPag && infoPag.titulo) || (h1 && limparTextoDom(h1)) || document.title || 'Central de Dinâmica',
        resumo: 'Dinâmica Aplicada à Engenharia — Núcleo Comum das Engenharias (2027).',
        equacoes: ['v = ds/dt', 'a·ds = v·dv', '∫F dt = Δp', '∑τ = Iα', 'L = Iω'],
        topicos: ['Cinemática & Cálculo', 'Colisões & Impulso', 'Rotação & Inércia', 'Torque & Momento Angular'],
        ehInicio: ehInicio
      };
    }

    var modKey = detectarModKey(base, pagina);
    var secao = detectarSecaoAtiva(pagina);
    var secaoRotulo = ROTULOS_SECAO[secao] || (secao === 'saiba-mais' ? 'Saiba Mais' : '');
    var subcontexto = detectarSubcontexto(secao, base);

    base.pagina = pagina;
    base.ehInicio = ehInicio;
    base.modKey = modKey;
    base.secao = secao;
    base.secaoRotulo = secaoRotulo;
    base.subcontexto = subcontexto;
    base.chaveCtx = [modKey || pagina || 'cdin', secao || 'geral', subcontexto || ''].join('|');

    return base;
  }

  function formatarTituloCtx(ctx) {
    var t = String(ctx.titulo || '');
    if (ctx.codigo && t.indexOf(ctx.codigo + ' — ') === 0) return t;
    return (ctx.codigo ? ctx.codigo + ' — ' : '') + t;
  }

  function obterChipsAtuais(ctx) {
    var modData = ctx.modKey && BANCO_MODULOS[ctx.modKey];
    if (modData) {
      var sec = (ctx.secao && modData.chips[ctx.secao]) ? ctx.secao : 'conceito';
      return modData.chips[sec].slice(0, 4);
    }

    var pagData = BANCO_PAGINAS[ctx.pagina];
    if (pagData && Array.isArray(pagData.chips)) {
      return pagData.chips.slice(0, 4);
    }

    var topicos = Array.isArray(ctx.topicos) ? ctx.topicos.filter(Boolean).slice(0, 4) : [];
    if (topicos.length) {
      return topicos.map(function (t) {
        var limpo = String(t).trim();
        return {
          rotulo: limpo,
          pergunta: 'Me explique passo a passo: ' + limpo,
          resposta: ''
        };
      });
    }

    return BANCO_PAGINAS['index.html'].chips.slice(0, 4);
  }

  function construirSaudacaoHtml(ctx) {
    var modData = ctx.modKey && BANCO_MODULOS[ctx.modKey];
    if (modData) {
      var sec = (ctx.secao && modData.saudacoes[ctx.secao]) ? ctx.secao : 'conceito';
      var html = modData.saudacoes[sec];
      if (ctx.subcontexto) {
        if (ctx.secao === 'lab') {
          html += '<br><span class="guru-saudacao-sub">Bancada ativa: <strong>' + escaparHtml(ctx.subcontexto) + '</strong></span>';
        } else if (ctx.secao === 'pratica') {
          html += '<br><span class="guru-saudacao-sub">Aba ativa: <strong>' + escaparHtml(ctx.subcontexto) + '</strong></span>';
        } else if (ctx.secao === 'conceito') {
          html += '<br><span class="guru-saudacao-sub">Slide em foco: <strong>' + escaparHtml(ctx.subcontexto) + '</strong></span>';
        }
      }
      return html;
    }

    var pagData = BANCO_PAGINAS[ctx.pagina];
    if (pagData && pagData.saudacao) {
      return pagData.saudacao;
    }

    if (ctx.secao === 'saiba-mais') {
      var foco = ctx.topicoAtual ? ' no tópico <strong>' + escaparHtml(ctx.topicoAtual) + '</strong>' : '';
      return 'Você está no guia expandido <strong>' + escaparHtml(formatarTituloCtx(ctx)) + '</strong>' + foco + '.<br>Quer aprofundar a dedução, testar um exemplo numérico ou checar os erros comuns desse tópico?';
    }

    return 'Olá! Sou o <strong>Guru</strong>, seu tutor em <strong>' + escaparHtml(formatarTituloCtx(ctx)) + '</strong>.<br>' +
      'Posso ajudar com conceitos de Dinâmica, unidades no SI, interpretação de gráficos ou destravar qualquer exercício passo a passo.';
  }

  function construirPromptExterno(pergunta) {
    var ctx = getContexto();
    return [
      'Atue como o Guru, tutor de Dinâmica Aplicada à Engenharia (Núcleo Comum das Engenharias) que orienta o raciocínio passo a passo.',
      'Módulo/Página atual: ' + formatarTituloCtx(ctx),
      ctx.secaoRotulo ? ('Seção ativa: ' + ctx.secaoRotulo + (ctx.subcontexto ? ' — ' + ctx.subcontexto : '')) : '',
      'Resumo: ' + (ctx.resumo || ''),
      'Equações-chave: ' + (ctx.equacoes || []).join(' ; '),
      'Dúvida do estudante: ' + (pergunta || 'Quero revisar este conteúdo passo a passo.'),
      'Responda de forma clara, didática, em português do Brasil, com equações em LaTeX, cobrando unidades no SI e guiando o raciocínio antes de entregar a resposta final.',
      ctx.ehInicio ? 'Como o estudante está na página inicial da CDIN, estimule-o a escolher um módulo (M0–M11) ou o assunto de Dinâmica em que tem dúvidas.' : '',
      'Evite assuntos pessoais sobre o aluno, o professor, colegas ou terceiros. Responda dúvidas técnicas e curiosidades sobre o uso da CDIN, mas não explique como a plataforma foi construída, por quem, quando, nem forneça códigos-fonte ou detalhes internos.'
    ].filter(Boolean).join('\n');
  }

  /* =======================================================================
     RESPOSTA LOCAL INTELIGENTE (COBRE M0–M11 E TODAS AS SEÇÕES)
     ======================================================================= */
  function normalizarTexto(s) {
    var txt = String(s || '').toLowerCase();
    try {
      txt = txt.normalize('NFD').replace(/[\u0300-\u036f]/g, '');
    } catch (e) {}
    return txt;
  }

  function respostaOffline(pergunta) {
    var ctx = getContexto();
    var pTrim = String(pergunta || '').trim();
    var q = pTrim.toLowerCase();
    var qn = normalizarTexto(pTrim);

    // 1. Se veio diretamente de um chip (ou coincide exatamente com um chip atual)
    if (ultimaRespostaChip[pTrim]) {
      return ultimaRespostaChip[pTrim];
    }
    var chipsAtuais = obterChipsAtuais(ctx);
    for (var i = 0; i < chipsAtuais.length; i++) {
      if (chipsAtuais[i].resposta && chipsAtuais[i].pergunta.toLowerCase() === q) {
        return chipsAtuais[i].resposta;
      }
    }

    // 2. Procura resposta em qualquer chip do módulo atual (se o aluno digitou parecido)
    var modData = ctx.modKey && BANCO_MODULOS[ctx.modKey];

    // 3. Padrões específicos das 6 Caixas de Redução (M6 — Bancada 4)
    if (/planetar|epicicloid|willis|\bsol\b.*satelit|satelit.*anel|portador/.test(qn)) {
      return 'Uma **caixa de redução planetária (epicicloidal)** concentra engrenagens em eixos coaxiais em 4 elementos:\n' +
        '• **Sol ($S$):** engrenagem central.\n' +
        '• **Satélites / planetas:** geralmente 3 rodas que giram em torno do próprio eixo e orbitam o Sol.\n' +
        '• **Portador ($C$):** braço que sustenta os eixos dos satélites.\n' +
        '• **Anel / coroa interna ($R$):** dentes internos que envolvem o conjunto ($Z_R = Z_S + 2Z_{\\text{sat}}$).\n\n' +
        '**Como funciona (Equação de Willis):**\n' +
        '$$\\omega_R Z_R + \\omega_S Z_S = \\omega_C (Z_S + Z_R)$$\n' +
        'Travando um elemento, você muda na hora a razão $i$ e o sentido:\n' +
        '• **Anel fixo ($\\omega_R = 0$):** entra no Sol, sai no Portador → **mesmo sentido**, redução $i = 1 + Z_R/Z_S$.\n' +
        '• **Portador fixo ($\\omega_C = 0$):** entra no Sol, sai no Anel → **sentido oposto**, redução $i = -Z_R/Z_S$.\n' +
        '• **Sol fixo ($\\omega_S = 0$):** entra no Anel, sai no Portador → **mesmo sentido**, redução $i = 1 + Z_S/Z_R$.\n\n' +
        '**Por que engenheiros usam tanto?** Carga dividida entre vários satélites (muito torque em pouco volume), eixos perfeitamente alinhados e alto rendimento (~97%) — ideal em câmbios automáticos, turbinas eólicas e robótica! Na bancada **4. Caixas de Redução → Planetário**, teste alternar qual elemento fica fixo.';
    }
    if (/sem[\s-]*fim|rosca\s*sem|auto[\s-]*trav/.test(qn)) {
      return 'O redutor de **rosca sem-fim + coroa** cruza os eixos em **$90^\\circ$** e alcança reduções altíssimas em um único estágio:\n' +
        '$$i = \\frac{Z_{\\text{coroa}}}{z_{\\text{entradas}}}$$\n' +
        '• Cada volta completa da rosca avança apenas $z$ dentes da coroa (tipicamente $z = 1$ a $4$).\n' +
        '• **Vantagem:** pode ser **auto-travante** (a coroa não consegue girar a rosca de volta), ótimo para guinchos e elevadores.\n' +
        '• **Desvantagem:** maior deslizamento nos dentes → rendimento menor (~50% a 80%). Teste na bancada **4. Caixas de Redução → Rosca Sem-Fim**!';
    }
    if (/roda\s*louca|\bidler\b|engrenag.*intermediar/.test(qn)) {
      return 'Na **caixa com roda louca (idler)**, uma engrenagem intermediária $L$ liga a motora ($1$) à saída ($2$):\n' +
        '$$i = \\frac{Z_L}{Z_1}\\cdot\\frac{Z_2}{Z_L} = \\frac{Z_2}{Z_1}$$\n' +
        'O número de dentes $Z_L$ **cancela na razão final**, mas a roda louca faz duas coisas importantes: **mantém entrada e saída no mesmo sentido** e ajuda a vencer a distância entre os eixos!';
    }
    if (/redutor.*coaxial|2\s*estag|dois\s*estag|z_a\s*\+\s*z_b/.test(qn)) {
      return 'O **redutor coaxial de 2 estágios** alinha entrada ($A$) e saída ($D$) no **mesmo eixo geométrico** impondo a condição de distância entre centros:\n' +
        '$$Z_A + Z_B = Z_C + Z_D$$\n' +
        'A redução total é $i = \\frac{Z_B}{Z_A}\\cdot\\frac{Z_D}{Z_C}$, e como há **2 pares externos (número par)**, a saída gira no **mesmo sentido** da entrada!';
    }
    if (/3\s*estag|tres\s*estag|redu[cç][aã]o|caixa.*redut/.test(qn)) {
      return 'Uma **caixa de redução** diminui a rotação ($\\omega$) para **multiplicar o torque** ($\\tau_{\\text{saída}} = \\eta\\,i\\,\\tau_{\\text{entrada}}$), mantendo a potência ($P = \\tau\\omega$):\n' +
        '• **Par simples:** $i = Z_2/Z_1$ (inverte o sentido).\n' +
        '• **Roda louca (idler):** $i = Z_2/Z_1$ (mantém o sentido).\n' +
        '• **2 ou 3 estágios:** $i = i_1\\cdot i_2\\cdots$ (par mantém sentido; ímpar inverte).\n' +
        '• **Rosca sem-fim:** $i = Z_{\\text{coroa}}/z_{\\text{entradas}}$ ($90^\\circ$, pode auto-travar).\n' +
        '• **Planetário (Willis):** $\\omega_R Z_R + \\omega_S Z_S = \\omega_C(Z_S+Z_R)$ (coaxial, compacto e alto torque).\n\n' +
        'Qual desses 6 modelos da bancada você quer explorar em detalhe?';
    }

    // 4. Padrões temáticos de Dinâmica (M0–M11)
    if (/km\/h|m\/s|rpm|rad\/s|unidade|\bsi\b|convert|milisseg|\bms\b/.test(qn)) {
      return 'Checklist rápido do **Sistema Internacional (SI)**:\n' +
        '• $\\text{km/h} \\xrightarrow{\\div 3{,}6} \\text{m/s}$\n' +
        '• $\\text{RPM} \\xrightarrow{\\times 2\\pi/60} \\text{rad/s}$ (e $f = N/60\\,\\text{Hz}$)\n' +
        '• $\\text{cm} \\xrightarrow{\\div 100} \\text{m}$ | $\\text{ms} \\xrightarrow{\\div 1000} \\text{s}$ | diâmetro $\\div 2 =$ raio!\n\n' +
        'Qual grandeza você quer converter agora?';
    }
    if (/steiner|eixos?\s*paralel|furo|excentr/.test(qn)) {
      return 'No **Teorema dos Eixos Paralelos (Steiner)**, lembre da regra de ouro:\n' +
        '$$I = I_{\\text{cm}} + M d^2$$\n' +
        '• Um dos eixos **precisa passar pelo CM** (que é sempre o mínimo!).\n' +
        '• Para furos excêntricos, subtraia $I_{\\text{furo}} = I_{\\text{cm,furo}} + m_{\\text{furo}} d^2$ usando a razão das áreas para achar $m_{\\text{furo}}$.';
    }
    if (/inercia|giracao|anel|disco|esfera.*maci/.test(qn)) {
      return 'Para **Momento de Inércia de Massa** ($I = \\sum mr^2 = \\int r^2\\,dm$):\n' +
        '• Esfera maciça: $\\frac{2}{5}MR^2$ | Disco: $\\frac{1}{2}MR^2$ | Anel: $MR^2$\n' +
        '• Barra: $\\frac{1}{12}ML^2$ (CM) | $\\frac{1}{3}ML^2$ (ponta)\n' +
        '• Raio de giração: $I = Mk^2 \\implies k = \\sqrt{I/M}$.\n\nQual é o eixo de rotação do seu corpo?';
    }
    if (/impulso.*ang|barra.*pino|excentr|percuss/.test(qn)) {
      return 'No **Impulso Angular** e em **impactos excêntricos em barra com pino**:\n' +
        '$$\\int_{t_1}^{t_2} \\tau(t)\\,dt = \\Delta L = I\\omega_f - I\\omega_i$$\n' +
        'Se há pino, **não** conserve $p$ linear (há reação impulsiva no pino!). Conserve **$L_A$ em torno do pino**: $mv_1 d = I_A\\omega_2 + mv_2 d$, usando $v_{\\text{barra}} = \\omega d$ no coeficiente $e$.';
    }
    if (/momento\s*ang|conserva.*l|embreagem|patinador|r\s*[x×]\s*p/.test(qn)) {
      return 'No **Momento Angular** ($L = I\\omega$ ou $L = mvd_\\perp$):\n' +
        'Se $\\sum\\tau_{\\text{ext}} = 0$, então **$I_i\\omega_i = I_f\\omega_f$**.\n' +
        '• Se $I$ diminui (puxar braços), $\\omega$ aumenta e $K = \\frac{L^2}{2I}$ **aumenta** (trabalho interno).\n' +
        '• Em embreagens, $L$ se conserva mas **há perda térmica** em $K$.';
    }
    if (/torque|polia.*real|potencia|alavanca|atwood|\bcv\b|\bhp\b/.test(qn)) {
      return 'Em **Torque & 2ª Lei para Rotação**:\n' +
        '$$\\tau = rF\\sin\\theta, \\qquad \\sum\\tau = I\\alpha, \\qquad P = \\tau\\omega$$\n' +
        '• Se a polia tem massa ($I \\neq 0$), as trações são **diferentes**: $(T_1 - T_2)R = I\\alpha$.\n' +
        '• Para potência em W, converta sempre $\\omega$ para $\\text{rad/s}$!';
    }
    if (/correia|engrenag|dente|redutor|coaxial|eixo\s*comum|mcuv/.test(qn)) {
      return 'Nas **transmissões mecânicas**:\n' +
        '• **Eixo comum:** mesma rotação ($\\omega_1 = \\omega_2$).\n' +
        '• **Correia/corrente/engrenagens na borda:** mesma velocidade tangencial ($\\omega_1 r_1 = \\omega_2 r_2$ ou $\\omega_1/\\omega_2 = N_2/N_1$).\n' +
        'Lembre: engrenagens externas e correia cruzada **invertem** o sentido de giro!';
    }
    if (/centrip|tangencial|centrif|periodo|frequencia/.test(qn)) {
      return 'Na **Cinemática Angular**:\n' +
        '$$\\omega = 2\\pi f = \\frac{2\\pi N_{\\text{rpm}}}{60}, \\quad v = \\omega r, \\quad a_t = \\alpha r, \\quad a_c = \\omega^2 r$$\n' +
        'E a aceleração resultante é $a = \\sqrt{a_t^2 + a_c^2}$. No MCU ($\\alpha = 0$), ainda existe $a_c \\neq 0$!';
    }
    if (/impulso|airbag|amortec|rebote|forca\s*media|f\s*[–-]\s*t/.test(qn)) {
      return 'No **Teorema do Impulso Linear**:\n' +
        '$$\\vec{J} = \\int_{t_1}^{t_2} \\vec{F}(t)\\,dt = \\vec{F}_m\\Delta t = m(\\vec{v}_f - \\vec{v}_i)$$\n' +
        '• No rebote ($+v \\to -v$), $\\Delta p = -2mv$ (dobra o módulo!).\n' +
        '• Para o mesmo $\\Delta p$, aumentar $\\Delta t$ reduz drasticamente $F_m$.';
    }
    if (/colis|restitui|elastic|inelastic|engate|momento\s*linear/.test(qn)) {
      return 'Em **Colisões 1D**, fixe um sentido positivo ($+$ direita) e combine:\n' +
        '1. **Momento:** $m_A v_{A1} + m_B v_{B1} = m_A v_{A2} + m_B v_{B2}$\n' +
        '2. **Restituição:** $e = \\frac{v_{B2} - v_{A2}}{v_{A1} - v_{B1}}$ ($e=1$ elástica; $e=0$ grudam).\n' +
        'Só use conservação de $K$ quando $e = 1$!';
    }
    if (/deriv|integr|cadeia|a\s*ds|v\s*dv|inversao|distancia\s*total/.test(qn)) {
      return 'Na **Cinemática por Cálculo (M1)**:\n' +
        '• Derivar ($s\\to v\\to a$): $v = ds/dt$, $a = dv/dt$.\n' +
        '• Integrar ($a\\to v\\to s$): use integral definida para não esquecer $v_0$ e $s_0$.\n' +
        '• Sem tempo ($a(s)$ ou $a(v)$): **$a\\,ds = v\\,dv$**.\n' +
        '• Distância total: ache onde $v(t) = 0$ no intervalo e some $|\\Delta s_k|$!';
    }
    if (/graf|inclina|area|concav|tangente|piecewise|por\s*partes/.test(qn)) {
      return 'No **Método Gráfico (M2)**, olhe sempre o eixo $y$ primeiro:\n' +
        '• **Descer** ($s\\text{–}t \\to v$, $v\\text{–}t \\to a$): **inclinação** $\\frac{\\Delta y}{\\Delta x}$.\n' +
        '• **Subir** ($a\\text{–}t \\to v$, $v\\text{–}t \\to s$): **área com sinal** (abaixo do eixo entra negativa!).\n' +
        'Em trechos por partes, o valor final de um estágio é o inicial do próximo.';
    }
    if (/mru|mruv|torricelli|dcl|newton|rampa|frenag|atrito/.test(qn)) {
      return 'Revisão rápida de **MRU/MRUV & Newton**:\n' +
        '• $a = 0$: $s = s_0 + vt$.\n' +
        '• $a$ cte: $v = v_0 + at$, $s = s_0 + v_0 t + \\frac{1}{2}at^2$, $v^2 = v_0^2 + 2a\\Delta s$.\n' +
        '• Em rampas, $P_x = mg\\sin\\theta$ e $N = mg\\cos\\theta$ — desenhe sempre o **DCL** antes de aplicar $\\sum F = ma$!';
    }
    if (/erro|armadilha|cuidado|dica|trav/.test(qn) && modData) {
      var chipErro = (modData.chips.pratica && modData.chips.pratica[0]);
      if (chipErro && chipErro.resposta) return chipErro.resposta;
    }

    // 5. Fallback transparente ancorado no módulo e na seção atuais
    var temBackend = !!getWebAppUrl();
    var avisoBackend = temBackend
      ? 'O backend do Gemini está temporariamente indisponível — usando o **Tutor Local**.'
      : 'O backend do Gemini ainda não está configurado via `guruWebAppUrl` — usando o **Tutor Local**.';
    if (ctx.ehInicio) {
      return avisoBackend + '\n\n' +
        'Posso responder sobre os temas centrais de **Dinâmica (M0–M11)** — escolha uma sugestão abaixo ou mencione o conceito (ex.: *caixa planetária*, *Steiner*, *polia real*, *restituição*).';
    }

    var eqs = Array.isArray(ctx.equacoes) && ctx.equacoes.length
      ? '\n\n**Equações-chave aqui:** ' + ctx.equacoes.slice(0, 4).map(function (e) { return '`' + e + '`'; }).join(' · ')
      : '';
    var dica = (modData && modData.dicaGeral)
      ? '\n\n**Por onde começar:** ' + modData.dicaGeral
      : '\n\nMe conte: **(1)** quais dados você já converteu para o SI, **(2)** qual equação pretende aplicar e **(3)** em que passo travou.';
    var secTxt = ctx.secaoRotulo ? (' • *' + ctx.secaoRotulo + '*') : '';

    return 'Não tenho uma resposta pronta no **Tutor Local** para essa pergunta exata. ' +
      (temBackend
        ? 'Tente novamente em alguns instantes para obter resposta aberta via Gemini.'
        : 'Para respostas abertas com IA, configure o proxy do Gemini em `guruWebAppUrl` (`dados/config-cfis.js`).') +
      '\n\nEnquanto isso, em **' + formatarTituloCtx(ctx) + '**' + secTxt + ':' + eqs + dica +
      '\n*(Dica: clique em **Copiar** no topo para levar o prompt com todo o contexto direto ao Gemini, ou use as sugestões abaixo!)*';
  }

  /* =======================================================================
     FORMATAÇÃO MARKDOWN + LATEX (SAFE)
     ======================================================================= */
  function escaparHtml(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;');
  }

  function formatarTexto(txt) {
    var blocos = [];
    function guardar(trecho) {
      var id = blocos.length;
      blocos.push(trecho);
      return '\u0000MATH' + id + '\u0000';
    }

    var s = String(txt || '').replace(/\r\n/g, '\n');

    s = s.replace(/\$\$[\s\S]*?\$\$/g, function (m) { return guardar(m); });
    s = s.replace(/(^|[^\\$])\$(?!\s)((?:\\.|[^$\\])+?)(?<!\s)\$(?!\d)/g, function (m, pre, corpo) {
      return pre + guardar('$' + corpo + '$');
    });

    s = escaparHtml(s);
    s = s.replace(/`([^`\n]+)`/g, '<code>$1</code>');
    s = s.replace(/\*\*([\s\S]+?)\*\*/g, '<strong>$1</strong>');
    s = s.replace(/(^|[^\*])\*([^*\n]+?)\*(?!\*)/g, '$1<em>$2</em>');
    s = s.replace(/(^|\n)[ \t]*[-•][ \t]+/g, '$1• ');
    s = s.replace(/\n/g, '<br>');

    s = s.replace(/\u0000MATH(\d+)\u0000/g, function (_, idx) {
      return escaparHtml(blocos[Number(idx)] || '');
    });

    return s;
  }

  /* =======================================================================
     UI: BANNER, SAUDAÇÃO, CHIPS CONTEXTUAIS E SINCRONIZAÇÃO AO VIVO
     ======================================================================= */
  function adicionarMensagem(autor, html) {
    var box = document.getElementById('guru-msgs');
    if (!box) return;
    var div = document.createElement('div');
    div.className = 'guru-msg ' + autor;
    div.innerHTML = html;
    box.appendChild(div);
    box.scrollTop = box.scrollHeight;
    if (window.CFIS && typeof window.CFIS.renderizarMath === 'function') {
      window.CFIS.renderizarMath(div);
    }
  }

  function saudacaoInicial() {
    var ctx = getContexto();
    adicionarMensagem('bot', construirSaudacaoHtml(ctx));
  }

  function gerarBannerHtml(ctx) {
    var codBadge = ctx.codigo ? '<span class="guru-ctx-pill">' + escaparHtml(ctx.codigo) + '</span>' : '';
    var tit = String(ctx.titulo || '');
    if (ctx.codigo && tit.indexOf(ctx.codigo + ' — ') === 0) {
      tit = tit.slice((ctx.codigo + ' — ').length);
    }
    var secPart = '';
    if (ctx.secaoRotulo) {
      secPart = '<span class="guru-ctx-sec">' + escaparHtml(ctx.secaoRotulo) +
        (ctx.subcontexto ? ' · <em>' + escaparHtml(ctx.subcontexto) + '</em>' : '') + '</span>';
    }
    return '<div class="guru-ctx-main">' +
      '<div class="guru-ctx-top">' + codBadge + '<strong>' + escaparHtml(tit || 'Central de Dinâmica') + '</strong></div>' +
      secPart +
    '</div>';
  }

  function gerarChipsInnerHtml(ctx) {
    var chips = obterChipsAtuais(ctx);
    var lblSec = ctx.secaoRotulo
      ? ((ctx.codigo ? ctx.codigo + ' · ' : '') + ctx.secaoRotulo)
      : (ctx.ehInicio ? 'Primeiros passos' : (ctx.codigo || 'Dinâmica'));

    ultimaRespostaChip = {};
    var btnsHtml = chips.map(function (c) {
      if (c.resposta) ultimaRespostaChip[String(c.pergunta).trim()] = c.resposta;
      var lbl = escaparHtml(c.rotulo).replace(/([A-Za-zÀ-ÿΔθμσωρλτ])_([A-Za-zÀ-ÿ0-9⊥∥,]+)/g, '$1<sub>$2</sub>');
      return '<button type="button" class="guru-chip" data-guru-q="' +
        escaparHtml(c.pergunta).replace(/"/g, '&quot;') + '">' +
        lbl + '</button>';
    }).join('');

    return '<div class="guru-chips-hdr">' +
      '<span>Sugestões</span>' +
      '<span class="guru-chips-scope">' + escaparHtml(lblSec) + '</span>' +
    '</div>' +
    '<div class="guru-chips-row">' + btnsHtml + '</div>';
  }

  function bindChipsEvents(container) {
    if (!container) return;
    container.querySelectorAll('[data-guru-q]').forEach(function (chip) {
      chip.addEventListener('click', function () {
        enviarPergunta(chip.getAttribute('data-guru-q'));
      });
    });
  }

  function atualizarContexto(forcar) {
    var drawer = document.getElementById('cfis-guru-drawer');
    if (!drawer) return;

    var ctx = getContexto();
    if (!forcar && ctx.chaveCtx === ultimaChaveCtx) return;
    var mudouAba = ultimaChaveCtx && ctx.chaveCtx.split('|')[1] !== ultimaChaveCtx.split('|')[1];
    ultimaChaveCtx = ctx.chaveCtx;

    var banner = drawer.querySelector('.guru-ctx-banner');
    if (banner) banner.innerHTML = gerarBannerHtml(ctx);

    var chipsWrap = drawer.querySelector('.guru-chips');
    if (chipsWrap) {
      chipsWrap.innerHTML = gerarChipsInnerHtml(ctx);
      bindChipsEvents(chipsWrap);
    }

    var inp = document.getElementById('guru-input');
    if (inp) {
      if (ctx.secao === 'lab') inp.placeholder = 'Dúvida sobre o simulador ou gráficos...';
      else if (ctx.secao === 'bancada') inp.placeholder = 'Dúvida sobre a SP ou modelagem...';
      else if (ctx.secao === 'pratica') inp.placeholder = 'Qual exercício ou etapa travou?';
      else inp.placeholder = 'Pergunte sobre ' + (ctx.codigo || 'Dinâmica') + '...';
    }

    // Se o estudante ainda não enviou nenhuma mensagem, atualiza o primeiro contato
    if (!usuarioJaInteragiu) {
      var box = document.getElementById('guru-msgs');
      if (box) {
        box.innerHTML = '';
        saudacaoInicial();
      }
    } else if (aberto && mudouAba && ctx.secaoRotulo) {
      adicionarMensagem(
        'bot',
        '<span class="guru-ctx-notice">Contexto atualizado para <strong>' + escaparHtml(ctx.secaoRotulo) + '</strong> — as sugestões abaixo foram ajustadas para esta seção.</span>'
      );
    }
  }

  function setEnviando(estado) {
    enviando = estado;
    var btn = document.getElementById('guru-btn-enviar');
    var inp = document.getElementById('guru-input');
    if (btn) {
      btn.disabled = estado;
      btn.textContent = estado ? '...' : 'Enviar';
    }
    if (inp) inp.disabled = estado;
  }

  function limparConversa() {
    historico = [];
    interactionId = '';
    usuarioJaInteragiu = false;
    var box = document.getElementById('guru-msgs');
    if (box) box.innerHTML = '';
    setEnviando(false);
    atualizarContexto(true);
  }

  function enviarPergunta(textoRaw) {
    var texto = String(textoRaw || '').trim();
    if (!texto || enviando) return;

    usuarioJaInteragiu = true;
    var inp = document.getElementById('guru-input');
    if (inp) inp.value = '';

    var histEnvio = historico.slice(-6);
    var prevId = interactionId;

    adicionarMensagem('user', formatarTexto(texto));
    historico.push({ role: 'user', text: texto });

    var url = getWebAppUrl();
    if (!url) {
      var respLocal = respostaOffline(texto);
      setTimeout(function () {
        adicionarMensagem('bot', formatarTexto(respLocal));
        historico.push({ role: 'model', text: respLocal });
      }, 220);
      return;
    }

    var box = document.getElementById('guru-msgs');
    var loadEl = document.createElement('div');
    loadEl.className = 'guru-msg bot';
    loadEl.textContent = 'Pensando com base no conteúdo desta seção...';
    box.appendChild(loadEl);
    box.scrollTop = box.scrollHeight;
    setEnviando(true);

    var ctxEnvio = getContexto();
    var resumoEnvio = String(ctxEnvio.resumo || '');
    var secEnvio = ctxEnvio.secaoRotulo
      ? ('Seção ativa: ' + ctxEnvio.secaoRotulo + (ctxEnvio.subcontexto ? ' · ' + ctxEnvio.subcontexto : ''))
      : '';
    ctxEnvio.resumo = [
      'Disciplina: CDIN — Central de Dinâmica (Dinâmica Aplicada à Engenharia).',
      secEnvio,
      resumoEnvio
    ].filter(Boolean).join(' | ');

    fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: JSON.stringify({
        contexto: ctxEnvio,
        previousInteractionId: prevId,
        historico: histEnvio,
        pergunta: texto
      })
    })
      .then(function (r) { return r.json(); })
      .then(function (resp) {
        if (loadEl.parentNode) loadEl.parentNode.removeChild(loadEl);
        if (!resp || !resp.ok) throw new Error((resp && resp.erro) || 'Falha no Guru.');
        if (resp.interactionId) interactionId = String(resp.interactionId);
        adicionarMensagem('bot', formatarTexto(resp.resposta));
        historico.push({ role: 'model', text: resp.resposta });
      })
      .catch(function (err) {
        if (loadEl.parentNode) loadEl.parentNode.removeChild(loadEl);
        var msgErro = escaparHtml(err && err.message ? err.message : 'erro desconhecido');
        adicionarMensagem('bot', 'Não consegui conectar ao Gemini agora (' + msgErro + '). Usando orientação local:<br><br>' + formatarTexto(respostaOffline(texto)));
      })
      .then(function () {
        setEnviando(false);
        var campo = document.getElementById('guru-input');
        if (campo && aberto) campo.focus();
      });
  }

  function construirUI() {
    var topbarRight = document.querySelector('.topbar-right');
    var btnProj = document.getElementById('btn-projetor');
    if (topbarRight && !document.getElementById('btn-guru-topo')) {
      var btn = document.createElement('button');
      btn.id = 'btn-guru-topo';
      btn.type = 'button';
      btn.className = 'btn-guru-topo';
      btn.title = 'Guru — Tutor de Dinâmica integrado ao módulo e à seção atual';
      btn.setAttribute('aria-label', 'Abrir Guru — Tutor de Dinâmica');
      btn.innerHTML =
        '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
          '<path d="M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9L12 3z"></path>' +
          '<path d="M19 15l.7 2.3L22 18l-2.3.7L19 21l-.7-2.3L16 18l2.3-.7L19 15z"></path>' +
        '</svg>' +
        '<span class="btn-guru-lbl">Guru</span>';
      btn.addEventListener('click', alternar);
      if (btnProj) topbarRight.insertBefore(btn, btnProj);
      else topbarRight.appendChild(btn);
    }

    if (document.getElementById('cfis-guru-drawer')) return;
    var drawer = document.createElement('aside');
    drawer.id = 'cfis-guru-drawer';
    drawer.className = 'guru-drawer';
    drawer.setAttribute('aria-label', 'Guru — Tutor de Dinâmica');
    drawer.innerHTML =
      '<div class="guru-header">' +
        '<div>' +
          '<strong style="font-size:0.98rem;display:block;">Guru • Tutor de Dinâmica</strong>' +
          '<span style="font-size:0.74rem;opacity:0.9;">' + (getWebAppUrl() ? 'Conectado ao Gemini' : 'Tutor Local • Dinâmica Aplicada') + '</span>' +
        '</div>' +
        '<div style="display:flex;gap:0.35rem;align-items:center;">' +
          '<button id="guru-btn-limpar" type="button" class="btn btn-sm" style="background:rgba(255,255,255,0.18);color:#fff;border:1px solid rgba(255,255,255,0.35);" title="Iniciar nova conversa">Limpar</button>' +
          '<button id="guru-btn-copiar" type="button" class="btn btn-sm" style="background:rgba(255,255,255,0.18);color:#fff;border:1px solid rgba(255,255,255,0.35);" title="Copiar prompt completo com contexto da seção">Copiar</button>' +
          '<button id="guru-btn-fechar" type="button" class="btn-fechar" style="width:32px;height:32px;background:rgba(255,255,255,0.18);color:#fff;border-color:rgba(255,255,255,0.35);" aria-label="Fechar Guru">✕</button>' +
        '</div>' +
      '</div>' +
      '<div class="guru-ctx-banner"></div>' +
      '<div id="guru-msgs" class="guru-msgs"></div>' +
      '<div class="guru-chips"></div>' +
      '<form id="guru-form" class="guru-form">' +
        '<input id="guru-input" class="input-cfis" type="text" placeholder="Pergunte sobre Dinâmica..." autocomplete="off" />' +
        '<button id="guru-btn-enviar" type="submit" class="btn btn-amber btn-sm">Enviar</button>' +
      '</form>';

    document.body.appendChild(drawer);
    atualizarContexto(true);

    document.getElementById('guru-btn-fechar').addEventListener('click', fechar);
    document.getElementById('guru-btn-limpar').addEventListener('click', limparConversa);
    document.getElementById('guru-btn-copiar').addEventListener('click', function () {
      var ultima = historico.length ? historico[historico.length - 1].text : '';
      var prompt = construirPromptExterno(ultima);
      if (window.CFIS) window.CFIS.copiarTexto(prompt, 'Prompt com contexto da seção copiado!');
    });
    document.getElementById('guru-form').addEventListener('submit', function (ev) {
      ev.preventDefault();
      enviarPergunta(document.getElementById('guru-input').value);
    });
  }

  function abrir() {
    construirUI();
    atualizarContexto(false);
    aberto = true;
    document.getElementById('cfis-guru-drawer').classList.add('aberto');
    var btn = document.getElementById('btn-guru-topo');
    if (btn) btn.classList.add('ativo');
    setTimeout(function () {
      var inp = document.getElementById('guru-input');
      if (inp) inp.focus();
    }, 120);
  }

  function fechar() {
    aberto = false;
    var d = document.getElementById('cfis-guru-drawer');
    if (d) d.classList.remove('aberto');
    var btn = document.getElementById('btn-guru-topo');
    if (btn) btn.classList.remove('ativo');
  }

  function alternar() {
    if (aberto) fechar();
    else abrir();
  }

  function perguntarSobre(enunciado) {
    abrir();
    enviarPergunta('Pode me orientar passo a passo neste exercício (sem dar a resposta pronta logo de cara)?\n\n' + enunciado);
  }

  window.CFIS_GURU = {
    abrir: abrir,
    fechar: fechar,
    alternar: alternar,
    perguntarSobre: perguntarSobre,
    limpar: limparConversa,
    atualizarContexto: atualizarContexto
  };

  document.addEventListener('DOMContentLoaded', function () {
    construirUI();
    // Re-sincroniza após scripts de abas/saiba-mais terminarem o init
    setTimeout(function () { atualizarContexto(false); }, 60);
  });

  // Atualiza automaticamente quando o usuário troca de aba do módulo
  document.addEventListener('cfis:tabchange', function () {
    setTimeout(function () { atualizarContexto(false); }, 20);
  });

  // Atualiza quando troca de bancada virtual, subaba de exercícios ou slide
  document.addEventListener('click', function (ev) {
    var alvo = ev.target;
    if (!alvo || typeof alvo.closest !== 'function') return;
    if (alvo.closest('.lab-sel-btn, .lab-model-btn, .ex-subtab, .slide-nav-btn, #btn-projetor')) {
      setTimeout(function () { atualizarContexto(false); }, 30);
    }
  });

  document.addEventListener('keydown', function (ev) {
    if (ev.key === 'Escape' && aberto) fechar();
    if (aberto && (ev.key === 'ArrowLeft' || ev.key === 'ArrowRight')) {
      setTimeout(function () { atualizarContexto(false); }, 40);
    }
  });
})();
