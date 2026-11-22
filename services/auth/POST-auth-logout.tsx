"use server"

import { redirect } from "next/navigation"
import { clearSession } from "@/lib/session"

export default async function PostAuthLogout(): Promise<void> {
  await clearSession()
  redirect("/auth/login-account")
}
