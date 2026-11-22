"use server"

import { activatedTagSchema } from "@/schemas/responses"
import { apiRequest } from "@/services/http"
import type { ApiResult } from "@/types/api"
import type { ActivateTagRequest, ActivatedTag } from "@/types/tags"

export default async function PostMyTagActivate(
  id: string,
  input: ActivateTagRequest,
): Promise<ApiResult<ActivatedTag>> {
  return apiRequest(`/api/me/tags/${encodeURIComponent(id)}/activate`, activatedTagSchema, {
    method: "POST",
    auth: true,
    body: input,
  })
}
