import { AlertTriangle, RotateCw } from 'lucide-react'
import { Alert, AlertDescription, AlertTitle } from './ui/alert.jsx'
import { Button } from './ui/button.jsx'

export default function ErrorAlert({ title = 'Something went wrong', message, onRetry, variant = 'destructive' }) {
  if (!message) return null
  return (
    <Alert variant={variant}>
      <div className="flex items-start gap-3">
        <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-copper" />
        <div className="flex-1">
          <AlertTitle>{title}</AlertTitle>
          <AlertDescription>{message}</AlertDescription>
        </div>
        {onRetry && (
          <Button type="button" size="sm" variant="outline" onClick={onRetry}>
            <RotateCw className="h-3.5 w-3.5" />
            Retry
          </Button>
        )}
      </div>
    </Alert>
  )
}
