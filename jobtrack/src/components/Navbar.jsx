import { NavLink, Link } from "react-router-dom";
import { Briefcase, LogOut } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/context/AuthContext";
import { cn } from "@/lib/utils";

// Shared navigation bar. Shows different links for signed-in and signed-out users.
export default function Navbar() {
  const { user, logout } = useAuth();

  const linkClass = ({ isActive }) =>
    cn(
      "rounded-md px-3 py-2 text-sm font-medium transition-colors hover:bg-accent",
      isActive ? "bg-accent text-foreground" : "text-muted-foreground"
    );

  const name = user?.displayName || user?.email || "";
  const initials = name.slice(0, 2).toUpperCase();

  return (
    <header className="sticky top-0 z-10 border-b bg-card/90 backdrop-blur">
      <nav className="mx-auto flex min-h-14 max-w-5xl flex-wrap items-center justify-between gap-2 px-4 py-2 sm:px-6">
        <Link to="/" className="flex items-center gap-2 font-bold">
          <Briefcase className="h-5 w-5" />
          JobTrack
        </Link>

        {user ? (
          <div className="flex flex-wrap items-center gap-2">
            <NavLink to="/" end className={linkClass}>Dashboard</NavLink>
            <div className="mx-1 hidden h-6 w-px bg-border sm:block" />
            <div className="flex items-center gap-2 rounded-full border bg-card py-1 pl-1 pr-3 text-sm font-medium" title={user.email}>
              <span className="flex h-7 w-7 items-center justify-center rounded-full bg-primary text-xs font-bold text-primary-foreground">
                {initials}
              </span>
              <span className="max-w-[120px] truncate">{name}</span>
            </div>
            <Button variant="ghost" size="sm" onClick={logout}>
              <LogOut className="h-4 w-4" /> Log Out
            </Button>
          </div>
        ) : (
          <div className="flex items-center gap-2">
            <Button asChild variant="ghost" size="sm"><Link to="/login">Login</Link></Button>
            <Button asChild size="sm"><Link to="/register">Register</Link></Button>
          </div>
        )}
      </nav>
    </header>
  );
}
