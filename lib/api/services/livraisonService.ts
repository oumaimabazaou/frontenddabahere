import { apiClient } from "../client"

export interface Livraison {
  id: number
  commandeId: number
  livreurId: string
  adresseLivraison: string
  statut: "EN_ATTENTE" | "EN_COURS" | "LIVREE" | "ANNULEE"
  dateLivraison?: string
  instructions?: string
  latitude?: number
  longitude?: number
}

export class LivraisonService {
  private static readonly BASE_PATH = "/livraison-service/api/livraisons"

  // Get deliveries for a delivery person
  static async getLivraisonsByLivreur(livreurId: string): Promise<Livraison[]> {
    return apiClient.get<Livraison[]>(`${this.BASE_PATH}/livreur/${livreurId}`)
  }

  // Update delivery status
  static async updateStatutLivraison(id: number, statut: string): Promise<Livraison> {
    return apiClient.put<Livraison>(`${this.BASE_PATH}/${id}/statut`, { statut })
  }

  // Get delivery by ID
  static async getLivraisonById(id: number): Promise<Livraison> {
    return apiClient.get<Livraison>(`${this.BASE_PATH}/${id}`)
  }

  // Create new delivery
  static async createLivraison(livraison: Omit<Livraison, "id">): Promise<Livraison> {
    return apiClient.post<Livraison>(this.BASE_PATH, livraison)
  }
}
