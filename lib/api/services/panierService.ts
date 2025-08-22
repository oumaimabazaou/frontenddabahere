import { apiClient } from "../client"
import type { Panier } from "../types"

export const panierService = {
  // Add item to cart
  addToPanier: async (panier: Omit<Panier, "id" | "dateAjout">): Promise<Panier> => {
    const response = await apiClient.post("/api/paniers", {
      ...panier,
      dateAjout: new Date().toISOString(),
    })
    return response.data
  },

  // Get cart item by ID
  getPanierById: async (id: number): Promise<Panier | null> => {
    const response = await apiClient.get(`/api/paniers/${id}`)
    return response.data || null
  },

  // Get cart items by client
  getPaniersByClient: async (clientId: string): Promise<Panier[]> => {
    const response = await apiClient.get(`/api/paniers/client/${clientId}`)
    return response.data
  },

  // Update cart item
  updatePanier: async (id: number, panier: Partial<Panier>): Promise<Panier> => {
    const response = await apiClient.put(`/api/paniers/${id}`, panier)
    return response.data
  },

  // Remove item from cart
  removeFromPanier: async (id: number): Promise<void> => {
    await apiClient.delete(`/api/paniers/${id}`)
  },

  // Clear entire cart for client
  clearPanier: async (clientId: string): Promise<void> => {
    await apiClient.delete(`/api/paniers/client/${clientId}`)
  },
}
