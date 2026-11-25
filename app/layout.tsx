import type { Metadata } from "next"
import { Fraunces, Geist_Mono, Manrope } from "next/font/google"
import "./globals.css"
import { cn } from "@/lib/utils"

const manrope = Manrope({ subsets: ["latin"], variable: "--font-sans" })
const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-fraunces",
})
const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
})

export const metadata: Metadata = {
  title: "HB Tags — Identificação que cuida",
  description:
    "Pulseiras de identificação com QR code para idosos, crianças, pets e esportistas. Cadastre informações de emergência e ajude quem você ama a voltar para casa com segurança.",
}

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="pt-BR"
      className={cn(
        "h-full antialiased font-sans",
        manrope.variable,
        fraunces.variable,
        geistMono.variable,
      )}
    >
      <body className="flex min-h-full flex-col">{children}</body>
    </html>
  )
}
