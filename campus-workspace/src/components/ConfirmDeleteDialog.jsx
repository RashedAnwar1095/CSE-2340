import { Loader2, Trash2 } from 'lucide-react'
import { Button } from './ui/button.jsx'
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from './ui/dialog.jsx'
import ErrorAlert from './ErrorAlert.jsx'

export default function ConfirmDeleteDialog({ note, open, deleting, error, onConfirm, onOpenChange }) {
  return (
    <Dialog open={open} onOpenChange={(next) => !deleting && onOpenChange(next)}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Delete this note?</DialogTitle>
          <DialogDescription>
            “{note ? note.title : ''}” will be removed permanently. This cannot be undone.
          </DialogDescription>
        </DialogHeader>
        <ErrorAlert message={error} />
        <DialogFooter>
          <Button variant="ghost" onClick={() => onOpenChange(false)} disabled={deleting}>
            Keep note
          </Button>
          <Button variant="destructive" onClick={onConfirm} disabled={deleting}>
            {deleting ? <Loader2 className="h-4 w-4 animate-spin" /> : <Trash2 className="h-4 w-4" />}
            {deleting ? 'Deleting' : 'Delete note'}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
