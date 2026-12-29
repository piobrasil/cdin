/* =========================================================================
   CDIN — Central de Dinâmica • Configurações Gerais
   Disciplina: Dinâmica Aplicada à Engenharia
   Prof. Dr. Pedro Ivo Brasil (co-docência: Prof. Bruno Zaniboni Saggioro)
   ========================================================================= */
(function () {
  'use strict';

  window.CFIS_CONFIG = {
    sigla: 'CDIN',
    siglaCurta: 'CDIN',
    titulo: 'CDIN — Central de Dinâmica',
    subtitulo: 'Dinâmica Aplicada à Engenharia • Núcleo Comum das Engenharias — 2027',
    professor: {
      nome: 'Prof. Dr. Pedro Ivo Brasil',
      email: 'pedro.brasil@fho.edu.br',
      foto: 'assets/img/prof-pedro-ivo.png',
      apresentacao: 'Doutor em Física e docente de Ciências Exatas e Engenharia. Apaixonado por conectar modelagem matemática, experimentação de bancada e tecnologia para formar engenheiros críticos e práticos.'
    },
    semestrePadrao: '2027/1',
    // Controla a exibição da Mentoria de Turma na Aula Inaugural
    exibirMentoria: true,
    // Integrações Google Apps Script — Arquitetura isolada por disciplina (Opção A):
    // • scripts/cfis-forms-gas.gs → Pasta "CDIN - Forms 2027", templates de Dinâmica e votações EL_CDIN_*.
    // • scripts/cfis-classroom-gas.gs → Planilha-Mestre "CDIN • Classroom 2027" e tópicos M0–M11.
    formsWebAppUrl: 'https://script.google.com/macros/s/AKfycbxoQeiBb8OB61bz3DkEk9N8RW8K_9YnYF6vLxa9KFaP21_2A9CXo6wNDqfn2Yw2g50Q/exec',
    // Proxy Google Apps Script do Guru (stateless, compartilhado com CFIS/CFIS2)
    guruWebAppUrl: 'https://script.google.com/macros/s/AKfycbyLh-8-83qNqMN_vXTlqo0nN7-umrOZPuSyMqrw0oT47dUKGodCqJly98DzSwnLnxdsQQ/exec',
    classroomWebAppUrl: 'https://script.google.com/macros/s/AKfycbzTXQCOjzGJIqh1FKl2VoVkin8dxIJ6apS_-ySCApKfLiCFv6QViHfGNdLEUZTqUmbH9A/exec',
    // OAuth 2.0 Client ID público (compartilhado com CFIS/CFIS2 — não mistura dados nem turmas).
    classroomGoogleClientId: '969767408018-2h7fsnu0ts71tl9oo4835ns9q8260vj8.apps.googleusercontent.com',
    // Senha local do professor para desbloqueio rápido dos cadeados em sala (Base64 de "cdin")
    senhaProfessorB64: 'Y2Rpbg==',
    // Versão de assets para cache-busting e armazenamento local (isolado via prefixo cdin_)
    assetVersion: '2026-12-28n',
    storageVersion: 'v1'
  };
})();
