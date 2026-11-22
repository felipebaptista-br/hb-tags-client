import React, { Suspense } from "react"
import AuthShell from "@/components/auth/auth-shell"
import CreateAccountForm from "@/components/auth/create-account-form"

interface CreateAccountPageProps {
  searchParams: Promise<{ tag_id?: string | string[] }>
}

export default function AuthCreateAccount({ searchParams }: CreateAccountPageProps): React.JSX.Element {
  return (
    <AuthShell>
      <Suspense fallback={null}>
        <CreateAccount searchParams={searchParams} />
      </Suspense>
    </AuthShell>
  )
}

async function CreateAccount({ searchParams }: CreateAccountPageProps): Promise<React.JSX.Element> {
  const params = await searchParams
  return <CreateAccountForm tagId={firstQueryValue(params.tag_id)} />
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
