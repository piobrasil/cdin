# CDIN — Central de Dinâmica

Portal digital interativo para a disciplina de **Dinâmica Aplicada à Engenharia** *(Núcleo Comum das Engenharias — FHO — 2027)*, idealizado e criado pelo **Prof. Dr. Pedro Ivo Brasil** (co-docência: **Prof. Bruno Zaniboni Saggioro**).

Derivado da arquitetura consolidada da **CFIS / CFIS2** (100% HTML5, CSS3 e JS ES6+ puro, KaTeX local offline, PWA, pronto para GitHub Pages), com identidade visual própria em **Cobre Engenharia (`#9A3412` / dark `#FB923C`)**, logotipo vetorial de rotação + momento linear e namespace isolado de armazenamento (`cdin_`).

## 1. Base Curricular Integral (`inicio-cdin/`)
- `___CRON-EXP-DINAMICA.pdf` — **12 Aulas × 200 min** (integralmente mapeadas em `M0`–`M11` e `dados/bancada-atividades.js`)
- `__Awano-Dinâmica Apl à Eng.pdf` — **Capítulos 1 a 6** (AWANO, C. M., FHO/CEMAD, 2019)
- `LISTAS.pdf` — **11 Listas de Exercícios + Situações-Problema (SP1/SP2)** incorporadas em `dados/m0-questoes.js` … `dados/m11-questoes.js`
- `_Notas-de-Aula-Dinamica.pdf` — Critérios bimestrais (`Ma = 1,0 | Mb = 2,0 | Prova = 7,0`), bibliografia oficial e encadeamento didático.

## 2. Unidades e Módulos (`M0`–`M11`)
- **Unidade 1 — Cinemática, Momento Linear & Impulso**
  - `M0` — Introdução e Revisão: MRU, MRUV & Leis de Newton *(Lab: Frenagem & Tempo de Reação)*
  - `M1` — Cinemática de Partículas (Cálculo) *(Lab: s(t) ↔ v(t) ↔ a(t) Polinomial)*
  - `M2` — Cinemática de Partículas: Método Gráfico *(Lab: Gráficos por Partes — Área & Inclinação)*
  - `M3` — Momento Linear, Conservação & Colisões *(Lab: Colisões 1D & Restituição e)*
  - `M4` — Teorema do Impulso Linear *(Lab: Pulso F(t) & Força de Impacto)*
- **Unidade 2 — Rotação & Momento de Inércia**
  - `M5` — Rotação de Partículas (Cinemática Angular) *(Lab: Centrífuga & Vetores Girantes)*
  - `M6` — Rotação de Corpos Rígidos & Transmissões *(Lab: Correias, Engrenagens & Eixo Coaxial)*
  - `M7` — Momento de Inércia de Massa *(Lab: Comparador de Geometrias & Raio k)*
  - `M8` — Teorema dos Eixos Paralelos (Steiner) *(Lab: Curva Parabólica I(d))*
- **Unidade 3 — Torque, Energia & Momento Angular**
  - `M9` — Torque, 2ª Lei & Energia na Rotação *(Lab: Polia Real & Braço de Alavanca)*
  - `M10` — Momento Angular e Conservação *(Lab: Volante / Plataforma Iᵢωᵢ = I_fω_f)*
  - `M11` — Teorema do Impulso na Rotação *(Lab: Impulso Angular ∫τ(t)dt = ΔL)*

## 3. Recursos da Plataforma
- **37 bancadas interativas `<canvas>` HiDPI** (`M0`–`M11` com 3 cada e `M6` com 4, incluindo *Caixas de Redução*) via [cdin-lab-engine.js](assets/js/cdin-lab-engine.js) + `m0-labs.js`–`m11-labs.js`, com suporte a **Modo Escuro** (`CFIS.temaCanvas()`), vetores padronizados, **faixa de equação KaTeX ao vivo** (`L.setEq()`), **marca d'água** (`CFIS.desenharMarcaDagua()`) e **Export PNG 2×** com rodapé da equação.
- **48 ilustrações físicas SVG animadas em 3 etapas** na aba *Conceito & Síntese*, com badges em **LaTeX/KaTeX** real (`.ilustra-latex-badge`) e **240 pares Exemplo/Desafio** (480 cartões em `dados/cdin-exdes.js`).
- **Guia *Saiba Mais* (`saiba-mais.html`):** 48 tópicos alinhados 1:1 com os slides (`M0`–`M11`), com SVGs físicos nítidos, ponte matemática, exemplos resolvidos e erros comuns.
- **Folha de Fórmulas (`formulas.html`) & Gerador de Listas (`listas.html`)** dinâmicos com QR-Codes e Versão Aluno + Gabarito.
- **Simulado Cronometrado (`simulado.html`)**, **Lab de Dados MMQ (`lab-dados.html`)** com presets **MRU / MRUV / Steiner ($I\times d^2$) / MCUV ($\omega\times t$)**, **Busca Global (`Ctrl+K` / `⌘K`)**, **Meu Progresso** (`cdin_*`), **PWA offline completo** (`manifest.json` + `sw.js`, incluindo foto e fontes `.woff2` do KaTeX).
- **Banco de questões:** 5 Prof + 5 Aluno + 2 SPs + 42 graduadas por módulo = **648 itens** (**504 no banco**, sendo **360 objetivas A/B/C/D = 71,4%**, com **36 diagramas SVG** técnicos em questões/SPs).
- **Integrações Google Apps Script (arquitetura isolada — Opção A):**
  - `guruWebAppUrl` (proxy Gemini) e `classroomGoogleClientId` (OAuth público) já configurados e compartilhados com `CFIS`/`CFIS2`.
  - Web Apps próprios da disciplina já implantados via `clasp` em [scripts/cfis-forms-gas.gs](scripts/cfis-forms-gas.gs) (pasta `CDIN - Forms 2027`, templates de Dinâmica e votações `EL_CDIN_*`) e [scripts/cfis-classroom-gas.gs](scripts/cfis-classroom-gas.gs) (planilha `CDIN • Classroom 2027` e tópicos `M0`–`M11`), com as URLs `/exec` configuradas em [dados/config-cfis.js](dados/config-cfis.js).

## 4. Validação Automatizada
```bash
python3 tools/check-cdin.py
```
