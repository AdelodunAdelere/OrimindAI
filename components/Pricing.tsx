'use client'

import { motion } from 'framer-motion'
import { Check } from 'lucide-react'
import { PRICING, LINKS } from '@/lib/content'
import { SectionLabel } from '@/components/ui/SectionLabel'
import { Button } from '@/components/ui/Button'

export function Pricing() {
  return (
    <section
      id="pricing"
      style={{ backgroundColor: 'var(--canvas)', padding: 'clamp(96px, 12vw, 160px) 0' }}
      aria-labelledby="pricing-heading"
    >
      <div className="mx-auto max-w-[1280px] px-6 md:px-10 lg:px-16">

        {/* Header */}
        <div className="text-center max-w-[640px] mx-auto mb-16">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="flex justify-center mb-5"
          >
            <SectionLabel number="07">Pricing</SectionLabel>
          </motion.div>

          <motion.h2
            id="pricing-heading"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.65, delay: 0.08 }}
            className="font-bold mb-4"
            style={{
              fontFamily: 'var(--font-sora)',
              fontSize: 'clamp(1.75rem, 4vw, 3rem)',
              letterSpacing: '-0.025em',
              color: 'var(--text-primary)',
            }}
          >
            {PRICING.heading}
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.16 }}
            className="text-base leading-relaxed"
            style={{ color: 'var(--text-muted)', fontFamily: 'var(--font-hanken)' }}
          >
            {PRICING.subheadline}
          </motion.p>
        </div>

        {/* Tier cards */}
        <div className="grid lg:grid-cols-3 gap-5 mb-10 items-start">
          {PRICING.tiers.map((tier, i) => (
            <motion.div
              key={tier.name}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.65, delay: i * 0.1 }}
              className="relative flex flex-col rounded-[18px] overflow-hidden"
              style={{
                backgroundColor: tier.featured ? 'var(--surface-2)' : 'var(--surface)',
                border: tier.featured
                  ? '1px solid rgba(255,255,255,0.28)'
                  : '1px solid var(--border)',
                boxShadow: tier.featured
                  ? '0 32px 80px rgba(0,0,0,0.5), 0 0 40px rgba(255,255,255,0.06)'
                  : '0 24px 60px rgba(0,0,0,0.3)',
                transform: tier.featured ? 'translateY(-8px)' : undefined,
              }}
            >
              {/* Top accent for featured */}
              {tier.featured && (
                <>
                  <div
                    className="absolute top-0 left-0 right-0 h-[2px]"
                    style={{ background: 'linear-gradient(90deg, transparent, var(--accent), var(--accent-2), transparent)' }}
                    aria-hidden="true"
                  />
                  <div
                    className="absolute inset-x-0 top-0 h-40 pointer-events-none"
                    style={{ background: 'radial-gradient(50% 80% at 50% 0%, rgba(255,255,255,0.05), transparent)' }}
                    aria-hidden="true"
                  />
                </>
              )}

              <div className="relative p-6 flex-1 flex flex-col">
                {/* Tier name + badge */}
                <div className="flex items-start justify-between gap-3 mb-4">
                  <span
                    className="text-[0.6rem] tracking-[0.14em] uppercase font-medium"
                    style={{ fontFamily: 'var(--font-jetbrains)', color: 'var(--text-faint)' }}
                  >
                    {tier.name}
                  </span>
                  {'badge' in tier && tier.badge && (
                    <span
                      className="inline-flex items-center px-2.5 py-0.5 rounded-full text-[0.6rem] tracking-[0.08em] uppercase font-semibold"
                      style={{
                        fontFamily: 'var(--font-jetbrains)',
                        color: 'var(--on-accent)',
                        background: 'linear-gradient(90deg, var(--accent), var(--accent-2))',
                      }}
                    >
                      {tier.badge}
                    </span>
                  )}
                </div>

                <h3
                  className="font-semibold mb-1"
                  style={{
                    fontFamily: 'var(--font-sora)',
                    fontSize: '1.1rem',
                    color: 'var(--text-primary)',
                    letterSpacing: '-0.01em',
                    lineHeight: 1.3,
                  }}
                >
                  {tier.descriptor}
                </h3>

                <p
                  className="text-xs mb-5"
                  style={{ color: 'var(--text-faint)', fontFamily: 'var(--font-hanken)' }}
                >
                  {tier.tagline}
                </p>

                {/* Problem tag
                <div
                  className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full mb-5 self-start"
                  style={{
                    border: '1px solid rgba(217,138,94,0.25)',
                    backgroundColor: 'rgba(217,138,94,0.05)',
                  }}
                >
                  <span
                    className="text-[0.6rem] tracking-[0.08em] uppercase"
                    style={{ fontFamily: 'var(--font-jetbrains)', color: 'var(--text-faint)' }}
                  >
                    Primary problem:
                  </span>
                  <span
                    className="text-[0.6rem] tracking-[0.08em] uppercase font-medium"
                    style={{ fontFamily: 'var(--font-jetbrains)', color: 'var(--state-chaos)' }}
                  >
                    {tier.primaryProblem}
                  </span>
                </div>*/}

                <div className="h-px mb-5" style={{ backgroundColor: 'var(--hairline)' }} aria-hidden="true" />

                {/* Stand-out features label *
                <p
                  className="text-[0.6rem] tracking-[0.12em] uppercase mb-4"
                  style={{ fontFamily: 'var(--font-jetbrains)', color: 'var(--text-faint)' }}
                >
                  Stand Out Features
                </p>

                {/* Solves */}
                <div className="mb-4">
                  <p className="text-[0.65rem] tracking-[0.1em] uppercase mb-2.5" style={{ fontFamily: 'var(--font-jetbrains)', color: 'var(--text-faint)' }}>
                    Solves
                  </p>
                  <ul className="flex flex-col gap-1.5">
                    {tier.solves.map(s => (
                      <li key={s} className="flex items-start gap-2">
                        <span className="mt-0.5 text-[0.7rem]" style={{ color: 'var(--state-chaos)', lineHeight: 1 }} aria-hidden="true">×</span>
                        <span className="text-xs leading-relaxed" style={{ color: 'var(--text-muted)', fontFamily: 'var(--font-hanken)' }}>{s}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Includes */}
                <div className="mb-5 flex-1">
                  <p className="text-[0.65rem] tracking-[0.1em] uppercase mb-2.5" style={{ fontFamily: 'var(--font-jetbrains)', color: 'var(--text-faint)' }}>
                    Includes
                  </p>
                  <ul className="flex flex-col gap-1.5">
                    {tier.includes.map(item => (
                      <li key={item} className="flex items-start gap-2">
                        <Check
                          size={11}
                          strokeWidth={2.5}
                          style={{ color: 'var(--accent)', marginTop: '2px', flexShrink: 0 }}
                          aria-hidden="true"
                        />
                        <span className="text-xs leading-relaxed" style={{ color: 'var(--text-muted)', fontFamily: 'var(--font-hanken)' }}>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Best for */}
                <p className="text-xs mb-6" style={{ color: 'var(--text-faint)', fontFamily: 'var(--font-hanken)' }}>
                  <span style={{ color: 'var(--text-muted)' }}>Best for:</span> {tier.bestFor}
                </p>

                <div className="h-px mb-5" style={{ backgroundColor: 'var(--hairline)' }} aria-hidden="true" />

                {/* Price */}
                <div className="mb-5">
                  <div
                    className="font-bold mb-0.5"
                    style={{
                      fontFamily: 'var(--font-sora)',
                      fontSize: '1.4rem',
                      letterSpacing: '-0.02em',
                      color: tier.featured ? 'var(--accent)' : 'var(--text-primary)',
                    }}
                  >
                    {tier.price}
                  </div>
                  {tier.recurring && (
                    <div className="text-xs" style={{ color: 'var(--text-faint)', fontFamily: 'var(--font-hanken)' }}>
                      {tier.recurring}
                    </div>
                  )}
                </div>

                <Button
                  href={LINKS.audit}
                  variant={tier.featured ? 'primary' : 'secondary'}
                  className="w-full text-center text-sm"
                >
                  {tier.cta}
                </Button>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Support line */}
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-sm text-center"
          style={{ color: 'var(--text-faint)', fontFamily: 'var(--font-hanken)' }}
        >
          {PRICING.support}
        </motion.p>
      </div>
    </section>
  )
}
