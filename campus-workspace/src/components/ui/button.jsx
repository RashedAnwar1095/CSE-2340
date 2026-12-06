import * as React from 'react'
import { Slot } from '@radix-ui/react-slot'
import { cva } from 'class-variance-authority'
import { cn } from '../../lib/utils.js'

const buttonVariants = cva(
  'sheen inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-lg text-sm font-semibold transition-colors disabled:pointer-events-none disabled:opacity-50',
  {
    variants: {
      variant: {
        default: 'bg-jade text-white shadow-[0_0_14px_rgba(110,213,182,0.35)] hover:bg-lagoon hover:shadow-[0_0_24px_rgba(110,213,182,0.65)]',
        dark: 'bg-pine text-white hover:bg-jade',
        secondary: 'bg-sage/15 text-sage hover:bg-sage/25',
        outline: 'border border-seafoam/70 bg-pine/40 text-ink hover:bg-mint/15 hover:shadow-[0_0_14px_rgba(110,213,182,0.3)]',
        ghost: 'text-ink hover:bg-mint/20',
        destructive: 'bg-copper text-white shadow-[0_0_14px_rgba(184,98,56,0.4)] hover:bg-copper/90 hover:shadow-[0_0_24px_rgba(184,98,56,0.7)]',
      },
      size: {
        default: 'h-10 px-4 py-2',
        sm: 'h-8 px-3 text-xs',
        lg: 'h-12 px-6 text-base',
        icon: 'h-9 w-9',
      },
    },
    defaultVariants: { variant: 'default', size: 'default' },
  }
)

const Button = React.forwardRef(({ className, variant, size, asChild = false, ...props }, ref) => {
  const Comp = asChild ? Slot : 'button'
  return <Comp ref={ref} className={cn(buttonVariants({ variant, size }), className)} {...props} />
})
Button.displayName = 'Button'

export { Button, buttonVariants }
