import { Nav } from '@/components/Nav'
import { Hero } from '@/components/Hero'
import { Problem } from '@/components/Problem'
import { WhatWeDo } from '@/components/WhatWeDo'
import { OriCore } from '@/components/OriCore'
import { BuiltFor } from '@/components/BuiltFor'
import { HowItWorks } from '@/components/HowItWorks'
import { Pricing } from '@/components/Pricing'
import { LaunchOffer } from '@/components/LaunchOffer'
import { FounderNote } from '@/components/FounderNote'
import { Faq } from '@/components/Faq'
import { FinalCta } from '@/components/FinalCta'
import { Footer } from '@/components/Footer'

export default function Home() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <Problem />
        <WhatWeDo />
        <OriCore />
        <BuiltFor />
        <HowItWorks />
        <Pricing />
        <LaunchOffer />
        <FounderNote />
        <Faq />
        <FinalCta />
      </main>
      <Footer />
    </>
  )
}
