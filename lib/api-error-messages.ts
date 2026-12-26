import type { ApiErrorCode, ApiResult } from "@/types/api"
import { isApiErrorCode } from "@/types/api"

export type ApiErrorContext =
  | "register"
  | "verifyEmail"
  | "verifyEmailResend"
  | "login"
  | "passwordForgot"
  | "passwordReset"
  | "passwordChangeRequest"
  | "passwordChange"
  | "meTagsList"
  | "meTagGet"
  | "meTagPatch"
  | "meTagActivate"
  | "meTagSuspend"
  | "tagResolve"
  | "publicTag"
  | "categories"
  | "freightQuote"
  | "healthz"
  | "adminTagsCreate"
  | "adminTagReset"

export type ClientErrorCode = ApiErrorCode | "network" | "unknown"

const defaultMessages: Record<ApiErrorCode, string> = {
  unauthorized: "Sua sessão é inválida ou expirou. Entre novamente.",
  invalid_code: "O código informado é inválido ou expirou. Solicite um código novo.",
  invalid_body: "Os dados enviados são inválidos. Confira o formulário e tente novamente.",
  invalid_query: "Os parâmetros da consulta são inválidos.",
  email_taken: "Este e-mail já está cadastrado e verificado. Faça login ou recupere a senha.",
  conflict: "A operação não pode ser concluída no estado atual.",
  not_found: "Recurso não encontrado.",
  method_not_allowed: "Este método não é permitido nesta rota.",
  rate_limited: "Muitas tentativas em pouco tempo. Aguarde alguns segundos e tente novamente.",
  timeout: "A operação demorou demais e foi interrompida. Tente novamente.",
  internal:
    "Erro interno no servidor. Tente novamente em instantes. Se persistir, contate o suporte.",
  id_generation_failed: "Não foi possível gerar identificadores únicos para as pulseiras. Tente novamente.",
  unavailable: "Serviço temporariamente indisponível. Tente novamente em instantes.",
}

const pseudoMessages: Record<"network" | "unknown", string> = {
  network: "Falha de conexão com o servidor. Verifique a internet e tente novamente.",
  unknown: "Resposta inesperada do servidor. Tente novamente.",
}

const contextMessages: Partial<
  Record<ApiErrorContext, Partial<Record<ApiErrorCode, string>>>
> = {
  register: {
    invalid_body:
      "Nome, e-mail, senha (8–72 caracteres) ou consentimento inválidos. Corpo máximo 4 KB.",
    email_taken:
      "Este e-mail já está cadastrado e verificado. Faça login ou use “Esqueci a senha”.",
    rate_limited: "Muitas tentativas de cadastro. Aguarde e tente de novo.",
    internal:
      "Não foi possível concluir o cadastro ou enviar o e-mail de verificação. Tente novamente. Se o e-mail já foi criado, use “Reenviar código”.",
    timeout: "O cadastro demorou demais. Confira se a conta foi criada antes de tentar de novo.",
  },
  verifyEmail: {
    invalid_body: "Informe um e-mail válido e o código de 6 dígitos.",
    invalid_code:
      "Código inválido ou expirado (válido por 15 minutos, uso único). Solicite um novo código.",
    internal: "Não foi possível confirmar o e-mail. Tente novamente.",
    rate_limited: "Muitas tentativas de verificação. Aguarde e tente de novo.",
  },
  verifyEmailResend: {
    invalid_body: "Informe um e-mail válido (até 254 caracteres).",
    internal: "Não foi possível reenviar o código. Tente novamente em instantes.",
    rate_limited: "Muitos reenvios. Aguarde alguns minutos antes de pedir outro código.",
  },
  login: {
    invalid_body: "Informe e-mail e senha válidos.",
    unauthorized:
      "E-mail ou senha incorretos, ou o e-mail ainda não foi verificado. Confirme o e-mail ou use “Esqueci a senha”.",
    rate_limited: "Muitas tentativas de login. Aguarde e tente de novo.",
    internal: "Não foi possível entrar. Tente novamente.",
  },
  passwordForgot: {
    invalid_body: "Informe um e-mail válido.",
    internal: "Não foi possível processar o pedido de redefinição. Tente novamente.",
    rate_limited: "Muitos pedidos de redefinição. Aguarde e tente de novo.",
  },
  passwordReset: {
    invalid_body: "E-mail, código (6 dígitos) ou nova senha (8–72 caracteres) inválidos.",
    invalid_code:
      "Código inválido ou expirado, ou a conta não está apta a redefinir. Solicite um código novo.",
    internal: "Não foi possível redefinir a senha. Tente novamente.",
    rate_limited: "Muitas tentativas de redefinição. Aguarde e tente de novo.",
  },
  passwordChangeRequest: {
    unauthorized: "Sua sessão é inválida ou expirou. Entre novamente para trocar a senha.",
    internal: "Não foi possível enviar o código de troca de senha. Tente novamente.",
    rate_limited: "Muitos pedidos de troca. Aguarde e tente de novo.",
  },
  passwordChange: {
    invalid_body: "Senha atual, código (6 dígitos) ou nova senha (8–72) inválidos.",
    unauthorized:
      "Senha atual incorreta ou sessão inválida. O código de e-mail não é consumido se a senha atual estiver errada.",
    invalid_code: "Código de troca inválido ou expirado. Solicite um código novo.",
    internal: "Não foi possível alterar a senha. Tente novamente.",
    rate_limited: "Muitas tentativas de troca de senha. Aguarde e tente de novo.",
  },
  meTagsList: {
    unauthorized: "Sua sessão é inválida ou expirou. Entre novamente para ver suas pulseiras.",
    internal: "Não foi possível carregar suas pulseiras. Tente novamente.",
    timeout: "A listagem demorou demais. Atualize a página.",
  },
  meTagGet: {
    unauthorized: "Sua sessão é inválida ou expirou. Entre novamente.",
    not_found: "Pulseira não encontrada nesta conta (id inválido, inexistente ou de outro dono).",
    internal: "Não foi possível carregar a pulseira. Tente novamente.",
  },
  meTagPatch: {
    unauthorized: "Sua sessão é inválida ou expirou. Entre novamente.",
    not_found: "Id de pulseira fora do formato esperado.",
    invalid_body:
      "Informe ao menos categoria ou perfil. Slug deve ser categoria ativa; profile_data deve ser objeto JSON (máx. 64 KB).",
    conflict: "Pulseira inexistente, de outro dono ou não está ACTIVATED (não dá para editar).",
    internal: "Não foi possível salvar as alterações. Tente novamente.",
    rate_limited: "Muitas alterações em pouco tempo. Aguarde e tente de novo.",
  },
  meTagActivate: {
    unauthorized: "Sua sessão é inválida ou expirou. Entre novamente para ativar.",
    not_found: "Id de pulseira fora do formato esperado.",
    invalid_body:
      "Categoria obrigatória e ativa; profile_data deve ser objeto JSON. Corpo máximo 64 KB (fotos embutidas em base64 estouram fácil).",
    conflict:
      "Esta pulseira não pode ser ativada. Ela já foi ativada, está suspensa, marcada como perdida ou pertence a outra conta.",
    internal: "Não foi possível ativar a pulseira. Tente novamente.",
    rate_limited: "Muitas tentativas de ativação. Aguarde e tente de novo.",
    timeout: "A ativação demorou demais. Verifique se a pulseira foi ativada antes de tentar de novo.",
  },
  meTagSuspend: {
    unauthorized: "Sua sessão é inválida ou expirou. Entre novamente.",
    not_found: "Id de pulseira fora do formato esperado.",
    conflict:
      "Não foi possível suspender: pulseira inexistente, de outro dono ou não está ACTIVATED. A suspensão é irreversível para o dono.",
    internal: "Não foi possível suspender a pulseira. Tente novamente.",
  },
  tagResolve: {
    internal: "Não foi possível consultar o estado da pulseira. Tente novamente.",
    timeout: "A consulta demorou demais. Atualize a página.",
    rate_limited: "Muitas consultas. Aguarde e tente de novo.",
  },
  publicTag: {
    not_found: "Perfil público indisponível: id inválido, pulseira inexistente ou não está ativada.",
    internal: "Não foi possível carregar o perfil público. Tente novamente.",
    timeout: "O carregamento demorou demais. Atualize a página.",
  },
  categories: {
    internal: "Não foi possível carregar as categorias. Tente novamente.",
    timeout: "O carregamento das categorias demorou demais. Atualize a página.",
    unavailable: "Serviço indisponível no momento. Tente novamente em instantes.",
  },
  freightQuote: {
    invalid_body: "Informe um CEP de destino com 8 dígitos.",
    unavailable: "A cotação de frete está indisponível no momento. Tente novamente em instantes.",
    timeout: "A cotação de frete demorou demais. Tente novamente.",
    internal: "Não foi possível cotar o frete. Tente novamente.",
    rate_limited: "Muitas cotações em pouco tempo. Aguarde e tente de novo.",
  },
  healthz: {
    unavailable: "A API ou o banco não estão respondendo.",
  },
  adminTagsCreate: {
    unauthorized: "Chave de API admin inválida ou ausente.",
    invalid_body: "quantity (1–1000) ou batch (1–50) inválidos.",
    conflict: "Já existe um lote com este nome. Escolha outro batch.",
    id_generation_failed: "Falha ao gerar ids únicos. Tente novamente.",
  },
  adminTagReset: {
    unauthorized: "Chave de API admin inválida ou ausente.",
    not_found: "Pulseira inexistente ou id fora do alfabeto.",
    conflict: "A pulseira já está GENERATED (nada a resetar).",
    internal: "Não foi possível resetar a pulseira.",
  },
}

function resolveText(code: ClientErrorCode, context?: ApiErrorContext): string {
  if (code === "network" || code === "unknown") {
    return pseudoMessages[code]
  }
  if (context) {
    const override = contextMessages[context]?.[code]
    if (override) {
      return override
    }
  }
  if (isApiErrorCode(code)) {
    return defaultMessages[code]
  }
  return pseudoMessages.unknown
}

export function messageForApiError(
  code: ClientErrorCode,
  context?: ApiErrorContext,
): string {
  const resolvedCode: ClientErrorCode =
    code === "network" || code === "unknown" || isApiErrorCode(code) ? code : "unknown"
  const text = resolveText(resolvedCode, context)
  return `${text} (${resolvedCode})`
}

export function messageFromApiResult(
  result: Extract<ApiResult<unknown>, { ok: false }>,
  context?: ApiErrorContext,
): string {
  return messageForApiError(result.error, context)
}
