import HoloCard from './HoloCard.jsx'

export default function SummaryCard({ label, value, hint, icon: Icon }) {
  return (
    <HoloCard innerClassName="p-5">
      <div className="flex items-start justify-between">
        <p className="text-sm font-medium text-sage/75">{label}</p>
        {Icon && <Icon className="h-5 w-5 text-seafoam" />}
      </div>
      <p className="mt-3 font-display text-4xl font-bold text-mint neon-text">{value}</p>
      {hint && <p className="mt-1 text-xs text-sage/75">{hint}</p>}
    </HoloCard>
  )
}
