import React, { Suspense } from "react"
import Link from "next/link"
import ActivateForm from "@/components/tags/activate-form"
import { Skeleton } from "@/components/ui/skeleton"
import { messageForApiError, messageFromApiResult } from "@/lib/api-error-messages"
import GetCategories from "@/services/tags/GET-categories"
import GetTagResolveById from "@/services/tags/GET-tag-resolve"
import type { TagAction } from "@/types/tags"

interface ActivatePageProps {
  params: Promise<{ id: string }>
}

export default function ActivatePage({ params }: ActivatePageProps): React.JSX.Element {
  return (
    <div className="mx-auto w-full max-w-2xl px-4 pb-12">
      <Suspense fallback={<ActivateSkeleton />}>
        <ActivateLoader params={params} />
      </Suspense>
    </div>
  )
}

async function ActivateLoader({ params }: ActivatePageProps): Promise<React.JSX.Element> {
  const { id } = await params
  const [resolveResult, categoriesResult] = await Promise.all([
    GetTagResolveById(id),
    GetCategories(),
  ])

  if (!resolveResult.ok) {
    return (
      <StatusMessage
        title="Pulseira indisponível"
        description={messageFromApiResult(resolveResult, "tagResolve")}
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

  if (resolveResult.data.action !== "activate") {
    const copy = actionMessage(resolveResult.data.action)
    return <StatusMessage title={copy.title} description={copy.description} />
  }

  return <ActivateForm tagId={id} categories={categoriesResult.data.categories} />
}

function actionMessage(action: TagAction): { title: string; description: string } {
  switch (action) {
    case "informations":
      return {
        title: "Esta pulseira já está ativa",
        description: "Ela já foi ativada e não passa mais por esta etapa.",
      }
    case "suspended":
      return {
        title: "Esta pulseira está suspensa",
        description: "Pulseiras suspensas não podem ser ativadas de novo.",
      }
    case "lost":
      return {
        title: "Esta pulseira está marcada como perdida",
        description: "Pulseiras perdidas não podem ser ativadas por aqui.",
      }
    default:
      return {
        title: "Pulseira não encontrada",
        description: "Não encontramos uma pulseira com este identificador.",
      }
  }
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

function ActivateSkeleton(): React.JSX.Element {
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
