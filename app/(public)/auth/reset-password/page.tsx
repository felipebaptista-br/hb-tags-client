import React, { Suspense } from "react"
import AuthShell from "@/components/auth/auth-shell"
import ResetPasswordForm from "@/components/auth/reset-password-form"

interface ResetPasswordPageProps {
  searchParams: Promise<{ email?: string | string[]; tag_id?: string | string[] }>
}

export default function AuthResetPassword({ searchParams }: ResetPasswordPageProps): React.JSX.Element {
  return (
    <AuthShell>
      <Suspense fallback={null}>
        <ResetPassword searchParams={searchParams} />
      </Suspense>
    </AuthShell>
  )
}

async function ResetPassword({ searchParams }: ResetPasswordPageProps): Promise<React.JSX.Element> {
  const params = await searchParams
  return (
    <ResetPasswordForm email={firstQueryValue(params.email)} tagId={firstQueryValue(params.tag_id)} />
  )
}

function firstQueryValue(value: string | string[] | undefined): string | undefined {
  if (typeof value === "string" && value.length > 0) {
    return value
  }
  if (Array.isArray(value) && value[0]) {
    return value[0]
  }
  return undefined
}
