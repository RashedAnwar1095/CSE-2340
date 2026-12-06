import { cn } from '../../lib/utils.js'

function Skeleton({ className, ...props }) {
  return <div className={cn('animate-pulse rounded-lg bg-sage/10', className)} {...props} />
}

export { Skeleton }
