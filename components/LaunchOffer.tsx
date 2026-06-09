'use client'

import { motion } from 'framer-motion'
import { LAUNCH_OFFER, LINKS } from '@/lib/content'
import { Button } from '@/components/ui/Button'

function AbstractNodeGlow() {
  return (
    <div className="relative w-[220px] h-[180px] flex-shrink-0" aria-hidden="true">
      {/* Central glow */}
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-24 h-24 rounded-full"
        style={{ background: 'radial-gradient(circle, rgba(255,255,255,0.14), rgba(180,180,190,0.06), transparent 70%)', filter: 'blur(8px)' }}
      />
      {/* SVG circuit motif */}
      <svg width="220" height="180" viewBox="0 0 220 180" fill="none" xmlns="http://www.w3.org/2000/svg">
        {/* Central node */}
        <circle cx="110" cy="90" r="22" fill="rgba(20,20,23,0.8)" stroke="rgba(255,255,255,0.40)" strokeWidth="1.5" />
        <circle cx="110" cy="90" r="14" fill="rgba(255,255,255,0.06)" stroke="rgba(255,255,255,0.20)" strokeWidth="1" />
        <circle cx="110" cy="90" r="5" fill="rgba(255,255,255,0.75)" />
        {/* Outer glow ring */}
        <circle cx="110" cy="90" r="32" stroke="rgba(255,255,255,0.08)" strokeWidth="1" strokeDasharray="4 6" />

        {/* Radial lines */}
        <line x1="110" y1="58" x2="110" y2="30" stroke="rgba(255,255,255,0.20)" strokeWidth="1" />
        <line x1="110" y1="122" x2="110" y2="150" stroke="rgba(255,255,255,0.20)" strokeWidth="1" />
        <line x1="78" y1="90" x2="40" y2="90" stroke="rgba(255,255,255,0.20)" strokeWidth="1" />
        <line x1="142" y1="90" x2="180" y2="90" stroke="rgba(196,200,206,0.18)" strokeWidth="1" />
        <line x1="87" y1="67" x2="60" y2="40" stroke="rgba(255,255,255,0.13)" strokeWidth="1" />
        <line x1="133" y1="67" x2="160" y2="40" stroke="rgba(196,200,206,0.13)" strokeWidth="1" />

        {/* Peripheral nodes */}
        <circle cx="110" cy="24" r="5" fill="rgba(255,255,255,0.35)" stroke="rgba(255,255,255,0.22)" strokeWidth="1" />
        <circle cx="110" cy="156" r="5" fill="rgba(255,255,255,0.25)" stroke="rgba(255,255,255,0.16)" strokeWidth="1" />
        <circle cx="34" cy="90" r="5" fill="rgba(255,255,255,0.35)" stroke="rgba(255,255,255,0.22)" strokeWidth="1" />
        <circle cx="186" cy="90" r="5" fill="rgba(196,200,206,0.40)" stroke="rgba(196,200,206,0.22)" strokeWidth="1" />
        <circle cx="53" cy="33" r="4" fill="rgba(255,255,255,0.25)" />
        <circle cx="167" cy="33" r="4" fill="rgba(196,200,206,0.25)" />
      </svg>
    </div>
  )
}

export function LaunchOffer() {
  return (
    <section
      id="audit"
      style={{ backgroundColor: 'var(--canvas-2)', padding: 'clamp(96px, 12vw, 160px) 0' }}
      aria-labelledby="launch-offer-heading"
    >
      <div className="mx-auto max-w-[1280px] px-6 md:px-10 lg:px-16">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="relative rounded-[24px] overflow-hidden"
          style={{
            backgroundColor: 'var(--surface-2)',
            border: '1px solid rgba(255,255,255,0.16)',
            boxShadow: '0 32px 80px rgba(0,0,0,0.4), 0 0 60px rgba(255,255,255,0.04)',
          }}
        >
          {/* Top gradient border */}
          <div
            className="absolute top-0 left-0 right-0 h-[1.5px]"
            style={{ background: 'linear-gradient(90deg, transparent 0%, rgba(255,255,255,0.45) 30%, rgba(196,200,206,0.35) 70%, transparent 100%)' }}
            aria-hidden="true"
          />

          {/* Edge glow */}
          <div
            className="absolute inset-0 pointer-events-none"
            style={{ background: 'radial-gradient(ellipse 60% 40% at 30% 0%, rgba(255,255,255,0.04), transparent 70%)' }}
            aria-hidden="true"
          />

          <div className="relative px-8 py-12 md:px-14 md:py-16 lg:px-20 lg:py-20">
            <div className="grid lg:grid-cols-[1fr_auto] gap-10 lg:gap-16 items-center">

              {/* Copy */}
              <div>
                <div className="mb-5">
                  <span
                    className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-[0.6rem] tracking-[0.12em] uppercase"
                    style={{
                      fontFamily: 'var(--font-jetbrains)',
                      border: '1px solid rgba(255,255,255,0.22)',
                      color: 'var(--accent)',
                      backgroundColor: 'rgba(255,255,255,0.06)',
                    }}
                  >
                    <span className="w-1.5 h-1.5 rounded-full animate-pulse" style={{ backgroundColor: 'var(--accent)' }} />
                    Launch Offer
                  </span>
                </div>

                <h2
                  id="launch-offer-heading"
                  className="font-bold mb-5"
                  style={{
                    fontFamily: 'var(--font-sora)',
                    fontSize: 'clamp(1.75rem, 4vw, 2.75rem)',
                    letterSpacing: '-0.025em',
                    color: 'var(--text-primary)',
                  }}
                >
                  {LAUNCH_OFFER.title}
                </h2>

                <p className="text-base mb-4 leading-relaxed" style={{ color: 'var(--text-muted)', fontFamily: 'var(--font-hanken)' }}>
                  {LAUNCH_OFFER.body}
                </p>

                {/* Item chips */}
                <div className="flex flex-wrap gap-2 mb-6">
                  {LAUNCH_OFFER.items.map(item => (
                    <span
                      key={item}
                      className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium"
                      style={{
                        fontFamily: 'var(--font-hanken)',
                        border: '1px solid rgba(255,255,255,0.16)',
                        color: 'var(--accent)',
                        backgroundColor: 'rgba(255,255,255,0.04)',
                      }}
                    >
                      <span className="w-1 h-1 rounded-full" style={{ backgroundColor: 'var(--accent)', opacity: 0.8 }} aria-hidden="true" />
                      {item}
                    </span>
                  ))}
                </div>

                <p className="text-sm leading-relaxed" style={{ color: 'var(--text-faint)', fontFamily: 'var(--font-hanken)' }}>
                  {LAUNCH_OFFER.closing}
                </p>
              </div>

              {/* Right: CTA + abstract lattice */}
              <div className="flex flex-col items-start lg:items-center gap-6">
                <AbstractNodeGlow />
                <Button href={LINKS.audit} variant="primary" className="whitespace-nowrap">
                  {LAUNCH_OFFER.cta}
                </Button>
                <span
                  className="text-[0.65rem] tracking-[0.1em] uppercase"
                  style={{ fontFamily: 'var(--font-jetbrains)', color: 'var(--text-faint)' }}
                >
                  No commitment required
                </span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
