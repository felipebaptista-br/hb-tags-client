import React from "react"
import Image from "next/image"
import Link from "next/link"
import HBLogo from "@/public/assets/hb-tags-logo-branco.svg"

const columns = [
  {
    title: "Comprar",
    links: [
      { href: "/#pedido", label: "Padrão 1" },
      { href: "/#padrao-2", label: "Padrão 2" },
      { href: "/#infantil", label: "Infantil" },
      { href: "/#premium", label: "Premium" },
      { href: "/#tag-pet", label: "Tag Pet" },
      { href: "/#pedido", label: "Fazer pedido" },
    ],
  },
  {
    title: "A HB Tags",
    links: [
      { href: "/#quem-somos", label: "Quem somos" },
      { href: "/#como-funciona", label: "Como funciona" },
      { href: "/#especificacoes", label: "Especificações" },
      { href: "#", label: "Blog" },
    ],
  },
  {
    title: "Ajuda",
    links: [
      { href: "/#duvidas", label: "Perguntas frequentes" },
      { href: "/#duvidas", label: "Fale com a gente" },
      { href: "/#duvidas", label: "Trocas e devoluções" },
      { href: "/frete", label: "Frete e entrega" },
      { href: "/politica-de-privacidade", label: "Política de Privacidade" },
    ],
  },
]

export default function SiteFooter(): React.JSX.Element {
  return (
    <footer className="bg-brand text-brand-foreground">
      <div className="mx-auto grid w-full max-w-6xl gap-10 px-4 py-14 sm:px-6 lg:grid-cols-[1.2fr_2fr] lg:px-8">
        <div className="flex flex-col gap-4">
          <Image src={HBLogo} alt="HB Tags" width={64} height={64} className="h-12 w-auto" />
          <p className="max-w-xs text-sm leading-relaxed text-brand-foreground/75">
            Pulseiras de identificação com QR code que ajudam idosos, crianças, neurodivergentes,
            pets e esportistas a encontrar o caminho de volta.
          </p>
        </div>

        <div className="grid gap-8 sm:grid-cols-3">
          {columns.map((column) => (
            <div key={column.title}>
              <p className="text-sm font-semibold">{column.title}</p>
              <ul className="mt-4 flex flex-col gap-2.5">
                {column.links.map((link) => (
                  <li key={`${column.title}-${link.label}`}>
                    <a
                      href={link.href}
                      className="text-sm text-brand-foreground/70 transition-colors hover:text-brand-foreground"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      <div className="border-t border-brand-foreground/15">
        <div className="mx-auto flex w-full max-w-6xl flex-col gap-2 px-4 py-5 text-xs text-brand-foreground/55 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
          <p>© 2025 HB Tags. Feito com cuidado no Brasil.</p>
          <Link href="/auth/login-account" className="hover:text-brand-foreground">
            Área do cliente
          </Link>
        </div>
      </div>
    </footer>
  )
}
