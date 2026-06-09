import { cn } from '@/lib/utils'

interface SectionLabelProps {
  number?: string
  children: React.ReactNode
  className?: string
  accent?: boolean
}

export function SectionLabel({ number, children, className, accent }: SectionLabelProps) {
  return (
    <div className={cn('inline-flex items-center gap-2', className)}>
      <span
        className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-[0.65rem] tracking-[0.12em] uppercase"
        style={{
          fontFamily: 'var(--font-jetbrains)',
          border: '1px solid rgba(255,255,255,0.18)',
          color: 'var(--accent)',
          backgroundColor: 'rgba(255,255,255,0.06)',
        }}
      >
        {number && (
          <span style={{ color: 'var(--accent-2)', opacity: 0.7 }}>{number}</span>
        )}
        <span style={{ color: accent ? 'var(--accent)' : 'var(--accent-2)' }}>{children}</span>
      </span>
    </div>
  )
}
