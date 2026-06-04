import { motion, useReducedMotion } from 'motion/react'
import { cn } from '@/lib/utils'
import { DecorativeBlobs } from '@/components/DecorativeBlobs'

interface LoadingPageProps {
  message?: string
  variant?: 'fullscreen' | 'inline'
  size?: 'sm' | 'md' | 'lg'
  className?: string
}

const sizeMap = {
  sm: { ring: 'size-8', dot: 'size-1.5' },
  md: { ring: 'size-12', dot: 'size-2' },
  lg: { ring: 'size-16', dot: 'size-2.5' },
}

const dotPositions = {
  sm: [
    '0 -10px',
    '8.7px -5px',
    '8.7px 5px',
    '0 10px',
    '-8.7px 5px',
    '-8.7px -5px',
  ],
  md: [
    '0 -16px',
    '13.9px -8px',
    '13.9px 8px',
    '0 16px',
    '-13.9px 8px',
    '-13.9px -8px',
  ],
  lg: [
    '0 -22px',
    '19.1px -11px',
    '19.1px 11px',
    '0 22px',
    '-19.1px 11px',
    '-19.1px -11px',
  ],
}

function AnimatedSpinner({ size }: { size: 'sm' | 'md' | 'lg' }) {
  const prefersReducedMotion = useReducedMotion()
  const s = sizeMap[size]
  const positions = dotPositions[size]

  return (
    <div className={cn('relative', s.ring)}>
      {positions.map((pos, i) => (
        <div
          key={pos}
          className="absolute left-1/2 top-1/2"
          style={{ transform: `translate(${pos})` }}
        >
          <motion.div
            className={cn('rounded-full bg-primary', s.dot)}
            animate={
              prefersReducedMotion
                ? { opacity: 0.6 }
                : { opacity: [0.15, 1, 0.15], scale: [0.7, 1, 0.7] }
            }
            transition={
              prefersReducedMotion
                ? { duration: 0 }
                : {
                    duration: 1.5,
                    repeat: Infinity,
                    delay: i * 0.15,
                    ease: 'easeInOut',
                  }
            }
          />
        </div>
      ))}
    </div>
  )
}

export function LoadingPage({
  message,
  variant = 'fullscreen',
  size = 'md',
  className,
}: LoadingPageProps) {
  const prefersReducedMotion = useReducedMotion()

  const content = (
    <motion.div
      initial={
        prefersReducedMotion
          ? { opacity: 0.6 }
          : { opacity: 0, y: 16, scale: 0.96 }
      }
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={
        prefersReducedMotion
          ? { duration: 0 }
          : { duration: 0.5, ease: 'easeOut' }
      }
      className="flex flex-col items-center justify-center gap-5"
    >
      <AnimatedSpinner size={size} />

      {message && (
        <motion.p
          initial={prefersReducedMotion ? { opacity: 0.6 } : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={
            prefersReducedMotion
              ? { duration: 0 }
              : { delay: 0.3, duration: 0.4 }
          }
          className="text-sm font-medium text-muted-foreground"
        >
          {message}
        </motion.p>
      )}
    </motion.div>
  )

  if (variant === 'inline') {
    return (
      <div className={cn('flex items-center justify-center py-12', className)}>
        {content}
      </div>
    )
  }

  return (
    <div
      className={cn(
        'relative flex h-screen w-full flex-col items-center justify-center overflow-hidden',
        'rounded-[var(--app-corner-radius)]',
        className
      )}
    >
      <div data-tauri-drag-region className="h-10 w-full shrink-0" />
      <DecorativeBlobs />
      <div className="flex flex-1 items-center justify-center">{content}</div>
    </div>
  )
}
