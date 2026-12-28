---
description: Diretrizes do projeto CDIN — Central de Dinâmica
---

# Regras do Projeto CDIN

## Identidade e Arquitetura
- **Sigla / Nome:** `CDIN — Central de Dinâmica` (Disciplina: *Dinâmica Aplicada à Engenharia*).
- **Paleta própria:** **Cobre Engenharia `#9A3412`** (hover `#7C2D12`, soft `#FFF7ED`, border `#FED7AA`, modo escuro `#FB923C` / solid `#C2410C`).
- **Namespace isolado de armazenamento:** `cdin_` em `localStorage` / `sessionStorage` e `cdin-offline-*` no Service Worker.
- **Compatibilidade técnica:** Mesmos preceitos da família `CFIS` / `CFIS2` (100% HTML5, CSS3 e JS ES6+ puro, KaTeX local offline, PWA, Export PNG 2× com `desenharMarcaDagua`, `cfis-modulo-pratica.js`, alinhamento 1:1 entre `.conceito-slide` e `dados/saiba-mais/m*.js`).
- **Base curricular integral:** `___CRON-EXP-DINAMICA.pdf` (12 aulas de 200 min) + `__Awano-Dinâmica Apl à Eng.pdf` (6 capítulos) + `LISTAS.pdf` (11 listas + SP1/SP2) + `_Notas-de-Aula-Dinamica.pdf`.

## Validação
Execute antes de publicar:
```bash
python3 tools/check-cdin.py
```

## Integrações Google Apps Script (Decisão Final — Opção A: Isolamento por Disciplina)
- **Compartilhados (stateless / públicos):** `guruWebAppUrl` (proxy Gemini) e `classroomGoogleClientId` (OAuth 2.0 público já preenchido em `dados/config-cfis.js`).
- **Isolados para CDIN (em `scripts/`):**
  - `scripts/cfis-forms-gas.gs` → pasta `CDIN - Forms 2027`, templates de Dinâmica (`criarTemplatesBaseCDIN`) e votações `EL_CDIN_*`.
  - `scripts/cfis-classroom-gas.gs` → planilha-mestre `CDIN • Classroom 2027` (`setupCDINClassroom`) e tópicos `M0`–`M11` de Dinâmica.
- **Estado atual:** ambos os Web Apps estão implantados, autorizados, configurados e testados ao vivo em `dados/config-cfis.js` (`formsWebAppUrl`, `classroomWebAppUrl`, `guruWebAppUrl` e `classroomGoogleClientId`).
