'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X, MessageCircle } from 'lucide-react'
import { NAV_LINKS, LINKS } from '@/lib/content'
import { Button } from '@/components/ui/Button'
import { Logo } from '@/components/Logo'

export function Nav() {
  const [open, setOpen] = useState(false)

  useEffect(() => {
    function onResize() { if (window.innerWidth >= 1024) setOpen(false) }
    window.addEventListener('resize', onResize)
    return () => window.removeEventListener('resize', onResize)
  }, [])

  return (
    <header
      className="fixed top-0 left-0 right-0 z-50"
      style={{ padding: '12px 0' }}
    >
      <div className="mx-auto max-w-[1280px] px-6 md:px-10 lg:px-16">
        <div
          className="flex items-center justify-between h-14 px-4"
          style={{
            borderRadius: '16px',
            backgroundColor: 'rgba(14,14,16,0.80)',
            backdropFilter: 'blur(20px) saturate(1.3)',
            WebkitBackdropFilter: 'blur(20px) saturate(1.3)',
            border: '1px solid var(--border)',
            boxShadow: '0 8px 32px rgba(0,0,0,0.3)',
          }}
        >
          {/* Wordmark */}
          <a
            href="#"
            className="flex items-center gap-2.5 no-underline flex-shrink-0"
            aria-label="OriMind AI — home"
          >
            <Logo size={32} />
            <span
              className="text-base font-semibold tracking-tight"
              style={{ fontFamily: 'var(--font-sora)', color: 'var(--text-primary)' }}
            >
              OriMind<span style={{ color: 'var(--accent)' }}>.</span>
            </span>
          </a>

          {/* Desktop: center pill nav */}
          <nav
            className="hidden lg:flex items-center gap-0.5 rounded-full px-2 py-1"
            style={{
              border: '1px solid var(--hairline-strong)',
              backgroundColor: 'rgba(14,14,16,0.5)',
            }}
            aria-label="Main navigation"
          >
            {NAV_LINKS.map(link => (
              <a
                key={link.href}
                href={link.href}
                className="px-4 py-1.5 rounded-full text-xs font-medium transition-all duration-200"
                style={{
                  fontFamily: 'var(--font-hanken)',
                  color: 'var(--text-muted)',
                  letterSpacing: '0.01em',
                }}
                onMouseEnter={e => {
                  const el = e.currentTarget as HTMLAnchorElement
                  el.style.color = 'var(--accent)'
                  el.style.backgroundColor = 'rgba(255,255,255,0.07)'
                }}
                onMouseLeave={e => {
                  const el = e.currentTarget as HTMLAnchorElement
                  el.style.color = 'var(--text-muted)'
                  el.style.backgroundColor = 'transparent'
                }}
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Desktop: right actions */}
          <div className="hidden lg:flex items-center gap-3 flex-shrink-0">
            {/* WhatsApp icon button */}
            <a
              href={LINKS.whatsapp}
              aria-label="Chat on WhatsApp"
              className="flex items-center justify-center w-9 h-9 rounded-full transition-all duration-200"
              style={{
                border: '1px solid var(--border)',
                color: 'var(--text-muted)',
                backgroundColor: 'transparent',
              }}
              onMouseEnter={e => {
                const el = e.currentTarget as HTMLAnchorElement
                el.style.borderColor = 'rgba(255,255,255,0.40)'
                el.style.color = 'var(--accent)'
                el.style.backgroundColor = 'rgba(255,255,255,0.07)'
              }}
              onMouseLeave={e => {
                const el = e.currentTarget as HTMLAnchorElement
                el.style.borderColor = 'var(--border)'
                el.style.color = 'var(--text-muted)'
                el.style.backgroundColor = 'transparent'
              }}
            >
              <MessageCircle size={15} strokeWidth={1.5} />
            </a>
            <Button href={LINKS.audit} variant="primary" className="text-xs py-2 px-4">
              Book a Workflow Audit
            </Button>
          </div>

          {/* Mobile hamburger */}
          <button
            className="lg:hidden flex items-center justify-center w-9 h-9 rounded-full transition-colors"
            style={{ border: '1px solid var(--border)', color: 'var(--text-muted)' }}
            onClick={() => setOpen(v => !v)}
            aria-expanded={open}
            aria-label={open ? 'Close menu' : 'Open menu'}
          >
            {open ? <X size={16} /> : <Menu size={16} />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
            className="lg:hidden mx-6 mt-2 rounded-2xl overflow-hidden"
            style={{
              backgroundColor: 'rgba(8,8,10,0.97)',
              backdropFilter: 'blur(20px)',
              border: '1px solid var(--border)',
            }}
          >
            <nav className="px-5 py-5 flex flex-col gap-1" aria-label="Mobile navigation">
              {NAV_LINKS.map(link => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="px-4 py-3 rounded-xl text-sm font-medium transition-colors duration-200"
                  style={{
                    fontFamily: 'var(--font-hanken)',
                    color: 'var(--text-muted)',
                  }}
                  onMouseEnter={e => {
                    const el = e.currentTarget as HTMLAnchorElement
                    el.style.color = 'var(--accent)'
                    el.style.backgroundColor = 'rgba(255,255,255,0.06)'
                  }}
                  onMouseLeave={e => {
                    const el = e.currentTarget as HTMLAnchorElement
                    el.style.color = 'var(--text-muted)'
                    el.style.backgroundColor = 'transparent'
                  }}
                >
                  {link.label}
                </a>
              ))}
              <div className="pt-3 mt-2" style={{ borderTop: '1px solid var(--hairline)' }}>
                <Button
                  href={LINKS.audit}
                  variant="primary"
                  className="w-full text-center text-sm"
                  onClick={() => setOpen(false)}
                >
                  Book a Workflow Audit
                </Button>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
