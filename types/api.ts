export const apiErrorCodes = [
  "invalid_body",
  "invalid_query",
  "unauthorized",
  "invalid_code",
  "email_taken",
  "not_found",
  "conflict",
  "method_not_allowed",
  "id_generation_failed",
  "rate_limited",
  "timeout",
  "internal",
  "unavailable",
] as const

export type ApiErrorCode = (typeof apiErrorCodes)[number]

export interface ApiSuccess<T> {
  ok: true
  status: number
  data: T
}

export interface ApiFailure {
  ok: false
  status: number
  error: ApiErrorCode
}

export type ApiResult<T> = ApiSuccess<T> | ApiFailure

export interface HealthStatus {
  status: "ok"
}

export function isApiErrorCode(value: string): value is ApiErrorCode {
  return (apiErrorCodes as readonly string[]).includes(value)
}
