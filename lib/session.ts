import "server-only"

import { cookies } from "next/headers"
import { connection } from "next/server"

import { SESSION_COOKIE, sessionCookieOptions, sessionIsActive } from "@/lib/session-token"

export async function readSession(): Promise<string | null> {
  const store = await cookies()
  return store.get(SESSION_COOKIE)?.value ?? null
}

export async function setSession(token: string): Promise<void> {
  const store = await cookies()
  store.set(SESSION_COOKIE, token, sessionCookieOptions())
}

export async function clearSession(): Promise<void> {
  try {
    const store = await cookies()
    store.set(SESSION_COOKIE, "", sessionCookieOptions(0))
  } catch {
    return
  }
}

export async function readValidSession(): Promise<string | null> {
  await connection()
  const token = await readSession()
  if (!token) {
    return null
  }
  if (!sessionIsActive(token, Date.now())) {
    await clearSession()
    return null
  }
  return token
}
