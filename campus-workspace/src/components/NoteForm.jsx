import { useState } from 'react'
import { Loader2, RotateCcw, Save } from 'lucide-react'
import { wordCount } from '../lib/noteAnalytics.js'
import { Button } from './ui/button.jsx'
import { Input } from './ui/input.jsx'
import { Textarea } from './ui/textarea.jsx'
import ErrorAlert from './ErrorAlert.jsx'

export default function NoteForm({ initialTitle = '', initialContent = '', submitLabel = 'Save note', submitting, error, onSubmit, onCancel }) {
  const [title, setTitle] = useState(initialTitle)
  const [content, setContent] = useState(initialContent)
  const [touched, setTouched] = useState(false)

  const titleInvalid = touched && !title.trim()
  const contentInvalid = touched && !content.trim()
  const dirty = title !== initialTitle || content !== initialContent

  const handleSubmit = async (event) => {
    event.preventDefault()
    setTouched(true)
    if (!title.trim() || !content.trim() || submitting) return
    const ok = await onSubmit(title, content)
    if (ok) {
      setTitle('')
      setContent('')
      setTouched(false)
    }
  }

  const handleReset = () => {
    setTitle(initialTitle)
    setContent(initialContent)
    setTouched(false)
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4" noValidate>
      <ErrorAlert message={error} />
      <div className="space-y-1.5">
        <label htmlFor="note-title" className="text-sm font-semibold">Title</label>
        <Input id="note-title" value={title} maxLength={120} onChange={(e) => setTitle(e.target.value)} disabled={submitting} aria-invalid={titleInvalid} placeholder="Operating Systems — week 6" />
        {titleInvalid && <p className="text-xs text-copper">Add a title.</p>}
      </div>
      <div className="space-y-1.5">
        <label htmlFor="note-content" className="text-sm font-semibold">Content</label>
        <Textarea id="note-content" value={content} onChange={(e) => setContent(e.target.value)} disabled={submitting} aria-invalid={contentInvalid} placeholder="Write your note here" />
        <div className="flex items-center justify-between">
          {contentInvalid ? <p className="text-xs text-copper">Write something before saving.</p> : <span />}
          <p className="font-mono text-xs text-sage/75">
            {wordCount(content)} words · {content.length} characters
          </p>
        </div>
      </div>
      <div className="flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
        {onCancel && (
          <Button type="button" variant="ghost" onClick={onCancel} disabled={submitting}>
            Cancel
          </Button>
        )}
        <Button type="button" variant="outline" onClick={handleReset} disabled={submitting || !dirty}>
          <RotateCcw className="h-4 w-4" />
          Reset
        </Button>
        <Button type="submit" disabled={submitting}>
          {submitting ? <Loader2 className="h-4 w-4 animate-spin" /> : <Save className="h-4 w-4" />}
          {submitting ? 'Saving' : submitLabel}
        </Button>
      </div>
    </form>
  )
}
