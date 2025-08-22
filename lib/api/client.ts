const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || "http://localhost:8098"

class ApiClient {
  private baseURL: string

  constructor(baseURL: string = API_BASE_URL) {
    this.baseURL = baseURL
  }

  private async request<T>(endpoint: string, options: RequestInit = {}): Promise<T> {
    const url = `${this.baseURL}${endpoint}`

    const config: RequestInit = {
      headers: {
        "Content-Type": "application/json",
        ...options.headers,
      },
      mode: "cors",
      credentials: "include",
      ...options,
    }

    const token = typeof window !== "undefined" ? localStorage.getItem("dabahere_token") : null
    if (token) {
      config.headers = {
        ...config.headers,
        Authorization: `Bearer ${token}`,
      }
    }

    try {
      console.log(`[v0] Making API request to: ${url}`)

      const response = await fetch(url, config)

      console.log(`[v0] Response status: ${response.status}`)

      if (!response.ok) {
        const errorText = await response.text()
        console.error(`[v0] API Error ${response.status}:`, errorText)

        if (response.status === 400) {
          try {
            const errorData = JSON.parse(errorText)
            throw new Error(errorData.error || errorText)
          } catch {
            throw new Error(errorText)
          }
        }

        throw new Error(`HTTP error! status: ${response.status}, message: ${errorText}`)
      }

      const contentType = response.headers.get("content-type")
      if (contentType && contentType.includes("application/json")) {
        const data = await response.json()
        console.log(`[v0] Response data:`, data)
        return data
      }

      return {} as T
    } catch (error) {
      console.error("[v0] API request failed:", error)

      if (error instanceof TypeError && error.message.includes("fetch")) {
        throw new Error(
          `Problème CORS détecté. Ajoutez @CrossOrigin(origins = "http://localhost:3000") à votre contrôleur Spring Boot.`,
        )
      }

      throw error
    }
  }

  async get<T>(endpoint: string): Promise<T> {
    return this.request<T>(endpoint, { method: "GET" })
  }

  async post<T>(endpoint: string, data: any): Promise<T> {
    return this.request<T>(endpoint, {
      method: "POST",
      body: JSON.stringify(data),
    })
  }

  async put<T>(endpoint: string, data: any): Promise<T> {
    return this.request<T>(endpoint, {
      method: "PUT",
      body: JSON.stringify(data),
    })
  }

  async delete<T>(endpoint: string): Promise<T> {
    return this.request<T>(endpoint, { method: "DELETE" })
  }
}

export const apiClient = new ApiClient()
