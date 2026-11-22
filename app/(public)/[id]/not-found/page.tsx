import React, { Suspense } from "react"
import Link from "next/link"
import Image from "next/image"
import HBLogo from "@/public/assets/hb-tags-logo-branco.svg"
import { Button } from "@/components/ui/button"

interface NotFoundPageProps {
  params: Promise<{ id: string }>
}

function RetryButton(): React.JSX.Element {
  return <Button variant="secondary">Tentar novamente</Button>
}

async function RetryLink({ params }: NotFoundPageProps): Promise<React.JSX.Element> {
  const { id } = await params

  return (
    <Button variant="secondary">
      <Link href={`/${id}`}>Tentar novamente</Link>
    </Button>
  )
}

export default function NotFoundPage({ params }: NotFoundPageProps): React.JSX.Element {
  return (
    <div className="flex min-h-svh w-full flex-col items-center justify-center gap-5 bg-brand px-6 text-brand-foreground">
      <Image src={HBLogo} alt="HB Tags Logo" width={70} height={70} />
      <h1 className="text-base font-bold">Pulseira não encontrada</h1>
      <p className="w-full max-w-md text-center text-sm">
        A Pulseira que você está tentando acessar não foi encontrada.
      </p>
      <Suspense fallback={<RetryButton />}>
        <RetryLink params={params} />
      </Suspense>
    </div>
  )
}
