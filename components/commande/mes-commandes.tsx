"use client"

import { useEffect, useState } from "react"
import { useCommande, type CommandeItem } from "@/hooks/use-commande"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

interface MesCommandesProps {
  clientId: string
}

export function MesCommandes({ clientId }: MesCommandesProps) {
  const { getCommandes, loading, error } = useCommande()
  const [commandes, setCommandes] = useState<CommandeItem[]>([])

  useEffect(() => {
    const fetchCommandes = async () => {
      try {
        const data = await getCommandes(clientId)
        setCommandes(data)
      } catch (err) {
        console.error("Erreur lors du chargement des commandes:", err)
      }
    }

    fetchCommandes()
  }, [clientId, getCommandes])

  const getStatusColor = (statut: string) => {
    switch (statut) {
      case "EN_ATTENTE":
        return "bg-yellow-100 text-yellow-800"
      case "CONFIRMEE":
        return "bg-blue-100 text-blue-800"
      case "EN_COURS":
        return "bg-orange-100 text-orange-800"
      case "LIVREE":
        return "bg-green-100 text-green-800"
      case "ANNULEE":
        return "bg-red-100 text-red-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  if (loading) {
    return <div className="text-center py-8">Chargement des commandes...</div>
  }

  if (error) {
    return <div className="text-center py-8 text-red-600">Erreur: {error}</div>
  }

  return (
    <div className="space-y-4">
      <h2 className="text-2xl font-bold mb-6">Mes commandes</h2>

      {commandes.length === 0 ? (
        <div className="text-center py-8 text-gray-500">Aucune commande trouvée</div>
      ) : (
        commandes.map((commande) => (
          <Card key={commande.id} className="w-full">
            <CardHeader>
              <div className="flex justify-between items-center">
                <CardTitle className="text-lg">Commande #{commande.orderNumber}</CardTitle>
                <Badge className={getStatusColor(commande.statut)}>{commande.statut}</Badge>
              </div>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <p>
                    <strong>Boutique:</strong> {commande.idBoutique}
                  </p>
                  <p>
                    <strong>Sous-total:</strong> {commande.subtotal} DH
                  </p>
                  <p>
                    <strong>Livraison:</strong> {commande.shippingFee} DH
                  </p>
                </div>
                <div>
                  <p>
                    <strong>Total:</strong> {commande.total} DH
                  </p>
                  <p>
                    <strong>Paiement:</strong> {commande.paymentMethod}
                  </p>
                  {commande.avecLivraison && commande.adresseLivraison && (
                    <p>
                      <strong>Adresse:</strong> {commande.adresseLivraison}
                    </p>
                  )}
                </div>
              </div>
            </CardContent>
          </Card>
        ))
      )}
    </div>
  )
}
