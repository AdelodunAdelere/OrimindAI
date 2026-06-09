'use client'

import { motion } from 'framer-motion'
import { BUILT_FOR } from '@/lib/content'
import { SectionLabel } from '@/components/ui/SectionLabel'

export function BuiltFor() {
  return (
    <section
      id="built-for"
      className="relative overflow-hidden text-center"
      style={{ backgroundColor: 'var(--canvas)', padding: 'clamp(96px, 12vw, 160px) 0' }}
      aria-labelledby="built-for-heading"
    >
      {/* Bottom-center glow */}
      <div
        className="absolute inset-x-0 bottom-0 h-80 pointer-events-none"
        style={{ background: 'radial-gradient(50% 60% at 50% 100%, rgba(255,255,255,0.04), transparent 70%)' }}
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-[1280px] px-6 md:px-10 lg:px-16">

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="flex justify-center mb-6"
        >
          <SectionLabel number="05">Who It's For</SectionLabel>
        </motion.div>

        <motion.h2
          id="built-for-heading"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.65, delay: 0.08 }}
          className="font-bold mb-12 mx-auto"
          style={{
            fontFamily: 'var(--font-sora)',
            fontSize: 'clamp(1.75rem, 4vw, 3rem)',
            letterSpacing: '-0.025em',
            color: 'var(--text-primary)',
            maxWidth: '600px',
          }}
        >
          {BUILT_FOR.heading}
        </motion.h2>

        {/* Pill chips */}
        <motion.div
          className="flex flex-wrap justify-center gap-3 mb-12"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={{
            visible: { transition: { staggerChildren: 0.07 } },
            hidden: {},
          }}
        >
          {BUILT_FOR.items.map(item => (
            <motion.div
              key={item}
              variants={{
                hidden: { opacity: 0, scale: 0.88, y: 8 },
                visible: { opacity: 1, scale: 1, y: 0 },
              }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] }}
              className="group inline-flex items-center gap-2 px-5 py-2.5 rounded-full cursor-default transition-all duration-200"
              style={{
                border: '1px solid var(--border)',
                backgroundColor: 'var(--surface)',
              }}
              whileHover={{
                borderColor: 'rgba(255,255,255,0.32)',
                backgroundColor: 'rgba(255,255,255,0.06)',
                boxShadow: '0 0 20px rgba(255,255,255,0.06)',
              } as any}
            >
              <span
                className="w-1.5 h-1.5 rounded-full"
                style={{ backgroundColor: 'var(--accent)', opacity: 0.8 }}
                aria-hidden="true"
              />
              <span
                className="text-sm font-medium"
                style={{ fontFamily: 'var(--font-hanken)', color: 'var(--text-muted)' }}
              >
                {item}
              </span>
            </motion.div>
          ))}
        </motion.div>

        {/* Hairline */}
        <motion.div
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="h-px mb-8 origin-center mx-auto max-w-[400px]"
          style={{ background: 'linear-gradient(90deg, transparent, var(--hairline-strong), transparent)' }}
          aria-hidden="true"
        />

        {/* Closing line */}
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="text-base leading-relaxed mx-auto max-w-[480px]"
          style={{ color: 'var(--text-muted)', fontFamily: 'var(--font-hanken)' }}
        >
          If your business is growing but your operations feel messy,{' '}
          <span className="gradient-text font-semibold">this is for you.</span>
        </motion.p>
      </div>
    </section>
  )
}
