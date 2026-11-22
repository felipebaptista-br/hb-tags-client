import React, { Suspense } from "react"
import AuthShell from "@/components/auth/auth-shell"
import ForgotPasswordForm from "@/components/auth/forgot-password-form"

interface ForgotPasswordPageProps {
  searchParams: Promise<{ tag_id?: string | string[] }>
}

export default function AuthForgotPassword({ searchParams }: ForgotPasswordPageProps): React.JSX.Element {
  return (
    <AuthShell>
      <Suspense fallback={null}>
        <ForgotPassword searchParams={searchParams} />
      </Suspense>
    </AuthShell>
  )
}

async function ForgotPassword({ searchParams }: ForgotPasswordPageProps): Promise<React.JSX.Element> {
  const params = await searchParams
  return <ForgotPasswordForm tagId={firstQueryValue(params.tag_id)} />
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
