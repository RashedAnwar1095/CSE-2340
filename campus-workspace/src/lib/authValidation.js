export const INSTITUTIONAL_EMAIL = /^[^\s@]+@([a-z0-9-]+\.)*ac\.bd$/i

export function isInstitutionalEmail(email) {
  return INSTITUTIONAL_EMAIL.test((email || '').trim())
}

export function validateCredentials(email, password, confirm) {
  const errors = {}
  if (!email || !email.trim()) {
    errors.email = 'Enter your institutional email address.'
  } else if (!isInstitutionalEmail(email)) {
    errors.email = 'Use an email address ending in ac.bd, such as student@iiuc.ac.bd.'
  }
  if (!password) {
    errors.password = 'Enter your password.'
  } else if (confirm !== undefined && password.length < 6) {
    errors.password = 'Use at least 6 characters.'
  }
  if (confirm !== undefined && password && confirm !== password) {
    errors.confirm = 'Passwords do not match.'
  }
  return errors
}
