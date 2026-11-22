"use server"

import { setSession } from "@/lib/session"
import { authTokenSchema } from "@/schemas/responses"
import { apiRequest } from "@/services/http"
import type { ApiResult } from "@/types/api"
import type { AuthToken, LoginAccount } from "@/types/auth"

export default async function PostAuthLogin(account: LoginAccount): Promise<ApiResult<AuthToken>> {
  const result = await apiRequest("/api/auth/login", authTokenSchema, {
    method: "POST",
    body: account,
  })
  if (result.ok) {
    await setSession(result.data.token)
  }
  return result
}
