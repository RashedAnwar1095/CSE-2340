import { kindOf } from './noteKinds.js'

export function toDate(value) {
  if (!value) return new Date()
  if (typeof value.toDate === 'function') return value.toDate()
  return new Date(value)
}

export function wordCount(text) {
  const trimmed = (text || '').trim()
  return trimmed ? trimmed.split(/\s+/).length : 0
}

const DAY = 24 * 60 * 60 * 1000

export function inRange(note, range) {
  if (range === 'all') return true
  const created = toDate(note.createdAt)
  const now = new Date()
  if (range === 'today') return created.toDateString() === now.toDateString()
  return now.getTime() - created.getTime() <= 7 * DAY
}

export function filterNotes(notes, term, range, kind = 'all') {
  const needle = term.trim().toLowerCase()
  return notes
    .filter((note) => inRange(note, range))
    .filter((note) => kind === 'all' || kindOf(note) === kind)
    .filter((note) => !needle || note.title.toLowerCase().includes(needle) || note.content.toLowerCase().includes(needle))
}

export function sortNotes(notes, mode) {
  const copy = [...notes]
  const time = (n) => toDate(n.createdAt).getTime()
  const sorters = {
    newest: (a, b) => time(b) - time(a),
    oldest: (a, b) => time(a) - time(b),
    titleAsc: (a, b) => a.title.localeCompare(b.title),
    titleDesc: (a, b) => b.title.localeCompare(a.title),
    longest: (a, b) => b.content.length - a.content.length,
  }
  return copy.sort(sorters[mode] || sorters.newest)
}

export function computeMetrics(notes) {
  const total = notes.length
  const week = notes.filter((n) => inRange(n, 'week')).length
  const words = notes.map((n) => wordCount(n.title) + wordCount(n.content)).reduce((sum, c) => sum + c, 0)
  const average = total ? Math.round(words / total) : 0
  const minutes = words === 0 ? 0 : Math.max(1, Math.ceil(words / 200))
  return { total, week, words, average, minutes }
}
