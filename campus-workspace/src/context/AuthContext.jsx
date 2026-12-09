import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'
import {
  createUserWithEmailAndPassword,
  onAuthStateChanged,
  sendEmailVerification,
  signInWithEmailAndPassword,
  signOut,
} from 'firebase/auth'
import { auth } from '../lib/firebase.js'
import { isInstitutionalEmail } from '../lib/authValidation.js'

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [authLoading, setAuthLoading] = useState(true)
  const [version, setVersion] = useState(0)

  useEffect(() => {
    if (!auth) {
      setAuthLoading(false)
      return undefined
    }
    const unsubscribe = onAuthStateChanged(auth, async (current) => {
      if (current && !isInstitutionalEmail(current.email)) {
        await signOut(auth)
        setUser(null)
      } else {
        setUser(current)
      }
      setAuthLoading(false)
    })
    return unsubscribe
  }, [])

  const register = useCallback(async (email, password) => {
    const credential = await createUserWithEmailAndPassword(auth, email.trim(), password)
    await sendEmailVerification(credential.user)
    return credential.user
  }, [])

  const login = useCallback(async (email, password) => {
    const credential = await signInWithEmailAndPassword(auth, email.trim(), password)
    if (!isInstitutionalEmail(credential.user.email)) {
      await signOut(auth)
      const error = new Error('Institutional email required')
      error.userMessage = 'Only institutional ac.bd accounts can sign in.'
      throw error
    }
    return credential.user
  }, [])

  const logout = useCallback(() => signOut(auth), [])

  const resendVerification = useCallback(async () => {
    if (auth.currentUser) await sendEmailVerification(auth.currentUser)
  }, [])

  const refreshUser = useCallback(async () => {
    if (!auth.currentUser) return null
    await auth.currentUser.reload()
    await auth.currentUser.getIdToken(true)
    setUser(auth.currentUser)
    setVersion((v) => v + 1)
    return auth.currentUser
  }, [])

  const value = useMemo(
    () => ({ user, authLoading, register, login, logout, resendVerification, refreshUser }),
    [user, version, authLoading, register, login, logout, resendVerification, refreshUser]
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth() {
  return useContext(AuthContext)
}
