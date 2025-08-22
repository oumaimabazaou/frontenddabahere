"use client"

import { useState, useEffect } from "react"
import { ProduitService } from "@/lib/api/services/produitService"
import type { Produit } from "@/lib/api/types"
import { mockProduits } from "@/lib/api/mock-data"

export function useProduits(idBoutique?: number) {
  const [produits, setProduits] = useState<Produit[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [usingMockData, setUsingMockData] = useState(false)

  useEffect(() => {
    if (idBoutique) {
      fetchProduits()
    }
  }, [idBoutique])

  const fetchProduits = async () => {
    if (!idBoutique) return

    try {
      setLoading(true)
      setError(null)
      setUsingMockData(false)

      const data = await ProduitService.getProduitsByBoutique(idBoutique)
      setProduits(data)
    } catch (err) {
      console.warn("API non accessible, utilisation des données mockées:", err)

      setUsingMockData(true)
      setProduits(mockProduits.filter((p) => p.idBoutique === idBoutique))
      setError(null) // Don't show error when using mock data
    } finally {
      setLoading(false)
    }
  }

  const createProduit = async (produit: Omit<Produit, "id">) => {
    if (usingMockData) {
      const newProduit = { ...produit, id: Date.now() }
      setProduits((prev) => [...prev, newProduit])
      return newProduit
    }

    try {
      const newProduit = await ProduitService.createProduit(produit)
      setProduits((prev) => [...prev, newProduit])
      return newProduit
    } catch (err) {
      setError(err instanceof Error ? err.message : "Erreur lors de la création du produit")
      throw err
    }
  }

  const updateProduit = async (id: number, updates: Partial<Produit>) => {
    if (usingMockData) {
      setProduits((prev) => prev.map((p) => (p.id === id ? { ...p, ...updates } : p)))
      return { ...produits.find((p) => p.id === id)!, ...updates }
    }

    try {
      const updatedProduit = await ProduitService.updateProduit(id, updates)
      setProduits((prev) => prev.map((p) => (p.id === id ? updatedProduit : p)))
      return updatedProduit
    } catch (err) {
      setError(err instanceof Error ? err.message : "Erreur lors de la mise à jour du produit")
      throw err
    }
  }

  const deleteProduit = async (id: number) => {
    if (usingMockData) {
      setProduits((prev) => prev.filter((p) => p.id !== id))
      return
    }

    try {
      await ProduitService.deleteProduit(id)
      setProduits((prev) => prev.filter((p) => p.id !== id))
    } catch (err) {
      setError(err instanceof Error ? err.message : "Erreur lors de la suppression du produit")
      throw err
    }
  }

  return {
    produits,
    loading,
    error,
    usingMockData, // Expose mock data status
    refetch: fetchProduits,
    createProduit,
    updateProduit,
    deleteProduit,
  }
}
