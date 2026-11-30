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
import HBLogo from "@/public/assets/hb-tags-logo-bordo.svg"

const navLinks = [
  { href: "#para-quem", label: "Para quem" },
  { href: "#como-funciona", label: "Como funciona" },
  { href: "#premium", label: "Premium" },
  { href: "#tag-pet", label: "Tag Pet" },
  { href: "#quem-somos", label: "Quem somos" },
  { href: "#duvidas", label: "Dúvidas" },
]

export default function SiteHeader(): React.JSX.Element {
  const [menuOpen, setMenuOpen] = useState(false)
  const [bagOpen, setBagOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 border-b border-black/5 bg-white">
      <div className="mx-auto flex h-[4.5rem] w-full max-w-6xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <Link href="/" className="shrink-0" aria-label="HB Tags, início">
          <Image src={HBLogo} alt="HB Tags" width={56} height={56} className="h-11 w-auto" />
        </Link>

        <nav className="hidden items-center gap-7 lg:flex">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-brand/90 transition-colors hover:text-brand"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2 sm:gap-3">
          <Link
            href="/auth/login-account"
            className="hidden items-center gap-1.5 text-sm font-medium text-brand transition-colors hover:text-brand/80 sm:inline-flex"
          >
            <UserRoundIcon className="size-4" />
            Entrar
          </Link>
          <Button
            nativeButton={false}
            render={<a href="#pedido" />}
            className="hidden h-9 rounded-full bg-brand px-4 text-brand-foreground hover:bg-brand-accent sm:inline-flex"
          >
            Fazer pedido
          </Button>

          <Sheet open={bagOpen} onOpenChange={setBagOpen}>
            <SheetTrigger
              render={
                <button
                  type="button"
                  className="relative inline-flex items-center gap-1.5 text-sm font-medium text-brand transition-colors hover:text-brand/80"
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
              <span className="hidden md:inline">Sacola</span>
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
                  render={<a href="#pedido" />}
                  className="mt-2 h-11 rounded-full bg-brand px-6 text-brand-foreground hover:bg-brand-accent"
                  onClick={() => setBagOpen(false)}
                >
                  Ver pulseiras
                </Button>
              </div>
            </SheetContent>
          </Sheet>

          <Sheet open={menuOpen} onOpenChange={setMenuOpen}>
            <SheetTrigger
              render={
                <Button
                  variant="ghost"
                  size="icon"
                  className="lg:hidden text-brand"
                  aria-label="Abrir menu"
                />
              }
            >
              <MenuIcon />
            </SheetTrigger>
            <SheetContent side="right" className="bg-cream">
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
                <Button
                  nativeButton={false}
                  render={<a href="#pedido" />}
                  className="mt-2 h-11 rounded-full bg-brand text-brand-foreground hover:bg-brand-accent"
                  onClick={() => setMenuOpen(false)}
                >
                  Fazer pedido
                </Button>
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  )
}
