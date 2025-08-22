"use client"

import { useState, useEffect } from "react"
import { commandeService } from "@/lib/api/services/commandeService"
import type { Commande, CreateCommandeRequest } from "@/lib/api/types"

export function useCommandes(clientId?: string) {
  const [commandes, setCommandes] = useState<Commande[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const fetchCommandes = async () => {
    try {
      setLoading(true)
      setError(null)
      const data = clientId
        ? await commandeService.getCommandesByClient(clientId)
        : await commandeService.getAllCommandes()
      setCommandes(data)
    } catch (err) {
      setError(err instanceof Error ? err.message : "Erreur lors du chargement des commandes")
    } finally {
      setLoading(false)
    }
  }

  const createCommande = async (commandeData: CreateCommandeRequest) => {
    try {
      const newCommande = await commandeService.createCommande(commandeData)
      setCommandes((prev) => [newCommande, ...prev])
      return newCommande
    } catch (err) {
      setError(err instanceof Error ? err.message : "Erreur lors de la création de la commande")
      throw err
    }
  }

  const updateCommande = async (id: number, updates: Partial<Commande>) => {
    try {
      const updatedCommande = await commandeService.updateCommande(id, updates)
      setCommandes((prev) => prev.map((c) => (c.id === id ? updatedCommande : c)))
      return updatedCommande
    } catch (err) {
      setError(err instanceof Error ? err.message : "Erreur lors de la mise à jour de la commande")
      throw err
    }
  }

  useEffect(() => {
    fetchCommandes()
  }, [clientId])

  return {
    commandes,
    loading,
    error,
    createCommande,
    updateCommande,
    refetch: fetchCommandes,
  }
}
