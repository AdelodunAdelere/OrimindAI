'use client'

import { motion } from 'framer-motion'
import { PROBLEM } from '@/lib/content'

export function Problem() {
  return (
    <section
      id="problem"
      className="relative overflow-hidden text-center"
      style={{ backgroundColor: 'var(--canvas-2)', padding: 'clamp(96px, 12vw, 160px) 0' }}
      aria-labelledby="problem-heading"
    >
      {/* Particle field */}
      <div className="particle-field" aria-hidden="true" />

      {/* Top glow */}
      <div
        className="absolute inset-x-0 top-0 h-[400px] pointer-events-none"
        style={{ background: 'radial-gradient(60% 50% at 50% 0%, rgba(255,255,255,0.06), transparent 70%)' }}
        aria-hidden="true"
      />

      {/* Top hairline */}
      <div
        className="absolute top-0 left-0 right-0 h-px"
        style={{ background: 'linear-gradient(90deg, transparent, var(--hairline-strong), transparent)' }}
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-[1280px] px-6 md:px-10 lg:px-16">
        <div className="max-w-[860px] mx-auto">

          {/* Big heading */}
          <motion.h2
            id="problem-heading"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="mb-10 font-bold"
            style={{
              fontFamily: 'var(--font-sora)',
              fontSize: 'clamp(2rem, 5.5vw, 4rem)',
              lineHeight: 1.08,
              letterSpacing: '-0.025em',
              color: 'var(--text-primary)',
            }}
          >
            {PROBLEM.heading[0]}{' '}
            <span style={{ color: 'var(--text-muted)' }}>
              They have a{' '}
              <span className="gradient-text">systems problem.</span>
            </span>
          </motion.h2>

          {/* Hairline separator */}
          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="mb-10 h-px mx-auto origin-center max-w-[300px]"
            style={{ background: 'linear-gradient(90deg, transparent, var(--accent), transparent)', opacity: 0.4 }}
            aria-hidden="true"
          />

          {/* Body */}
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="mx-auto text-[1.1rem] leading-relaxed max-w-[640px]"
            style={{ color: 'var(--text-muted)', fontFamily: 'var(--font-hanken)' }}
          >
            Disconnected workflows, manual follow-ups, and repetitive tasks create bottlenecks
            that slow everything down. More effort does not fix a broken process.{' '}
            <span className="gradient-text font-semibold">Better systems do.</span>
          </motion.p>
        </div>
      </div>

      {/* Bottom hairline */}
      <div
        className="absolute bottom-0 left-0 right-0 h-px"
        style={{ background: 'linear-gradient(90deg, transparent, var(--hairline-strong), transparent)' }}
        aria-hidden="true"
      />
    </section>
  )
}
