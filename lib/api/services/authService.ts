import { apiClient } from "../client"

export interface LoginRequest {
  email: string
  password: string
}

export interface RegisterRequest {
  name: string
  email: string
  password: string
  phone: string
  address: string
  type: "client" | "vendor" | "delivery"
  boutiqueName?: string
  hubName?: string
}

export interface User {
  id: string // Changé de number à string pour correspondre à page.tsx
  name: string
  email: string
  type: "client" | "vendor" | "delivery"
  phone?: string
  address?: string
  // Ajout des propriétés optionnelles attendues par page.tsx
  location?: { lat: number; lng: number; address: string }
  boutique?: { id: number; name: string }
  hub?: { id: number; name: string }
}

export interface AuthResponse {
  message: string
  token: string
  user: User
}

export class AuthService {
  static async login(credentials: LoginRequest): Promise<AuthResponse> {
    const response = await fetch("/api/auth/login", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        email: credentials.email,
        password: credentials.password,
      }),
    })

    if (!response.ok) {
      const error = await response.json()
      throw new Error(error.error || "Erreur de connexion")
    }

    return response.json()
  }

  static async register(userData: RegisterRequest): Promise<AuthResponse> {
    const response = await fetch("/api/auth/register", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        email: userData.email,
        password: userData.password,
        name: userData.name,
        type: userData.type,
        phone: userData.phone,
        address: userData.address,
        ...(userData.boutiqueName && { boutiqueName: userData.boutiqueName }),
        ...(userData.hubName && { hubName: userData.hubName }),
      }),
    })

    if (!response.ok) {
      const error = await response.json()
      throw new Error(error.error || "Erreur d'inscription")
    }

    return response.json()
  }

  // Get current user profile
  static async getProfile(userType: string, userId: string): Promise<any> {
    const endpoint =
      userType === "client"
        ? `/user-service/api/clients/${userId}`
        : userType === "vendor"
          ? `/user-service/api/vendeurs/${userId}`
          : `/user-service/api/livreurs/${userId}`

    return apiClient.get(endpoint)
  }

  // Update user profile
  static async updateProfile(userType: string, userId: string, data: any): Promise<any> {
    const endpoint =
      userType === "client"
        ? `/user-service/api/clients/${userId}`
        : userType === "vendor"
          ? `/user-service/api/vendeurs/${userId}`
          : `/user-service/api/livreurs/${userId}`

    return apiClient.put(endpoint, data)
  }
}
