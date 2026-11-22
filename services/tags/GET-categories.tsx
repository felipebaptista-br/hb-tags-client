"use server"

import { categoryListSchema } from "@/schemas/responses"
import { apiRequest } from "@/services/http"
import type { ApiResult } from "@/types/api"
import type { CategoryList } from "@/types/tags"

export default async function GetCategories(): Promise<ApiResult<CategoryList>> {
  return apiRequest("/api/categories", categoryListSchema)
}
