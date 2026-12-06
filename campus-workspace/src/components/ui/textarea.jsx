import * as React from 'react'
import { cn } from '../../lib/utils.js'

const Textarea = React.forwardRef(({ className, ...props }, ref) => (
  <textarea
    ref={ref}
    className={cn(
      'flex min-h-[140px] w-full rounded-lg border border-seafoam/60 bg-abyss px-3 py-2 font-editorial text-base leading-relaxed text-ink placeholder:text-sage/40 focus-visible:border-mint focus-visible:shadow-[0_0_14px_rgba(110,213,182,0.45)] disabled:cursor-not-allowed disabled:opacity-50',
      className
    )}
    {...props}
  />
))
Textarea.displayName = 'Textarea'

export { Textarea }
