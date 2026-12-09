import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { Code2, FilterX, Link2, NotebookPen, Plus, SearchX } from 'lucide-react'
import { useAuth } from '../context/AuthContext.jsx'
import { createNote, deleteNote, subscribeToNotes, updateNote } from '../lib/notesService.js'
import { filterNotes, sortNotes } from '../lib/noteAnalytics.js'
import { mapError } from '../lib/errorMapper.js'
import { Button } from '../components/ui/button.jsx'
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '../components/ui/dialog.jsx'
import PageHeader from '../components/PageHeader.jsx'
import NoteForm from '../components/NoteForm.jsx'
import NoteItem from '../components/NoteItem.jsx'
import NoteToolbar from '../components/NoteToolbar.jsx'
import NotePreviewDialog from '../components/NotePreviewDialog.jsx'
import ConfirmDeleteDialog from '../components/ConfirmDeleteDialog.jsx'
import EmptyState from '../components/EmptyState.jsx'
import ErrorAlert from '../components/ErrorAlert.jsx'
import NotesSkeletonGrid from '../components/NotesSkeletonGrid.jsx'

export default function NotesPage() {
  const { user } = useAuth()
  const mounted = useRef(true)
  const [notes, setNotes] = useState([])
  const [loading, setLoading] = useState(true)
  const [loadError, setLoadError] = useState(null)
  const [attempt, setAttempt] = useState(0)
  const [search, setSearch] = useState('')
  const [debounced, setDebounced] = useState('')
  const [range, setRange] = useState('all')
  const [kind, setKind] = useState('all')
  const [createKind, setCreateKind] = useState('note')
  const [sort, setSort] = useState('newest')
  const [formOpen, setFormOpen] = useState(false)
  const [editing, setEditing] = useState(null)
  const [saving, setSaving] = useState(false)
  const [saveError, setSaveError] = useState('')
  const [viewing, setViewing] = useState(null)
  const [deleting, setDeleting] = useState(null)
  const [deleteBusy, setDeleteBusy] = useState(false)
  const [deleteError, setDeleteError] = useState('')

  useEffect(() => {
    mounted.current = true
    return () => {
      mounted.current = false
    }
  }, [])

  useEffect(() => {
    const timer = setTimeout(() => setDebounced(search), 300)
    return () => clearTimeout(timer)
  }, [search])

  useEffect(() => {
    let active = true
    setLoading(true)
    setLoadError(null)
    const unsubscribe = subscribeToNotes(
      user.uid,
      (data) => {
        if (!active) return
        setNotes(data)
        setLoading(false)
      },
      (err) => {
        if (!active) return
        setLoadError(mapError(err))
        setLoading(false)
      }
    )
    return () => {
      active = false
      unsubscribe()
    }
  }, [user.uid, attempt])

  const visible = useMemo(() => sortNotes(filterNotes(notes, debounced, range, kind), sort), [notes, debounced, range, kind, sort])
  const activeFilters = (debounced.trim() ? 1 : 0) + (range !== 'all' ? 1 : 0) + (kind !== 'all' ? 1 : 0)

  const resetFilters = useCallback(() => {
    setSearch('')
    setDebounced('')
    setRange('all')
    setKind('all')
    setSort('newest')
  }, [])

  const openCreate = (type = 'note') => {
    setCreateKind(type)
    setEditing(null)
    setSaveError('')
    setFormOpen(true)
  }

  const openEdit = (note) => {
    setEditing(note)
    setSaveError('')
    setFormOpen(true)
  }

  const handleSave = async (title, content) => {
    setSaving(true)
    setSaveError('')
    try {
      if (editing) {
        await updateNote(editing.id, title, content)
      } else {
        await createNote(user.uid, title, content)
      }
      if (mounted.current) setFormOpen(false)
      return true
    } catch (err) {
      if (mounted.current) setSaveError(mapError(err).message)
      return false
    } finally {
      if (mounted.current) setSaving(false)
    }
  }

  const handleDelete = async () => {
    setDeleteBusy(true)
    setDeleteError('')
    try {
      await deleteNote(deleting.id)
      if (mounted.current) setDeleting(null)
    } catch (err) {
      if (mounted.current) setDeleteError(mapError(err).message)
    } finally {
      if (mounted.current) setDeleteBusy(false)
    }
  }

  let body
  if (loading) {
    body = <NotesSkeletonGrid />
  } else if (notes.length === 0) {
    body = <EmptyState icon={NotebookPen} title="No notes yet" description="Capture a lecture, an idea or a to-do. It stays private to you." actionLabel="Create Note" onAction={() => openCreate('note')} />
  } else if (visible.length === 0) {
    body = <EmptyState icon={SearchX} title="No notes match" description="Nothing fits your current search and filters." actionLabel="Reset Filters" onAction={resetFilters} />
  } else {
    body = (
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {visible.map((note) => (
          <NoteItem key={note.id} note={note} onView={setViewing} onEdit={openEdit} onDelete={(n) => { setDeleteError(''); setDeleting(n) }} />
        ))}
      </div>
    )
  }

  return (
    <div>
      <PageHeader
        title="My Notes"
        description="Write, search and organise your private notes."
        actions={
          <>
            {activeFilters > 0 && (
              <Button variant="outline" onClick={resetFilters}>
                <FilterX className="h-4 w-4" />
                Reset
              </Button>
            )}
            <Button variant="outline" onClick={() => openCreate('resource')}>
              <Link2 className="h-4 w-4" />
              Save link
            </Button>
            <Button variant="outline" onClick={() => openCreate('code')}>
              <Code2 className="h-4 w-4" />
              Save code
            </Button>
            <Button onClick={() => openCreate('note')}>
              <Plus className="h-4 w-4" />
              New note
            </Button>
          </>
        }
      />
      <div className="mb-6">
        <ErrorAlert message={loadError && loadError.message} onRetry={loadError && loadError.retryable ? () => setAttempt((a) => a + 1) : undefined} />
      </div>
      <NoteToolbar search={search} onSearchChange={setSearch} range={range} onRangeChange={setRange} kind={kind} onKindChange={setKind} sort={sort} onSortChange={setSort} activeFilters={activeFilters} resultCount={visible.length} />
      {body}

      <Dialog open={formOpen} onOpenChange={(next) => !saving && setFormOpen(next)}>
        <DialogContent className="max-w-xl">
          <DialogHeader>
            <DialogTitle>{editing ? 'Edit entry' : 'New entry'}</DialogTitle>
            <DialogDescription>{editing ? 'Update the title or content.' : 'Choose a type, give it a title and save it.'}</DialogDescription>
          </DialogHeader>
          <NoteForm
            key={editing ? editing.id : `new-${createKind}`}
            initialTitle={editing ? editing.title : ''}
            initialContent={editing ? editing.content : ''}
            initialKind={createKind}
            submitLabel={editing ? 'Save changes' : 'Save note'}
            submitting={saving}
            error={saveError}
            onSubmit={handleSave}
            onCancel={() => setFormOpen(false)}
          />
        </DialogContent>
      </Dialog>

      <NotePreviewDialog note={viewing} open={Boolean(viewing)} onOpenChange={(next) => !next && setViewing(null)} />
      <ConfirmDeleteDialog note={deleting} open={Boolean(deleting)} deleting={deleteBusy} error={deleteError} onConfirm={handleDelete} onOpenChange={(next) => !next && setDeleting(null)} />
    </div>
  )
}
