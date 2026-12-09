import { useEffect, useState } from 'react'
import { Check, Copy, ExternalLink } from 'lucide-react'
import { wordCount } from '../lib/noteAnalytics.js'
import { hostOf, parseContent } from '../lib/noteKinds.js'
import { Badge } from './ui/badge.jsx'
import { Button } from './ui/button.jsx'
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from './ui/dialog.jsx'
import { formatDate } from './NoteItem.jsx'

export default function NotePreviewDialog({ note, open, onOpenChange }) {
  const [copied, setCopied] = useState(false)

  useEffect(() => {
    if (!copied) return undefined
    const timer = setTimeout(() => setCopied(false), 1800)
    return () => clearTimeout(timer)
  }, [copied])

  if (!note) return null
  const data = parseContent(note.content)

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(data.code)
      setCopied(true)
    } catch (error) {
      setCopied(false)
    }
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl">
        <DialogHeader>
          <DialogTitle>{note.title}</DialogTitle>
          <DialogDescription className="font-mono text-xs">{formatDate(note.createdAt)}</DialogDescription>
        </DialogHeader>

        {data.kind === 'note' && (
          <>
            <p className="whitespace-pre-wrap font-editorial text-lg leading-8 text-ink">{data.text}</p>
            <div className="flex gap-2">
              <Badge variant="sage">{wordCount(data.text)} words</Badge>
              <Badge>{data.text.length} characters</Badge>
            </div>
          </>
        )}

        {data.kind === 'code' && (
          <>
            <div className="flex items-center justify-between">
              <Badge variant="verified">{data.language}</Badge>
              <Button size="sm" variant="outline" onClick={handleCopy}>
                {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
                {copied ? 'Copied' : 'Copy code'}
              </Button>
            </div>
            <pre className="max-h-[50vh] overflow-auto rounded-lg border border-seafoam/30 bg-abyss p-4 font-mono text-sm leading-6 text-mint">{data.code}</pre>
          </>
        )}

        {data.kind === 'resource' && (
          <>
            <Button asChild className="w-full sm:w-auto sm:self-start">
              <a href={data.url} target="_blank" rel="noopener noreferrer">
                <ExternalLink className="h-4 w-4" />
                Open {hostOf(data.url)}
              </a>
            </Button>
            <p className="break-all font-mono text-xs text-sage/75">{data.url}</p>
            {data.description && <p className="whitespace-pre-wrap font-editorial text-lg leading-8 text-ink">{data.description}</p>}
          </>
        )}
      </DialogContent>
    </Dialog>
  )
}
