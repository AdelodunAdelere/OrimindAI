'use client'

import { motion } from 'framer-motion'
import { FINAL_CTA, LINKS } from '@/lib/content'
import { Button } from '@/components/ui/Button'
import { SystemsLattice } from '@/components/SystemsLattice'

export function FinalCta() {
  return (
    <section
      id="final-cta"
      className="relative overflow-hidden"
      style={{ backgroundColor: 'var(--canvas)', padding: 'clamp(96px, 14vw, 180px) 0' }}
      aria-labelledby="final-cta-heading"
    >
      {/* Resolved lattice backdrop */}
      <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
        <SystemsLattice variant="ordered" className="w-full h-full opacity-15" />
      </div>

      {/* Green radial glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{ background: 'radial-gradient(ellipse 70% 50% at 50% 50%, rgba(255,255,255,0.05), transparent 70%)' }}
        aria-hidden="true"
      />

      {/* Particle field */}
      <div className="particle-field" aria-hidden="true" />

      {/* Hairline rules */}
      <div
        className="absolute top-0 left-0 right-0 h-px"
        style={{ background: 'linear-gradient(90deg, transparent, var(--hairline-strong), transparent)' }}
        aria-hidden="true"
      />
      <div
        className="absolute bottom-0 left-0 right-0 h-px"
        style={{ background: 'linear-gradient(90deg, transparent, var(--hairline-strong), transparent)' }}
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-[1280px] px-6 md:px-10 lg:px-16 text-center">
        {/* Status pill */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-8"
        >
          <span
            className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-[0.6rem] tracking-[0.12em] uppercase"
            style={{
              fontFamily: 'var(--font-jetbrains)',
              border: '1px solid rgba(255,255,255,0.18)',
              color: 'var(--accent)',
              backgroundColor: 'rgba(255,255,255,0.06)',
            }}
          >
            <span
              className="w-1.5 h-1.5 rounded-full"
              style={{ backgroundColor: 'var(--accent)', boxShadow: '0 0 6px var(--accent)' }}
              aria-hidden="true"
            />
            Systems Resolved
          </span>
        </motion.div>

        {/* Headline */}
        <motion.h2
          id="final-cta-heading"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.75, delay: 0.1 }}
          className="font-bold mb-5 mx-auto"
          style={{
            fontFamily: 'var(--font-sora)',
            fontSize: 'clamp(2.5rem, 7vw, 5.5rem)',
            letterSpacing: '-0.03em',
            color: 'var(--text-primary)',
            maxWidth: '800px',
            lineHeight: 1.05,
          }}
        >
          {FINAL_CTA.headline.split('.')[0]}.{' '}
          <span className="gradient-text">
            {FINAL_CTA.headline.split('.').slice(1).join('.').trim()}
          </span>
        </motion.h2>

        {/* Subheadline */}
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.65, delay: 0.2 }}
          className="mb-10 mx-auto text-lg"
          style={{
            color: 'var(--text-muted)',
            fontFamily: 'var(--font-hanken)',
            maxWidth: '480px',
          }}
        >
          {FINAL_CTA.subheadline}
        </motion.p>

        {/* Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="flex flex-wrap items-center justify-center gap-4"
        >
          <Button href={LINKS.audit} variant="primary">
            {FINAL_CTA.primaryCta}
          </Button>
          <Button href={LINKS.whatsapp} variant="secondary">
            {FINAL_CTA.secondaryCta}
          </Button>
        </motion.div>
      </div>
    </section>
  )
}
