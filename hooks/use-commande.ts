"use client"

import { useState } from "react"
import { commandeService, type Commande, type Panier } from "../lib/api/services/commandeService"

export type CommandeItem = Commande

export const useCommande = () => {
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const createCommande = async (commande: Commande) => {
    setLoading(true)
    setError(null)
    try {
      const result = await commandeService.createCommande(commande)
      return result
    } catch (err: any) {
      setError(err.message || "Erreur lors de la création de la commande")
      throw err
    } finally {
      setLoading(false)
    }
  }

  const getCommandes = async (clientId: string) => {
    return getCommandesByClient(clientId)
  }

  const getCommandesByClient = async (clientId: string) => {
    setLoading(true)
    setError(null)
    try {
      const result = await commandeService.getCommandesByClient(clientId)
      return result
    } catch (err: any) {
      setError(err.message || "Erreur lors de la récupération des commandes")
      throw err
    } finally {
      setLoading(false)
    }
  }

  const addToPanier = async (panier: Panier) => {
    setLoading(true)
    setError(null)
    try {
      const result = await commandeService.addToPanier(panier)
      return result
    } catch (err: any) {
      setError(err.message || "Erreur lors de l'ajout au panier")
      throw err
    } finally {
      setLoading(false)
    }
  }

  const getPanierByClient = async (clientId: string) => {
    setLoading(true)
    setError(null)
    try {
      const result = await commandeService.getPanierByClient(clientId)
      return result
    } catch (err: any) {
      setError(err.message || "Erreur lors de la récupération du panier")
      throw err
    } finally {
      setLoading(false)
    }
  }

  return {
    loading,
    error,
    createCommande,
    getCommandes, // Added getCommandes to exports
    getCommandesByClient,
    addToPanier,
    getPanierByClient,
  }
}
