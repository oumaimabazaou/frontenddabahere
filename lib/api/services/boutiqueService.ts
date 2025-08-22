import { apiClient } from "../client"
import type { Boutique } from "../types"

export class BoutiqueService {
  private static readonly BASE_PATH = "/api/boutiques"

  // Créer une boutique
  static async createBoutique(boutique: Omit<Boutique, "id">): Promise<Boutique> {
    return apiClient.post<Boutique>(this.BASE_PATH, boutique)
  }

  // Récupérer une boutique par ID
  static async getBoutiqueById(id: number): Promise<Boutique> {
    return apiClient.get<Boutique>(`${this.BASE_PATH}/${id}`)
  }

  // Récupérer les boutiques d'un vendeur
  static async getBoutiquesByVendeur(idVendeur: string): Promise<Boutique[]> {
    return apiClient.get<Boutique[]>(`${this.BASE_PATH}/vendeur/${idVendeur}`)
  }

  // Récupérer les boutiques actives par ville
  static async getActiveBoutiquesByVille(ville: string): Promise<Boutique[]> {
    return apiClient.get<Boutique[]>(`${this.BASE_PATH}/ville/${ville}`)
  }

  // Mettre à jour une boutique
  static async updateBoutique(id: number, boutique: Partial<Boutique>): Promise<Boutique> {
    return apiClient.put<Boutique>(`${this.BASE_PATH}/${id}`, boutique)
  }

  // Supprimer une boutique
  static async deleteBoutique(id: number): Promise<void> {
    return apiClient.delete<void>(`${this.BASE_PATH}/${id}`)
  }
}
