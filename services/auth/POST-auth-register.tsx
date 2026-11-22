"use server"

import { registeredAccountSchema } from "@/schemas/responses"
import { apiRequest } from "@/services/http"
import type { ApiResult } from "@/types/api"
import type { RegisterAccount, RegisteredAccount } from "@/types/auth"

export default async function PostAuthRegister(
  account: RegisterAccount,
): Promise<ApiResult<RegisteredAccount>> {
  return apiRequest("/api/auth/register", registeredAccountSchema, {
    method: "POST",
    body: account,
  })
}
