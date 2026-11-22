import React, { Suspense } from "react"
import AuthShell from "@/components/auth/auth-shell"
import VerifyEmailForm from "@/components/auth/verify-email-form"

interface VerifyEmailPageProps {
  searchParams: Promise<{ email?: string | string[]; tag_id?: string | string[] }>
}

export default function AuthVerifyEmail({ searchParams }: VerifyEmailPageProps): React.JSX.Element {
  return (
    <AuthShell>
      <Suspense fallback={null}>
        <VerifyEmail searchParams={searchParams} />
      </Suspense>
    </AuthShell>
  )
}

async function VerifyEmail({ searchParams }: VerifyEmailPageProps): Promise<React.JSX.Element> {
  const params = await searchParams
  return (
    <VerifyEmailForm email={firstQueryValue(params.email)} tagId={firstQueryValue(params.tag_id)} />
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
