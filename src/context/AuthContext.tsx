import { createContext, useContext, useEffect, useState, type ReactNode } from 'react'
import { type User, onAuthStateChanged } from 'firebase/auth'
import { auth, getHasPaidClaim } from '../lib/firebase'

interface AuthContextType {
  user: User | null
  loading: boolean
  hasPaid: boolean
  refreshPaymentStatus: () => Promise<void>
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [loading, setLoading] = useState(true)
  const [hasPaid, setHasPaid] = useState(false)

  const refreshPaymentStatus = async () => {
    console.log('[AuthContext] refreshPaymentStatus called')
    if (auth.currentUser) {
      console.log('[AuthContext] Forcing token refresh...')
      await auth.currentUser.getIdToken(true)
      const paid = await getHasPaidClaim()
      console.log('[AuthContext] After refresh, hasPaid:', paid)
      setHasPaid(paid)
    } else {
      console.log('[AuthContext] No current user to refresh')
    }
  }

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      console.log('[AuthContext] onAuthStateChanged:', user ? user.email : 'null')
      setUser(user)

      if (user) {
        const paid = await getHasPaidClaim()
        console.log('[AuthContext] Initial hasPaid check:', paid)
        setHasPaid(paid)
      } else {
        setHasPaid(false)
      }

      setLoading(false)
    })

    return () => unsubscribe()
  }, [])

  return (
    <AuthContext.Provider value={{ user, loading, hasPaid, refreshPaymentStatus }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider')
  }
  return context
}
