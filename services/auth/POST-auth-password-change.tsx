"use server"

import { emptyResponseSchema } from "@/schemas/responses"
import { apiRequest } from "@/services/http"
import type { ApiResult } from "@/types/api"
import type { PasswordChange } from "@/types/auth"

export default async function PostAuthPasswordChange(input: PasswordChange): Promise<ApiResult<null>> {
  return apiRequest("/api/auth/password/change", emptyResponseSchema, {
    method: "POST",
    auth: true,
    body: input,
  })
}
