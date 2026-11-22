import "server-only"

import { readValidSession } from "@/lib/session"

export async function authenticatedHeaders(): Promise<Headers | null> {
  const token = await readValidSession()
  if (!token) {
    return null
  }

  return new Headers({
    "Content-Type": "application/json",
    Authorization: `Bearer ${token}`,
  })
}
