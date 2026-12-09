import { Link } from 'react-router-dom'
import { BarChart3, Code2, FileSearch, Link2, Lock, MailCheck, PenLine, ShieldCheck, Smartphone, UserPlus } from 'lucide-react'
import { useAuth } from '../context/AuthContext.jsx'
import { Button } from '../components/ui/button.jsx'
import { Badge } from '../components/ui/badge.jsx'
import HoloCard from '../components/HoloCard.jsx'

const steps = [
  { icon: UserPlus, title: 'Register', text: 'Use your university address. Anything outside ac.bd is turned away.' },
  { icon: MailCheck, title: 'Verify', text: 'Open the link we email you. Your workspace unlocks the moment it is confirmed.' },
  { icon: PenLine, title: 'Write', text: 'Start with one note. Search, sort and revisit it whenever you need.' },
]

const features = [
  { icon: Lock, title: 'Private by rule, not by promise', text: 'The database itself refuses to hand a note to anyone but the person who wrote it.' },
  { icon: Code2, title: 'A vault for code snippets', text: 'Save a snippet with its language, read it in monospace and copy it in one click.' },
  { icon: Link2, title: 'A shelf for useful links', text: 'Keep articles, tutorials and references with a line on why they matter.' },
  { icon: FileSearch, title: 'Search that reads your notes', text: 'Look through titles and full text at once, then narrow to today or the past week.' },
  { icon: BarChart3, title: 'A dashboard that counts for you', text: 'Total words, average length and reading time update as your notebook grows.' },
  { icon: Smartphone, title: 'Comfortable on any screen', text: 'Capture a thought on your phone in the corridor, tidy it up on a laptop later.' },
]

const stack = [
  { title: 'Algorithms: DP recap', text: 'Overlapping subproblems, optimal substructure. Write the recurrence first, the table second.', className: 'left-0 top-0 -rotate-6 group-hover:-rotate-[9deg]' },
  { title: 'Lab 4 viva questions', text: 'Why does the scheduler starve long jobs? What would aging change?', className: 'left-8 top-12 rotate-3 group-hover:rotate-[6deg]' },
]

export default function HomePage() {
  const { user, authLoading } = useAuth()
  const ready = !authLoading && user && user.emailVerified

  const actions = ready ? (
    <Button asChild size="lg">
      <Link to="/dashboard">Go to Workspace</Link>
    </Button>
  ) : (
    <>
      <Button asChild size="lg">
        <Link to="/register">Create your workspace</Link>
      </Button>
      <Button asChild size="lg" variant="outline">
        <Link to="/login">Sign in</Link>
      </Button>
    </>
  )

  return (
    <div className="space-y-24 lg:space-y-32">
      <section className="grid items-center gap-14 lg:grid-cols-[1.1fr_1fr]">
        <div>
          <h1 className="font-display text-5xl font-bold leading-[1.02] tracking-tight text-ink sm:text-6xl lg:text-7xl">
            Every lecture, kept in one private notebook.
          </h1>
          <p className="mt-6 max-w-lg text-lg leading-relaxed text-sage/75">
            Campus Workspace is where students of the department write, find and reread their own notes. Sign in with your university email and nothing else gets in.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">{actions}</div>
          <div className="mt-6 flex items-center gap-2 text-sm text-sage/75">
            <ShieldCheck className="h-4 w-4 text-mint drop-shadow-[0_0_6px_rgba(110,213,182,0.8)]" />
            Only verified ac.bd addresses can enter.
          </div>
        </div>

        <div className="group relative mx-auto h-[24rem] w-full max-w-md sm:h-[27rem]">
          {stack.map((note) => (
            <div
              key={note.title}
              className={`absolute w-[78%] rounded-2xl border border-seafoam/30 bg-pine/60 p-5 backdrop-blur-md transition-transform duration-500 ${note.className}`}
            >
              <h3 className="font-display text-base font-semibold text-ink">{note.title}</h3>
              <p className="mt-2 font-editorial text-base leading-relaxed text-ink/80">{note.text}</p>
            </div>
          ))}
          <HoloCard className="absolute left-3 top-28 w-[84%] sm:left-10 sm:top-32" innerClassName="p-6">
            <div className="flex items-start justify-between gap-3">
              <h2 className="font-display text-xl font-semibold text-ink">Operating Systems, week 6</h2>
              <Badge variant="sage">31 w</Badge>
            </div>
            <p className="mt-3 font-editorial text-lg leading-8 text-ink">
              Paging splits memory into fixed frames, so external fragmentation disappears and the page table does the translating.
            </p>
            <p className="mt-4 font-mono text-xs text-sage/75">06 Dec 2026, 09:14</p>
          </HoloCard>
          <div className="absolute -bottom-1 right-0 flex -rotate-3 items-center gap-2 rounded-lg border border-mint/50 bg-abyss px-3 py-2 font-mono text-xs text-mint neon-pulse sm:right-2">
            <ShieldCheck className="h-4 w-4" />
            student@iiuc.ac.bd
          </div>
        </div>
      </section>

      <section>
        <h2 className="max-w-xl font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl">Three steps from sign-up to first note</h2>
        <ol className="relative mt-10 grid gap-6 md:grid-cols-3">
          <div className="pointer-events-none absolute left-0 right-0 top-6 hidden h-px bg-gradient-to-r from-mint/60 via-verdigris/40 to-ochre/50 shadow-[0_0_10px_rgba(110,213,182,0.5)] md:block" />
          {steps.map(({ icon: Icon, title, text }, index) => (
            <li key={title} className="relative">
              <div className="relative z-10 flex h-12 w-12 items-center justify-center rounded-full border border-mint/60 bg-abyss font-display text-lg font-bold text-mint neon-mint neon-text">
                {index + 1}
              </div>
              <div className="mt-5 flex items-center gap-2">
                <Icon className="h-4 w-4 text-seafoam" />
                <h3 className="font-display text-xl font-semibold text-ink">{title}</h3>
              </div>
              <p className="mt-2 max-w-xs text-sm leading-relaxed text-sage/75">{text}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
        <h2 className="font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl lg:sticky lg:top-28 lg:self-start">
          Small tools, chosen for how students really study
        </h2>
        <ul className="divide-y divide-seafoam/25 border-y border-seafoam/25">
          {features.map(({ icon: Icon, title, text }) => (
            <li key={title} className="flex gap-4 py-6 transition-colors hover:bg-mint/5 sm:gap-6 sm:px-3">
              <Icon className="mt-1 h-6 w-6 shrink-0 text-mint drop-shadow-[0_0_6px_rgba(110,213,182,0.7)]" />
              <div>
                <h3 className="font-display text-xl font-semibold text-ink">{title}</h3>
                <p className="mt-1.5 max-w-lg leading-relaxed text-sage/75">{text}</p>
              </div>
            </li>
          ))}
        </ul>
      </section>

      <section>
        <HoloCard innerClassName="flex flex-col items-start gap-6 p-8 sm:p-12 md:flex-row md:items-center md:justify-between">
          <div className="max-w-xl">
            <h2 className="font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl">Your next lecture starts in a minute.</h2>
            <p className="mt-3 text-sage/75">Set up your workspace before class and have somewhere to put what you hear.</p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row">{actions}</div>
        </HoloCard>
      </section>
    </div>
  )
}
