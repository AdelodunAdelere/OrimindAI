'use client'

import { motion } from 'framer-motion'
import { HOW_IT_WORKS } from '@/lib/content'
import { SectionLabel } from '@/components/ui/SectionLabel'

export function HowItWorks() {
  return (
    <section
      id="how-it-works"
      style={{ backgroundColor: 'var(--canvas-2)', padding: 'clamp(96px, 12vw, 160px) 0' }}
      aria-labelledby="how-it-works-heading"
    >
      <div className="mx-auto max-w-[1280px] px-6 md:px-10 lg:px-16">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-5"
        >
          <SectionLabel number="06">Process</SectionLabel>
        </motion.div>

        <motion.h2
          id="how-it-works-heading"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.65, delay: 0.08 }}
          className="font-bold mb-16"
          style={{
            fontFamily: 'var(--font-sora)',
            fontSize: 'clamp(1.75rem, 4vw, 3rem)',
            letterSpacing: '-0.025em',
            color: 'var(--text-primary)',
          }}
        >
          {HOW_IT_WORKS.heading}
        </motion.h2>

        {/* Connected flow */}
        <div className="relative">
          {/* Circuit line (desktop) */}
          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1.2, delay: 0.3, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] }}
            className="absolute top-[1.375rem] left-8 right-8 h-px hidden lg:block origin-left"
            style={{
              background: 'linear-gradient(90deg, var(--accent), var(--accent-2), var(--accent))',
              opacity: 0.3,
            }}
            aria-hidden="true"
          />

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-5">
            {HOW_IT_WORKS.steps.map((step, i) => (
              <motion.div
                key={step.number}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.15 + i * 0.1 }}
                className="relative group rounded-[16px] p-6 flex flex-col gap-4"
                style={{
                  backgroundColor: 'var(--surface)',
                  border: '1px solid var(--border)',
                  boxShadow: '0 16px 40px rgba(0,0,0,0.3)',
                  transition: 'border-color 0.25s, box-shadow 0.25s',
                }}
                onMouseEnter={e => {
                  const el = e.currentTarget as HTMLDivElement
                  el.style.borderColor = 'rgba(255,255,255,0.22)'
                  el.style.boxShadow = '0 16px 40px rgba(0,0,0,0.4), 0 0 20px rgba(255,255,255,0.04)'
                }}
                onMouseLeave={e => {
                  const el = e.currentTarget as HTMLDivElement
                  el.style.borderColor = 'var(--border)'
                  el.style.boxShadow = '0 16px 40px rgba(0,0,0,0.3)'
                }}
              >
                {/* Glowing step node */}
                <div className="relative z-10 flex-shrink-0">
                  <div
                    className="w-11 h-11 rounded-full flex items-center justify-center"
                    style={{
                      backgroundColor: 'rgba(255,255,255,0.06)',
                      border: '1px solid rgba(255,255,255,0.20)',
                      boxShadow: '0 0 16px rgba(255,255,255,0.08)',
                    }}
                  >
                    <span
                      className="text-[0.65rem] font-medium"
                      style={{ fontFamily: 'var(--font-jetbrains)', color: 'var(--accent)' }}
                    >
                      {step.number}
                    </span>
                  </div>
                  {/* Node glow dot */}
                  <div
                    className="absolute -bottom-0.5 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full"
                    style={{ backgroundColor: 'var(--accent)', boxShadow: '0 0 6px var(--accent)' }}
                    aria-hidden="true"
                  />
                </div>

                {/* Content */}
                <div className="flex flex-col gap-2.5">
                  <h3
                    className="font-semibold"
                    style={{
                      fontFamily: 'var(--font-sora)',
                      fontSize: '1rem',
                      color: 'var(--text-primary)',
                      letterSpacing: '-0.01em',
                    }}
                  >
                    {step.title}
                  </h3>
                  <p
                    className="text-sm leading-relaxed"
                    style={{ color: 'var(--text-muted)', fontFamily: 'var(--font-hanken)' }}
                  >
                    {step.body}
                  </p>
                </div>

                {/* Bottom accent line on hover */}
                <div
                  className="absolute bottom-0 left-4 right-4 h-px opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                  style={{ background: 'linear-gradient(90deg, transparent, var(--accent), transparent)' }}
                  aria-hidden="true"
                />
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
