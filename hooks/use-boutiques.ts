"use client"

import { useState, useEffect } from "react"
import { BoutiqueService } from "@/lib/api/services/boutiqueService"
import type { Boutique } from "@/lib/api/types"
import { mockBoutiques } from "@/lib/api/mock-data"

export function useBoutiques(idVendeur?: string) {
  const [boutiques, setBoutiques] = useState<Boutique[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [usingMockData, setUsingMockData] = useState(false)

  useEffect(() => {
    if (idVendeur) {
      fetchBoutiques()
    }
  }, [idVendeur])

  const fetchBoutiques = async () => {
    if (!idVendeur) return

    try {
      setLoading(true)
      setError(null)
      setUsingMockData(false)

      const data = await BoutiqueService.getBoutiquesByVendeur(idVendeur)
      setBoutiques(data)
    } catch (err) {
      console.warn("API non accessible, utilisation des données mockées:", err)

      setUsingMockData(true)
      setBoutiques(mockBoutiques.filter((b) => b.vendeurId === idVendeur))
      setError(null) // Don't show error when using mock data
    } finally {
      setLoading(false)
    }
  }

  const createBoutique = async (boutique: Omit<Boutique, "id">) => {
    if (usingMockData) {
      const newBoutique = { ...boutique, id: Date.now() }
      setBoutiques((prev) => [...prev, newBoutique])
      return newBoutique
    }

    try {
      const newBoutique = await BoutiqueService.createBoutique(boutique)
      setBoutiques((prev) => [...prev, newBoutique])
      return newBoutique
    } catch (err) {
      setError(err instanceof Error ? err.message : "Erreur lors de la création de la boutique")
      throw err
    }
  }

  const updateBoutique = async (id: number, updates: Partial<Boutique>) => {
    if (usingMockData) {
      setBoutiques((prev) => prev.map((b) => (b.id === id ? { ...b, ...updates } : b)))
      return { ...boutiques.find((b) => b.id === id)!, ...updates }
    }

    try {
      const updatedBoutique = await BoutiqueService.updateBoutique(id, updates)
      setBoutiques((prev) => prev.map((b) => (b.id === id ? updatedBoutique : b)))
      return updatedBoutique
    } catch (err) {
      setError(err instanceof Error ? err.message : "Erreur lors de la mise à jour de la boutique")
      throw err
    }
  }

  const deleteBoutique = async (id: number) => {
    if (usingMockData) {
      setBoutiques((prev) => prev.filter((b) => b.id !== id))
      return
    }

    try {
      await BoutiqueService.deleteBoutique(id)
      setBoutiques((prev) => prev.filter((b) => b.id !== id))
    } catch (err) {
      setError(err instanceof Error ? err.message : "Erreur lors de la suppression de la boutique")
      throw err
    }
  }

  return {
    boutiques,
    loading,
    error,
    usingMockData, // Expose mock data status
    refetch: fetchBoutiques,
    createBoutique,
    updateBoutique,
    deleteBoutique,
  }
}
