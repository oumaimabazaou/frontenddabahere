import { apiClient } from "../client"
import type { Categorie } from "../types"

export class CategorieService {
  private static readonly BASE_PATH = "/api/categories"

  // Créer une catégorie
  static async createCategorie(categorie: Omit<Categorie, "id">): Promise<Categorie> {
    return apiClient.post<Categorie>(this.BASE_PATH, categorie)
  }

  // Récupérer une catégorie par ID
  static async getCategorieById(id: string): Promise<Categorie> {
    return apiClient.get<Categorie>(`${this.BASE_PATH}/${id}`)
  }

  // Récupérer toutes les catégories
  static async getAllCategories(): Promise<Categorie[]> {
    return apiClient.get<Categorie[]>(this.BASE_PATH)
  }

  // Mettre à jour une catégorie
  static async updateCategorie(id: string, categorie: Partial<Categorie>): Promise<Categorie> {
    return apiClient.put<Categorie>(`${this.BASE_PATH}/${id}`, categorie)
  }

  // Supprimer une catégorie
  static async deleteCategorie(id: string): Promise<void> {
    return apiClient.delete<void>(`${this.BASE_PATH}/${id}`)
  }
}
