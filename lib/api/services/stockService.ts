import { apiClient } from "../client"

export interface Stock {
  id: number
  produitId: number
  quantiteDisponible: number
  seuilCritique: number
  dateModification: string
}

export class StockService {
  private static readonly BASE_PATH = "/stock-service/api/stocks"

  // Get stock by product ID
  static async getStockByProduit(produitId: number): Promise<Stock> {
    return apiClient.get<Stock>(`${this.BASE_PATH}/produit/${produitId}`)
  }

  // Update stock quantity
  static async updateStock(id: number, quantite: number): Promise<Stock> {
    return apiClient.put<Stock>(`${this.BASE_PATH}/${id}`, { quantiteDisponible: quantite })
  }

  // Get low stock alerts
  static async getLowStockAlerts(): Promise<Stock[]> {
    return apiClient.get<Stock[]>(`${this.BASE_PATH}/alerts`)
  }

  // Get stocks by vendor
  static async getStocksByVendeur(vendeurId: string): Promise<Stock[]> {
    return apiClient.get<Stock[]>(`${this.BASE_PATH}/vendeur/${vendeurId}`)
  }
}
