"use server"

import { publicTagSchema } from "@/schemas/responses"
import { apiRequest } from "@/services/http"
import type { ApiResult } from "@/types/api"
import type { PublicTag } from "@/types/tags"

export default async function GetPublicTag(id: string): Promise<ApiResult<PublicTag>> {
  return apiRequest(`/api/public/tags/${encodeURIComponent(id)}`, publicTagSchema)
}
