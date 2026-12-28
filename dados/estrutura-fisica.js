/* =========================================================================
   CDIN — Central de Dinâmica • Estrutura Curricular (Unidades e Módulos M0–M11)
   Dinâmica Aplicada à Engenharia • FHO (Núcleo Comum das Engenharias)
   Prof. Dr. Pedro Ivo Brasil & Prof. Bruno Zaniboni Saggioro
   Base integral: ___CRON-EXP-DINAMICA.pdf (12 Aulas × 200 min) +
                  __Awano-Dinâmica Apl à Eng.pdf (Caps. 1–6) +
                  LISTAS.pdf (11 Listas + SP1/SP2) + _Notas-de-Aula-Dinamica.pdf
   ========================================================================= */
(function () {
  'use strict';

  var PERFIL_PADRAO = '2027-integrada';

  var UNIDADES_BASE = [
    {
      id: 'u1',
      numero: 1,
      titulo: 'Cinemática, Momento Linear & Impulso',
      descricao: 'Revisão de cinemática e Newton, cálculo aplicado ao movimento, método gráfico, colisões e teorema do impulso linear.',
      visivel: true,
      liberado: true,
      modulos: [
        {
          id: 'm0',
          codigo: 'M0',
          titulo: 'Introdução e Revisão: MRU, MRUV & Leis de Newton',
          resumo: 'Escopo da Dinâmica, equações do MRU/MRUV, vetores, Diagrama de Corpo Livre e 2ª Lei de Newton (Awano Cap. 1 • Aula #1).',
          arquivo: 'modulos/m0-revisao.html',
          status: 'pronto',
          visivel: true,
          liberado: true,
          laboratorioAtivo: true,
          labResumo: 'Frenagem & Encontro de AGVs',
          presetLab: 'mruv',
          ods: ['ODS 9', 'ODS 11'],
          tbl: 'Eixo: Revisão Cinemática'
        },
        {
          id: 'm1',
          codigo: 'M1',
          titulo: 'Cinemática de Partículas (Cálculo)',
          resumo: 'Derivadas e integrais polinomiais, v = ds/dt, a = dv/dt, a·ds = v·dv e distância total percorrida (Awano Cap. 2.1–2.2 • Aula #2).',
          arquivo: 'modulos/m1-cinematica-particulas.html',
          status: 'pronto',
          visivel: true,
          liberado: true,
          laboratorioAtivo: true,
          labResumo: 's(t) ↔ v(t) ↔ a(t) Polinomial',
          presetLab: 'mruv',
          ods: ['ODS 9', 'ODS 11', 'ODS 12'],
          tbl: 'Eixo: Cinemática de Partículas'
        },
        {
          id: 'm2',
          codigo: 'M2',
          titulo: 'Cinemática de Partículas: Método Gráfico',
          resumo: 'Movimento irregular por partes (piecewise): diferenciação por inclinação e integração por área em gráficos s–t, v–t e a–t (Awano Cap. 2.3 • Aula #3).',
          arquivo: 'modulos/m2-metodo-grafico.html',
          status: 'pronto',
          visivel: true,
          liberado: true,
          laboratorioAtivo: true,
          labResumo: 'Gráficos por Partes (Área & Inclinação)',
          presetLab: 'mruv',
          ods: ['ODS 9', 'ODS 11', 'ODS 12'],
          tbl: 'Eixo: Método Gráfico'
        },
        {
          id: 'm3',
          codigo: 'M3',
          titulo: 'Momento Linear, Conservação & Colisões',
          resumo: 'Quantidade de movimento p = mv, conservação em sistemas isolados, colisões elásticas, inelásticas e coeficiente de restituição e (Awano Cap. 3.1–3.4 • Aula #4).',
          arquivo: 'modulos/m3-momento-linear.html',
          status: 'pronto',
          visivel: true,
          liberado: true,
          laboratorioAtivo: true,
          labResumo: 'Colisões 1D & Coef. de Restituição',
          presetLab: 'mru',
          ods: ['ODS 9', 'ODS 11'],
          tbl: 'Eixo: Colisões'
        },
        {
          id: 'm4',
          codigo: 'M4',
          titulo: 'Teorema do Impulso Linear',
          resumo: 'Impulso J = ∫F(t)dt = Δp, força média vs. força de pico, amortecimento e análise de áreas no gráfico F–t (Awano Cap. 3.2–3.3 • Aula #5).',
          arquivo: 'modulos/m4-impulso-linear.html',
          status: 'pronto',
          visivel: true,
          liberado: true,
          laboratorioAtivo: true,
          labResumo: 'Pulso F(t) & Força de Impacto',
          presetLab: 'mruv',
          ods: ['ODS 9', 'ODS 11', 'ODS 12'],
          tbl: 'Eixo: Momento Linear'
        }
      ]
    },
    {
      id: 'u2',
      numero: 2,
      titulo: 'Rotação & Momento de Inércia',
      descricao: 'Cinemática angular de partículas e corpos rígidos, transmissões mecânicas, momento de inércia de massa e Teorema de Steiner.',
      visivel: true,
      liberado: true,
      modulos: [
        {
          id: 'm5',
          codigo: 'M5',
          titulo: 'Rotação de Partículas (Cinemática Angular)',
          resumo: 'Deslocamento angular Δθ, velocidade ω, aceleração α, período T, frequência f, RPM↔rad/s e acelerações tangencial e centrípeta (Awano Cap. 4.1.1–4.1.6 • Aula #6).',
          arquivo: 'modulos/m5-rotacao-particulas.html',
          status: 'pronto',
          visivel: true,
          liberado: true,
          laboratorioAtivo: true,
          labResumo: 'Centrífuga & Vetores Girantes',
          presetLab: 'mru',
          ods: ['ODS 3', 'ODS 9', 'ODS 12'],
          tbl: 'Eixo: Rotação – parte 1'
        },
        {
          id: 'm6',
          codigo: 'M6',
          titulo: 'Rotação de Corpos Rígidos & Transmissões',
          resumo: 'Equações do MCUV, transmissão por correias/correntes, engrenagens e eixos coaxiais; razão de transmissão (Awano Cap. 4.1.7 • Aula #7).',
          arquivo: 'modulos/m6-rotacao-corpos.html',
          status: 'pronto',
          visivel: true,
          liberado: true,
          laboratorioAtivo: true,
          labResumo: 'Polias, Correias & Engrenagens',
          presetLab: 'mru',
          ods: ['ODS 9', 'ODS 12'],
          tbl: 'Eixo: Rotação – parte 2'
        },
        {
          id: 'm7',
          codigo: 'M7',
          titulo: 'Momento de Inércia de Massa',
          resumo: 'Sistemas de partículas I = Σm·r², corpos rígidos contínuos I = ∫r²dm, tabelas clássicas e raio de giração k (Awano Cap. 5.1.1–5.1.2 • Aula #8).',
          arquivo: 'modulos/m7-momento-inercia.html',
          status: 'pronto',
          visivel: true,
          liberado: true,
          laboratorioAtivo: true,
          labResumo: 'Comparador de Geometrias & Raio k',
          presetLab: 'mruv',
          ods: ['ODS 9', 'ODS 12'],
          tbl: 'Eixo: Momento de Inércia'
        },
        {
          id: 'm8',
          codigo: 'M8',
          titulo: 'Teorema dos Eixos Paralelos (Steiner)',
          resumo: 'Translação do eixo de rotação I = Icm + Md², composição de corpos rígidos e impacto da excentricidade (Awano Cap. 5.1.3 • Aula #9).',
          arquivo: 'modulos/m8-eixos-paralelos.html',
          status: 'pronto',
          visivel: true,
          liberado: true,
          laboratorioAtivo: true,
          labResumo: 'Curva Parabólica de Steiner I(d)',
          presetLab: 'mruv',
          ods: ['ODS 9', 'ODS 11'],
          tbl: 'Eixo: Momento de Inércia (Steiner)'
        }
      ]
    },
    {
      id: 'u3',
      numero: 3,
      titulo: 'Torque, Energia & Momento Angular',
      descricao: 'Segunda Lei de Newton para rotação, trabalho e potência rotacional, conservação do momento angular e impulso angular.',
      visivel: true,
      liberado: true,
      modulos: [
        {
          id: 'm9',
          codigo: 'M9',
          titulo: 'Torque, 2ª Lei & Energia na Rotação',
          resumo: 'Torque τ = r×F, τ = Iα, sistemas polia–bloco, energia cinética rotacional K = ½Iω², trabalho W = τΔθ e potência P = τω (Awano Cap. 5.2–5.6 • Aula #10).',
          arquivo: 'modulos/m9-torque-rotacao.html',
          status: 'pronto',
          visivel: true,
          liberado: true,
          laboratorioAtivo: true,
          labResumo: 'Polia Real & Braço de Torque',
          presetLab: 'mruv',
          ods: ['ODS 9'],
          tbl: 'Eixo: Torque'
        },
        {
          id: 'm10',
          codigo: 'M10',
          titulo: 'Momento Angular e Conservação',
          resumo: 'Definição vetorial L = r×p e escalar L = Iω, relação τ = dL/dt e conservação Lᵢ = Lf em sistemas rotativos (Awano Cap. 6.1–6.2 • Aula #11).',
          arquivo: 'modulos/m10-momento-angular.html',
          status: 'pronto',
          visivel: true,
          liberado: true,
          laboratorioAtivo: true,
          labResumo: 'Volante / Plataforma Iᵢωᵢ = Ifωf',
          presetLab: 'mru',
          ods: ['ODS 9', 'ODS 12'],
          tbl: 'Eixo: Momento Angular'
        },
        {
          id: 'm11',
          codigo: 'M11',
          titulo: 'Teorema do Impulso na Rotação',
          resumo: 'Impulso angular ∫τ(t)dt = ΔL, torque variável no tempo, polia dupla e impacto excêntrico em barra articulada (Awano Cap. 6.3 • Aula #12).',
          arquivo: 'modulos/m11-impulso-rotacao.html',
          status: 'pronto',
          visivel: true,
          liberado: true,
          laboratorioAtivo: true,
          labResumo: 'Impulso Angular & Barra com Pino',
          presetLab: 'mruv',
          ods: ['ODS 7', 'ODS 9', 'ODS 12'],
          tbl: 'Eixo: Teor. do Impulso - Rotação'
        }
      ]
    }
  ];

  var PERFIS = {
    '2027-integrada': {
      nome: 'Dinâmica Aplicada à Engenharia',
      ano: '2027',
      descricao: 'Percurso integral das 12 Aulas do Cronograma Expandido e dos 6 Capítulos do Awano (M0–M11).',
      ordemUnidades: null,
      ocultarLabResumo: false
    },
    'teorica': {
      nome: 'Dinâmica — Trilha Teórica (Awano Caps. 1–6)',
      ano: '2027',
      descricao: 'Foco conceitual, deduções e exercícios graduados em ordem direta dos capítulos.',
      ordemUnidades: null,
      ocultarLabResumo: true
    },
    'experimental': {
      nome: 'Dinâmica — Trilha de Situações-Problema',
      ano: '2027',
      descricao: 'Organização orientada às 12 Situações-Problema e simuladores interativos.',
      ordemUnidades: [
        {
          id: 'exp-u1',
          numero: 1,
          titulo: 'Movimento Linear & Impactos (Aulas #1–#5)',
          descricao: 'Revisão, cálculo cinemático, método gráfico, colisões e impulso linear.',
          visivel: true,
          liberado: true,
          modulos: ['m0', 'm1', 'm2', 'm3', 'm4']
        },
        {
          id: 'exp-u2',
          numero: 2,
          titulo: 'Sistemas Rotativos & Inércia (Aulas #6–#9)',
          descricao: 'Centrífugas, transmissões, geometrias de roletes e eixos deslocados.',
          visivel: true,
          liberado: true,
          modulos: ['m5', 'm6', 'm7', 'm8']
        },
        {
          id: 'exp-u3',
          numero: 3,
          titulo: 'Acionamento, Controle & Frenagem (Aulas #10–#12)',
          descricao: 'Torque em barras e polias, volantes de inércia e frenagem sob torque variável.',
          visivel: true,
          liberado: true,
          modulos: ['m9', 'm10', 'm11']
        }
      ],
      ocultarLabResumo: false
    },
    'completo': {
      nome: 'Dinâmica Aplicada — Acervo Completo',
      ano: '2027',
      descricao: 'Todos os 12 módulos, 12 laboratórios interativos, SPs e bancos de questões.',
      ordemUnidades: null,
      ocultarLabResumo: false
    }
  };

  var REVISAO_POR_MODULO = {
    m0: {
      sintese: [
        '<strong>MRU ($a = 0$):</strong> $s(t) = s_0 + vt$, $\\Delta s = v\\Delta t$ ($v$ em $\\text{m/s}$, $s$ em $\\text{m}$, $t$ em $\\text{s}$).',
        '<strong>MRUV ($a = \\text{cte}$):</strong> $v = v_0 + at$; $\\;s = s_0 + v_0 t + \\frac{1}{2}at^2$; $\\;v^2 = v_0^2 + 2a\\Delta s$; $\\;\\Delta s = \\frac{v_0+v}{2}t$.',
        '<strong>Frenagem com reação:</strong> $d_{\\text{parada}} = v_0 t_r + \\frac{v_0^2}{2|a|}$ (parcela de frenagem quadruplica quando $v_0$ dobra).',
        '<strong>2ª Lei de Newton:</strong> $\\sum \\vec{F} = m\\vec{a}$ ($1\\,\\text{N} = 1\\,\\text{kg}\\cdot\\text{m/s}^2$), $P = mg$ ($g \\approx 9{,}81\\,\\text{m/s}^2$). Sempre desenhe o <strong>DCL</strong> antes de projetar.'
      ],
      resgate: [
        '<strong>Conversão rápida:</strong> $\\text{km/h} \\xrightarrow{\\div 3{,}6} \\text{m/s}$ e $\\text{m/s} \\xrightarrow{\\times 3{,}6} \\text{km/h}$.',
        '<strong>Deslocamento vs. distância:</strong> $\\Delta s = s_f - s_i$ carrega sinal; distância percorrida é sempre $\\ge 0$.',
        '<strong>Plano inclinado:</strong> $P_x = mg\\sin\\theta$ (paralelo) e $P_y = mg\\cos\\theta$ (normal). Convenção fixa: eixo $+x$ no sentido do movimento.'
      ]
    },
    m1: {
      sintese: [
        '<strong>Derivação:</strong> $v(t) = \\frac{ds}{dt}$ e $a(t) = \\frac{dv}{dt} = \\frac{d^2s}{dt^2}$ ($[s]=\\text{m}$, $[v]=\\text{m/s}$, $[a]=\\text{m/s}^2$).',
        '<strong>Integração no tempo:</strong> $v(t) = v_0 + \\int_{t_0}^{t} a(t\')\\,dt\'$ e $s(t) = s_0 + \\int_{t_0}^{t} v(t\')\\,dt\'$.',
        '<strong>Regra da cadeia (sem tempo explícito):</strong> $a\\,ds = v\\,dv \\implies \\int_{s_0}^{s} a(s\')\\,ds\' = \\frac{1}{2}(v^2 - v_0^2)$.',
        '<strong>Distância total em $[t_1,t_2]$:</strong> $d = \\int_{t_1}^{t_2} |v(t)|\\,dt$ (particione nos instantes em que $v(t)=0$).'
      ],
      resgate: [
        '<strong>Regra da potência:</strong> $\\frac{d}{dt}(ct^n) = cnt^{n-1}$ e $\\int ct^n\\,dt = \\frac{ct^{n+1}}{n+1} + C$ ($n\\neq -1$).',
        '<strong>Extremos:</strong> $s_{\\max/\\min}$ ocorre onde $v(t)=0$ ($a<0$ máximo, $a>0$ mínimo); $v_{\\max/\\min}$ onde $a(t)=0$.',
        '<strong>Erro clássico:</strong> confundir deslocamento $\\Delta s = s(t_2)-s(t_1)$ com distância total quando há inversão de sentido.'
      ]
    },
    m2: {
      sintese: [
        '<strong>Inclinação da tangente (derivada gráfica):</strong> $s\\text{–}t \\xrightarrow{\\text{tg}} v(t)$ e $v\\text{–}t \\xrightarrow{\\text{tg}} a(t)$.',
        '<strong>Área sob a curva (integral gráfica):</strong> $a\\text{–}t \\xrightarrow{\\text{área}} \\Delta v$ e $v\\text{–}t \\xrightarrow{\\text{área}} \\Delta s$.',
        '<strong>Sinal das áreas:</strong> regiões acima do eixo somam ($+$); abaixo do eixo subtraem ($-$) no deslocamento e em $\\Delta v$.',
        '<strong>Grau das curvas:</strong> se $a(t)$ é constante (grau 0), $v(t)$ é reta (grau 1) e $s(t)$ é parábola (grau 2).'
      ],
      resgate: [
        '<strong>Áreas geométricas:</strong> retângulo $b\\cdot h$; triângulo $\\frac{b\\cdot h}{2}$; trapézio $\\frac{(B+b)\\cdot h}{2}$.',
        '<strong>Continuidade:</strong> em movimentos por partes (piecewise), o valor final de um trecho é a condição inicial do trecho seguinte.',
        '<strong>Concavidade em $s\\text{–}t$:</strong> voltada para cima $\\implies a>0$; para baixo $\\implies a<0$; ponto de inflexão $\\implies a=0$.'
      ]
    },
    m3: {
      sintese: [
        '<strong>Momento linear:</strong> $\\vec{p} = m\\vec{v}$ ($\\text{kg}\\cdot\\text{m/s}$). Para um sistema: $\\vec{P} = \\sum m_i\\vec{v}_i$.',
        '<strong>Conservação ($\\sum \\vec{F}_{\\text{ext}} = 0$):</strong> $m_A v_{A1} + m_B v_{B1} = m_A v_{A2} + m_B v_{B2}$.',
        '<strong>Restituição (impacto 1D):</strong> $e = \\frac{v_{B2}-v_{A2}}{v_{A1}-v_{B1}}$ ($e=1$ elástica; $0<e<1$ inelástica; $e=0$ perf. inelástica).',
        '<strong>Perfeitamente inelástica ($e=0$):</strong> $v_f = \\frac{m_A v_{A1} + m_B v_{B1}}{m_A + m_B}$; perda $\\Delta K = K_f - K_i < 0$.'
      ],
      resgate: [
        '<strong>Convenção de sinais:</strong> fixe direita ($+$) e esquerda ($-$) para <em>todas</em> as velocidades antes e depois da colisão.',
        '<strong>Energia cinética:</strong> $K = \\frac{1}{2}mv^2$ ($\\text{J}$) só se conserva em colisões elásticas ($e=1$).',
        '<strong>Caso clássico ($e=1$, $m_A=m_B$):</strong> os corpos trocam suas velocidades ($v_{A2}=v_{B1}$, $v_{B2}=v_{A1}$).'
      ]
    },
    m4: {
      sintese: [
        '<strong>Impulso linear:</strong> $\\vec{J} = \\int_{t_1}^{t_2} \\vec{F}(t)\\,dt = \\vec{F}_{\\text{méd}}\\,\\Delta t$ ($\\text{N}\\cdot\\text{s} = \\text{kg}\\cdot\\text{m/s}$).',
        '<strong>Teorema do Impulso:</strong> $\\vec{J} = \\Delta \\vec{p} = m\\vec{v}_f - m\\vec{v}_i$ (área líquida sob o gráfico $F\\text{–}t$).',
        '<strong>Força média de impacto:</strong> $F_{\\text{méd}} = \\frac{\\Delta p}{\\Delta t}$ (mesmo $\\Delta p$, maior $\\Delta t \\implies$ menor pico de força).',
        '<strong>Pulso triangular:</strong> se $F_{\\max}$ ocorre por duração $\\Delta t$, $J = \\frac{1}{2}F_{\\max}\\Delta t = F_{\\text{méd}}\\Delta t \\implies F_{\\max} = 2F_{\\text{méd}}$.'
      ],
      resgate: [
        '<strong>Rebote:</strong> impacto a $+v$ com retorno a $-v$ gera $\\Delta p = m(-v)-m(+v) = -2mv$ (dobra o impulso!).',
        '<strong>Unidades:</strong> $\\text{ms} \\xrightarrow{\\div 1000} \\text{s}$ antes de calcular $F_{\\text{méd}} = J/\\Delta t$.',
        '<strong>Força líquida:</strong> em quedas verticais, lembre que $J_{\\text{solo}} - P\\Delta t = \\Delta p$ (desprezar peso só se $F_{\\text{imp}} \\gg P$).'
      ]
    },
    m5: {
      sintese: [
        '<strong>Cinemática angular:</strong> $\\omega = \\frac{d\\theta}{dt}$ ($\\text{rad/s}$), $\\alpha = \\frac{d\\omega}{dt}$ ($\\text{rad/s}^2$), $T = \\frac{1}{f} = \\frac{2\\pi}{\\omega}$.',
        '<strong>Relação linear–angular:</strong> $s = \\theta r$, $\\;v = \\omega r$, $\\;a_t = \\alpha r$, $\\;a_c = \\omega^2 r = \\frac{v^2}{r}$.',
        '<strong>Aceleração resultante:</strong> $\\vec{a} = \\vec{a}_t + \\vec{a}_c$, com módulo $a = \\sqrt{a_t^2 + a_c^2}$ ($\\vec{a}_t \\perp \\vec{a}_c$).',
        '<strong>No MCU ($\\alpha = 0$):</strong> $a_t = 0$, $\\omega = \\text{cte}$, mas $a_c = \\omega^2 r \\neq 0$ (direção de $\\vec{v}$ varia).'
      ],
      resgate: [
        '<strong>Conversão obrigatória:</strong> $\\omega = 2\\pi f = \\frac{2\\pi N}{60}\\,\\text{rad/s}$ ($N$ em rpm) e $1\\,\\text{volta} = 2\\pi\\,\\text{rad} = 360^\\circ$.',
        '<strong>Erro comum:</strong> usar graus ou rpm diretamente em $v = \\omega r$ ou $a_c = \\omega^2 r$ — converta sempre para $\\text{rad/s}$ e $\\text{m}$!',
        '<strong>Direção:</strong> $\\vec{a}_c$ aponta sempre para o centro da trajetória; $\\vec{a}_t$ acompanha $\\vec{v}$ (acelera) ou se opõe (freia).'
      ]
    },
    m6: {
      sintese: [
        '<strong>MCUV ($\\alpha = \\text{cte}$):</strong> $\\omega = \\omega_0 + \\alpha t$; $\\;\\theta = \\theta_0 + \\omega_0 t + \\frac{1}{2}\\alpha t^2$; $\\;\\omega^2 = \\omega_0^2 + 2\\alpha\\Delta\\theta$.',
        '<strong>Número de voltas:</strong> $n = \\frac{\\Delta\\theta}{2\\pi}$ (com $\\Delta\\theta$ em $\\text{rad}$).',
        '<strong>Correia / Engrenagem ($v_1 = v_2$):</strong> $\\omega_1 r_1 = \\omega_2 r_2$ e $\\alpha_1 r_1 = \\alpha_2 r_2$; razão $i = \\frac{\\omega_1}{\\omega_2} = \\frac{r_2}{r_1} = \\frac{Z_2}{Z_1}$.',
        '<strong>Eixo coaxial (mesmo eixo):</strong> $\\omega_1 = \\omega_2$ e $\\alpha_1 = \\alpha_2$ (mas $v_i = \\omega r_i$ varia com o raio).'
      ],
      resgate: [
        '<strong>Sentido de giro:</strong> correia aberta e eixo comum mantêm o sentido; engrenagens externas e correia cruzada <em>invertem</em> o sentido.',
        '<strong>Trem composto (multi-estágio):</strong> $i_{\\text{total}} = i_1 \\cdot i_2 \\cdots i_k$ (multiplique as razões dos pares engrenados).',
        '<strong>Engrenagem ociosa (intermediária):</strong> altera o sentido de giro final, mas não altera a razão de velocidades entre entrada e saída.'
      ]
    },
    m7: {
      sintese: [
        '<strong>Definição:</strong> partículas $I = \\sum m_i r_i^2$; contínuo $I = \\int r^2\\,dm$ ($\\text{kg}\\cdot\\text{m}^2$). Raio de giração: $k = \\sqrt{I/m}$.',
        '<table style="width:100%;border-collapse:collapse;font-size:0.78rem;margin-top:0.35rem;">' +
          '<thead><tr style="border-bottom:1.5px solid var(--border-strong);text-align:left;"><th style="padding:2px 4px;">Corpo (eixo pelo CM)</th><th style="padding:2px 4px;">$I_{\\text{cm}}$</th><th style="padding:2px 4px;">$k$</th></tr></thead>' +
          '<tbody>' +
          '<tr style="border-bottom:1px solid var(--border-color);"><td style="padding:2px 4px;">Anel / casca cilíndrica fina</td><td style="padding:2px 4px;">$mR^2$</td><td style="padding:2px 4px;">$R$</td></tr>' +
          '<tr style="border-bottom:1px solid var(--border-color);"><td style="padding:2px 4px;">Disco / cilindro maciço</td><td style="padding:2px 4px;">$\\frac{1}{2}mR^2$</td><td style="padding:2px 4px;">$0{,}707R$</td></tr>' +
          '<tr style="border-bottom:1px solid var(--border-color);"><td style="padding:2px 4px;">Cilindro oco ($R_{\\text{int}}, R_{\\text{ext}}$)</td><td style="padding:2px 4px;">$\\frac{1}{2}m(R_{\\text{int}}^2 + R_{\\text{ext}}^2)$</td><td style="padding:2px 4px;">$\\sqrt{\\frac{R_1^2+R_2^2}{2}}$</td></tr>' +
          '<tr style="border-bottom:1px solid var(--border-color);"><td style="padding:2px 4px;">Esfera maciça / casca esférica</td><td style="padding:2px 4px;">$\\frac{2}{5}mR^2$ / $\\frac{2}{3}mR^2$</td><td style="padding:2px 4px;">$0{,}632R$ / $0{,}816R$</td></tr>' +
          '<tr><td style="padding:2px 4px;">Barra delgada (CM / ponta)</td><td style="padding:2px 4px;">$\\frac{1}{12}mL^2$ / $\\frac{1}{3}mL^2$</td><td style="padding:2px 4px;">$0{,}289L$ / $0{,}577L$</td></tr>' +
          '</tbody></table>'
      ],
      resgate: [
        '<strong>Atenção ao eixo:</strong> $I$ depende sempre da posição e orientação do eixo de rotação (não é propriedade fixa do corpo).',
        '<strong>Ranking de inércia (mesmos $m, R$):</strong> esfera maciça ($0{,}4$) &lt; disco ($0{,}5$) &lt; casca esférica ($0{,}67$) &lt; anel ($1{,}0$).'
      ]
    },
    m8: {
      sintese: [
        '<strong>Teorema de Steiner:</strong> $I_O = I_{\\text{cm}} + Md^2$, onde $d$ é a distância perpendicular entre o eixo paralelo em $O$ e o eixo pelo CM.',
        '<strong>Corpos compostos:</strong> $I_{\\text{total}} = \\sum_i I_{i,O}$ (todo termo já transladado para o <em>mesmo</em> eixo $O$).',
        '<strong>Peças com furo/recorte:</strong> calcule $I_{\\text{cheio}} - I_{\\text{furo}}$ (ambos referidos ao eixo $O$!).',
        '<strong>Forma parabólica:</strong> o gráfico $I(d)$ é parábola com vértice em $(0, I_{\\text{cm}})$; linearizando $I \\times d^2$, inclinação $= M$ e intercepto $= I_{\\text{cm}}$.'
      ],
      resgate: [
        '<strong>Regra de ouro:</strong> Steiner <em>exige</em> que um dos eixos passe exatamente pelo CM! Para ir de $A \\to B$, passe pelo CM: $I_B = I_A - Md_A^2 + Md_B^2$.',
        '<strong>Mínimo absoluto:</strong> $I_{\\text{cm}}$ é sempre o menor momento de inércia entre todos os eixos paralelos.'
      ]
    },
    m9: {
      sintese: [
        '<strong>Torque:</strong> $\\tau = rF\\sin\\theta = F\\,d_\\perp$ ($\\text{N}\\cdot\\text{m}$; anti-horário $+$, horário $-$).',
        '<strong>2ª Lei na rotação:</strong> $\\sum \\tau_O = I_O \\alpha$ ($I$ em $\\text{kg}\\cdot\\text{m}^2$, $\\alpha$ em $\\text{rad/s}^2$).',
        '<strong>Trabalho e energia:</strong> $K_{\\text{rot}} = \\frac{1}{2}I\\omega^2$ ($\\text{J}$); $W = \\int \\tau\\,d\\theta$ ($= \\tau\\Delta\\theta$ se $\\tau$ cte).',
        '<strong>Potência mecânica:</strong> $P = \\tau\\omega$ ($\\text{W}$); em rolamento puro sem deslizar: $v_{\\text{cm}} = \\omega R$ e $K = \\frac{1}{2}mv_{\\text{cm}}^2 + \\frac{1}{2}I_{\\text{cm}}\\omega^2$.'
      ],
      resgate: [
        '<strong>Polia real (com massa):</strong> trações nos dois ramos são <em>diferentes</em> ($T_1 \\neq T_2$), pois $(T_1 - T_2)R = I\\alpha$.',
        '<strong>Potência em RPM:</strong> converta $\\omega = \\frac{2\\pi N}{60}\\,\\text{rad/s}$ antes de usar $P = \\tau\\omega$; $1\\,\\text{cv} \\approx 735{,}5\\,\\text{W}$, $1\\,\\text{hp} \\approx 745{,}7\\,\\text{W}$.'
      ]
    },
    m10: {
      sintese: [
        '<strong>Momento angular:</strong> partícula $\\vec{L} = \\vec{r}\\times\\vec{p}$ ($L = mvr\\sin\\theta = mv\\,d_\\perp$); corpo rígido $L = I\\omega$ ($\\text{kg}\\cdot\\text{m}^2/\\text{s}$).',
        '<strong>Teorema dinâmico:</strong> $\\sum \\tau_{\\text{ext}} = \\frac{dL}{dt}$.',
        '<strong>Conservação ($\\sum \\tau_{\\text{ext}} = 0$):</strong> $I_i\\omega_i = I_f\\omega_f$ (ou $\\sum I_k\\omega_k = \\text{cte}$).',
        '<strong>Acoplamento coaxial:</strong> $\\omega_f = \\frac{I_1\\omega_1 + I_2\\omega_2}{I_1 + I_2}$ (analogo à colisão perfeitamente inelástica!).'
      ],
      resgate: [
        '<strong>$L$ vs. $K_{\\text{rot}}$:</strong> $K_{\\text{rot}} = \\frac{L^2}{2I}$. Se $L$ se conserva e $I$ cai pela metade, $\\omega$ e $K_{\\text{rot}}$ <em>dobram</em> (trabalho muscular/interno!).',
        '<strong>Partícula em linha reta:</strong> mesmo com trajetória retilínea, tem $L = mv\\,d_\\perp \\neq 0$ em relação a qualquer ponto fora da reta.'
      ]
    },
    m11: {
      sintese: [
        '<strong>Impulso angular:</strong> $\\mathcal{J}_\\theta = \\int_{t_1}^{t_2} \\tau(t)\\,dt = \\tau_{\\text{méd}}\\,\\Delta t$ ($\\text{N}\\cdot\\text{m}\\cdot\\text{s} = \\text{kg}\\cdot\\text{m}^2/\\text{s}$).',
        '<strong>Teorema do Impulso Angular:</strong> $\\mathcal{J}_\\theta = \\Delta L = I\\omega_f - I\\omega_i$ (área líquida sob o gráfico $\\tau\\text{–}t$).',
        '<strong>Com $I$ constante e $\\tau$ variável:</strong> $\\omega(t) = \\omega_0 + \\frac{1}{I}\\int_{t_0}^{t} \\tau(t\')\\,dt\'$.',
        '<strong>Impacto excêntrico (barra com pino):</strong> conserva-se $L$ em torno do pino $O$ ($m v_1 d = I_O\\omega_2 + m v_2 d$), usando $e = \\frac{\\omega_2 d - v_2}{v_1}$.'
      ],
      resgate: [
        '<strong>Por que $p$ não se conserva no pino?</strong> Porque o pino exerce força impulsiva externa — mas seu braço em relação a $O$ é zero ($\\tau_O = 0$), preservando $L_O$!',
        '<strong>Sinal do torque frenante:</strong> se $\\omega_0 > 0$ e o freio atua contra o giro, $\\tau < 0$ e $\\mathcal{J}_\\theta < 0$, reduzindo $L$.'
      ]
    }
  };

  function clonarModulo(m, opcoes) {
    var copy = {};
    for (var k in m) {
      if (Object.prototype.hasOwnProperty.call(m, k)) {
        copy[k] = Array.isArray(m[k]) ? m[k].slice() : m[k];
      }
    }
    if (opcoes && opcoes.ocultarLabResumo) {
      copy.labResumo = '';
    }
    return copy;
  }

  var CHAVE_PERFIL = 'cdin_perfil_ativo_v1';

  function resolverPerfilAtivo() {
    try {
      var params = new URLSearchParams(window.location.search || '');
      var viaUrl = params.get('perfil');
      if (viaUrl && PERFIS[viaUrl]) return viaUrl;
    } catch (_) { /* ambiente sem URLSearchParams */ }
    try {
      var salvo = window.localStorage.getItem(CHAVE_PERFIL);
      if (salvo && PERFIS[salvo]) return salvo;
    } catch (_) { /* ambiente sem localStorage */ }
    return PERFIS[PERFIL_PADRAO] ? PERFIL_PADRAO : '2027-integrada';
  }

  function montarUnidades(perfilKey) {
    var perfil = PERFIS[perfilKey] || PERFIS['2027-integrada'];
    if (!perfil.ordemUnidades) {
      return UNIDADES_BASE.map(function (u) {
        return {
          id: u.id,
          numero: u.numero,
          titulo: u.titulo,
          descricao: u.descricao,
          visivel: u.visivel,
          liberado: u.liberado,
          modulos: u.modulos.map(function (m) { return clonarModulo(m, perfil); })
        };
      });
    }

    var mapaModulos = {};
    UNIDADES_BASE.forEach(function (u) {
      u.modulos.forEach(function (m) { mapaModulos[m.id] = m; });
    });

    return perfil.ordemUnidades.map(function (u) {
      return {
        id: u.id,
        numero: u.numero,
        titulo: u.titulo,
        descricao: u.descricao,
        visivel: u.visivel,
        liberado: u.liberado,
        modulos: u.modulos
          .map(function (id) { return mapaModulos[id]; })
          .filter(Boolean)
          .map(function (m) { return clonarModulo(m, perfil); })
      };
    });
  }

  var perfilAtivo = resolverPerfilAtivo();
  var infoPerfil = PERFIS[perfilAtivo];

  window.CFIS_ESTRUTURA = {
    disciplina: infoPerfil.nome,
    ano: infoPerfil.ano,
    perfilAtivo: perfilAtivo,
    exibirOdsNaInterface: false,
    perfis: PERFIS,
    revisaoPorModulo: REVISAO_POR_MODULO,
    unidadesBase: UNIDADES_BASE,
    unidades: montarUnidades(perfilAtivo)
  };
  window.CDIN_ESTRUTURA = window.CFIS_ESTRUTURA;
})();
