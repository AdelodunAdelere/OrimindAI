'use client'

import { useEffect, useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { ORI_CORE, LINKS } from '@/lib/content'
import { SectionLabel } from '@/components/ui/SectionLabel'
import { Button } from '@/components/ui/Button'

/* ─── Mini-lattice canvas ─────────────────────────────────────────────── */

const MINI_CHAOS = [
  [
    { x: 0.15, y: 0.20 }, { x: 0.80, y: 0.12 }, { x: 0.55, y: 0.55 },
    { x: 0.25, y: 0.75 }, { x: 0.70, y: 0.82 }, { x: 0.90, y: 0.45 },
    { x: 0.40, y: 0.30 }, { x: 0.10, y: 0.60 },
  ],
  [
    { x: 0.85, y: 0.10 }, { x: 0.20, y: 0.35 }, { x: 0.65, y: 0.25 },
    { x: 0.10, y: 0.80 }, { x: 0.75, y: 0.65 }, { x: 0.45, y: 0.90 },
    { x: 0.30, y: 0.55 }, { x: 0.90, y: 0.50 },
  ],
  [
    { x: 0.05, y: 0.15 }, { x: 0.88, y: 0.30 }, { x: 0.35, y: 0.08 },
    { x: 0.60, y: 0.72 }, { x: 0.15, y: 0.88 }, { x: 0.78, y: 0.88 },
    { x: 0.50, y: 0.42 }, { x: 0.25, y: 0.55 },
  ],
]

const MINI_ORDER = (() => {
  const positions = []
  for (let row = 0; row < 2; row++) {
    for (let col = 0; col < 4; col++) {
      positions.push({ x: 0.12 + col * 0.25, y: 0.25 + row * 0.5 })
    }
  }
  return positions
})()

const MINI_CHAOS_CONNS = [[0, 5], [1, 3], [2, 7], [4, 6], [3, 6]] as [number, number][]
const MINI_ORDER_CONNS = [
  [0, 1], [1, 2], [2, 3], [4, 5], [5, 6], [6, 7],
  [0, 4], [1, 5], [2, 6], [3, 7],
] as [number, number][]

function easeInOutCubic(t: number) {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2
}

function lerp(a: number, b: number, t: number) {
  return a + (b - a) * t
}

interface MiniLatticeProps {
  panelIndex: number
  trigger: boolean
  staggerDelay: number
}

function MiniLattice({ panelIndex, trigger, staggerDelay }: MiniLatticeProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const containerRef = useRef<HTMLDivElement>(null)
  const progressRef = useRef(0)
  const rafRef = useRef<number | undefined>(undefined)
  const hasStarted = useRef(false)
  const chaos = MINI_CHAOS[panelIndex]

  useEffect(() => {
    function resize() {
      const canvas = canvasRef.current
      const container = containerRef.current
      if (!canvas || !container) return
      const dpr = window.devicePixelRatio || 1
      const { width, height } = container.getBoundingClientRect()
      canvas.width = Math.round(width * dpr)
      canvas.height = Math.round(height * dpr)
      draw(progressRef.current)
    }
    resize()
    const ro = new ResizeObserver(resize)
    if (containerRef.current) ro.observe(containerRef.current)
    return () => ro.disconnect()
  }, []) // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    if (!trigger || hasStarted.current) return
    hasStarted.current = true
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches

    if (prefersReduced) { progressRef.current = 1; draw(1); return }

    const t = setTimeout(() => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current)
      const start = performance.now()
      const duration = 1800

      function frame(now: number) {
        const raw = Math.min((now - start) / duration, 1)
        progressRef.current = easeInOutCubic(raw)
        draw(progressRef.current)
        if (raw < 1) rafRef.current = requestAnimationFrame(frame)
      }
      rafRef.current = requestAnimationFrame(frame)
    }, staggerDelay)

    return () => clearTimeout(t)
  }, [trigger, staggerDelay]) // eslint-disable-line react-hooks/exhaustive-deps

  function draw(p: number) {
    const canvas = canvasRef.current
    const container = containerRef.current
    if (!canvas || !container) return

    const dpr = window.devicePixelRatio || 1
    const W = canvas.width / dpr
    const H = canvas.height / dpr
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    ctx.clearRect(0, 0, canvas.width, canvas.height)
    ctx.save()
    ctx.scale(dpr, dpr)

    const nodes = chaos.map((c, i) => ({
      x: lerp(c.x * W, MINI_ORDER[i].x * W, p),
      y: lerp(c.y * H, MINI_ORDER[i].y * H, p),
    }))

    // Chaos connections fade out (grey)
    const cA = Math.max(0, 1 - p * 3) * 0.45
    if (cA > 0.005) {
      ctx.strokeStyle = `rgba(130,130,140,${cA.toFixed(3)})`
      ctx.lineWidth = 1
      for (const [a, b] of MINI_CHAOS_CONNS) {
        ctx.beginPath(); ctx.moveTo(nodes[a].x, nodes[a].y); ctx.lineTo(nodes[b].x, nodes[b].y); ctx.stroke()
      }
    }

    // Order connections fade in (white)
    const oA = Math.max(0, (p - 0.2) / 0.8) * 0.4
    if (oA > 0.005) {
      ctx.strokeStyle = `rgba(255,255,255,${oA.toFixed(3)})`
      ctx.lineWidth = 0.8
      for (const [a, b] of MINI_ORDER_CONNS) {
        ctx.beginPath(); ctx.moveTo(nodes[a].x, nodes[a].y); ctx.lineTo(nodes[b].x, nodes[b].y); ctx.stroke()
      }
    }

    // Nodes: grey → white
    for (let i = 0; i < nodes.length; i++) {
      const { x, y } = nodes[i]
      const radius = lerp(3, 3.5, p)
      const alpha = lerp(0.7, 0.9, p)
      ctx.beginPath()
      ctx.arc(x, y, radius, 0, Math.PI * 2)
      ctx.fillStyle = `rgba(${Math.round(lerp(130,255,p))},${Math.round(lerp(130,255,p))},${Math.round(lerp(140,255,p))},${alpha.toFixed(2)})`
      ctx.fill()
    }

    ctx.restore()
  }

  return (
    <div ref={containerRef} className="relative w-full h-full" aria-hidden="true">
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full" />
    </div>
  )
}

/* ─── ORI-CORE section ────────────────────────────────────────────────── */

export function OriCore() {
  const sectionRef = useRef<HTMLDivElement>(null)
  const inView = useInView(sectionRef, { once: true, margin: '-120px' })

  return (
    <section
      id="ori-core"
      ref={sectionRef}
      style={{ backgroundColor: 'var(--canvas-2)', padding: 'clamp(96px, 12vw, 160px) 0' }}
      aria-labelledby="ori-core-heading"
    >
      <div className="mx-auto max-w-[1280px] px-6 md:px-10 lg:px-16">

        {/* Header */}
        <div className="max-w-[640px] mb-16">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="mb-5"
          >
            <SectionLabel number="04">The Framework</SectionLabel>
          </motion.div>

          <motion.h2
            id="ori-core-heading"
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
            Powered by{' '}
            <span className="gradient-text">ORI-CORE™️</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.16 }}
            className="text-base leading-relaxed"
            style={{ color: 'var(--text-muted)', fontFamily: 'var(--font-hanken)' }}
          >
            {ORI_CORE.body}
          </motion.p>
        </div>

        {/* Two-column layout */}
        <div className="grid lg:grid-cols-2 gap-5">

          {/* Left: animated lattice panels */}
          <div className="grid grid-cols-1 gap-4">
            {ORI_CORE.transformations.map((t, i) => (
              <motion.div
                key={t.from}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.1 + i * 0.1 }}
                className="relative rounded-[16px] overflow-hidden flex items-center gap-5 px-5 py-4"
                style={{
                  backgroundColor: 'var(--surface)',
                  border: '1px solid var(--border)',
                  minHeight: '80px',
                }}
              >
                {/* Mini lattice canvas (compact) */}
                <div className="relative w-20 h-16 flex-shrink-0">
                  <MiniLattice
                    panelIndex={i}
                    trigger={inView}
                    staggerDelay={i * 250}
                  />
                </div>

                <div
                  className="w-px self-stretch"
                  style={{ backgroundColor: 'var(--hairline)' }}
                  aria-hidden="true"
                />

                {/* Labels */}
                <div className="flex items-center gap-3 flex-1">
                  <span
                    className="px-3 py-1 rounded-full text-xs font-medium"
                    style={{
                      fontFamily: 'var(--font-hanken)',
                      border: '1px solid rgba(180,180,186,0.28)',
                      color: 'var(--state-chaos)',
                      backgroundColor: 'rgba(180,180,186,0.06)',
                    }}
                  >
                    {t.from}
                  </span>
                  <svg width="20" height="8" viewBox="0 0 20 8" fill="none" aria-hidden="true">
                    <path d="M0 4h16M13 1l4 3-4 3" stroke="var(--accent)" strokeWidth="1.2" fill="none" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                  <span
                    className="px-3 py-1 rounded-full text-xs font-medium"
                    style={{
                      fontFamily: 'var(--font-hanken)',
                      border: '1px solid rgba(255,255,255,0.22)',
                      color: 'var(--accent)',
                      backgroundColor: 'rgba(255,255,255,0.06)',
                    }}
                  >
                    {t.to}
                  </span>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Right: glass card with description + CTA */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="relative rounded-[18px] p-8 flex flex-col justify-between overflow-hidden"
            style={{
              backgroundColor: 'var(--surface-2)',
              border: '1px solid rgba(255,255,255,0.12)',
              boxShadow: '0 0 40px rgba(255,255,255,0.03)',
            }}
          >
            {/* Top glow */}
            <div
              className="absolute inset-x-0 top-0 h-32 pointer-events-none"
              style={{ background: 'radial-gradient(50% 70% at 50% 0%, rgba(255,255,255,0.05), transparent)' }}
              aria-hidden="true"
            />

            {/* Top gradient line */}
            <div
              className="absolute top-0 left-0 right-0 h-px"
              style={{ background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.35), transparent)' }}
              aria-hidden="true"
            />

            <div className="relative">
              {/* Transformation pills */}
              <div className="flex flex-wrap gap-2 mb-8">
                {ORI_CORE.transformations.map((t) => (
                  <span
                    key={t.from}
                    className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-medium"
                    style={{
                      fontFamily: 'var(--font-hanken)',
                      border: '1px solid var(--border)',
                      backgroundColor: 'rgba(255,255,255,0.03)',
                      color: 'var(--text-muted)',
                    }}
                  >
                    <span style={{ color: 'var(--state-chaos)' }}>{t.from}</span>
                    <span style={{ color: 'var(--text-faint)' }}>→</span>
                    <span className="gradient-text font-semibold">{t.to}</span>
                  </span>
                ))}
              </div>

              <p
                className="text-base leading-relaxed mb-8"
                style={{ color: 'var(--text-muted)', fontFamily: 'var(--font-hanken)' }}
              >
                {ORI_CORE.closing}
              </p>
            </div>

            <Button href={LINKS.audit} variant="secondary">
              {ORI_CORE.cta}
            </Button>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
