import React from "react"
import About from "@/components/landing/about"
import Audiences from "@/components/landing/audiences"
import Faq from "@/components/landing/faq"
import Hero from "@/components/landing/hero"
import HowItWorks from "@/components/landing/how-it-works"
import Newsletter from "@/components/landing/newsletter"
import ProductPet from "@/components/landing/product-pet"
import ProductPremium from "@/components/landing/product-premium"
import ProductStandard from "@/components/landing/product-standard"
import Reveal from "@/components/landing/reveal"
import SiteFooter from "@/components/landing/site-footer"
import SiteHeader from "@/components/landing/site-header"
import Specs from "@/components/landing/specs"
import Testimonial from "@/components/landing/testimonial"
import TrustBar from "@/components/landing/trust-bar"

export default function Home(): React.JSX.Element {
  return (
    <div className="bg-cream text-foreground">
      <SiteHeader />
      <main>
        <Hero />
        <Reveal>
          <TrustBar />
        </Reveal>
        <Reveal>
          <Audiences />
        </Reveal>
        <HowItWorks />
        <Reveal>
          <ProductStandard />
        </Reveal>
        <ProductPremium />
        <Reveal>
          <ProductPet />
        </Reveal>
        <Reveal>
          <Specs />
        </Reveal>
        <Reveal>
          <About />
        </Reveal>
        <Reveal>
          <Testimonial />
        </Reveal>
        <Reveal>
          <Faq />
        </Reveal>
        <Reveal>
          <Newsletter />
        </Reveal>
      </main>
      <SiteFooter />
    </div>
  )
}
