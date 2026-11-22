"use server"

import { setSession } from "@/lib/session"
import { authTokenSchema } from "@/schemas/responses"
import { apiRequest } from "@/services/http"
import type { ApiResult } from "@/types/api"
import type { AuthToken, VerifyEmail } from "@/types/auth"

export default async function PostAuthVerifyEmail(input: VerifyEmail): Promise<ApiResult<AuthToken>> {
  const result = await apiRequest("/api/auth/verify-email", authTokenSchema, {
    method: "POST",
    body: input,
  })
  if (result.ok) {
    await setSession(result.data.token)
  }
  return result
}
