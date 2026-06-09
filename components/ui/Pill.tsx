import { cn } from '@/lib/utils'

interface PillProps {
  children: React.ReactNode
  className?: string
  accent?: boolean
}

export function Pill({ children, className, accent }: PillProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[0.6875rem]',
        'font-code tracking-[0.1em] uppercase',
        className,
      )}
      style={{
        fontFamily: 'var(--font-jetbrains)',
        border: '1px solid',
        borderColor: accent ? 'rgba(255,255,255,0.25)' : 'var(--hairline-strong)',
        color: accent ? 'var(--accent)' : 'var(--text-faint)',
        backgroundColor: accent ? 'rgba(255,255,255,0.06)' : 'transparent',
      }}
    >
      {children}
    </span>
  )
}
