"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import type { Produit } from "@/lib/api/types"

interface ProduitFormProps {
  produit?: Produit
  idBoutique: number
  categories: Array<{ id: string; nomCategorie: string }>
  onSubmit: (produit: Omit<Produit, "id">) => Promise<void>
  onCancel: () => void
}

export function ProduitForm({ produit, idBoutique, categories, onSubmit, onCancel }: ProduitFormProps) {
  const [formData, setFormData] = useState({
    nomProduit: produit?.nomProduit || "",
    description: produit?.description || "",
    prix: produit?.prix || 0,
    quantiteStock: produit?.quantiteStock || 0,
    couleur: produit?.couleur || "",
    marque: produit?.marque || "",
    modele: produit?.modele || "",
    poids: produit?.poids || 0,
    idCategorie: produit?.idCategorie || "",
    statut: produit?.statut || ("DISPONIBLE" as const),
  })

  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)

    try {
      await onSubmit({
        ...formData,
        idBoutique,
      })
    } catch (error) {
      console.error("Erreur lors de la soumission:", error)
    } finally {
      setLoading(false)
    }
  }

  const handleChange = (field: string, value: any) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
  }

  return (
    <Card className="w-full max-w-2xl mx-auto">
      <CardHeader>
        <CardTitle>{produit ? "Modifier le produit" : "Ajouter un produit"}</CardTitle>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="nomProduit">Nom du produit *</Label>
              <Input
                id="nomProduit"
                value={formData.nomProduit}
                onChange={(e) => handleChange("nomProduit", e.target.value)}
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="prix">Prix (MAD) *</Label>
              <Input
                id="prix"
                type="number"
                step="0.01"
                value={formData.prix}
                onChange={(e) => handleChange("prix", Number.parseFloat(e.target.value))}
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="quantiteStock">Quantité en stock *</Label>
              <Input
                id="quantiteStock"
                type="number"
                value={formData.quantiteStock}
                onChange={(e) => handleChange("quantiteStock", Number.parseInt(e.target.value))}
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="idCategorie">Catégorie *</Label>
              <Select value={formData.idCategorie} onValueChange={(value) => handleChange("idCategorie", value)}>
                <SelectTrigger>
                  <SelectValue placeholder="Sélectionner une catégorie" />
                </SelectTrigger>
                <SelectContent>
                  {categories.map((cat) => (
                    <SelectItem key={cat.id} value={cat.id}>
                      {cat.nomCategorie}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="marque">Marque</Label>
              <Input id="marque" value={formData.marque} onChange={(e) => handleChange("marque", e.target.value)} />
            </div>

            <div className="space-y-2">
              <Label htmlFor="modele">Modèle</Label>
              <Input id="modele" value={formData.modele} onChange={(e) => handleChange("modele", e.target.value)} />
            </div>

            <div className="space-y-2">
              <Label htmlFor="couleur">Couleur</Label>
              <Input id="couleur" value={formData.couleur} onChange={(e) => handleChange("couleur", e.target.value)} />
            </div>

            <div className="space-y-2">
              <Label htmlFor="poids">Poids (kg)</Label>
              <Input
                id="poids"
                type="number"
                step="0.01"
                value={formData.poids}
                onChange={(e) => handleChange("poids", Number.parseFloat(e.target.value))}
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="description">Description</Label>
            <Textarea
              id="description"
              value={formData.description}
              onChange={(e) => handleChange("description", e.target.value)}
              rows={3}
            />
          </div>

          <div className="flex justify-end space-x-2">
            <Button type="button" variant="outline" onClick={onCancel}>
              Annuler
            </Button>
            <Button type="submit" disabled={loading}>
              {loading ? "Enregistrement..." : produit ? "Modifier" : "Ajouter"}
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  )
}
