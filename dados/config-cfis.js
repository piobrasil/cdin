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
    // Integrações Google Apps Script desativadas por padrão (Modo Demo/Offline seguro).
    // Preencha com URLs /exec próprias da disciplina quando desejar ativar.
    formsWebAppUrl: '',
    // Proxy Google Apps Script do Guru (compartilhado com CFIS/CFIS2)
    guruWebAppUrl: 'https://script.google.com/macros/s/AKfycbyLh-8-83qNqMN_vXTlqo0nN7-umrOZPuSyMqrw0oT47dUKGodCqJly98DzSwnLnxdsQQ/exec',
    classroomWebAppUrl: '',
    classroomGoogleClientId: '',
    // Senha local do professor para desbloqueio rápido dos cadeados em sala (Base64 de "cdin")
    senhaProfessorB64: 'Y2Rpbg==',
    // Versão de assets para cache-busting e armazenamento local (isolado via prefixo cdin_)
    assetVersion: '2026-12-27h',
    storageVersion: 'v1'
  };
})();
