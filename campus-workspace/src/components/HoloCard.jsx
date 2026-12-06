import { cn } from '../lib/utils.js'

export default function HoloCard({ className, innerClassName, children, ...props }) {
  const handleMove = (event) => {
    const rect = event.currentTarget.getBoundingClientRect()
    event.currentTarget.style.setProperty('--mx', `${event.clientX - rect.left}px`)
    event.currentTarget.style.setProperty('--my', `${event.clientY - rect.top}px`)
  }

  return (
    <div className={cn('holo', className)} onPointerMove={handleMove} {...props}>
      <div className={cn('holo-inner', innerClassName)}>{children}</div>
    </div>
  )
}
