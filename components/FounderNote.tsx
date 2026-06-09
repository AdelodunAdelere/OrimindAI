'use client'

import { motion } from 'framer-motion'
import { FOUNDER_NOTE } from '@/lib/content'
import { SectionLabel } from '@/components/ui/SectionLabel'

export function FounderNote() {
  return (
    <section
      id="founder"
      style={{ backgroundColor: 'var(--canvas)', padding: 'clamp(96px, 12vw, 160px) 0' }}
      aria-labelledby="founder-heading"
    >
      <div className="mx-auto max-w-[1280px] px-6 md:px-10 lg:px-16">
        <div className="grid lg:grid-cols-[1fr_1fr] gap-12 lg:gap-20 items-start">

          {/* Left */}
          <div>
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="mb-6"
            >
              <SectionLabel number="09">Founder Note</SectionLabel>
            </motion.div>

            <motion.h2
              id="founder-heading"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.65, delay: 0.08 }}
              className="font-bold mb-6"
              style={{
                fontFamily: 'var(--font-sora)',
                fontSize: 'clamp(1.75rem, 4vw, 3rem)',
                letterSpacing: '-0.025em',
                color: 'var(--text-primary)',
              }}
            >
              {FOUNDER_NOTE.heading}
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.16 }}
              className="text-base leading-relaxed"
              style={{ color: 'var(--text-muted)', fontFamily: 'var(--font-hanken)' }}
            >
              {FOUNDER_NOTE.body}
            </motion.p>
          </div>

          {/* Right: mission pull-quote */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.75, delay: 0.2 }}
            className="relative"
          >
            {/* Left border — accent */}
            <div
              className="absolute left-0 top-0 bottom-0 w-[2px] rounded-full"
              style={{ background: 'linear-gradient(to bottom, var(--accent), var(--accent-2), transparent)', opacity: 0.5 }}
              aria-hidden="true"
            />

            <div className="pl-8 flex flex-col gap-8">
              {/* Mission statement */}
              <blockquote>
                <p
                  className="leading-tight font-medium"
                  style={{
                    fontFamily: 'var(--font-sora)',
                    fontSize: 'clamp(1.4rem, 3vw, 2rem)',
                    color: 'var(--text-primary)',
                    letterSpacing: '-0.015em',
                    lineHeight: 1.25,
                  }}
                >
                  &ldquo;
                  <span className="gradient-text">{FOUNDER_NOTE.mission}</span>
                  &rdquo;
                </p>
              </blockquote>

              {/* Hairline */}
              <div className="h-px" style={{ background: 'linear-gradient(90deg, var(--hairline-strong), transparent)' }} aria-hidden="true" />

              {/* Monogram + Signature */}
              <div className="flex items-center gap-4">
                <div
                  className="w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0"
                  style={{
                    backgroundColor: 'rgba(255,255,255,0.07)',
                    border: '1px solid rgba(255,255,255,0.18)',
                  }}
                  aria-hidden="true"
                >
                  <span
                    className="text-[0.6875rem] font-semibold"
                    style={{ fontFamily: 'var(--font-sora)', color: 'var(--accent)' }}
                  >
                    EA
                  </span>
                </div>

                <div>
                  <p
                    className="text-sm font-medium leading-snug"
                    style={{ color: 'var(--text-primary)', fontFamily: 'var(--font-hanken)' }}
                  >
                    Elijah Adeleye
                  </p>
                  <p
                    className="text-xs"
                    style={{ color: 'var(--text-faint)', fontFamily: 'var(--font-hanken)' }}
                  >
                    Founder, OriMind AI · Lagos, Nigeria
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
