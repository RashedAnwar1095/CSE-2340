import { NavLink } from 'react-router-dom'
import { LogOut } from 'lucide-react'
import { Button } from './ui/button.jsx'
import { cn } from '../lib/utils.js'

export default function MobileNavMenu({ open, links, user, onSignOut, onNavigate }) {
  if (!open) return null
  return (
    <div className="border-t border-seafoam/30 bg-abyss/95 px-4 pb-4 pt-3 backdrop-blur-md md:hidden">
      <nav className="flex flex-col gap-1">
        {links.map((link) => (
          <NavLink
            key={link.to}
            to={link.to}
            end={link.to === '/'}
            onClick={onNavigate}
            className={({ isActive }) =>
              cn('rounded-lg px-3 py-2.5 text-sm font-semibold hover:bg-mint/20', isActive && 'nav-active')
            }
          >
            {link.label}
          </NavLink>
        ))}
      </nav>
      <div className="mt-3 border-t border-seafoam/20 pt-3">
        {user ? (
          <>
            <p className="mb-2 break-all font-mono text-xs text-sage/75">{user.email}</p>
            <Button variant="outline" className="w-full" onClick={onSignOut}>
              <LogOut className="h-4 w-4" />
              Sign out
            </Button>
          </>
        ) : (
          <div className="flex gap-2">
            <Button asChild variant="outline" className="flex-1">
              <NavLink to="/login" onClick={onNavigate}>Sign in</NavLink>
            </Button>
            <Button asChild className="flex-1">
              <NavLink to="/register" onClick={onNavigate}>Register</NavLink>
            </Button>
          </div>
        )}
      </div>
    </div>
  )
}
