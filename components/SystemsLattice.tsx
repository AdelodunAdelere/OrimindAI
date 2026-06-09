'use client'

import { useEffect, useRef } from 'react'
import { useInView } from 'framer-motion'
import { cn } from '@/lib/utils'

/* ─── Node / Connection data ──────────────────────────────────────────── */

const CHAOS: { x: number; y: number }[] = [
  { x: 0.12, y: 0.08 }, { x: 0.87, y: 0.15 }, { x: 0.45, y: 0.04 },
  { x: 0.73, y: 0.38 }, { x: 0.28, y: 0.57 }, { x: 0.65, y: 0.74 },
  { x: 0.91, y: 0.58 }, { x: 0.15, y: 0.84 }, { x: 0.52, y: 0.46 },
  { x: 0.33, y: 0.22 }, { x: 0.78, y: 0.89 }, { x: 0.07, y: 0.43 },
  { x: 0.61, y: 0.23 }, { x: 0.42, y: 0.79 }, { x: 0.85, y: 0.47 },
  { x: 0.22, y: 0.67 }, { x: 0.70, y: 0.13 }, { x: 0.38, y: 0.34 },
  { x: 0.55, y: 0.91 }, { x: 0.94, y: 0.78 }, { x: 0.18, y: 0.19 },
  { x: 0.48, y: 0.63 }, { x: 0.82, y: 0.66 }, { x: 0.30, y: 0.94 },
]

// 4-row × 6-col grid, padded from edges
const ORDER: { x: number; y: number }[] = (() => {
  const pts = []
  for (let row = 0; row < 4; row++) {
    for (let col = 0; col < 6; col++) {
      pts.push({ x: 0.08 + col * 0.168, y: 0.12 + row * 0.253 })
    }
  }
  return pts
})()

const CHAOS_CONNECTIONS: [number, number][] = [
  [0, 10], [1, 7], [2, 15], [3, 20], [4, 16],
  [5, 11], [6, 13], [8, 19], [9, 22], [12, 23],
  [14, 21], [17, 18],
]

const ORDER_CONNECTIONS: [number, number][] = (() => {
  const c: [number, number][] = []
  for (let row = 0; row < 4; row++) {
    for (let col = 0; col < 6; col++) {
      const i = row * 6 + col
      if (col < 5) c.push([i, i + 1])
      if (row < 3) c.push([i, i + 6])
    }
  }
  return c
})()

// Key nodes glow white/silver in the ordered state
const KEY = new Set([0, 5, 7, 12, 17, 23])

/* ─── Animation helpers ───────────────────────────────────────────────── */

function easeInOutCubic(t: number) {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2
}

function lerp(a: number, b: number, t: number) {
  return a + (b - a) * t
}

/* ─── Component ───────────────────────────────────────────────────────── */

export type LatticeVariant = 'chaos' | 'ordered' | 'animating-mount' | 'animating-scroll'

interface Props {
  variant?: LatticeVariant
  className?: string
}

export function SystemsLattice({ variant = 'animating-mount', className }: Props) {
  const containerRef = useRef<HTMLDivElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const progressRef = useRef(variant === 'ordered' ? 1 : 0)
  const rafRef = useRef<number | undefined>(undefined)
  const hasAnimated = useRef(false)

  const inView = useInView(containerRef, { once: true, margin: '-80px' })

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
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches

    if (variant === 'chaos') { progressRef.current = 0; draw(0); return }
    if (variant === 'ordered') { progressRef.current = 1; draw(1); return }
    if (variant === 'animating-mount') {
      if (prefersReduced) { progressRef.current = 1; draw(1); return }
      const t = setTimeout(() => startAnimation(), 700)
      return () => clearTimeout(t)
    }
    if (variant === 'animating-scroll' && inView && !hasAnimated.current) {
      if (prefersReduced) { progressRef.current = 1; draw(1); return }
      hasAnimated.current = true
      startAnimation()
    }
  }, [variant, inView]) // eslint-disable-line react-hooks/exhaustive-deps

  function startAnimation() {
    if (rafRef.current) cancelAnimationFrame(rafRef.current)
    const start = performance.now()
    const duration = 2400
    const from = progressRef.current

    function frame(now: number) {
      const raw = Math.min((now - start) / duration, 1)
      progressRef.current = lerp(from, 1, easeInOutCubic(raw))
      draw(progressRef.current)
      if (raw < 1) rafRef.current = requestAnimationFrame(frame)
    }
    rafRef.current = requestAnimationFrame(frame)
  }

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

    const nodes = CHAOS.map((c, i) => ({
      x: lerp(c.x * W, ORDER[i].x * W, p),
      y: lerp(c.y * H, ORDER[i].y * H, p),
    }))

    // Chaos connections: grey, fade out
    const chaosAlpha = Math.max(0, 1 - p * 2.5) * 0.35
    if (chaosAlpha > 0.005) {
      ctx.strokeStyle = `rgba(130,130,140,${chaosAlpha.toFixed(3)})`
      ctx.lineWidth = 0.75
      for (const [a, b] of CHAOS_CONNECTIONS) {
        ctx.beginPath()
        ctx.moveTo(nodes[a].x, nodes[a].y)
        ctx.lineTo(nodes[b].x, nodes[b].y)
        ctx.stroke()
      }
    }

    // Order connections: white, fade in
    const orderAlpha = Math.max(0, (p - 0.25) / 0.75) * 0.25
    if (orderAlpha > 0.005) {
      ctx.strokeStyle = `rgba(255,255,255,${orderAlpha.toFixed(3)})`
      ctx.lineWidth = 0.6
      for (const [a, b] of ORDER_CONNECTIONS) {
        ctx.beginPath()
        ctx.moveTo(nodes[a].x, nodes[a].y)
        ctx.lineTo(nodes[b].x, nodes[b].y)
        ctx.stroke()
      }
    }

    // Nodes
    for (let i = 0; i < nodes.length; i++) {
      const { x, y } = nodes[i]
      const isKey = KEY.has(i)

      // Soft white glow for key nodes in ordered state
      if (isKey && p > 0.6) {
        const gA = ((p - 0.6) / 0.4) * 0.15
        const grd = ctx.createRadialGradient(x, y, 0, x, y, 14)
        grd.addColorStop(0, `rgba(255,255,255,${gA.toFixed(3)})`)
        grd.addColorStop(1, 'rgba(255,255,255,0)')
        ctx.fillStyle = grd
        ctx.beginPath()
        ctx.arc(x, y, 14, 0, Math.PI * 2)
        ctx.fill()
      }

      const radius = lerp(isKey ? 3 : 2, isKey ? 3.5 : 2.5, p)

      // Chaos: grey → Order: white / silver (key nodes)
      const rC = 130, gC = 130, bC = 140
      const rO = isKey ? 196 : 255
      const gO = isKey ? 200 : 255
      const bO = isKey ? 206 : 255
      const alpha = lerp(0.5, isKey ? 1.0 : 0.6, p)

      ctx.beginPath()
      ctx.arc(x, y, radius, 0, Math.PI * 2)
      ctx.fillStyle = `rgba(${Math.round(lerp(rC,rO,p))},${Math.round(lerp(gC,gO,p))},${Math.round(lerp(bC,bO,p))},${alpha.toFixed(2)})`
      ctx.fill()
    }

    ctx.restore()
  }

  return (
    <div ref={containerRef} className={cn('relative', className)} aria-hidden="true">
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full" />
    </div>
  )
}
