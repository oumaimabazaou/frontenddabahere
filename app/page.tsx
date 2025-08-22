"use client"

import { useState } from "react"
import { AuthPage } from "@/components/auth/auth-page"
import { ClientInterface } from "@/components/interfaces/client-interface"
import { VendorInterface } from "@/components/interfaces/vendor-interface"
import { DeliveryInterface } from "@/components/interfaces/delivery-interface"

type UserType = "client" | "vendor" | "delivery" | null
type User = {
  id: string
  name: string
  email: string
  type: UserType
  location?: { lat: number; lng: number; address: string }
  boutique?: { id: number; name: string }
  hub?: { id: number; name: string }
}

export default function DabaHereApp() {
  const [currentUser, setCurrentUser] = useState<User | null>(null)

  const handleLogin = (user: User) => {
    setCurrentUser(user)
  }

  const handleLogout = () => {
    setCurrentUser(null)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-cyan-50 to-blue-50">
      {!currentUser ? (
        <AuthPage onLogin={handleLogin} />
      ) : (
        <>
          {currentUser.type === "client" && <ClientInterface user={currentUser} onLogout={handleLogout} />}
          {currentUser.type === "vendor" && <VendorInterface user={currentUser} onLogout={handleLogout} />}
          {currentUser.type === "delivery" && <DeliveryInterface user={currentUser} onLogout={handleLogout} />}
        </>
      )}
    </div>
  )
}
