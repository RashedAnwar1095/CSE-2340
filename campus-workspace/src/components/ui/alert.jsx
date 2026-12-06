import * as React from 'react'
import { cva } from 'class-variance-authority'
import { cn } from '../../lib/utils.js'

const alertVariants = cva('relative w-full rounded-xl border p-4 text-sm', {
  variants: {
    variant: {
      default: 'border-seafoam/50 bg-pine/50 text-ink',
      warning: 'border-ochre/60 bg-ochre/10 shadow-[0_0_18px_rgba(191,126,67,0.2)] text-ink',
      destructive: 'border-copper/60 bg-copper/15 shadow-[0_0_18px_rgba(184,98,56,0.25)] text-ink',
      success: 'border-mint bg-mint/15 shadow-[0_0_18px_rgba(110,213,182,0.2)] text-ink',
    },
  },
  defaultVariants: { variant: 'default' },
})

const Alert = React.forwardRef(({ className, variant, ...props }, ref) => (
  <div ref={ref} role="alert" className={cn(alertVariants({ variant }), className)} {...props} />
))
Alert.displayName = 'Alert'

const AlertTitle = ({ className, ...props }) => <h5 className={cn('mb-1 font-semibold', className)} {...props} />
const AlertDescription = ({ className, ...props }) => <div className={cn('leading-relaxed', className)} {...props} />

export { Alert, AlertTitle, AlertDescription }
