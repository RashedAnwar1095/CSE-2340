const messages = {
  'auth/invalid-credential': 'The email or password is incorrect.',
  'auth/invalid-email': 'That email address is not valid.',
  'auth/user-not-found': 'The email or password is incorrect.',
  'auth/wrong-password': 'The email or password is incorrect.',
  'auth/email-already-in-use': 'An account with this email already exists. Try signing in instead.',
  'auth/weak-password': 'Choose a stronger password with at least 6 characters.',
  'auth/too-many-requests': 'Too many attempts. Wait a few minutes and try again.',
  'auth/network-request-failed': 'Network problem. Check your connection and try again.',
  'permission-denied': 'You do not have permission to do that. Confirm your institutional email is verified.',
  'failed-precondition': 'The notes query needs a Firestore composite index. Create it using the link in the browser console.',
  unavailable: 'Cloud Firestore is temporarily unavailable. Try again shortly.',
}

const retryable = new Set(['auth/network-request-failed', 'unavailable', 'auth/too-many-requests'])

export function mapError(error) {
  const code = error && error.code ? error.code : ''
  return {
    code,
    message: messages[code] || (error && error.userMessage) || 'Something went wrong. Please try again.',
    retryable: retryable.has(code),
  }
}
