import React, { Suspense } from "react";
import Image from "next/image";
import HBLogo from "@/public/assets/hb-tags-logo-branco.svg";
import GetTagResolveById from "@/services/tags/GET-tag-resolve";
import { Spinner } from "@/components/ui/spinner";
import { redirect } from "next/navigation";

interface IdProcessingProps {
  params: Promise<{ id: string }>
}

function ProcessingScreen(): React.JSX.Element {
  return (
    <div className="flex min-h-svh w-full flex-col items-center justify-center gap-5 bg-brand px-6 text-brand-foreground">
      <Image src={HBLogo} alt="HB Tags Logo" width={70} height={70} />
      <h1 className="text-base font-bold">Identificando sua pulseira...</h1>
      <Spinner className="w-12 h-12" />
    </div>
  )
}

async function ResolveTag({ params }: IdProcessingProps): Promise<React.JSX.Element> {
  const { id } = await params;
  const tag = await GetTagResolveById(id);

  if (!tag.ok) {
    return <ProcessingScreen />
  }

  switch (tag.data.action) {
    case "activate":
      redirect(`/${id}/activate`)
    case "informations":
      redirect(`/${id}/informations`)
    case "lost":
      redirect(`/${id}/lost`)
    case "suspended":
      redirect(`/${id}/suspended`)
    case "not_found":
      redirect(`/${id}/not-found`)
  }
}

export default function IdProcessing({ params }: IdProcessingProps): React.JSX.Element {
  return (
    <Suspense fallback={<ProcessingScreen />}>
      <ResolveTag params={params} />
    </Suspense>
  )
}
