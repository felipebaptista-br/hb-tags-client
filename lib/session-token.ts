export const SESSION_COOKIE = "hb_session"

export const SESSION_MAX_AGE_SECONDS = 7 * 24 * 60 * 60

export interface SessionClaims {
  sub: string
  iat: number
  exp: number
}

export function sessionCookieOptions(maxAge = SESSION_MAX_AGE_SECONDS): {
  httpOnly: true
  sameSite: "lax"
  path: string
  maxAge: number
  secure: boolean
} {
  return {
    httpOnly: true,
    sameSite: "lax",
    path: "/",
    maxAge,
    secure: process.env.NODE_ENV === "production",
  }
}

export function readSessionClaims(token: string): SessionClaims | null {
  const parts = token.split(".")
  if (parts.length !== 3 || parts.some((part) => part.length === 0)) {
    return null
  }

  try {
    const payload: unknown = JSON.parse(Buffer.from(parts[1], "base64url").toString("utf8"))
    if (typeof payload !== "object" || payload === null) {
      return null
    }

    const claims = payload as Record<string, unknown>
    if (typeof claims.sub !== "string" || claims.sub.length === 0) {
      return null
    }
    if (typeof claims.exp !== "number" || !Number.isFinite(claims.exp)) {
      return null
    }
    if (typeof claims.iat !== "number" || !Number.isFinite(claims.iat)) {
      return null
    }

    return { sub: claims.sub, iat: claims.iat, exp: claims.exp }
  } catch {
    return null
  }
}

export function sessionIsActive(token: string, now: number): boolean {
  const claims = readSessionClaims(token)
  if (!claims) {
    return false
  }
  return Math.floor(now / 1000) <= claims.exp
}

export function accountDestination(tagId?: string): string {
  if (!tagId) {
    return "/home"
  }
  return `/${encodeURIComponent(tagId)}/activate`
}
