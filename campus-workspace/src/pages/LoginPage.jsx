import { useState } from 'react'
import { Link, Navigate, useLocation, useNavigate } from 'react-router-dom'
import { Loader2, LogIn } from 'lucide-react'
import { useAuth } from '../context/AuthContext.jsx'
import { validateCredentials } from '../lib/authValidation.js'
import { mapError } from '../lib/errorMapper.js'
import { Button } from '../components/ui/button.jsx'
import { Input } from '../components/ui/input.jsx'
import HoloCard from '../components/HoloCard.jsx'
import ErrorAlert from '../components/ErrorAlert.jsx'
import PageHeader from '../components/PageHeader.jsx'

export default function LoginPage() {
  const { user, authLoading, login } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [errors, setErrors] = useState({})
  const [formError, setFormError] = useState(null)
  const [submitting, setSubmitting] = useState(false)

  const destination = location.state && location.state.from ? location.state.from.pathname : '/dashboard'

  if (!authLoading && user && !submitting) {
    return <Navigate to={destination} replace />
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    const found = validateCredentials(email, password)
    setErrors(found)
    setFormError(null)
    if (Object.keys(found).length) return
    setSubmitting(true)
    try {
      await login(email, password)
      navigate(destination, { replace: true })
    } catch (err) {
      setFormError(mapError(err))
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div className="mx-auto max-w-md">
      <PageHeader title="Welcome back" description="Sign in with your institutional email." />
      <HoloCard innerClassName="p-6">
        <form onSubmit={handleSubmit} className="space-y-4" noValidate>
          <ErrorAlert message={formError && formError.message} onRetry={formError && formError.retryable ? handleSubmit : undefined} />
          <div className="space-y-1.5">
            <label htmlFor="email" className="text-sm font-semibold">Institutional email</label>
            <Input id="email" type="email" autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} disabled={submitting} placeholder="student@iiuc.ac.bd" className="font-mono text-xs" />
            {errors.email && <p className="text-xs text-copper">{errors.email}</p>}
          </div>
          <div className="space-y-1.5">
            <label htmlFor="password" className="text-sm font-semibold">Password</label>
            <Input id="password" type="password" autoComplete="current-password" value={password} onChange={(e) => setPassword(e.target.value)} disabled={submitting} />
            {errors.password && <p className="text-xs text-copper">{errors.password}</p>}
          </div>
          <Button type="submit" className="w-full" disabled={submitting}>
            {submitting ? <Loader2 className="h-4 w-4 animate-spin" /> : <LogIn className="h-4 w-4" />}
            {submitting ? 'Signing in' : 'Sign in'}
          </Button>
          <p className="text-center text-sm text-sage/75">
            New here? <Link to="/register" className="font-semibold text-jade underline">Create an account</Link>
          </p>
        </form>
      </HoloCard>
    </div>
  )
}
