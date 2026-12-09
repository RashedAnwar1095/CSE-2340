import { Code2, FileText, LayoutGrid, Link2, Search, X } from 'lucide-react'
import { Button } from './ui/button.jsx'
import { Input } from './ui/input.jsx'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select.jsx'
import { cn } from '../lib/utils.js'

const RANGES = [
  { value: 'all', label: 'All Notes' },
  { value: 'today', label: 'Today' },
  { value: 'week', label: 'Last 7 Days' },
]

const KINDS = [
  { value: 'all', label: 'All Types', icon: LayoutGrid },
  { value: 'note', label: 'Notes', icon: FileText },
  { value: 'code', label: 'Code', icon: Code2 },
  { value: 'resource', label: 'Resources', icon: Link2 },
]

const SORTS = [
  { value: 'newest', label: 'Newest First' },
  { value: 'oldest', label: 'Oldest First' },
  { value: 'titleAsc', label: 'Title (A–Z)' },
  { value: 'titleDesc', label: 'Title (Z–A)' },
  { value: 'longest', label: 'Longest Content' },
]

export default function NoteToolbar({ search, onSearchChange, range, onRangeChange, kind, onKindChange, sort, onSortChange, activeFilters, resultCount }) {
  return (
    <div className="mb-6 space-y-3">
      <div className="flex flex-col gap-3 sm:flex-row">
        <div className="relative flex-1">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-seafoam" />
          <Input value={search} onChange={(e) => onSearchChange(e.target.value)} placeholder="Search titles and content" className="pl-9 pr-9" aria-label="Search notes" />
          {search && (
            <button type="button" onClick={() => onSearchChange('')} className="absolute right-2 top-1/2 -translate-y-1/2 rounded p-1 text-sage/75 hover:bg-mint/20" aria-label="Clear search">
              <X className="h-4 w-4" />
            </button>
          )}
        </div>
        <div className="sm:w-52">
          <Select value={sort} onValueChange={onSortChange}>
            <SelectTrigger aria-label="Sort notes">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {SORTS.map((item) => (
                <SelectItem key={item.value} value={item.value}>
                  {item.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>
      <div className="flex flex-wrap items-center gap-2">
        {KINDS.map(({ value, label, icon: Icon }) => (
          <Button
            key={value}
            size="sm"
            variant="outline"
            aria-pressed={kind === value}
            onClick={() => onKindChange(value)}
            className={cn('rounded-full', kind === value && 'nav-active')}
          >
            <Icon className="h-3.5 w-3.5" />
            {label}
          </Button>
        ))}
      </div>
      <div className="flex flex-wrap items-center gap-2">
        {RANGES.map((item) => (
          <Button
            key={item.value}
            size="sm"
            variant="outline"
            aria-pressed={range === item.value}
            onClick={() => onRangeChange(item.value)}
            className={cn('rounded-full', range === item.value && 'nav-active')}
          >
            {item.label}
          </Button>
        ))}
        <span className="ml-auto font-mono text-xs text-sage/75">
          {resultCount} shown · {activeFilters} active {activeFilters === 1 ? 'filter' : 'filters'}
        </span>
      </div>
    </div>
  )
}
