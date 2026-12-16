"use client"

import React from "react"
import { ArrowRightIcon, PlusIcon } from "lucide-react"
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import { Button } from "@/components/ui/button"

const supportEmail = "contato@hbtags.com.br"

const faqs: { question: string; answer: React.ReactNode }[] = [
  {
    question: "Como funciona a pulseira de identificação?",
    answer:
      "Cada pulseira tem um QR code exclusivo. Ao receber a sua, basta escanear o código e cadastrar as informações de quem vai usá-la. Depois disso, qualquer pessoa que escanear o mesmo QR será levada para a página com os dados que você cadastrou.",
  },
  {
    question: "As informações podem ser alteradas?",
    answer: (
      <>
        Por enquanto, para alterar as informações cadastradas, entre em contato com o suporte em{" "}
        <a
          href={`mailto:${supportEmail}`}
          className="font-medium text-brand underline underline-offset-2"
        >
          {supportEmail}
        </a>
        . Em breve você poderá editar tudo pela sua conta.
      </>
    ),
  },
  {
    question: "Preciso pagar mensalidade ou instalar um aplicativo?",
    answer:
      "Não. A HB Tags não exige mensalidade nem aplicativo. O cadastro e a consulta das informações são feitos pelo navegador ao escanear o QR code.",
  },
  {
    question: "Quais informações posso cadastrar?",
    answer:
      "Você pode cadastrar nome, telefone de emergência e informações importantes, como alergias, tipo sanguíneo ou condições de saúde. Esses dados ficam na página vinculada ao QR code da pulseira.",
  },
  {
    question: "Quais modelos e tamanhos existem?",
    answer:
      "Há cinco modelos: Padrão 1 e Padrão 2 (adulto, PVC vermelho ou preto), Infantil (PVC vermelho), Premium (silicone preto com placa de aço) e Tag Pet (em breve). Os modelos em PVC e a Premium são ajustáveis.",
  },
  {
    question: "A pulseira pode molhar?",
    answer:
      "Sim. As pulseiras em PVC emborrachado (Padrão 1, Padrão 2 e Infantil) e a Premium em silicone com placa de aço foram pensadas para o uso diário e resistem ao contato com água no dia a dia.",
  },
  {
    question: "Qual é a diferença entre os modelos Padrão e a Premium?",
    answer:
      "Padrão 1 e Padrão 2 são em PVC emborrachado (a Padrão 2 tem área redonda para o QR). A Infantil é a versão em PVC vermelho para pulsos menores. A Premium usa silicone preto com placa exclusiva em aço inoxidável e acompanha caixa especial para presente. Todas cumprem a mesma função de identificação.",
  },
  {
    question: "O que acontece quando alguém escaneia o QR code?",
    answer:
      "Depois que o cadastro inicial é concluído, qualquer leitura do QR code abre a página de identificação com as informações cadastradas, facilitando o contato com a família ou responsável.",
  },
]

export default function Faq(): React.JSX.Element {
  return (
    <section id="duvidas" className="scroll-mt-24 bg-cream py-16 sm:py-20">
      <div className="mx-auto grid w-full max-w-6xl gap-10 px-4 sm:px-6 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16 lg:px-8">
        <div className="flex flex-col gap-4">
          <p className="text-xs font-semibold tracking-[0.18em] text-brand uppercase">
            Perguntas frequentes
          </p>
          <h2 className="font-sans text-3xl font-bold tracking-tight text-brand sm:text-4xl">
            Tudo o que você precisa saber.
          </h2>
          <p className="max-w-sm text-sm leading-relaxed text-foreground/65">
            Reunimos as principais dúvidas para deixar sua escolha mais simples e tranquila.
          </p>
          <Button
            nativeButton={false}
            render={<a href="#pedido" />}
            className="mt-2 h-11 w-fit rounded-full bg-brand px-5 text-brand-foreground hover:bg-brand-accent"
          >
            Escolher minha pulseira
            <ArrowRightIcon />
          </Button>
        </div>

        <Accordion className="w-full">
          {faqs.map((faq, index) => (
            <AccordionItem key={faq.question} value={`faq-${index}`} className="border-brand/15">
              <AccordionTrigger className="py-5 hover:no-underline **:data-[slot=accordion-trigger-icon]:hidden">
                <span className="flex flex-1 items-start gap-4 pr-4 text-left">
                  <span className="mt-0.5 text-xs font-medium text-foreground/45">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span className="text-base font-semibold text-brand">{faq.question}</span>
                </span>
                <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-blush-muted text-brand transition-transform group-aria-expanded/accordion-trigger:rotate-45">
                  <PlusIcon className="size-4" />
                </span>
              </AccordionTrigger>
              <AccordionContent className="pb-5 pl-10 text-sm leading-relaxed text-foreground/70">
                {faq.answer}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  )
}
