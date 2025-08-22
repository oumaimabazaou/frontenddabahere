import { apiClient } from "../client"
import type { Commande, CreateCommandeRequest } from "../types"

export const commandeService = {
  // Create a new order
  createCommande: async (commande: CreateCommandeRequest): Promise<Commande> => {
    const response = await apiClient.post("/api/commandes", commande)
    return response.data
  },

  // Get order by ID
  getCommandeById: async (id: number): Promise<Commande | null> => {
    const response = await apiClient.get(`/api/commandes/${id}`)
    return response.data || null
  },

  // Get all orders with optional status filter
  getAllCommandes: async (statut?: string): Promise<Commande[]> => {
    const params = statut ? { statut } : {}
    const response = await apiClient.get("/api/commandes", { params })
    return response.data
  },

  // Get orders by client
  getCommandesByClient: async (clientId: string): Promise<Commande[]> => {
    const response = await apiClient.get(`/api/commandes/client/${clientId}`)
    return response.data
  },

  // Update order
  updateCommande: async (id: number, commande: Partial<Commande>): Promise<Commande> => {
    const response = await apiClient.put(`/api/commandes/${id}`, commande)
    return response.data
  },

  // Delete order
  deleteCommande: async (id: number): Promise<void> => {
    await apiClient.delete(`/api/commandes/${id}`)
  },

  // Add item to cart
  addToPanier: async (panier: any): Promise<any> => {
    const response = await apiClient.post("/api/panier", panier)
    return response.data
  },

  // Get cart items by client
  getPanierByClient: async (clientId: string): Promise<any[]> => {
    const response = await apiClient.get(`/api/panier?clientId=${clientId}`)
    return response.data
  },

  // Update cart item
  updatePanier: async (id: number, panier: any): Promise<any> => {
    const response = await apiClient.put(`/api/panier/${id}`, panier)
    return response.data
  },

  // Remove item from cart
  removeFromPanier: async (id: number): Promise<void> => {
    await apiClient.delete(`/api/panier/${id}`)
  },

  // Clear entire cart for client
  clearPanier: async (clientId: string): Promise<void> => {
    await apiClient.delete(`/api/panier/client/${clientId}`)
  },
}
