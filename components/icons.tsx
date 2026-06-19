import { cn } from '@/lib/utils'

type IconProps = React.SVGProps<SVGSVGElement>

const base = {
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.75,
  strokeLinecap: 'round' as const,
  strokeLinejoin: 'round' as const,
  'aria-hidden': true,
}

export function IconCheck({ className, ...props }: IconProps) {
  return (
    <svg {...base} className={cn('h-4 w-4', className)} {...props}>
      <path d="M4.5 12.5 9.5 17.5 19.5 6.5" />
    </svg>
  )
}

export function IconCross({ className, ...props }: IconProps) {
  return (
    <svg {...base} className={cn('h-4 w-4', className)} {...props}>
      <path d="M6 6 18 18M18 6 6 18" />
    </svg>
  )
}

export function IconStar({
  className,
  filled = false,
  ...props
}: IconProps & { filled?: boolean }) {
  return (
    <svg
      {...base}
      fill={filled ? 'currentColor' : 'none'}
      className={cn('h-4 w-4', className)}
      {...props}
    >
      <path d="M12 3.5 14.6 9l6 .8-4.4 4.2 1.1 6L12 17.8 6.7 20l1.1-6L3.4 9.8l6-.8z" />
    </svg>
  )
}

export function IconCopy({ className, ...props }: IconProps) {
  return (
    <svg {...base} className={cn('h-4 w-4', className)} {...props}>
      <rect x="9" y="9" width="11" height="11" rx="2" />
      <path d="M5 15V6a2 2 0 0 1 2-2h9" />
    </svg>
  )
}

export function IconExternal({ className, ...props }: IconProps) {
  return (
    <svg {...base} className={cn('h-4 w-4', className)} {...props}>
      <path d="M14 5h5v5M19 5l-8 8M17 13v5a1.5 1.5 0 0 1-1.5 1.5h-9A1.5 1.5 0 0 1 5 18V9a1.5 1.5 0 0 1 1.5-1.5H11" />
    </svg>
  )
}

export function IconClock({ className, ...props }: IconProps) {
  return (
    <svg {...base} className={cn('h-4 w-4', className)} {...props}>
      <circle cx="12" cy="12" r="8.25" />
      <path d="M12 7.5V12l3 2" />
    </svg>
  )
}

export function IconSearch({ className, ...props }: IconProps) {
  return (
    <svg {...base} className={cn('h-4 w-4', className)} {...props}>
      <circle cx="11" cy="11" r="6.5" />
      <path d="m20 20-3.4-3.4" />
    </svg>
  )
}

export function IconGitHub({ className, ...props }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden
      className={cn('h-4 w-4', className)}
      {...props}
    >
      <path d="M12 2C6.48 2 2 6.58 2 12.25c0 4.53 2.87 8.37 6.84 9.73.5.1.68-.22.68-.49 0-.24-.01-.87-.01-1.71-2.78.62-3.37-1.37-3.37-1.37-.45-1.18-1.11-1.49-1.11-1.49-.91-.64.07-.62.07-.62 1 .07 1.53 1.06 1.53 1.06.89 1.57 2.34 1.12 2.91.86.09-.66.35-1.12.63-1.38-2.22-.26-4.55-1.14-4.55-5.07 0-1.12.39-2.03 1.03-2.75-.1-.26-.45-1.3.1-2.71 0 0 .84-.28 2.75 1.05a9.36 9.36 0 0 1 5 0c1.91-1.33 2.75-1.05 2.75-1.05.55 1.41.2 2.45.1 2.71.64.72 1.03 1.63 1.03 2.75 0 3.94-2.34 4.81-4.57 5.06.36.32.68.94.68 1.9 0 1.37-.01 2.48-.01 2.82 0 .27.18.6.69.49A10.26 10.26 0 0 0 22 12.25C22 6.58 17.52 2 12 2z" />
    </svg>
  )
}

export function Mark({ className, ...props }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden
      className={cn('h-5 w-5', className)}
      {...props}
    >
      <path
        d="M8.5 4C5.5 7 5.5 17 8.5 20M15.5 4c3 3 3 13 0 16"
        stroke="currentColor"
        strokeWidth={1.75}
        strokeLinecap="round"
      />
      <circle cx="12" cy="12" r="1.6" fill="currentColor" />
    </svg>
  )
}

export function Wordmark({ className }: { className?: string }) {
  return (
    <span className={cn('inline-flex items-center gap-2 text-ink', className)}>
      <Mark className="h-5 w-5 text-accent" />
      <span className="text-lg font-medium tracking-tight">vacant</span>
    </span>
  )
}
