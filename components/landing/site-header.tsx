"use client"

import React, { useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { MenuIcon, ShoppingBagIcon, UserRoundIcon } from "lucide-react"
import { Button } from "@/components/ui/button"
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet"
import HBLogoWhite from "@/public/assets/hb-tags-logo-branco.svg"

const navLinks = [
  { href: "/#para-quem", label: "Para quem" },
  { href: "/#como-funciona", label: "Como funciona" },
  { href: "/#pedido", label: "Padrão 1" },
  { href: "/#padrao-2", label: "Padrão 2" },
  { href: "/#infantil", label: "Infantil" },
  { href: "/#premium", label: "Premium" },
  { href: "/#tag-pet", label: "Tag Pet" },
  { href: "/#quem-somos", label: "Quem somos" },
  { href: "/#duvidas", label: "Dúvidas" },
]

export default function SiteHeader(): React.JSX.Element {
  const [menuOpen, setMenuOpen] = useState(false)
  const [bagOpen, setBagOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 bg-blush/85 backdrop-blur-md">
      <div className="mx-auto grid h-[4.75rem] w-full max-w-6xl grid-cols-3 items-center px-4 sm:px-6 lg:px-8">
        <div className="justify-self-start">
          <Sheet open={menuOpen} onOpenChange={setMenuOpen}>
            <SheetTrigger
              render={
                <Button
                  variant="ghost"
                  size="icon"
                  className="text-brand hover:bg-brand/5"
                  aria-label="Abrir menu"
                />
              }
            >
              <MenuIcon className="size-6" />
            </SheetTrigger>
            <SheetContent side="left" className="bg-cream">
              <SheetHeader>
                <SheetTitle className="text-brand">Menu</SheetTitle>
              </SheetHeader>
              <nav className="mt-6 flex flex-col gap-4 px-4">
                {navLinks.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    className="text-base font-medium text-brand"
                    onClick={() => setMenuOpen(false)}
                  >
                    {link.label}
                  </a>
                ))}
                <Link
                  href="/auth/login-account"
                  className="text-base font-medium text-brand"
                  onClick={() => setMenuOpen(false)}
                >
                  Entrar
                </Link>
              </nav>
            </SheetContent>
          </Sheet>
        </div>

        <Link
          href="/"
          className="justify-self-center rounded-2xl bg-brand px-4 py-2 shadow-sm sm:px-5 sm:py-2.5"
          aria-label="HB Tags, início"
        >
          <Image
            src={HBLogoWhite}
            alt="HB Tags"
            width={72}
            height={40}
            className="h-8 w-auto sm:h-9"
            priority
          />
        </Link>

        <div className="flex items-center justify-self-end gap-1 sm:gap-2">
          <Link
            href="/auth/login-account"
            className="inline-flex size-10 items-center justify-center rounded-full text-brand transition-colors hover:bg-brand/5"
            aria-label="Entrar"
          >
            <UserRoundIcon className="size-5" />
          </Link>

          <Sheet open={bagOpen} onOpenChange={setBagOpen}>
            <SheetTrigger
              render={
                <button
                  type="button"
                  className="relative inline-flex size-10 items-center justify-center rounded-full text-brand transition-colors hover:bg-brand/5"
                  aria-label="Abrir sacola com 0 itens"
                />
              }
            >
              <span className="relative inline-flex">
                <ShoppingBagIcon className="size-5" />
                <span className="absolute -top-1.5 -right-2 flex size-4 items-center justify-center rounded-full bg-brand text-[10px] font-semibold text-brand-foreground">
                  0
                </span>
              </span>
            </SheetTrigger>
            <SheetContent side="right" className="bg-cream">
              <SheetHeader>
                <SheetTitle className="text-brand">Sua sacola ( 0 )</SheetTitle>
              </SheetHeader>
              <div className="flex flex-1 flex-col items-center justify-center gap-4 px-6 py-12 text-center">
                <ShoppingBagIcon className="size-10 text-brand/40" />
                <div className="flex flex-col gap-1">
                  <p className="text-base font-semibold text-brand">Sua sacola está vazia</p>
                  <p className="text-sm text-foreground/65">Vamos encontrar a pulseira certa?</p>
                </div>
                <Button
                  nativeButton={false}
                  render={<a href="/#pedido" />}
                  className="mt-2 h-11 rounded-full bg-brand px-6 text-brand-foreground hover:bg-brand-accent"
                  onClick={() => setBagOpen(false)}
                >
                  Ver pulseiras
                </Button>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  )
}
