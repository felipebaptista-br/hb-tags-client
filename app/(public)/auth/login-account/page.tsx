import React, { Suspense } from "react"
import AuthShell from "@/components/auth/auth-shell"
import LoginAccountForm from "@/components/auth/login-account-form"

interface LoginAccountPageProps {
  searchParams: Promise<{ tag_id?: string | string[] }>
}

export default function AuthLoginAccount({ searchParams }: LoginAccountPageProps): React.JSX.Element {
  return (
    <AuthShell>
      <Suspense fallback={null}>
        <LoginAccount searchParams={searchParams} />
      </Suspense>
    </AuthShell>
  )
}

async function LoginAccount({ searchParams }: LoginAccountPageProps): Promise<React.JSX.Element> {
  const params = await searchParams
  return <LoginAccountForm tagId={firstQueryValue(params.tag_id)} />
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
