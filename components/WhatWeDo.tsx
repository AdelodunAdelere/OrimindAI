'use client'

import { motion } from 'framer-motion'
import { Layers, Zap, Network } from 'lucide-react'
import { WHAT_WE_DO } from '@/lib/content'
import { SectionLabel } from '@/components/ui/SectionLabel'

const ICONS = { layers: Layers, zap: Zap, network: Network }

export function WhatWeDo() {
  return (
    <section
      id="what-we-do"
      style={{ backgroundColor: 'var(--canvas)', padding: 'clamp(96px, 12vw, 160px) 0' }}
      aria-labelledby="what-we-do-heading"
    >
      <div className="mx-auto max-w-[1280px] px-6 md:px-10 lg:px-16">

        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-16">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <SectionLabel number="03" className="mb-5">What We Do</SectionLabel>
            <h2
              id="what-we-do-heading"
              className="font-bold"
              style={{
                fontFamily: 'var(--font-sora)',
                fontSize: 'clamp(1.75rem, 4vw, 3rem)',
                letterSpacing: '-0.025em',
                color: 'var(--text-primary)',
              }}
            >
              {WHAT_WE_DO.heading}
            </h2>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <span
              className="text-[0.65rem] tracking-[0.1em] uppercase"
              style={{ fontFamily: 'var(--font-jetbrains)', color: 'var(--text-faint)' }}
            >
              Systems · Automation · Infrastructure
            </span>
          </motion.div>
        </div>

        <div className="grid md:grid-cols-3 gap-5">
          {WHAT_WE_DO.items.map((item, i) => {
            const Icon = ICONS[item.icon as keyof typeof ICONS] || Layers
            return (
              <motion.div
                key={item.index}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.1 }}
                className="group relative rounded-[18px] p-7 flex flex-col gap-5 cursor-default overflow-hidden"
                style={{
                  backgroundColor: 'var(--surface)',
                  border: '1px solid var(--border)',
                  boxShadow: '0 24px 60px rgba(0,0,0,0.4)',
                  transition: 'border-color 0.25s, box-shadow 0.25s, transform 0.25s',
                }}
                whileHover={{ y: -6 }}
                onMouseEnter={e => {
                  const el = e.currentTarget as HTMLDivElement
                  el.style.borderColor = 'rgba(255,255,255,0.28)'
                  el.style.boxShadow = '0 32px 80px rgba(0,0,0,0.5), 0 0 32px rgba(255,255,255,0.06)'
                }}
                onMouseLeave={e => {
                  const el = e.currentTarget as HTMLDivElement
                  el.style.borderColor = 'var(--border)'
                  el.style.boxShadow = '0 24px 60px rgba(0,0,0,0.4)'
                }}
              >
                {/* Topographic corner texture */}
                <div className="topo-corner" aria-hidden="true" />

                {/* Inner top glow on hover */}
                <div
                  className="absolute inset-x-0 top-0 h-24 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                  style={{ background: 'radial-gradient(50% 80% at 50% 0%, rgba(255,255,255,0.05), transparent)' }}
                  aria-hidden="true"
                />

                {/* Top row: index + icon */}
                <div className="relative flex items-center justify-between">
                  <span
                    className="text-[0.65rem] tracking-[0.14em] uppercase font-medium"
                    style={{ fontFamily: 'var(--font-jetbrains)', color: 'var(--accent)' }}
                  >
                    {item.index}
                  </span>
                  <div
                    className="w-10 h-10 rounded-xl flex items-center justify-center transition-all duration-200 group-hover:shadow-[0_0_16px_rgba(255,255,255,0.16)]"
                    style={{
                      border: '1px solid rgba(255,255,255,0.16)',
                      backgroundColor: 'rgba(255,255,255,0.06)',
                      color: 'var(--accent)',
                    }}
                  >
                    <Icon size={16} strokeWidth={1.5} />
                  </div>
                </div>

                {/* Title */}
                <h3
                  className="relative font-semibold"
                  style={{
                    fontFamily: 'var(--font-sora)',
                    fontSize: '1.2rem',
                    color: 'var(--text-primary)',
                    letterSpacing: '-0.01em',
                  }}
                >
                  {item.title}
                </h3>

                {/* Body */}
                <p
                  className="relative text-sm leading-relaxed flex-1"
                  style={{ color: 'var(--text-muted)', fontFamily: 'var(--font-hanken)' }}
                >
                  {item.body}
                </p>

                {/* Bottom gradient accent line */}
                <div
                  className="relative h-px w-0 group-hover:w-full transition-all duration-500"
                  style={{ background: 'linear-gradient(90deg, var(--accent), var(--accent-2))' }}
                  aria-hidden="true"
                />
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
