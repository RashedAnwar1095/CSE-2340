import * as React from 'react'
import { cva } from 'class-variance-authority'
import { cn } from '../../lib/utils.js'

const badgeVariants = cva('inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-semibold', {
  variants: {
    variant: {
      default: 'bg-verdigris/20 text-verdigris',
      verified: 'bg-mint/15 text-mint ring-1 ring-mint/50 shadow-[0_0_10px_rgba(110,213,182,0.4)]',
      sage: 'bg-sage/15 text-sage',
      warning: 'bg-ochre/15 text-ochre shadow-[0_0_10px_rgba(191,126,67,0.35)]',
      outline: 'border border-seafoam text-ink',
    },
  },
  defaultVariants: { variant: 'default' },
})

const Badge = ({ className, variant, ...props }) => <span className={cn(badgeVariants({ variant }), className)} {...props} />

export { Badge, badgeVariants }
