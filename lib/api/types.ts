// Types TypeScript pour les entités du backend Spring Boot
export interface Boutique {
  id?: number
  nomBoutique: string
  adresse: string
  ville: string
  telephone: string
  email: string
  description?: string
  heureOuverture?: string
  heureFermeture?: string
  joursFermeture?: string
  statut: "ACTIVE" | "INACTIVE" | "SUSPENDUE"
  idVendeur: string
  dateCreation?: string
  dateModification?: string
}

export interface Produit {
  id?: number
  nomProduit: string
  description?: string
  prix: number
  quantiteStock: number
  photos?: string // JSON string
  videos?: string // JSON string
  dimensions?: string // JSON string
  poids?: number
  couleur?: string
  marque?: string
  modele?: string
  statut: "DISPONIBLE" | "RUPTURE" | "DISCONTINUE"
  idBoutique: number
  idCategorie: string
  dateCreation?: string
  dateModification?: string
}

export interface Categorie {
  id: string
  nomCategorie: string
  description?: string
  icone?: string
  couleur?: string
  dateCreation?: string
  dateModification?: string
}

export interface ApiResponse<T> {
  data: T
  message?: string
  status: number
}

export interface ApiError {
  message: string
  status: number
  details?: any
}

export interface Commande {
  id?: number
  numeroCommande: string
  dateCommande: string
  statut: "EN_ATTENTE" | "CONFIRMEE" | "EN_PREPARATION" | "EXPEDIEE" | "LIVREE" | "ANNULEE"
  montantTotal: number
  fraisLivraison?: number
  adresseLivraison: string
  telephoneClient: string
  emailClient: string
  idClient: string
  idBoutique: number
  dateCreation?: string
  dateModification?: string
}

export interface CreateCommandeRequest {
  idClient: string
  idBoutique: number
  adresseLivraison: string
  telephoneClient: string
  emailClient: string
  lignesCommande: {
    idProduit: number
    quantite: number
    prixUnitaire: number
  }[]
}

export interface Panier {
  id?: number
  idClient: string
  idProduit: number
  quantite: number
  dateAjout: string
  produit?: Produit
}

export interface Message {
  id?: number
  contenu: string
  dateEnvoi: string
  statut: "ENVOYE" | "RECU" | "LU"
  idExpediteur: string
  idDestinataire: string
  typeExpediteur: "CLIENT" | "VENDEUR" | "LIVREUR"
  typeDestinataire: "CLIENT" | "VENDEUR" | "LIVREUR"
}
