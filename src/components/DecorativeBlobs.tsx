import { motion } from 'motion/react'
import { cn } from '@/lib/utils'

interface BlobProps {
  className?: string
  animate?: Record<string, number[]>
  transition?: Record<string, unknown>
}

function Blob({ className, animate, transition }: BlobProps) {
  return (
    <motion.div
      className={cn('absolute rounded-full bg-primary/5', className)}
      animate={animate}
      transition={{ ease: 'easeInOut', ...transition }}
    />
  )
}

export function DecorativeBlobs() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      <Blob
        className="-left-32 -top-32 size-64"
        animate={{ scale: [1, 1.1, 1], x: [0, 20, 0], y: [0, -20, 0] }}
        transition={{ duration: 8, repeat: Infinity }}
      />
      <Blob
        className="-bottom-32 -right-32 size-96"
        animate={{ scale: [1, 1.15, 1], x: [0, -30, 0], y: [0, 30, 0] }}
        transition={{ duration: 10, repeat: Infinity, delay: 1 }}
      />
      <Blob
        className="left-1/2 top-1/2 size-48 -translate-x-1/2 -translate-y-1/2 bg-primary/3"
        animate={{ scale: [0.8, 1.2, 0.8], opacity: [0.3, 0.6, 0.3] }}
        transition={{ duration: 6, repeat: Infinity, delay: 0.5 }}
      />
    </div>
  )
}

export function LoginBlobs() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      <Blob
        className="-left-20 -top-20 size-48"
        animate={{ scale: [1, 1.08, 1] }}
        transition={{ duration: 12, repeat: Infinity }}
      />
      <Blob
        className="-bottom-24 -right-24 size-56 bg-primary/4"
        animate={{ scale: [1, 1.1, 1] }}
        transition={{ duration: 14, repeat: Infinity, delay: 1 }}
      />
      <Blob
        className="left-1/2 top-1/2 size-32 -translate-x-1/2 -translate-y-1/2 bg-primary/3"
        animate={{ scale: [0.9, 1.15, 0.9] }}
        transition={{ duration: 10, repeat: Infinity, delay: 0.5 }}
      />
    </div>
  )
}
