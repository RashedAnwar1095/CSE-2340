import { Eye, Pencil, Trash2 } from 'lucide-react'
import { toDate, wordCount } from '../lib/noteAnalytics.js'
import { Badge } from './ui/badge.jsx'
import { Button } from './ui/button.jsx'
import HoloCard from './HoloCard.jsx'

export function formatDate(value) {
  return toDate(value).toLocaleString('en-GB', { day: '2-digit', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' })
}

export default function NoteItem({ note, onView, onEdit, onDelete }) {
  return (
    <HoloCard innerClassName="flex h-full flex-col p-5">
      <div className="flex items-start justify-between gap-2">
        <h3 className="font-display text-lg font-semibold leading-snug text-ink">{note.title}</h3>
        <Badge variant="sage">{wordCount(note.content)} w</Badge>
      </div>
      <p className="mt-3 line-clamp-4 flex-1 font-editorial text-base leading-relaxed text-ink/90">{note.content}</p>
      <p className="mt-4 font-mono text-xs text-sage/75">{formatDate(note.createdAt)}</p>
      <div className="mt-3 flex gap-2 border-t border-olive/15 pt-3">
        <Button size="sm" variant="secondary" onClick={() => onView(note)}>
          <Eye className="h-3.5 w-3.5" />
          View
        </Button>
        <Button size="sm" variant="outline" onClick={() => onEdit(note)}>
          <Pencil className="h-3.5 w-3.5 text-ochre" />
          Edit
        </Button>
        <Button size="sm" variant="ghost" className="ml-auto text-copper hover:bg-copper/10" onClick={() => onDelete(note)} aria-label={`Delete ${note.title}`}>
          <Trash2 className="h-3.5 w-3.5" />
        </Button>
      </div>
    </HoloCard>
  )
}
