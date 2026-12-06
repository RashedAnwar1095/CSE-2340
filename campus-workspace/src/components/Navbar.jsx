import { useState } from 'react'
import { Link, NavLink, useNavigate } from 'react-router-dom'
import { BookOpenText, LogOut, Menu, X } from 'lucide-react'
import { useAuth } from '../context/AuthContext.jsx'
import { Button } from './ui/button.jsx'
import MobileNavMenu from './MobileNavMenu.jsx'
import { cn } from '../lib/utils.js'

export default function Navbar() {
  const { user, logout } = useAuth()
  const navigate = useNavigate()
  const [open, setOpen] = useState(false)

  const links = user
    ? [
        { to: '/', label: 'Home' },
        { to: '/dashboard', label: 'Dashboard' },
        { to: '/notes', label: 'My Notes' },
      ]
    : [{ to: '/', label: 'Home' }]

  const handleSignOut = async () => {
    setOpen(false)
    await logout()
    navigate('/login', { replace: true })
  }

  return (
    <header className="sticky top-0 z-40 border-b border-seafoam/30 bg-abyss/80 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
        <Link to="/" className="flex items-center gap-2 font-display text-lg font-bold text-ink">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-pine text-mint neon-mint">
            <BookOpenText className="h-4 w-4" />
          </span>
          Campus Workspace
        </Link>

        <nav className="hidden items-center gap-1 md:flex">
          {(user ? links : []).map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.to === '/'}
              className={({ isActive }) =>
                cn('rounded-full px-4 py-1.5 text-sm font-semibold text-ink transition-colors hover:bg-mint/20', isActive && 'nav-active')
              }
            >
              {link.label}
            </NavLink>
          ))}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          {user ? (
            <>
              <span className="max-w-[14rem] truncate font-mono text-xs text-sage/75" title={user.email}>
                {user.email}
              </span>
              <Button variant="outline" size="sm" onClick={handleSignOut}>
                <LogOut className="h-4 w-4" />
                Sign out
              </Button>
            </>
          ) : (
            <>
              <NavLink
                to="/"
                end
                className={({ isActive }) =>
                  cn('rounded-full px-4 py-1.5 text-sm font-semibold text-ink transition-colors hover:bg-mint/20', isActive && 'nav-active')
                }
              >
                Home
              </NavLink>
              <Button asChild variant="ghost" size="sm">
                <Link to="/login">Sign in</Link>
              </Button>
              <Button asChild size="sm">
                <Link to="/register">Register</Link>
              </Button>
            </>
          )}
        </div>

        <Button variant="ghost" size="icon" className="md:hidden" onClick={() => setOpen((v) => !v)} aria-label="Toggle menu" aria-expanded={open}>
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </Button>
      </div>
      <MobileNavMenu open={open} links={links} user={user} onSignOut={handleSignOut} onNavigate={() => setOpen(false)} />
    </header>
  )
}
