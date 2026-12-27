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

## Pendências em Aberto (incluir ao sugerir implementações ou melhorias)
- **Integrações `formsWebAppUrl` e `classroomWebAppUrl` (CDIN e CFIS 2):** pendente decidir se serão trazidas/compartilhadas da `CFIS` ou isoladas em proxies próprios (`cfis-forms-gas.gs` / `cfis-classroom-gas.gs`). Estado atual na `CDIN`: `formsWebAppUrl`, `classroomWebAppUrl` e `classroomGoogleClientId` estão vazios (`''`) em `dados/config-cfis.js`. Sempre lembrar o usuário quando perguntar por próximas implementações ou melhorias.
