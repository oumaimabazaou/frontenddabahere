import { apiClient } from "../client"
import type { Message } from "../types"

export const messageService = {
  // Create a new message
  createMessage: async (message: Omit<Message, "id" | "dateEnvoi" | "lu">): Promise<Message> => {
    const response = await apiClient.post("/api/messages", {
      ...message,
      dateEnvoi: new Date().toISOString(),
      lu: false,
    })
    return response.data
  },

  // Get message by ID
  getMessageById: async (id: number): Promise<Message | null> => {
    const response = await apiClient.get(`/api/messages/${id}`)
    return response.data || null
  },

  // Get messages sent by user
  getMessagesByExpediteur: async (idExpediteur: number): Promise<Message[]> => {
    const response = await apiClient.get(`/api/messages/expediteur/${idExpediteur}`)
    return response.data
  },

  // Get messages received by user
  getMessagesByDestinataire: async (idDestinataire: number): Promise<Message[]> => {
    const response = await apiClient.get(`/api/messages/destinataire/${idDestinataire}`)
    return response.data
  },
}
