"use client"

import { createContext, useContext, useState, useEffect, type ReactNode } from "react"
import { authApi } from "@/lib/api/auth"
import type { Cliente } from "@/lib/api/types"

interface AuthContextType {
  cliente: Cliente | null
  isAuthenticated: boolean
  isLoading: boolean
  login: (email: string, password: string) => Promise<void>
  register: (data: any) => Promise<void>
  logout: () => void
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export function AuthProvider({ children }: { children: ReactNode }) {
  const [cliente, setCliente] = useState<Cliente | null>(null)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    // Check if user is already logged in
    const checkAuth = async () => {
      const token = typeof window !== "undefined" ? localStorage.getItem("client-token") : null
      if (token) {
        try {
          const response = await authApi.getCurrentUser()
          if (response.data) {
            setCliente(response.data)
            // Also save to localStorage for consistency
            if (typeof window !== "undefined") {
              localStorage.setItem("client-user", JSON.stringify(response.data))
            }
          } else {
            // Token invalid, clear it
            authApi.logout()
          }
        } catch (error) {
          console.error("Error checking auth:", error)
          authApi.logout()
        }
      } else {
        // Try to load from localStorage
        const savedUser = typeof window !== "undefined" ? localStorage.getItem("client-user") : null
        if (savedUser) {
          try {
            setCliente(JSON.parse(savedUser))
          } catch (e) {
            // Invalid JSON, clear it
            localStorage.removeItem("client-user")
          }
        }
      }
      setIsLoading(false)
    }
    checkAuth()
  }, [])

  const login = async (email: string, password: string) => {
    const response = await authApi.login({ email, password })
    if (response.error) {
      throw new Error(response.error)
    }
    if (response.data) {
      setCliente(response.data.cliente)
      if (typeof window !== "undefined") {
        localStorage.setItem("client-user", JSON.stringify(response.data.cliente))
      }
    }
  }

  const register = async (data: any) => {
    const response = await authApi.register(data)
    if (response.error) {
      throw new Error(response.error)
    }
    if (response.data) {
      setCliente(response.data.cliente)
      if (typeof window !== "undefined") {
        localStorage.setItem("client-user", JSON.stringify(response.data.cliente))
      }
    }
  }

  const logout = () => {
    authApi.logout()
    setCliente(null)
    if (typeof window !== "undefined") {
      localStorage.removeItem("client-user")
    }
  }

  return (
    <AuthContext.Provider
      value={{
        cliente,
        isAuthenticated: !!cliente,
        isLoading,
        login,
        register,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider")
  }
  return context
}
