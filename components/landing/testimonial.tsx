import React from "react"

export default function Testimonial(): React.JSX.Element {
  return (
    <section className="bg-cream px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
      <div className="mx-auto max-w-3xl text-center">
        <p className="font-sans text-5xl leading-none text-brand" aria-hidden>
          “
        </p>
        <blockquote className="mt-4 font-sans text-2xl font-bold tracking-tight text-brand sm:text-3xl sm:leading-snug">
          Minha mãe tem Alzheimer e a pulseira trouxe uma paz que eu não consigo explicar. É
          bonita, discreta e ela usa sem incômodo.
        </blockquote>
        <footer className="mt-6 text-sm text-brand">
          Ana Paula, filha da Dona Célia
          <span className="ml-2 text-foreground/45">HB Tags</span>
        </footer>
      </div>
    </section>
  )
}
