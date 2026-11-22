"use server"

import { healthStatusSchema } from "@/schemas/responses"
import { apiRequest } from "@/services/http"
import type { ApiResult, HealthStatus } from "@/types/api"

export default async function GetHealthz(): Promise<ApiResult<HealthStatus>> {
  return apiRequest("/healthz", healthStatusSchema)
}
