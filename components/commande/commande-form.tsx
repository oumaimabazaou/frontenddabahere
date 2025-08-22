"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Checkbox } from "@/components/ui/checkbox"
import { useCommande, type CommandeItem } from "@/hooks/use-commande"

interface CommandeFormProps {
  clientId: string
  onSuccess?: (commande: CommandeItem) => void
}

export function CommandeForm({ clientId, onSuccess }: CommandeFormProps) {
  const { createCommande, loading, error } = useCommande()
  const [formData, setFormData] = useState({
    idBoutique: "",
    subtotal: "",
    shippingFee: "20",
    paymentMethod: "CARTE",
    avecLivraison: true,
    adresseLivraison: "",
  })

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    try {
      const orderNumber = `CMD-${Date.now()}`
      const subtotal = Number.parseFloat(formData.subtotal)
      const shippingFee = Number.parseFloat(formData.shippingFee)

      const commande: Omit<CommandeItem, "id"> = {
        idClient: clientId,
        idBoutique: Number.parseInt(formData.idBoutique),
        orderNumber,
        subtotal,
        shippingFee,
        total: subtotal + shippingFee,
        statut: "EN_ATTENTE",
        paymentMethod: formData.paymentMethod,
        avecLivraison: formData.avecLivraison,
        adresseLivraison: formData.adresseLivraison,
      }

      const result = await createCommande(commande)
      onSuccess?.(result)

      // Reset form
      setFormData({
        idBoutique: "",
        subtotal: "",
        shippingFee: "20",
        paymentMethod: "CARTE",
        avecLivraison: true,
        adresseLivraison: "",
      })
    } catch (err) {
      console.error("Erreur lors de la création de la commande:", err)
    }
  }

  return (
    <div className="max-w-md mx-auto p-6 bg-white rounded-lg shadow-md">
      <h2 className="text-2xl font-bold mb-6 text-center">Passer une commande</h2>

      {error && <div className="mb-4 p-3 bg-red-100 border border-red-400 text-red-700 rounded">{error}</div>}

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <Label htmlFor="idBoutique">ID Boutique</Label>
          <Input
            id="idBoutique"
            type="number"
            value={formData.idBoutique}
            onChange={(e) => setFormData({ ...formData, idBoutique: e.target.value })}
            required
          />
        </div>

        <div>
          <Label htmlFor="subtotal">Sous-total (DH)</Label>
          <Input
            id="subtotal"
            type="number"
            step="0.01"
            value={formData.subtotal}
            onChange={(e) => setFormData({ ...formData, subtotal: e.target.value })}
            required
          />
        </div>

        <div>
          <Label htmlFor="shippingFee">Frais de livraison (DH)</Label>
          <Input
            id="shippingFee"
            type="number"
            step="0.01"
            value={formData.shippingFee}
            onChange={(e) => setFormData({ ...formData, shippingFee: e.target.value })}
            required
          />
        </div>

        <div>
          <Label htmlFor="paymentMethod">Méthode de paiement</Label>
          <Select
            value={formData.paymentMethod}
            onValueChange={(value) => setFormData({ ...formData, paymentMethod: value })}
          >
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="CARTE">Carte bancaire</SelectItem>
              <SelectItem value="ESPECES">Espèces</SelectItem>
              <SelectItem value="VIREMENT">Virement</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="flex items-center space-x-2">
          <Checkbox
            id="avecLivraison"
            checked={formData.avecLivraison}
            onCheckedChange={(checked) => setFormData({ ...formData, avecLivraison: !!checked })}
          />
          <Label htmlFor="avecLivraison">Avec livraison</Label>
        </div>

        {formData.avecLivraison && (
          <div>
            <Label htmlFor="adresseLivraison">Adresse de livraison</Label>
            <Input
              id="adresseLivraison"
              value={formData.adresseLivraison}
              onChange={(e) => setFormData({ ...formData, adresseLivraison: e.target.value })}
              placeholder="Votre adresse complète"
              required
            />
          </div>
        )}

        <Button type="submit" className="w-full" disabled={loading}>
          {loading ? "Création en cours..." : "Passer la commande"}
        </Button>
      </form>
    </div>
  )
}
