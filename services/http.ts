import "server-only"

import type { ZodType } from "zod"

import { clearSession } from "@/lib/session"
import { authenticatedHeaders } from "@/services/header-template"
import { isApiErrorCode, type ApiResult } from "@/types/api"

interface ApiCall {
  method?: "GET" | "POST" | "PATCH"
  body?: unknown
  auth?: boolean
  headers?: Headers
  search?: URLSearchParams
}

export async function apiRequest<T>(
  path: string,
  schema: ZodType<T>,
  call: ApiCall = {},
): Promise<ApiResult<T>> {
  const response = await callApi(path, call)
  if (isApiResult(response)) {
    return response
  }

  if (call.auth && response.status === 401) {
    await clearSession()
  }

  if (response.status === 204) {
    return parseData(schema, null, response.status)
  }

  const payload = await readJson(response)
  if (!response.ok) {
    return failure(response.status, payload)
  }
  return parseData(schema, payload, response.status)
}

export async function apiText(path: string, call: ApiCall = {}): Promise<ApiResult<string>> {
  const response = await callApi(path, call)
  if (isApiResult(response)) {
    return response
  }
  if (call.auth && response.status === 401) {
    await clearSession()
  }
  if (!response.ok) {
    return failure(response.status, await readJson(response))
  }
  return { ok: true, status: response.status, data: await response.text() }
}

export async function apiBinary(path: string, call: ApiCall = {}): Promise<ApiResult<ArrayBuffer>> {
  const response = await callApi(path, call)
  if (isApiResult(response)) {
    return response
  }
  if (call.auth && response.status === 401) {
    await clearSession()
  }
  if (!response.ok) {
    return failure(response.status, await readJson(response))
  }
  return { ok: true, status: response.status, data: await response.arrayBuffer() }
}

async function callApi(path: string, call: ApiCall): Promise<Response | ApiResult<never>> {
  const headers = new Headers(call.headers)
  if (call.auth) {
    const authenticated = await authenticatedHeaders()
    if (!authenticated) {
      return { ok: false, status: 401, error: "unauthorized" }
    }
    authenticated.forEach((value, key) => {
      headers.set(key, value)
    })
  } else if (call.body !== undefined && !headers.has("Content-Type")) {
    headers.set("Content-Type", "application/json")
  }

  const url = endpoint(path, call.search)
  if (!url) {
    return { ok: false, status: 0, error: "internal" }
  }

  try {
    return await fetch(url, {
      method: call.method ?? "GET",
      headers,
      body: call.body === undefined ? undefined : JSON.stringify(call.body),
      cache: "no-store",
    })
  } catch {
    return { ok: false, status: 0, error: "internal" }
  }
}

function endpoint(path: string, search?: URLSearchParams): string | null {
  const base = process.env.NEXT_PUBLIC_API_URL?.replace(/\/$/, "")
  if (!base) {
    return null
  }
  const query = search && [...search.keys()].length > 0 ? `?${search.toString()}` : ""
  return `${base}${path}${query}`
}

async function readJson(response: Response): Promise<unknown> {
  try {
    return await response.json()
  } catch {
    return null
  }
}

function parseData<T>(schema: ZodType<T>, payload: unknown, status: number): ApiResult<T> {
  const parsed = schema.safeParse(payload)
  if (!parsed.success) {
    return { ok: false, status, error: "internal" }
  }
  return { ok: true, status, data: parsed.data }
}

function failure(status: number, payload: unknown): ApiResult<never> {
  if (typeof payload === "object" && payload !== null && "error" in payload) {
    const error = payload.error
    if (typeof error === "string" && isApiErrorCode(error)) {
      return { ok: false, status, error }
    }
  }
  return { ok: false, status, error: "internal" }
}

function isApiResult(value: Response | ApiResult<never>): value is ApiResult<never> {
  return !(value instanceof Response)
}
