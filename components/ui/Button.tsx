'use client'

import { motion } from 'framer-motion'
import { cn } from '@/lib/utils'

type Variant = 'primary' | 'secondary' | 'ghost'

interface ButtonProps extends React.AnchorHTMLAttributes<HTMLAnchorElement> {
  variant?: Variant
  href: string
  children: React.ReactNode
  className?: string
}

export function Button({ variant = 'primary', href, children, className, ...props }: ButtonProps) {
  if (variant === 'primary') {
    return (
      <motion.a
        href={href}
        className={cn(
          'inline-flex items-center justify-center px-6 py-3 rounded-[10px] text-sm font-semibold',
          'cta-gradient transition-all duration-200',
          'hover:shadow-[0_0_32px_rgba(34,211,238,0.40),0_0_64px_rgba(94,234,212,0.15)]',
          'focus-visible:outline focus-visible:outline-2 focus-visible:outline-[var(--accent)]',
          className,
        )}
        style={{
          fontFamily: 'var(--font-hanken)',
          color: 'var(--on-accent)',
          letterSpacing: '-0.01em',
        }}
        whileHover={{ scale: 1.02, filter: 'brightness(1.08)' }}
        whileTap={{ scale: 0.98 }}
        transition={{ type: 'spring', stiffness: 400, damping: 30 }}
        {...(props as any)}
      >
        {children}
      </motion.a>
    )
  }

  if (variant === 'secondary') {
    return (
      <motion.a
        href={href}
        className={cn(
          'inline-flex items-center justify-center px-6 py-3 rounded-[10px] text-sm font-semibold',
          'transition-all duration-200',
          className,
        )}
        style={{
          fontFamily: 'var(--font-hanken)',
          color: 'var(--text-primary)',
          border: '1px solid var(--border)',
          backgroundColor: 'transparent',
          letterSpacing: '-0.01em',
        }}
        onMouseEnter={e => {
          const el = e.currentTarget as HTMLAnchorElement
          el.style.borderColor = 'rgba(255,255,255,0.40)'
          el.style.backgroundColor = 'rgba(255,255,255,0.06)'
          el.style.color = 'var(--accent)'
        }}
        onMouseLeave={e => {
          const el = e.currentTarget as HTMLAnchorElement
          el.style.borderColor = 'var(--border)'
          el.style.backgroundColor = 'transparent'
          el.style.color = 'var(--text-primary)'
        }}
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        transition={{ type: 'spring', stiffness: 400, damping: 30 }}
        {...(props as any)}
      >
        {children}
      </motion.a>
    )
  }

  return (
    <motion.a
      href={href}
      className={cn(
        'inline-flex items-center justify-center px-4 py-2 text-sm',
        'transition-colors duration-200',
        className,
      )}
      style={{
        fontFamily: 'var(--font-hanken)',
        color: 'var(--text-muted)',
      }}
      onMouseEnter={e => { (e.currentTarget as HTMLAnchorElement).style.color = 'var(--text-primary)' }}
      onMouseLeave={e => { (e.currentTarget as HTMLAnchorElement).style.color = 'var(--text-muted)' }}
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      transition={{ type: 'spring', stiffness: 400, damping: 30 }}
      {...(props as any)}
    >
      {children}
    </motion.a>
  )
}
