import { useState } from 'react'
import { Code2, FileText, Link2, Loader2, RotateCcw, Save } from 'lucide-react'
import { wordCount } from '../lib/noteAnalytics.js'
import { LANGUAGES, encodeCode, encodeResource, isSafeUrl, parseContent } from '../lib/noteKinds.js'
import { cn } from '../lib/utils.js'
import { Button } from './ui/button.jsx'
import { Input } from './ui/input.jsx'
import { Textarea } from './ui/textarea.jsx'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select.jsx'
import ErrorAlert from './ErrorAlert.jsx'

const KINDS = [
  { value: 'note', label: 'Note', icon: FileText },
  { value: 'code', label: 'Code', icon: Code2 },
  { value: 'resource', label: 'Resource', icon: Link2 },
]

function startingFields(initialContent, initialKind) {
  if (!initialContent) {
    return { kind: initialKind, language: 'JavaScript', text: '', code: '', url: '', description: '' }
  }
  const parsed = parseContent(initialContent)
  return {
    kind: parsed.kind,
    language: parsed.language || 'JavaScript',
    text: parsed.text,
    code: parsed.code,
    url: parsed.url,
    description: parsed.description,
  }
}

export default function NoteForm({ initialTitle = '', initialContent = '', initialKind = 'note', submitLabel = 'Save', submitting, error, onSubmit, onCancel }) {
  const editing = Boolean(initialContent)
  const [title, setTitle] = useState(initialTitle)
  const [fields, setFields] = useState(() => startingFields(initialContent, initialKind))
  const [touched, setTouched] = useState(false)

  const { kind, language, text, code, url, description } = fields
  const setField = (name, value) => setFields((current) => ({ ...current, [name]: value }))
  const languages = LANGUAGES.includes(language) ? LANGUAGES : [language, ...LANGUAGES]

  const hasBody = Boolean(text.trim() || code.trim() || url.trim() || description.trim())
  let encoded = ''
  if (hasBody) {
    if (kind === 'code') encoded = encodeCode(language, code)
    else if (kind === 'resource') encoded = encodeResource(url, description)
    else encoded = text.trim()
  }
  const dirty = title !== initialTitle || encoded !== initialContent.trim()

  let bodyValid = text.trim().length > 0
  let bodyMessage = 'Write something before saving.'
  if (kind === 'code') {
    bodyValid = code.trim().length > 0
    bodyMessage = 'Paste some code before saving.'
  } else if (kind === 'resource') {
    bodyValid = isSafeUrl(url)
    bodyMessage = 'Enter a full link starting with http:// or https://.'
  }

  const titleInvalid = touched && !title.trim()
  const bodyInvalid = touched && !bodyValid

  const handleSubmit = async (event) => {
    event.preventDefault()
    setTouched(true)
    if (!title.trim() || !bodyValid || submitting) return
    const ok = await onSubmit(title, encoded)
    if (ok) {
      setTitle('')
      setFields(startingFields('', kind))
      setTouched(false)
    }
  }

  const handleReset = () => {
    setTitle(initialTitle)
    setFields(startingFields(initialContent, initialKind))
    setTouched(false)
  }

  let counter = `${wordCount(text)} words · ${text.length} characters`
  if (kind === 'code') counter = `${code ? code.split('\n').length : 0} lines · ${code.length} characters`
  if (kind === 'resource') counter = `${wordCount(description)} words in description`

  return (
    <form onSubmit={handleSubmit} className="space-y-4" noValidate>
      <ErrorAlert message={error} />
      <div className="grid grid-cols-3 gap-2" role="group" aria-label="Entry type">
        {KINDS.map(({ value, label, icon: Icon }) => (
          <Button
            key={value}
            type="button"
            size="sm"
            variant="outline"
            disabled={submitting || (editing && kind !== value)}
            aria-pressed={kind === value}
            onClick={() => setField('kind', value)}
            className={cn(kind === value && 'nav-active')}
          >
            <Icon className="h-3.5 w-3.5" />
            {label}
          </Button>
        ))}
      </div>
      <div className="space-y-1.5">
        <label htmlFor="note-title" className="text-sm font-semibold">Title</label>
        <Input id="note-title" value={title} maxLength={120} onChange={(e) => setTitle(e.target.value)} disabled={submitting} aria-invalid={titleInvalid} placeholder={kind === 'code' ? 'Binary search in Python' : kind === 'resource' ? 'Big-O cheat sheet' : 'Operating Systems, week 6'} />
        {titleInvalid && <p className="text-xs text-copper">Add a title.</p>}
      </div>

      {kind === 'note' && (
        <div className="space-y-1.5">
          <label htmlFor="note-content" className="text-sm font-semibold">Content</label>
          <Textarea id="note-content" value={text} onChange={(e) => setField('text', e.target.value)} disabled={submitting} aria-invalid={bodyInvalid} placeholder="Write your note here" />
        </div>
      )}

      {kind === 'code' && (
        <>
          <div className="space-y-1.5">
            <label className="text-sm font-semibold">Language</label>
            <Select value={language} onValueChange={(value) => setField('language', value)} disabled={submitting}>
              <SelectTrigger aria-label="Language">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {languages.map((item) => (
                  <SelectItem key={item} value={item}>
                    {item}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-1.5">
            <label htmlFor="note-code" className="text-sm font-semibold">Code</label>
            <Textarea id="note-code" value={code} onChange={(e) => setField('code', e.target.value)} disabled={submitting} aria-invalid={bodyInvalid} spellCheck={false} placeholder="Paste your snippet" className="min-h-[180px] font-mono text-sm leading-6" />
          </div>
        </>
      )}

      {kind === 'resource' && (
        <>
          <div className="space-y-1.5">
            <label htmlFor="note-url" className="text-sm font-semibold">Link</label>
            <Input id="note-url" type="url" value={url} onChange={(e) => setField('url', e.target.value)} disabled={submitting} aria-invalid={bodyInvalid} placeholder="https://example.com/article" className="font-mono text-xs" />
          </div>
          <div className="space-y-1.5">
            <label htmlFor="note-description" className="text-sm font-semibold">Why it is worth keeping</label>
            <Textarea id="note-description" value={description} onChange={(e) => setField('description', e.target.value)} disabled={submitting} placeholder="Optional description" className="min-h-[100px]" />
          </div>
        </>
      )}

      <div className="flex items-center justify-between">
        {bodyInvalid ? <p className="text-xs text-copper">{bodyMessage}</p> : <span />}
        <p className="font-mono text-xs text-sage/75">{counter}</p>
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
