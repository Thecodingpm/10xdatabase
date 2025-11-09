'use client'

import { createContext, useContext, useEffect, useState } from 'react'

interface Developer {
  id: string
  email: string
  fullName: string
  plan: string
  apiKey: string
  avatarUrl?: string
  provider?: string
}

interface AuthContextType {
  developer: Developer | null
  loading: boolean
  signOut: () => void
  refreshDeveloper: () => Promise<void>
}

const AuthContext = createContext<AuthContextType>({
  developer: null,
  loading: true,
  signOut: () => {},
  refreshDeveloper: async () => {},
})

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [developer, setDeveloper] = useState<Developer | null>(null)
  const [loading, setLoading] = useState(true)

  const refreshDeveloper = async () => {
    try {
      const stored = localStorage.getItem('developer')
      if (stored) {
        setDeveloper(JSON.parse(stored))
      }
    } catch (error) {
      console.error('Error loading developer:', error)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    refreshDeveloper()
  }, [])

  const signOut = async () => {
    // Call logout API
    try {
      await fetch('/api/auth/logout', {
        method: 'POST',
      })
    } catch (error) {
      console.error('Logout API error:', error)
    }
    
    // Clear local storage
    localStorage.removeItem('access_token')
    localStorage.removeItem('developer')
    localStorage.removeItem('api_key')
    setDeveloper(null)
  }

  return (
    <AuthContext.Provider value={{ developer, loading, signOut, refreshDeveloper }}>
      {children}
    </AuthContext.Provider>
  )
}

export const useAuth = () => useContext(AuthContext)

