"use server"

import { emptyResponseSchema } from "@/schemas/responses"
import { apiRequest } from "@/services/http"
import type { ApiResult } from "@/types/api"
import type { ForgotPassword } from "@/types/auth"

export default async function PostAuthVerifyEmailResend(
  input: ForgotPassword,
): Promise<ApiResult<null>> {
  return apiRequest("/api/auth/verify-email/resend", emptyResponseSchema, {
    method: "POST",
    body: input,
  })
}
