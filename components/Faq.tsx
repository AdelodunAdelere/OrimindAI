'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { FAQ_ITEMS } from '@/lib/content'

export function Faq() {
  const [openIndex, setOpenIndex] = useState<number | null>(null)

  function toggle(i: number) {
    setOpenIndex(prev => (prev === i ? null : i))
  }

  return (
    <section
      id="faq"
      className="relative overflow-hidden"
      style={{ backgroundColor: 'var(--canvas-2)', padding: 'clamp(96px, 12vw, 160px) 0' }}
      aria-labelledby="faq-heading"
    >
      {/* Top glow */}
      <div
        className="absolute inset-x-0 top-0 h-[300px] pointer-events-none"
        style={{ background: 'radial-gradient(60% 40% at 50% 0%, rgba(255,255,255,0.05), transparent 70%)' }}
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-[860px] px-6 md:px-10 lg:px-16">

        {/* Centered header */}
        <div className="text-center mb-14">
          <motion.h2
            id="faq-heading"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.65 }}
            className="font-bold mb-3"
            style={{
              fontFamily: 'var(--font-sora)',
              fontSize: 'clamp(2.5rem, 6vw, 4rem)',
              letterSpacing: '-0.025em',
            }}
          >
            <span className="gradient-text">FAQ</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55, delay: 0.1 }}
            className="text-sm"
            style={{ color: 'var(--text-muted)', fontFamily: 'var(--font-hanken)' }}
          >
            For any other questions, feel welcome to reach out to us directly.
          </motion.p>
        </div>

        {/* Accordion */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.65, delay: 0.1 }}
        >
          <dl className="flex flex-col gap-3">
            {FAQ_ITEMS.map((item, i) => {
              const isOpen = openIndex === i
              const id = `faq-item-${i}`
              const panelId = `faq-panel-${i}`

              return (
                <div
                  key={id}
                  className="rounded-2xl overflow-hidden transition-all duration-200"
                  style={{
                    backgroundColor: isOpen ? 'rgba(22,22,26,0.95)' : 'var(--surface)',
                    border: isOpen
                      ? '1px solid rgba(255,255,255,0.22)'
                      : '1px solid var(--border)',
                    boxShadow: isOpen ? '0 0 24px rgba(255,255,255,0.04)' : 'none',
                  }}
                >
                  <dt>
                    <button
                      id={id}
                      className="w-full flex items-center gap-4 px-5 py-4 text-left"
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() => toggle(i)}
                      style={{ background: 'none', border: 'none', cursor: 'pointer' }}
                    >
                      {/* Circular ? badge */}
                      <span
                        className="flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center text-sm font-semibold transition-all duration-200"
                        style={{
                          fontFamily: 'var(--font-sora)',
                          backgroundColor: isOpen ? 'rgba(255,255,255,0.10)' : 'rgba(255,255,255,0.06)',
                          border: `1px solid ${isOpen ? 'rgba(255,255,255,0.35)' : 'rgba(255,255,255,0.15)'}`,
                          color: 'var(--accent)',
                          fontSize: '0.9rem',
                        }}
                        aria-hidden="true"
                      >
                        ?
                      </span>

                      {/* Question */}
                      <span
                        className="flex-1 text-sm font-medium leading-snug transition-colors duration-200"
                        style={{
                          fontFamily: 'var(--font-hanken)',
                          color: isOpen ? 'var(--text-primary)' : 'var(--text-muted)',
                        }}
                      >
                        {item.question}
                      </span>

                      {/* Expand indicator */}
                      <span
                        className="flex-shrink-0 w-5 h-5 flex items-center justify-center rounded-full transition-all duration-200"
                        style={{
                          border: `1px solid ${isOpen ? 'rgba(255,255,255,0.35)' : 'var(--hairline-strong)'}`,
                          color: isOpen ? 'var(--accent)' : 'var(--text-faint)',
                        }}
                        aria-hidden="true"
                      >
                        <svg
                          width="8" height="8" viewBox="0 0 8 8" fill="none"
                          style={{ transform: isOpen ? 'rotate(45deg)' : 'none', transition: 'transform 0.2s' }}
                        >
                          <path d="M4 1v6M1 4h6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                        </svg>
                      </span>
                    </button>
                  </dt>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.dd
                        id={panelId}
                        role="region"
                        aria-labelledby={id}
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] }}
                        style={{ overflow: 'hidden', margin: 0 }}
                      >
                        <div
                          className="px-5 pb-5 ml-12"
                          style={{ borderTop: '1px solid var(--hairline)' }}
                        >
                          <p
                            className="pt-4 text-sm leading-relaxed"
                            style={{ color: 'var(--text-muted)', fontFamily: 'var(--font-hanken)' }}
                          >
                            {item.answer}
                          </p>
                        </div>
                      </motion.dd>
                    )}
                  </AnimatePresence>
                </div>
              )
            })}
          </dl>
        </motion.div>
      </div>
    </section>
  )
}
