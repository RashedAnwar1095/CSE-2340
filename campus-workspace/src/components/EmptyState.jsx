import { Button } from './ui/button.jsx'

export default function EmptyState({ icon: Icon, title, description, actionLabel, onAction }) {
  return (
    <div className="flex flex-col items-center rounded-2xl border border-dashed border-seafoam/60 bg-pine/30 px-6 py-14 text-center">
      {Icon && <Icon className="mb-4 h-10 w-10 text-mint drop-shadow-[0_0_8px_rgba(110,213,182,0.7)]" />}
      <h3 className="font-display text-xl font-semibold text-ink">{title}</h3>
      <p className="mt-2 max-w-sm text-sm text-sage/75">{description}</p>
      {actionLabel && (
        <Button className="mt-5" onClick={onAction}>
          {actionLabel}
        </Button>
      )}
    </div>
  )
}
