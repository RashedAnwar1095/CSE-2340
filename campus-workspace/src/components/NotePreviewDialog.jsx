import { wordCount } from '../lib/noteAnalytics.js'
import { Badge } from './ui/badge.jsx'
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from './ui/dialog.jsx'
import { formatDate } from './NoteItem.jsx'

export default function NotePreviewDialog({ note, open, onOpenChange }) {
  if (!note) return null
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl">
        <DialogHeader>
          <DialogTitle>{note.title}</DialogTitle>
          <DialogDescription className="font-mono text-xs">{formatDate(note.createdAt)}</DialogDescription>
        </DialogHeader>
        <p className="whitespace-pre-wrap font-editorial text-lg leading-8 text-ink">{note.content}</p>
        <div className="flex gap-2">
          <Badge variant="sage">{wordCount(note.content)} words</Badge>
          <Badge>{note.content.length} characters</Badge>
        </div>
      </DialogContent>
    </Dialog>
  )
}
