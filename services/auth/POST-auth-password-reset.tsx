"use server"

import { setSession } from "@/lib/session"
import { authTokenSchema } from "@/schemas/responses"
import { apiRequest } from "@/services/http"
import type { ApiResult } from "@/types/api"
import type { AuthToken, ResetPassword } from "@/types/auth"

export default async function PostAuthPasswordReset(input: ResetPassword): Promise<ApiResult<AuthToken>> {
  const result = await apiRequest("/api/auth/password/reset", authTokenSchema, {
    method: "POST",
    body: input,
  })
  if (result.ok) {
    await setSession(result.data.token)
  }
  return result
}
