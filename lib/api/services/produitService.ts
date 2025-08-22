import { apiClient } from "../client"
import type { Produit } from "../types"

export class ProduitService {
  private static readonly BASE_PATH = "/api/produits"

  // Créer un produit
  static async createProduit(produit: Omit<Produit, "id">): Promise<Produit> {
    return apiClient.post<Produit>(this.BASE_PATH, produit)
  }

  // Récupérer un produit par ID
  static async getProduitById(id: number): Promise<Produit> {
    return apiClient.get<Produit>(`${this.BASE_PATH}/${id}`)
  }

  // Récupérer les produits d'une boutique
  static async getProduitsByBoutique(idBoutique: number): Promise<Produit[]> {
    return apiClient.get<Produit[]>(`${this.BASE_PATH}/boutique/${idBoutique}`)
  }

  // Récupérer les produits par catégorie
  static async getProduitsByCategorie(idCategorie: string): Promise<Produit[]> {
    return apiClient.get<Produit[]>(`${this.BASE_PATH}/categorie/${idCategorie}`)
  }

  // Mettre à jour un produit
  static async updateProduit(id: number, produit: Partial<Produit>): Promise<Produit> {
    return apiClient.put<Produit>(`${this.BASE_PATH}/${id}`, produit)
  }

  // Supprimer un produit
  static async deleteProduit(id: number): Promise<void> {
    return apiClient.delete<void>(`${this.BASE_PATH}/${id}`)
  }
}
