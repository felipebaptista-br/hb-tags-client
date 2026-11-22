"use server"

import { tagResolveSchema } from "@/schemas/responses"
import { apiRequest } from "@/services/http"
import type { ApiResult } from "@/types/api"
import type { TagResolve } from "@/types/tags"

export default async function GetTagResolveById(id: string): Promise<ApiResult<TagResolve>> {
  return apiRequest(`/api/tags/${encodeURIComponent(id)}/resolve`, tagResolveSchema)
}
