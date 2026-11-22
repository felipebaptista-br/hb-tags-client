import "server-only"

import type { ZodType } from "zod"

import { tagBatchSchema, tagListSchema } from "@/schemas/responses"
import { apiBinary, apiRequest, apiText } from "@/services/http"
import type { AdminTagBatchRequest, AdminTagQuery, TagBatch, TagList } from "@/types/admin"
import type { ApiResult } from "@/types/api"

export async function createAdminTags(input: AdminTagBatchRequest): Promise<ApiResult<TagBatch>> {
  return adminRequest("/api/admin/tags", tagBatchSchema, { method: "POST", body: input })
}

export async function listAdminTags(query: AdminTagQuery = {}): Promise<ApiResult<TagList>> {
  return adminRequest("/api/admin/tags", tagListSchema, {
    search: tagSearch(query, "json"),
  })
}

export async function listAdminTagsCsv(query: AdminTagQuery = {}): Promise<ApiResult<string>> {
  return adminText("/api/admin/tags", { search: tagSearch(query, "csv") })
}

export async function assignAdminAccessCodes(batch?: string): Promise<ApiResult<TagBatch>> {
  return adminRequest("/api/admin/tags/access-codes", tagBatchSchema, {
    method: "POST",
    body: batch === undefined ? {} : { batch },
  })
}

export async function createAdminTagQrs(input: AdminTagBatchRequest): Promise<ApiResult<ArrayBuffer>> {
  return adminBinary("/api/admin/tags/qrs", { method: "POST", body: input })
}

export async function exportAdminTagQrs(query: AdminTagQuery = {}): Promise<ApiResult<ArrayBuffer>> {
  return adminBinary("/api/admin/tags/qrs", { search: tagSearch(query) })
}

async function adminRequest<T>(
  path: string,
  schema: ZodType<T>,
  call: { method?: "GET" | "POST"; body?: unknown; search?: URLSearchParams } = {},
): Promise<ApiResult<T>> {
  const headers = adminHeaders(call.body !== undefined)
  if (!headers) {
    return { ok: false, status: 401, error: "unauthorized" }
  }
  return apiRequest(path, schema, { ...call, headers })
}

async function adminText(
  path: string,
  call: { search?: URLSearchParams },
): Promise<ApiResult<string>> {
  const headers = adminHeaders(false)
  if (!headers) {
    return { ok: false, status: 401, error: "unauthorized" }
  }
  return apiText(path, { ...call, headers })
}

async function adminBinary(
  path: string,
  call: { method?: "GET" | "POST"; body?: unknown; search?: URLSearchParams },
): Promise<ApiResult<ArrayBuffer>> {
  const headers = adminHeaders(call.body !== undefined)
  if (!headers) {
    return { ok: false, status: 401, error: "unauthorized" }
  }
  return apiBinary(path, { ...call, headers })
}

function adminHeaders(json: boolean): Headers | null {
  const key = process.env.ADMIN_API_KEY
  if (!key) {
    return null
  }
  const headers = new Headers({ "X-Api-Key": key })
  if (json) {
    headers.set("Content-Type", "application/json")
  }
  return headers
}

function tagSearch(query: AdminTagQuery, format?: "json" | "csv"): URLSearchParams {
  const search = new URLSearchParams()
  if (query.limit !== undefined) {
    search.set("limit", String(query.limit))
  }
  if (query.offset !== undefined) {
    search.set("offset", String(query.offset))
  }
  if (query.batch !== undefined) {
    search.set("batch", query.batch)
  }
  if (format) {
    search.set("format", format)
  }
  return search
}
