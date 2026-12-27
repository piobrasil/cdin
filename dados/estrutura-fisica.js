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
          tbl: 'Lista: Revisão Cinemática'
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
          tbl: 'Lista: Cinemática de Partículas'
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
          tbl: 'Lista: Método Gráfico'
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
          tbl: 'Lista: Colisões'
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
          tbl: 'Lista: Momento Linear'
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
          tbl: 'Lista: Rotação – parte 1'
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
          tbl: 'Lista: Rotação – parte 2'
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
          tbl: 'Lista: Momento de Inércia'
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
          tbl: 'Lista: Momento de Inércia (Steiner)'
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
          tbl: 'Lista: Torque'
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
          tbl: 'Lista: Momento Angular'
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
          tbl: 'Lista: Teor. do Impulso - Rotação'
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
        'MRU: $s(t) = s_0 + vt$. MRUV: $v = v_0 + at$, $s = s_0 + v_0 t + \\frac{1}{2}at^2$, $v^2 = v_0^2 + 2a\\Delta s$.',
        '2ª Lei de Newton: $\\vec{F}_R = m\\vec{a}$. Sempre desenhe o <strong>DCL</strong> antes de equacionar!'
      ],
      resgate: [
        '<strong>Conversão rápida:</strong> $\\text{km/h} \\xrightarrow{\\div 3{,}6} \\text{m/s}$ e $\\text{m/s} \\xrightarrow{\\times 3{,}6} \\text{km/h}$.',
        '<strong>Deslocamento vs. distância:</strong> $\\Delta s = s_f - s_i$ pode ser negativo; distância percorrida é sempre $\\ge 0$.'
      ]
    },
    m1: {
      sintese: [
        'Derivação: $v(t) = \\frac{ds}{dt}$ e $a(t) = \\frac{dv}{dt} = \\frac{d^2s}{dt^2}$. Integração: $\\Delta v = \\int a\\,dt$ e $\\Delta s = \\int v\\,dt$.',
        'Regra da cadeia: $a\\,ds = v\\,dv \\implies \\int_{s_0}^s a\\,ds = \\frac{1}{2}(v^2 - v_0^2)$.'
      ],
      resgate: [
        '<strong>Regra da potência:</strong> $\\frac{d}{dt}(ct^n) = cnt^{n-1}$ e $\\int ct^n\\,dt = \\frac{ct^{n+1}}{n+1} + C$ ($n\\neq -1$).',
        '<strong>Inversão de sentido:</strong> verifique sempre as raízes de $v(t)=0$ dentro do intervalo antes de calcular a distância total!'
      ]
    },
    m2: {
      sintese: [
        '<strong>Inclinação</strong> da tangente: $s\\text{–}t \\to v(t)$ e $v\\text{–}t \\to a(t)$.',
        '<strong>Área</strong> sob a curva: $a\\text{–}t \\to \\Delta v$ e $v\\text{–}t \\to \\Delta s$ (áreas abaixo do eixo são negativas!).'
      ],
      resgate: [
        '<strong>Áreas básicas:</strong> retângulo $b\\cdot h$, triângulo $\\frac{b\\cdot h}{2}$ e trapézio $\\frac{(B+b)\\cdot h}{2}$.',
        '<strong>Continuidade:</strong> em trechos consecutivos (piecewise), a posição e a velocidade final de um trecho viram a condição inicial do próximo.'
      ]
    },
    m3: {
      sintese: [
        'Momento linear: $\\vec{p} = m\\vec{v}$ ($\\text{kg}\\cdot\\text{m/s}$). Sem forças externas: $\\sum m_i \\vec{v}_{i,\\text{antes}} = \\sum m_i \\vec{v}_{i,\\text{depois}}$.',
        'Coeficiente de restituição: $e = \\frac{v_{B2} - v_{A2}}{v_{A1} - v_{B1}}$ ($e=1$ elástica; $0<e<1$ inelástica; $e=0$ perf. inelástica).'
      ],
      resgate: [
        '<strong>Cuidado com sinais!</strong> Adote um sentido positivo fixo (ex.: direita $+$, esquerda $-$) para todas as velocidades na colisão 1D.',
        '<strong>Energia cinética:</strong> $K = \\frac{1}{2}mv^2$ só se conserva em colisões elásticas ($e=1$).'
      ]
    },
    m4: {
      sintese: [
        'Impulso linear: $\\vec{J} = \\int_{t_1}^{t_2} \\vec{F}(t)\\,dt = \\vec{F}_m \\Delta t$ ($\\text{N}\\cdot\\text{s} = \\text{kg}\\cdot\\text{m/s}$).',
        'Teorema do Impulso: $\\vec{J} = \\Delta\\vec{p} = m\\vec{v}_f - m\\vec{v}_i$ (área sob o gráfico $F\\text{–}t$).'
      ],
      resgate: [
        '<strong>Rebote:</strong> se uma bola bate a $+v$ e volta a $-v$, $\\Delta p = m(-v) - m(+v) = -2mv$ (dobra o módulo!).',
        '<strong>Projeto de segurança:</strong> para um mesmo $\\Delta p$, aumentar $\\Delta t$ (airbag, para-choque) reduz drasticamente $F_m$.'
      ]
    },
    m5: {
      sintese: [
        'Angular: $\\omega = \\frac{d\\theta}{dt}$, $\\alpha = \\frac{d\\omega}{dt}$, $T = \\frac{1}{f} = \\frac{2\\pi}{\\omega}$.',
        'Linear–angular: $s = \\theta r$, $v = \\omega r$, $a_t = \\alpha r$, $a_c = \\omega^2 r = \\frac{v^2}{r}$ e $a = \\sqrt{a_t^2 + a_c^2}$.'
      ],
      resgate: [
        '<strong>Unidades obrigatórias:</strong> $\\text{rpm} \\xrightarrow{\\div 60} \\text{Hz}$ e $\\omega = 2\\pi f = \\frac{2\\pi N}{60}\\,\\text{rad/s}$.',
        '<strong>Graus → radianos:</strong> $1\\,\\text{volta} = 360^\\circ = 2\\pi\\,\\text{rad}$. Nunca misture graus com $v = \\omega r$!'
      ]
    },
    m6: {
      sintese: [
        'MCUV ($\\alpha$ cte): $\\omega = \\omega_0 + \\alpha t$, $\\theta = \\theta_0 + \\omega_0 t + \\frac{1}{2}\\alpha t^2$, $\\omega^2 = \\omega_0^2 + 2\\alpha\\Delta\\theta$.',
        'Transmissões: <strong>correia/engrenagem</strong> $\\to v_1=v_2$ ($\\omega_1 r_1 = \\omega_2 r_2$); <strong>eixo comum</strong> $\\to \\omega_1 = \\omega_2$.'
      ],
      resgate: [
        '<strong>Sentido de giro:</strong> correia aberta e eixo comum mantêm o sentido; engrenagens externas e correia cruzada invertem o sentido!',
        '<strong>Engrenagens:</strong> $\\frac{\\omega_1}{\\omega_2} = \\frac{r_2}{r_1} = \\frac{N_2}{N_1}$ (número de dentes $N$).'
      ]
    },
    m7: {
      sintese: [
        'Partículas: $I = \\sum m_i r_i^2$. Contínuo: $I = \\int r^2\\,dm$ ($\\text{kg}\\cdot\\text{m}^2$). Raio de giração: $I = m k^2 \\implies k = \\sqrt{I/m}$.',
        'Clássicos (pelo CM): anel $mR^2$; disco/cilindro $\\frac{1}{2}mR^2$; esfera maciça $\\frac{2}{5}mR^2$; barra $\\frac{1}{12}mL^2$ (ponta $\\frac{1}{3}mL^2$).'
      ],
      resgate: [
        '<strong>Atenção ao eixo:</strong> o mesmo corpo possui valores diferentes de $I$ dependendo do eixo escolhido.',
        '<strong>Significado físico:</strong> quanto mais massa afastada do eixo, maior $I$ e maior a inércia à rotação.'
      ]
    },
    m8: {
      sintese: [
        'Teorema dos Eixos Paralelos (Steiner): $I = I_{\\text{cm}} + Md^2$ ($d$ = distância perpendicular entre os dois eixos paralelos).',
        'Corpos compostos: $I_{\\text{total}} = \\sum I_i$ (e furos/vazios entram subtraindo!).'
      ],
      resgate: [
        '<strong>Regra de ouro:</strong> o teorema só é válido se um dos eixos passar <em>exatamente</em> pelo centro de massa (CM)!',
        '<strong>Mínimo absoluto:</strong> $I_{\\text{cm}}$ é sempre o menor momento de inércia entre todos os eixos paralelos.'
      ]
    },
    m9: {
      sintese: [
        'Torque: $\\tau = rF\\sin\\theta = F\\,d_\\perp$ ($\\text{N}\\cdot\\text{m}$). 2ª Lei para rotação: $\\sum \\tau = I\\alpha$.',
        'Energia e potência: $K_{\\text{rot}} = \\frac{1}{2}I\\omega^2$, $W = \\int \\tau\\,d\\theta$ ($= \\tau\\Delta\\theta$ se cte), $P = \\tau\\omega$ ($\\text{W}$).'
      ],
      resgate: [
        '<strong>Polias reais:</strong> quando a polia tem massa, as trações dos dois lados são <em>diferentes</em> ($T_1 \\neq T_2$), pois $(T_1 - T_2)R = I\\alpha$.',
        '<strong>Potência em RPM:</strong> converta sempre $\\omega$ para $\\text{rad/s}$ antes de usar $P = \\tau\\omega$.'
      ]
    },
    m10: {
      sintese: [
        'Momento angular: partícula $\\vec{L} = \\vec{r}\\times\\vec{p}$ ($L = mvr\\sin\\theta$); corpo rígido $L = I\\omega$ ($\\text{kg}\\cdot\\text{m}^2/\\text{s}$).',
        'Relação dinâmica: $\\sum \\tau_{\\text{ext}} = \\frac{dL}{dt}$. Se $\\sum \\tau_{\\text{ext}} = 0$: $I_i\\omega_i = I_f\\omega_f$.'
      ],
      resgate: [
        '<strong>Conservação de $L$ vs. $K$:</strong> se $I$ diminui ($I_f < I_i$), $\\omega$ aumenta na mesma proporção, mas $K_{\\text{rot}} = \\frac{L^2}{2I}$ <em>aumenta</em> (trabalho interno!).',
        '<strong>Partícula em linha reta:</strong> mesmo andando reto, uma partícula tem momento angular $L = mv\\,d_\\perp$ em relação a um pivô fora da linha.'
      ]
    },
    m11: {
      sintese: [
        'Impulso angular: $\\mathcal{J}_\\theta = \\int_{t_1}^{t_2} \\tau(t)\\,dt = \\Delta L = I\\omega_f - I\\omega_i$ ($\\text{N}\\cdot\\text{m}\\cdot\\text{s}$).',
        'Impactos excêntricos em barra com pino: conserva-se $L$ em torno do pino (e não $p$, pois o pino gera reação impulsiva!).'
      ],
      resgate: [
        '<strong>Integração do torque:</strong> para $\\tau(t) = at^2 + b$, integre termo a termo entre $t_1$ e $t_2$ para achar $\\Delta L$.',
        '<strong>Coeficiente de restituição angular:</strong> use as velocidades lineares no ponto de impacto ($v_{\\text{barra}} = \\omega\\,d$).'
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
