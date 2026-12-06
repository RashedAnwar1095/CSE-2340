import { Navigate, Outlet, useLocation } from 'react-router-dom'
import { useAuth } from '../context/AuthContext.jsx'
import NotesSkeletonGrid from '../components/NotesSkeletonGrid.jsx'
import VerificationBanner from '../components/VerificationBanner.jsx'

export default function ProtectedRoute() {
  const { user, authLoading } = useAuth()
  const location = useLocation()

  if (authLoading) {
    return <NotesSkeletonGrid count={3} />
  }

  if (!user) {
    return <Navigate to="/login" replace state={{ from: location }} />
  }

  if (!user.emailVerified) {
    return <VerificationBanner />
  }

  return <Outlet />
}
