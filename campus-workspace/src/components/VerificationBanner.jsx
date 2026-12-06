import { useEffect, useState } from 'react'
import { MailCheck, RefreshCw, Send } from 'lucide-react'
import { useAuth } from '../context/AuthContext.jsx'
import { mapError } from '../lib/errorMapper.js'
import { Alert, AlertDescription, AlertTitle } from './ui/alert.jsx'
import { Button } from './ui/button.jsx'
import ErrorAlert from './ErrorAlert.jsx'

const COOLDOWN_SECONDS = 60

export default function VerificationBanner() {
  const { user, resendVerification, refreshUser } = useAuth()
  const [cooldown, setCooldown] = useState(0)
  const [sending, setSending] = useState(false)
  const [checking, setChecking] = useState(false)
  const [notice, setNotice] = useState('')
  const [error, setError] = useState('')

  useEffect(() => {
    if (cooldown <= 0) return undefined
    const timer = setTimeout(() => setCooldown((c) => c - 1), 1000)
    return () => clearTimeout(timer)
  }, [cooldown])

  const handleResend = async () => {
    setSending(true)
    setError('')
    setNotice('')
    try {
      await resendVerification()
      setNotice('Verification email sent. Check your inbox and spam folder.')
      setCooldown(COOLDOWN_SECONDS)
    } catch (err) {
      setError(mapError(err).message)
    } finally {
      setSending(false)
    }
  }

  const handleRefresh = async () => {
    setChecking(true)
    setError('')
    setNotice('')
    try {
      const fresh = await refreshUser()
      if (!fresh || !fresh.emailVerified) setNotice('Your email is not verified yet. Open the link in the email, then try again.')
    } catch (err) {
      setError(mapError(err).message)
    } finally {
      setChecking(false)
    }
  }

  return (
    <div className="mx-auto max-w-xl space-y-4">
      <Alert variant="warning">
        <div className="flex items-start gap-3">
          <MailCheck className="mt-0.5 h-5 w-5 shrink-0 text-ochre" />
          <div>
            <AlertTitle className="font-display text-lg">Verify your email to continue</AlertTitle>
            <AlertDescription>
              We sent a verification link to <span className="font-mono text-xs">{user.email}</span>. Open it, then return here to unlock your dashboard and notes.
            </AlertDescription>
          </div>
        </div>
        <div className="mt-4 flex flex-col gap-2 sm:flex-row">
          <Button onClick={handleRefresh} disabled={checking}>
            <RefreshCw className={checking ? 'h-4 w-4 animate-spin' : 'h-4 w-4'} />
            {checking ? 'Checking' : "I've Verified — Refresh Status"}
          </Button>
          <Button variant="outline" onClick={handleResend} disabled={sending || cooldown > 0}>
            <Send className="h-4 w-4" />
            {cooldown > 0 ? `Resend in ${cooldown}s` : sending ? 'Sending' : 'Resend Verification Email'}
          </Button>
        </div>
      </Alert>
      {notice && <Alert variant="success">{notice}</Alert>}
      <ErrorAlert message={error} />
    </div>
  )
}
