import { apiClient } from "../client"

export interface Paiement {
  id: number
  commandeId: number
  montant: number
  methodePaiement: "CARTE" | "PAYPAL" | "LIVRAISON"
  statut: "EN_ATTENTE" | "CONFIRME" | "ECHOUE" | "REMBOURSE"
  dateTransaction: string
  referenceTransaction?: string
}

export interface CreatePaiementRequest {
  commandeId: number
  montant: number
  methodePaiement: "CARTE" | "PAYPAL" | "LIVRAISON"
  carteInfo?: {
    numero: string
    nomTitulaire: string
    dateExpiration: string
    cvv: string
  }
  paypalEmail?: string
}

export class PaiementService {
  private static readonly BASE_PATH = "/paiementabonnement-service/api/paiements"

  // Process payment
  static async processPayment(paiementData: CreatePaiementRequest): Promise<Paiement> {
    return apiClient.post<Paiement>(`${this.BASE_PATH}/process`, paiementData)
  }

  // Get payment by ID
  static async getPaiementById(id: number): Promise<Paiement> {
    return apiClient.get<Paiement>(`${this.BASE_PATH}/${id}`)
  }

  // Get payments by order
  static async getPaiementsByCommande(commandeId: number): Promise<Paiement[]> {
    return apiClient.get<Paiement[]>(`${this.BASE_PATH}/commande/${commandeId}`)
  }

  // Refund payment
  static async refundPayment(id: number): Promise<Paiement> {
    return apiClient.put<Paiement>(`${this.BASE_PATH}/${id}/refund`, {})
  }

  // Verify payment status
  static async verifyPayment(referenceTransaction: string): Promise<Paiement> {
    return apiClient.get<Paiement>(`${this.BASE_PATH}/verify/${referenceTransaction}`)
  }
}
