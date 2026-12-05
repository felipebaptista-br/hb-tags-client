"use client"

import React, { useRef, useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { useFormStatus } from "react-dom"
import { LogOutIcon, TagIcon } from "lucide-react"
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarRail,
} from "@/components/ui/sidebar"
import { Spinner } from "@/components/ui/spinner"
import HBLogo from "@/public/assets/hb-tags-logo-branco.svg"
import PostAuthLogout from "@/services/auth/POST-auth-logout"

const brandSidebarClassName =
  "bg-brand text-brand-foreground [&_[data-sidebar=sidebar]]:bg-brand [&_[data-sidebar=sidebar]]:text-brand-foreground"

const menuButtonClassName =
  "text-brand-foreground hover:bg-white/10 hover:text-brand-foreground data-active:bg-white/15 data-active:text-brand-foreground"

export default function AppSidebar(): React.JSX.Element {
  const pathname = usePathname()

  return (
    <Sidebar collapsible="icon" className={brandSidebarClassName}>
      <SidebarHeader className="gap-3 px-4 py-5 group-data-[collapsible=icon]:px-2">
        <Image
          src={HBLogo}
          alt="HB Tags"
          width={72}
          height={72}
          className="h-10 w-auto group-data-[collapsible=icon]:h-8"
        />
        <p className="text-sm text-brand-foreground/80 group-data-[collapsible=icon]:hidden">
          Cuidado sempre por perto
        </p>
      </SidebarHeader>
      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel className="text-brand-foreground/70">Conta</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              <SidebarMenuItem>
                <SidebarMenuButton
                  isActive={pathname === "/home"}
                  tooltip="Pulseiras"
                  render={<Link href="/home" />}
                  className={menuButtonClassName}
                >
                  <TagIcon />
                  <span>Pulseiras</span>
                </SidebarMenuButton>
              </SidebarMenuItem>
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
      <SidebarFooter className="border-t border-white/15">
        <SidebarMenu>
          <SidebarMenuItem>
            <LogoutDialog />
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarFooter>
      <SidebarRail />
    </Sidebar>
  )
}

function LogoutDialog(): React.JSX.Element {
  const [open, setOpen] = useState(false)
  const pendingRef = useRef(false)

  return (
    <>
      <SidebarMenuButton
        type="button"
        tooltip="Sair"
        className={menuButtonClassName}
        onClick={() => setOpen(true)}
      >
        <LogOutIcon />
        <span>Sair</span>
      </SidebarMenuButton>
      <Dialog
        open={open}
        onOpenChange={(next) => {
          if (!pendingRef.current) {
            setOpen(next)
          }
        }}
      >
        <DialogContent
          showCloseButton={!pendingRef.current}
          className="gap-6 p-6 sm:max-w-md"
        >
          <form action={PostAuthLogout} className="flex flex-col gap-6">
            <LogoutActions pendingRef={pendingRef} onCancel={() => setOpen(false)} />
          </form>
        </DialogContent>
      </Dialog>
    </>
  )
}

function LogoutActions({
  pendingRef,
  onCancel,
}: {
  pendingRef: React.RefObject<boolean>
  onCancel: () => void
}): React.JSX.Element {
  const { pending } = useFormStatus()
  pendingRef.current = pending

  return (
    <>
      <DialogHeader className="gap-3 pr-8">
        <DialogTitle>Sair da conta?</DialogTitle>
        <DialogDescription>
          Você precisará entrar de novo para ver suas pulseiras.
        </DialogDescription>
      </DialogHeader>
      <DialogFooter className="-mx-6 -mb-6 gap-3 p-6">
        <Button type="button" variant="outline" disabled={pending} onClick={onCancel}>
          Cancelar
        </Button>
        <Button
          type="submit"
          disabled={pending}
          className="bg-brand-accent text-brand-foreground hover:bg-brand-accent/90"
        >
          {pending ? <Spinner /> : null}
          Sair
        </Button>
      </DialogFooter>
    </>
  )
}
