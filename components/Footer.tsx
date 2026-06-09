'use client'

import { NAV_LINKS, FOOTER, LINKS } from '@/lib/content'
import { Logo } from '@/components/Logo'

export function Footer() {
  return (
    <footer
      style={{
        backgroundColor: 'var(--canvas)',
        borderTop: '1px solid var(--hairline)',
      }}
      aria-label="Footer"
    >
      <div className="mx-auto max-w-[1280px] px-6 md:px-10 lg:px-16 py-12 md:py-16">
        <div className="grid md:grid-cols-[1fr_auto_auto] gap-10 md:gap-16 items-start">

          {/* Brand */}
          <div>
            <div className="flex items-center gap-2.5 mb-3">
              <Logo size={30} />
              <span
                className="text-sm font-semibold"
                style={{ fontFamily: 'var(--font-sora)', color: 'var(--text-primary)', letterSpacing: '-0.01em' }}
              >
                OriMind<span style={{ color: 'var(--accent)' }}>.</span>
              </span>
            </div>
            <p
              className="text-xs leading-relaxed mb-6"
              style={{ color: 'var(--text-faint)', fontFamily: 'var(--font-hanken)', maxWidth: '240px' }}
            >
              {FOOTER.tagline}
            </p>

            {/* Contact links */}
            <div className="flex flex-col gap-2">
              <a
                href={LINKS.whatsapp}
                className="text-[0.6875rem] transition-colors duration-200"
                style={{ fontFamily: 'var(--font-jetbrains)', color: 'var(--text-faint)', letterSpacing: '0.06em' }}
                onMouseEnter={e => { (e.currentTarget as HTMLAnchorElement).style.color = 'var(--accent)' }}
                onMouseLeave={e => { (e.currentTarget as HTMLAnchorElement).style.color = 'var(--text-faint)' }}
              >
                WhatsApp →
              </a>
              <a
                href={`mailto:${LINKS.email}`}
                className="text-[0.6875rem] transition-colors duration-200"
                style={{ fontFamily: 'var(--font-jetbrains)', color: 'var(--text-faint)', letterSpacing: '0.06em' }}
                onMouseEnter={e => { (e.currentTarget as HTMLAnchorElement).style.color = 'var(--accent)' }}
                onMouseLeave={e => { (e.currentTarget as HTMLAnchorElement).style.color = 'var(--text-faint)' }}
              >
                {LINKS.email}
              </a>
            </div>
          </div>

          {/* Nav */}
          <nav aria-label="Footer navigation">
            <p
              className="text-[0.6rem] tracking-[0.14em] uppercase mb-4"
              style={{ fontFamily: 'var(--font-jetbrains)', color: 'var(--text-faint)' }}
            >
              Navigation
            </p>
            <ul className="flex flex-col gap-3">
              {NAV_LINKS.map(link => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-xs transition-colors duration-200"
                    style={{ fontFamily: 'var(--font-hanken)', color: 'var(--text-muted)' }}
                    onMouseEnter={e => { (e.currentTarget as HTMLAnchorElement).style.color = 'var(--accent)' }}
                    onMouseLeave={e => { (e.currentTarget as HTMLAnchorElement).style.color = 'var(--text-muted)' }}
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* Company */}
          <div>
            <p
              className="text-[0.6rem] tracking-[0.14em] uppercase mb-4"
              style={{ fontFamily: 'var(--font-jetbrains)', color: 'var(--text-faint)' }}
            >
              Company
            </p>
            <ul className="flex flex-col gap-3">
              {(['Lagos, Nigeria', 'Real Estate Systems', 'Business Operations'] as const).map(item => (
                <li key={item}>
                  <span
                    className="text-xs"
                    style={{ fontFamily: 'var(--font-hanken)', color: 'var(--text-faint)' }}
                  >
                    {item}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div
          className="mt-12 pt-6 flex flex-col md:flex-row md:items-center md:justify-between gap-3"
          style={{ borderTop: '1px solid var(--hairline)' }}
        >
          <p
            className="text-[0.65rem] tracking-[0.06em]"
            style={{ fontFamily: 'var(--font-jetbrains)', color: 'var(--text-faint)' }}
          >
            {FOOTER.copyright}. All rights reserved.
          </p>
          <p
            className="text-[0.65rem] tracking-[0.06em]"
            style={{ fontFamily: 'var(--font-jetbrains)', color: 'var(--text-faint)' }}
          >
            ORI-CORE™️ is a trademark of OriMind AI
          </p>
        </div>
      </div>
    </footer>
  )
}
