import { Code2, ExternalLink, Eye, FileText, Link2, Pencil, Trash2 } from 'lucide-react'
import { toDate, wordCount } from '../lib/noteAnalytics.js'
import { hostOf, parseContent } from '../lib/noteKinds.js'
import { Badge } from './ui/badge.jsx'
import { Button } from './ui/button.jsx'
import HoloCard from './HoloCard.jsx'

export function formatDate(value) {
  return toDate(value).toLocaleString('en-GB', { day: '2-digit', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' })
}

export default function NoteItem({ note, onView, onEdit, onDelete }) {
  const data = parseContent(note.content)

  return (
    <HoloCard innerClassName="flex h-full flex-col p-5">
      <div className="flex items-start justify-between gap-2">
        <h3 className="font-display text-lg font-semibold leading-snug text-ink">{note.title}</h3>
        {data.kind === 'note' && (
          <Badge variant="sage">
            <FileText className="h-3 w-3" />
            {wordCount(note.content)} w
          </Badge>
        )}
        {data.kind === 'code' && (
          <Badge variant="verified">
            <Code2 className="h-3 w-3" />
            {data.language}
          </Badge>
        )}
        {data.kind === 'resource' && (
          <Badge variant="warning">
            <Link2 className="h-3 w-3" />
            Link
          </Badge>
        )}
      </div>

      {data.kind === 'note' && <p className="mt-3 line-clamp-4 flex-1 font-editorial text-base leading-relaxed text-ink/90">{data.text}</p>}

      {data.kind === 'code' && (
        <pre className="mt-3 line-clamp-6 flex-1 overflow-hidden whitespace-pre-wrap break-all rounded-lg border border-seafoam/25 bg-abyss/80 p-3 font-mono text-xs leading-5 text-mint">{data.code}</pre>
      )}

      {data.kind === 'resource' && (
        <div className="mt-3 flex-1">
          <a href={data.url} target="_blank" rel="noopener noreferrer" className="inline-flex max-w-full items-center gap-1.5 font-mono text-xs text-mint underline decoration-mint/40 underline-offset-4 hover:decoration-mint">
            <ExternalLink className="h-3.5 w-3.5 shrink-0" />
            <span className="truncate">{hostOf(data.url)}</span>
          </a>
          {data.description && <p className="mt-2 line-clamp-3 font-editorial text-base leading-relaxed text-ink/90">{data.description}</p>}
        </div>
      )}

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
