"use server"

import { ownerTagSchema } from "@/schemas/responses"
import { apiRequest } from "@/services/http"
import type { ApiResult } from "@/types/api"
import type { OwnerTag } from "@/types/tags"

export default async function GetMyTag(id: string): Promise<ApiResult<OwnerTag>> {
  return apiRequest(`/api/me/tags/${encodeURIComponent(id)}`, ownerTagSchema, { auth: true })
}
