"use client"

import { useState, useEffect } from "react"
import { panierService } from "@/lib/api/services/panierService"
import type { Panier } from "@/lib/api/types"

export function usePanier(clientId: string) {
  const [panier, setPanier] = useState<Panier[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const fetchPanier = async () => {
    try {
      setLoading(true)
      setError(null)
      const data = await panierService.getPaniersByClient(clientId)
      setPanier(data)
    } catch (err) {
      setError(err instanceof Error ? err.message : "Erreur lors du chargement du panier")
    } finally {
      setLoading(false)
    }
  }

  const addToPanier = async (produitId: number, quantite: number) => {
    try {
      const newItem = await panierService.addToPanier({
        clientId,
        produitId,
        quantite,
      })
      setPanier((prev) => [...prev, newItem])
      return newItem
    } catch (err) {
      setError(err instanceof Error ? err.message : "Erreur lors de l'ajout au panier")
      throw err
    }
  }

  const updateQuantite = async (id: number, quantite: number) => {
    try {
      const updatedItem = await panierService.updatePanier(id, { quantite })
      setPanier((prev) => prev.map((item) => (item.id === id ? updatedItem : item)))
      return updatedItem
    } catch (err) {
      setError(err instanceof Error ? err.message : "Erreur lors de la mise à jour")
      throw err
    }
  }

  const removeFromPanier = async (id: number) => {
    try {
      await panierService.removeFromPanier(id)
      setPanier((prev) => prev.filter((item) => item.id !== id))
    } catch (err) {
      setError(err instanceof Error ? err.message : "Erreur lors de la suppression")
      throw err
    }
  }

  const clearPanier = async () => {
    try {
      await panierService.clearPanier(clientId)
      setPanier([])
    } catch (err) {
      setError(err instanceof Error ? err.message : "Erreur lors de la suppression du panier")
      throw err
    }
  }

  useEffect(() => {
    if (clientId) {
      fetchPanier()
    }
  }, [clientId])

  const totalItems = panier.reduce((sum, item) => sum + item.quantite, 0)
  const totalPrice = panier.reduce((sum, item) => sum + item.quantite * (item.produit?.prix || 0), 0)

  return {
    panier,
    loading,
    error,
    totalItems,
    totalPrice,
    addToPanier,
    updateQuantite,
    removeFromPanier,
    clearPanier,
    refetch: fetchPanier,
  }
}
