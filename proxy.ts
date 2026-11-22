import { NextResponse, type NextRequest } from "next/server"

import { SESSION_COOKIE, sessionCookieOptions, sessionIsActive } from "@/lib/session-token"

export function proxy(request: NextRequest) {
  const tagId = activateTagId(request.nextUrl.pathname)
  const token = request.cookies.get(SESSION_COOKIE)?.value
  const invalid = Boolean(token) && !sessionIsActive(token ?? "", Date.now())

  if (tagId && (!token || invalid)) {
    const url = request.nextUrl.clone()
    url.pathname = "/auth/login-account"
    url.search = ""
    url.searchParams.set("tag_id", tagId)
    const response = NextResponse.redirect(url)
    if (invalid) {
      expireSession(response)
    }
    return response
  }

  if (invalid) {
    const response = NextResponse.next()
    expireSession(response)
    return response
  }

  if (token && isAuthPath(request.nextUrl.pathname)) {
    return NextResponse.redirect(new URL("/home", request.url))
  }

  return NextResponse.next()
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)"],
}

function isAuthPath(pathname: string): boolean {
  return /^\/auth\/(login-account|create-account|verify-email|forgot-password|reset-password)\/?$/.test(pathname)
}

function activateTagId(pathname: string): string | null {
  const match = /^\/([^/]+)\/activate\/?$/.exec(pathname)
  return match?.[1] ?? null
}

function expireSession(response: NextResponse): void {
  response.cookies.set(SESSION_COOKIE, "", sessionCookieOptions(0))
}
