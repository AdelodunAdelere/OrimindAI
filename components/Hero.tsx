'use client'

import { motion } from 'framer-motion'
import { HERO, LINKS } from '@/lib/content'
import { Button } from '@/components/ui/Button'
import { SystemsLattice } from '@/components/SystemsLattice'

const fadeUp = (delay: number) => ({
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.65, delay, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] },
})

export function Hero() {
  return (
    <section
      className="relative min-h-screen flex items-center overflow-hidden"
      style={{ backgroundColor: 'var(--canvas)', paddingTop: '6rem' }}
      aria-labelledby="hero-headline"
    >
      {/* ── Atmospheric background layers ─────────────────────────────── */}

      {/* Base deep canvas overlay */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse 120% 80% at 50% -10%, rgba(14,14,16,0.95) 0%, var(--canvas) 60%)',
        }}
        aria-hidden="true"
      />

      {/* Primary top-center glow */}
      <div
        className="absolute inset-x-0 top-0 pointer-events-none"
        style={{
          height: '80vh',
          background: 'radial-gradient(ellipse 75% 65% at 50% -5%, rgba(255,255,255,0.10) 0%, rgba(255,255,255,0.03) 45%, transparent 70%)',
        }}
        aria-hidden="true"
      />

      {/* Secondary bloom — offset left, gives depth */}
      <div
        className="absolute pointer-events-none"
        style={{
          top: '-10%', left: '-5%',
          width: '55%', height: '70%',
          background: 'radial-gradient(ellipse at 20% 20%, rgba(255,255,255,0.05) 0%, transparent 60%)',
          filter: 'blur(40px)',
        }}
        aria-hidden="true"
      />

      {/* Silver accent bloom — top-right, balances the composition */}
      <div
        className="absolute pointer-events-none"
        style={{
          top: '-10%', right: '-5%',
          width: '50%', height: '60%',
          background: 'radial-gradient(ellipse at 80% 20%, rgba(180,180,190,0.06) 0%, transparent 60%)',
          filter: 'blur(50px)',
        }}
        aria-hidden="true"
      />

      {/* Subtle mid-page pool */}
      <div
        className="absolute pointer-events-none"
        style={{
          top: '20%', left: '0', right: '0',
          height: '50%',
          background: 'radial-gradient(ellipse 60% 40% at 30% 50%, rgba(255,255,255,0.03) 0%, transparent 70%)',
        }}
        aria-hidden="true"
      />

      {/* Particle field */}
      <div className="particle-field" aria-hidden="true" />

      <div className="relative mx-auto w-full max-w-[1280px] px-6 md:px-10 lg:px-16 py-20 lg:py-28">
        <div className="grid lg:grid-cols-[1fr_auto] gap-12 lg:gap-16 items-center">

          {/* Left: copy */}
          <div className="max-w-[640px]">
            {/* Status pill */}
            <motion.div {...fadeUp(0.1)}>
              <span
                className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-[0.65rem] tracking-[0.12em] uppercase mb-8"
                style={{
                  fontFamily: 'var(--font-jetbrains)',
                  border: '1px solid rgba(255,255,255,0.18)',
                  color: 'var(--accent)',
                  backgroundColor: 'rgba(255,255,255,0.06)',
                }}
              >
                <span
                  className="w-1.5 h-1.5 rounded-full animate-pulse"
                  style={{ backgroundColor: 'var(--accent)' }}
                />
                ORI-CORE™️ ACTIVE
              </span>
            </motion.div>

            {/* Headline */}
            <motion.h1
              id="hero-headline"
              {...fadeUp(0.22)}
              className="mb-6 font-bold leading-none tracking-tight"
              style={{
                fontFamily: 'var(--font-sora)',
                fontSize: 'clamp(2.5rem,6vw,4.75rem)',
                color: 'var(--text-primary)',
                letterSpacing: '-0.025em',
              }}
            >
              Design{' '}
              <span className="gradient-text">intelligent systems</span>{' '}
              for your business.
            </motion.h1>

            {/* Subheadline */}
            <motion.p
              {...fadeUp(0.34)}
              className="mb-10 leading-relaxed max-w-[520px]"
              style={{
                fontFamily: 'var(--font-hanken)',
                fontSize: '1.0625rem',
                color: 'var(--text-muted)',
              }}
            >
              {HERO.subheadline}
            </motion.p>

            {/* CTAs */}
            <motion.div {...fadeUp(0.46)} className="flex flex-wrap gap-4">
              <Button href={LINKS.audit} variant="primary">
                {HERO.primaryCta}
              </Button>
              <Button href={LINKS.whatsapp} variant="secondary">
                {HERO.secondaryCta}
              </Button>
            </motion.div>

            {/* System status strip */}
            <motion.div
              {...fadeUp(0.58)}
              className="mt-12 flex items-center gap-4 pt-8"
              style={{ borderTop: '1px solid var(--hairline)' }}
            >
              {[
                { label: 'SYSTEMS', value: 'ACTIVE' },
                { label: 'MODE', value: 'OPERATIONAL' },
                { label: 'STATUS', value: 'READY' },
              ].map(({ label, value }) => (
                <div key={label} className="flex items-center gap-2">
                  <span
                    className="text-[0.6rem] tracking-[0.14em] uppercase"
                    style={{ fontFamily: 'var(--font-jetbrains)', color: 'var(--text-faint)' }}
                  >
                    {label}
                  </span>
                  <span
                    className="text-[0.6rem] tracking-[0.14em] uppercase"
                    style={{ fontFamily: 'var(--font-jetbrains)', color: 'var(--accent)' }}
                  >
                    {value}
                  </span>
                  <span style={{ color: 'var(--hairline-strong)' }}>/</span>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Right: Systems Lattice */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.5 }}
            className="hidden lg:block relative"
          >
            {/* Glow behind lattice */}
            <div
              className="absolute inset-0 pointer-events-none"
              style={{
                background: 'radial-gradient(ellipse 60% 60% at 50% 50%, rgba(255,255,255,0.06), transparent 70%)',
                filter: 'blur(20px)',
              }}
              aria-hidden="true"
            />
            <SystemsLattice
              variant="animating-mount"
              className="w-[480px] h-[460px]"
            />
          </motion.div>
        </div>
      </div>

      {/* Mobile lattice backdrop */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.2, delay: 0.8 }}
        className="lg:hidden absolute inset-0 pointer-events-none"
        aria-hidden="true"
      >
        <SystemsLattice
          variant="animating-mount"
          className="w-full h-full opacity-20"
        />
      </motion.div>

      {/* Bottom fade */}
      <div
        className="absolute bottom-0 left-0 right-0 h-40 pointer-events-none"
        style={{ background: 'linear-gradient(to bottom, transparent, var(--canvas))' }}
        aria-hidden="true"
      />
    </section>
  )
}
