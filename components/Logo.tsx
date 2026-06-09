import Image from 'next/image'
import logoSrc from '@/app/logo.jpeg'

interface LogoProps {
  size?: number
  className?: string
}

export function Logo({ size = 32, className }: LogoProps) {
  return (
    <Image
      src={logoSrc}
      alt="OriMind AI"
      width={size}
      height={size}
      className={className}
      style={{ objectFit: 'contain', borderRadius: '6px' }}
      priority
    />
  )
}
