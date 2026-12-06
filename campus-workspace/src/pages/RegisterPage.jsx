import { useState } from 'react'
import { Link, Navigate, useNavigate } from 'react-router-dom'
import { Loader2, UserPlus } from 'lucide-react'
import { useAuth } from '../context/AuthContext.jsx'
import { validateCredentials } from '../lib/authValidation.js'
import { mapError } from '../lib/errorMapper.js'
import { Button } from '../components/ui/button.jsx'
import { Input } from '../components/ui/input.jsx'
import HoloCard from '../components/HoloCard.jsx'
import ErrorAlert from '../components/ErrorAlert.jsx'
import PageHeader from '../components/PageHeader.jsx'

export default function RegisterPage() {
  const { user, authLoading, register } = useAuth()
  const navigate = useNavigate()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [confirm, setConfirm] = useState('')
  const [errors, setErrors] = useState({})
  const [formError, setFormError] = useState(null)
  const [submitting, setSubmitting] = useState(false)

  if (!authLoading && user && !submitting) {
    return <Navigate to="/dashboard" replace />
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    const found = validateCredentials(email, password, confirm)
    setErrors(found)
    setFormError(null)
    if (Object.keys(found).length) return
    setSubmitting(true)
    try {
      await register(email, password)
      navigate('/dashboard', { replace: true })
    } catch (err) {
      setFormError(mapError(err))
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div className="mx-auto max-w-md">
      <PageHeader title="Create your workspace" description="Use your ac.bd email. We will send a verification link right away." />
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
            <Input id="password" type="password" autoComplete="new-password" value={password} onChange={(e) => setPassword(e.target.value)} disabled={submitting} />
            {errors.password && <p className="text-xs text-copper">{errors.password}</p>}
          </div>
          <div className="space-y-1.5">
            <label htmlFor="confirm" className="text-sm font-semibold">Confirm password</label>
            <Input id="confirm" type="password" autoComplete="new-password" value={confirm} onChange={(e) => setConfirm(e.target.value)} disabled={submitting} />
            {errors.confirm && <p className="text-xs text-copper">{errors.confirm}</p>}
          </div>
          <Button type="submit" className="w-full" disabled={submitting}>
            {submitting ? <Loader2 className="h-4 w-4 animate-spin" /> : <UserPlus className="h-4 w-4" />}
            {submitting ? 'Creating account' : 'Create account'}
          </Button>
          <p className="text-center text-sm text-sage/75">
            Already registered? <Link to="/login" className="font-semibold text-jade underline">Sign in</Link>
          </p>
        </form>
      </HoloCard>
    </div>
  )
}
