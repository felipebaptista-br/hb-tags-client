import React from "react"
import Image from "next/image"
import HBLogo from "@/public/assets/hb-tags-logo-branco.svg"

const seals = ["Cadastro rápido", "Dados protegidos", "Acesso seguro"]

export default function AuthShell({ children }: { children: React.ReactNode }): React.JSX.Element {
  return (
    <div className="min-h-svh lg:grid lg:grid-cols-2">
      <aside className="flex flex-col bg-brand px-6 py-5 text-brand-foreground lg:min-h-svh lg:justify-between lg:gap-12 lg:px-16 lg:py-12">
        <div className="flex items-center gap-3 lg:block">
          <Image
            src={HBLogo}
            alt="HB Tags"
            width={72}
            height={72}
            className="h-9 w-auto lg:h-[72px]"
          />
          <p className="text-sm text-brand-foreground/80 lg:hidden">
            HB Tags · Cuidado sempre por perto
          </p>
        </div>

        <div className="hidden flex-col gap-8 lg:flex">
          <p className="text-xs tracking-[0.2em] uppercase">Identificação que cuida</p>
          <h1 className="max-w-md text-4xl font-bold leading-tight tracking-tight lg:text-5xl">
            Seus dados e seus pedidos em um só lugar.
          </h1>
          <ul className="flex flex-wrap gap-3">
            {seals.map((seal) => (
              <li
                key={seal}
                className="rounded-full border border-brand-foreground/30 px-4 py-2 text-sm"
              >
                {seal}
              </li>
            ))}
          </ul>
        </div>

        <p className="hidden text-sm text-brand-foreground/80 lg:block">
          HB Tags · Cuidado sempre por perto
        </p>
      </aside>
      <main className="flex items-center justify-center bg-cream px-6 py-10 lg:py-12">
        <div className="w-full max-w-md">{children}</div>
      </main>
    </div>
  )
}
