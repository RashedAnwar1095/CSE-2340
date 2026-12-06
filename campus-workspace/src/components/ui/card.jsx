import * as React from 'react'
import { cn } from '../../lib/utils.js'

const Card = React.forwardRef(({ className, ...props }, ref) => (
  <div ref={ref} className={cn('rounded-2xl border border-seafoam/30 bg-pine/60 backdrop-blur-md', className)} {...props} />
))
Card.displayName = 'Card'

const CardHeader = ({ className, ...props }) => <div className={cn('flex flex-col gap-1.5 p-5', className)} {...props} />
const CardTitle = ({ className, ...props }) => <h3 className={cn('font-display text-lg font-semibold text-ink', className)} {...props} />
const CardDescription = ({ className, ...props }) => <p className={cn('text-sm text-sage/75', className)} {...props} />
const CardContent = ({ className, ...props }) => <div className={cn('p-5 pt-0', className)} {...props} />
const CardFooter = ({ className, ...props }) => <div className={cn('flex items-center p-5 pt-0', className)} {...props} />

export { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter }
