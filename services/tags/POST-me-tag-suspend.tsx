"use server"

import { suspendedTagSchema } from "@/schemas/responses"
import { apiRequest } from "@/services/http"
import type { ApiResult } from "@/types/api"
import type { SuspendedTag } from "@/types/tags"

export default async function PostMyTagSuspend(id: string): Promise<ApiResult<SuspendedTag>> {
  return apiRequest(`/api/me/tags/${encodeURIComponent(id)}/suspend`, suspendedTagSchema, {
    method: "POST",
    auth: true,
  })
}
