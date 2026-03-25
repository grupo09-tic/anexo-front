export const PERMISSIONS = {
  CIDADE: {
    CREATE: "Cidade.Criar",
    UPDATE: "Cidade.Editar",
    DELETE: "Cidade.Excluir",
    LIST:   "Cidade.Listar",
    VIEW:   "Cidade.Visualizar"
  },
  CLIENTE: {
    CREATE: "Cliente.Criar",
    UPDATE: "Cliente.Editar",
    DELETE: "Cliente.Excluir",
    LIST:   "Cliente.Listar",
    VIEW:   "Cliente.Visualizar",
    EXPORT: "Cliente.Exportar",
  },
  CONTRATO: {
    LIST: "Contrato.Listar",
    VIEW: "Contrato.Visualizar",
    CREATE: "Contrato.Criar",
    UPDATE: "Contrato.Editar",
    DELETE: "Contrato.Excluir",
    BLOCK: "Contrato.Bloquear",
    UNBLOCK: "Contrato.Desbloquear",
    CANCEL: "Contrato.Cancelar",
    REACTIVATE: "Contrato.Reativar",
    EXPORT: "Contrato.Exportar",
  },
  LICENCA: {
    LIST: "Licença.Listar",
    VIEW: "Licença.Visualizar",
    UPDATE: "Licença.Editar",
    DELETE: "Licença.Excluir",
    EXPORT: "Licença.Exportar",
  },
  LOG: {
    LIST:   "Log.Listar",
  },
  LOG_SESSAO: {
    LIST:   "Log de Sessão.Listar",
  },
  MODULO: {
    CREATE: "Módulo.Criar",
    UPDATE: "Módulo.Editar",
    DELETE: "Módulo.Excluir",
    LIST:   "Módulo.Listar",
    VIEW:   "Módulo.Visualizar",
  },
  PERFIL_USUARIO: {
    CLONE:  "Perfil de Usuário.Clonar",
    CREATE: "Perfil de Usuário.Criar",
    UPDATE: "Perfil de Usuário.Editar",
    DELETE: "Perfil de Usuário.Excluir",
    LIST:   "Perfil de Usuário.Listar",
    VIEW:   "Perfil de Usuário.Visualizar",
  },
  RELATORIO: {
    CREATE: "Relatório.Criar",
    UPDATE: "Relatório.Editar",
    DELETE: "Relatório.Excluir",
    LIST:   "Relatório.Listar",
    VIEW:   "Relatório.Visualizar",
  },
  USUARIO: {
    CHANGE_PASSWORD: "Usuário.Alterar Senha",
    CLONE:  "Usuário.Clonar",
    CREATE: "Usuário.Criar",
    UPDATE: "Usuário.Editar",
    DELETE: "Usuário.Excluir",
    LIST:   "Usuário.Listar",
    VIEW:   "Usuário.Visualizar",
  },
  CERTIFICADO: {
    VIEW: "Certificado.Visualizar",
    LIST: "Certificado.Listar",
    EXPORT: "Certificado.Exportar",
  },
  NOTIFICACAO: {
    CREATE: "Notificação.Criar",
    VIEW: "Notificação.Visualizar",
    UPDATE: "Notificação.Editar",
    DELETE: "Notificação.Excluir",
    LIST: "Notificação.Listar"
  },
  RECURSO: {
    CREATE: "Recurso.Criar",
    VIEW: "Recurso.Visualizar",
    UPDATE: "Recurso.Editar",
    DELETE: "Recurso.Excluir",
    LIST: "Recurso.Listar"
  },
  PROJETO: {
    CREATE: "Projeto.Criar",
    VIEW: "Projeto.Visualizar",
    UPDATE: "Projeto.Editar",
    DELETE: "Projeto.Excluir",
    LIST: "Projeto.Listar",
  },
  MODULO_INTERFACE: {
    CREATE: "Módulo Interface.Criar",
    VIEW:  "Módulo Interface.Visualizar",
    UPDATE: "Módulo Interface.Editar",
    DELETE: "Módulo Interface.Excluir",
    LIST:  "Módulo Interface.Listar",
  },
  RECLAMACAO: {
    VIEW: "Reclamação.Visualizar",
    LIST: "Reclamação.Listar",
  },
  API_KEY: {
    CREATE: "Api Keys.Criar",
    DELETE: "Api Keys.Excluir",
    LIST:   "Api Keys.Listar",
    VIEW:   "Api Keys.Visualizar",
  },
  HOME: {
    VIEW: "Home.Visualizar",
  },
  CONFIG_EMAIL: {
    VIEW: "Config. Email.Visualizar",
    LIST: "Config. Email.Listar",
    UPDATE: "Config. Email.Editar",
  },
  CONFIG_STORAGE: {
    VIEW: "Config. Storage.Visualizar",
    LIST: "Config. Storage.Listar",
    UPDATE: "Config. Storage.Editar"
  },
} as const;