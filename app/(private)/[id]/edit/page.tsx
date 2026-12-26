import React, { Suspense } from "react"
import Link from "next/link"
import EditForm from "@/components/tags/edit-form"
import { Skeleton } from "@/components/ui/skeleton"
import { messageForApiError, messageFromApiResult } from "@/lib/api-error-messages"
import GetCategories from "@/services/tags/GET-categories"
import GetMyTag from "@/services/tags/GET-me-tag"

interface EditPageProps {
  params: Promise<{ id: string }>
}

export default function EditPage({ params }: EditPageProps): React.JSX.Element {
  return (
    <div className="mx-auto w-full max-w-2xl px-4 pb-12">
      <Suspense fallback={<EditSkeleton />}>
        <EditLoader params={params} />
      </Suspense>
    </div>
  )
}

async function EditLoader({ params }: EditPageProps): Promise<React.JSX.Element> {
  const { id } = await params
  const [tagResult, categoriesResult] = await Promise.all([GetMyTag(id), GetCategories()])

  if (!tagResult.ok) {
    return (
      <StatusMessage
        title="Pulseira indisponível"
        description={messageFromApiResult(tagResult, "meTagGet")}
      />
    )
  }

  if (!categoriesResult.ok) {
    return (
      <StatusMessage
        title="Categorias indisponíveis"
        description={messageFromApiResult(categoriesResult, "categories")}
      />
    )
  }

  if (categoriesResult.data.categories.length === 0) {
    return (
      <StatusMessage
        title="Categorias indisponíveis"
        description={messageForApiError("unavailable", "categories")}
      />
    )
  }

  if (tagResult.data.status !== "ACTIVATED") {
    return (
      <StatusMessage
        title="Esta pulseira não pode ser editada"
        description="Só pulseiras ativas permitem alterar os dados pela conta."
      />
    )
  }

  return <EditForm tag={tagResult.data} categories={categoriesResult.data.categories} />
}

function StatusMessage({
  title,
  description,
}: {
  title: string
  description: string
}): React.JSX.Element {
  return (
    <section className="flex flex-col gap-4 rounded-3xl bg-background px-6 py-10">
      <h1 className="text-2xl font-bold tracking-tight">{title}</h1>
      <p className="text-sm text-muted-foreground">{description}</p>
      <Link href="/home" className="text-sm font-medium text-primary">
        ← Voltar para as pulseiras
      </Link>
    </section>
  )
}

function EditSkeleton(): React.JSX.Element {
  return (
    <div className="flex flex-col gap-6">
      <Skeleton className="h-4 w-24" />
      <Skeleton className="h-9 w-56" />
      <Skeleton className="h-4 w-full max-w-md" />
      <Skeleton className="h-11 w-full rounded-full" />
      <Skeleton className="h-11 w-full rounded-full" />
      <Skeleton className="h-40 w-full rounded-3xl" />
    </div>
  )
}
