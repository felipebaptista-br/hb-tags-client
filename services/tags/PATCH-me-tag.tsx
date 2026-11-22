"use server"

import { ownerTagSchema } from "@/schemas/responses"
import { apiRequest } from "@/services/http"
import type { ApiResult } from "@/types/api"
import type { OwnerTag, PatchOwnerTagRequest } from "@/types/tags"

export default async function PatchMyTag(
  id: string,
  patch: PatchOwnerTagRequest,
): Promise<ApiResult<OwnerTag>> {
  return apiRequest(`/api/me/tags/${encodeURIComponent(id)}`, ownerTagSchema, {
    method: "PATCH",
    auth: true,
    body: patch,
  })
}
