import { Link } from 'react-router-dom'
import { Button } from '../components/ui/button.jsx'
import { useAuth } from '../context/AuthContext.jsx'

export default function NotFoundPage() {
  const { user } = useAuth()
  return (
    <div className="flex flex-col items-center py-16 text-center">
      <p className="font-mono text-7xl font-medium text-mint neon-text">404</p>
      <h1 className="mt-4 font-display text-3xl font-bold">This page does not exist</h1>
      <p className="mt-2 max-w-md text-sage/75">The address may be mistyped, or the page has moved.</p>
      <div className="mt-6 flex gap-3">
        <Button asChild>
          <Link to="/">Back to Home</Link>
        </Button>
        {user && (
          <Button asChild variant="outline">
            <Link to="/dashboard">Go to Dashboard</Link>
          </Button>
        )}
      </div>
    </div>
  )
}
