import { useEffect, useMemo, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Clock, FileText, Gauge, NotebookPen, Type } from 'lucide-react'
import { useAuth } from '../context/AuthContext.jsx'
import { subscribeToNotes } from '../lib/notesService.js'
import { computeMetrics } from '../lib/noteAnalytics.js'
import { mapError } from '../lib/errorMapper.js'
import { Badge } from '../components/ui/badge.jsx'
import { Button } from '../components/ui/button.jsx'
import PageHeader from '../components/PageHeader.jsx'
import SummaryCard from '../components/SummaryCard.jsx'
import NoteItem from '../components/NoteItem.jsx'
import NotesSkeletonGrid from '../components/NotesSkeletonGrid.jsx'
import EmptyState from '../components/EmptyState.jsx'
import ErrorAlert from '../components/ErrorAlert.jsx'

export default function DashboardPage() {
  const { user } = useAuth()
  const navigate = useNavigate()
  const [notes, setNotes] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [attempt, setAttempt] = useState(0)

  useEffect(() => {
    let active = true
    setLoading(true)
    setError(null)
    const unsubscribe = subscribeToNotes(
      user.uid,
      (data) => {
        if (!active) return
        setNotes(data)
        setLoading(false)
      },
      (err) => {
        if (!active) return
        setError(mapError(err))
        setLoading(false)
      }
    )
    return () => {
      active = false
      unsubscribe()
    }
  }, [user.uid, attempt])

  const metrics = useMemo(() => computeMetrics(notes), [notes])
  const recent = notes.slice(0, 3)
  const name = user.email.split('@')[0]

  return (
    <div>
      <PageHeader
        title={`Welcome, ${name}`}
        description="Here is a quick look at your notebook."
        actions={
          <Button asChild>
            <Link to="/notes">
              <NotebookPen className="h-4 w-4" />
              Open My Notes
            </Link>
          </Button>
        }
      />
      <Badge variant="verified" className="mb-6">Email verified</Badge>
      <div className="mb-6">
        <ErrorAlert message={error && error.message} onRetry={error && error.retryable ? () => setAttempt((a) => a + 1) : undefined} />
      </div>
      {loading ? (
        <NotesSkeletonGrid count={3} />
      ) : (
        <>
          <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            <SummaryCard label="Total notes" value={metrics.total} icon={FileText} />
            <SummaryCard label="Added this week" value={metrics.week} icon={Clock} />
            <SummaryCard label="Total words" value={metrics.words} icon={Type} />
            <SummaryCard label="Average words per note" value={metrics.average} icon={Gauge} />
            <SummaryCard label="Estimated reading time" value={`${metrics.minutes} min`} hint="At 200 words per minute" icon={Clock} />
          </section>
          <section className="mt-12">
            <div className="mb-4 flex items-center justify-between">
              <h2 className="font-display text-2xl font-semibold">Recent notes</h2>
              <Button asChild variant="ghost" size="sm">
                <Link to="/notes">View all</Link>
              </Button>
            </div>
            {recent.length === 0 ? (
              <EmptyState icon={NotebookPen} title="No notes yet" description="Your first note takes about a minute to write." actionLabel="Create your first note" onAction={() => navigate('/notes')} />
            ) : (
              <div className="grid gap-4 md:grid-cols-3">
                {recent.map((note) => (
                  <NoteItem key={note.id} note={note} onView={() => navigate('/notes')} onEdit={() => navigate('/notes')} onDelete={() => navigate('/notes')} />
                ))}
              </div>
            )}
          </section>
        </>
      )}
    </div>
  )
}
