"use client"

import { useState, useEffect } from "react"
import { AuthService, type LoginRequest, type RegisterRequest, type AuthResponse } from "@/lib/api/services/authService"

export function useAuth() {
  const [user, setUser] = useState<AuthResponse["user"] | null>(null)
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  // Check if user is logged in on mount
  useEffect(() => {
    if (typeof window !== "undefined") {
      const savedUser = localStorage.getItem("dabahere_user")
      const savedToken = localStorage.getItem("dabahere_token")

      if (savedUser && savedToken) {
        try {
          setUser(JSON.parse(savedUser))
        } catch (e) {
          console.error("Error parsing saved user:", e)
          localStorage.removeItem("dabahere_user")
          localStorage.removeItem("dabahere_token")
        }
      }
    }
  }, [])

  const normalizeUserData = (rawUser: any): AuthResponse["user"] => {
    if (!rawUser) {
      console.error("[v0] rawUser is undefined or null:", rawUser)
      throw new Error("Données utilisateur manquantes dans la réponse")
    }

    console.log("[v0] Normalizing user data:", rawUser)

    return {
      id: String(rawUser.id || rawUser.id_utilisateur || 0),
      name: rawUser.name || rawUser.nom || "",
      email: rawUser.email || "",
      type: rawUser.type || rawUser.type_utilisateur || "client",
      phone: rawUser.phone || rawUser.telephone,
      address: rawUser.address || rawUser.adresse_complete,
      // Ajouter les propriétés optionnelles attendues par page.tsx
      location: rawUser.location,
      boutique: rawUser.boutique,
      hub: rawUser.hub,
    }
  }

  const login = async (credentials: LoginRequest) => {
    setIsLoading(true)
    setError(null)

    try {
      const response = await AuthService.login(credentials)
      console.log("[v0] Login response:", response)

      if (!response || !response.user) {
        throw new Error("Réponse invalide du serveur - données utilisateur manquantes")
      }

      const normalizedUser = normalizeUserData(response.user)
      setUser(normalizedUser)

      if (typeof window !== "undefined") {
        localStorage.setItem("dabahere_user", JSON.stringify(normalizedUser))
        localStorage.setItem("dabahere_token", response.token)
      }
      return { ...response, user: normalizedUser }
    } catch (err: any) {
      console.error("[v0] Login error:", err)
      const errorMessage = err.response?.data?.error || err.message || "Erreur de connexion"
      setError(errorMessage)
      throw err
    } finally {
      setIsLoading(false)
    }
  }

  const register = async (userData: RegisterRequest) => {
    setIsLoading(true)
    setError(null)

    try {
      const response = await AuthService.register(userData)
      console.log("[v0] Register response:", response)

      if (!response || !response.user) {
        throw new Error("Réponse invalide du serveur - données utilisateur manquantes")
      }

      const normalizedUser = normalizeUserData(response.user)
      setUser(normalizedUser)

      if (typeof window !== "undefined") {
        localStorage.setItem("dabahere_user", JSON.stringify(normalizedUser))
        localStorage.setItem("dabahere_token", response.token)
      }
      return { ...response, user: normalizedUser }
    } catch (err: any) {
      console.error("[v0] Register error:", err)
      const errorMessage = err.response?.data?.error || err.message || "Erreur d'inscription"
      setError(errorMessage)
      throw err
    } finally {
      setIsLoading(false)
    }
  }

  const logout = () => {
    setUser(null)
    setError(null)
    if (typeof window !== "undefined") {
      localStorage.removeItem("dabahere_user")
      localStorage.removeItem("dabahere_token")
    }
  }

  const updateProfile = async (data: any) => {
    if (!user) return

    setIsLoading(true)
    try {
      const updatedUser = await AuthService.updateProfile(user.type, user.id.toString(), data)
      const normalizedUpdatedUser = normalizeUserData(updatedUser)
      const newUser = { ...user, ...normalizedUpdatedUser }
      setUser(newUser)

      if (typeof window !== "undefined") {
        localStorage.setItem("dabahere_user", JSON.stringify(newUser))
      }
    } catch (err: any) {
      const errorMessage = err.response?.data?.error || err.message || "Erreur de mise à jour"
      setError(errorMessage)
      throw err
    } finally {
      setIsLoading(false)
    }
  }

  return {
    user,
    isLoading,
    error,
    login,
    register,
    logout,
    updateProfile,
    isAuthenticated: !!user,
  }
}
