"use server"

import { emptyResponseSchema } from "@/schemas/responses"
import { apiRequest } from "@/services/http"
import type { ApiResult } from "@/types/api"

export default async function PostAuthPasswordChangeRequest(): Promise<ApiResult<null>> {
  return apiRequest("/api/auth/password/change-request", emptyResponseSchema, {
    method: "POST",
    auth: true,
  })
}
