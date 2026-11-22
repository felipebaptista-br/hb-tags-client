"use server"

import { ownerTagListSchema } from "@/schemas/responses"
import { apiRequest } from "@/services/http"
import type { ApiResult } from "@/types/api"
import type { OwnerTagList } from "@/types/tags"

export default async function GetMyTags(): Promise<ApiResult<OwnerTagList>> {
  return apiRequest("/api/me/tags", ownerTagListSchema, { auth: true })
}
