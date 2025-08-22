"use client"

import { useState, useEffect } from "react"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Button } from "@/components/ui/button"
import { AlertCircle, CheckCircle, RefreshCw } from "lucide-react"

interface ConnectionStatusProps {
  apiBaseUrl: string
}

export function ConnectionStatus({ apiBaseUrl }: ConnectionStatusProps) {
  const [isConnected, setIsConnected] = useState<boolean | null>(null)
  const [isChecking, setIsChecking] = useState(false)

  const checkConnection = async () => {
    setIsChecking(true)
    try {
      const response = await fetch(`${apiBaseUrl}/actuator/health`, {
        method: "GET",
        mode: "cors",
      })
      setIsConnected(response.ok)
    } catch (error) {
      console.error("Connection check failed:", error)
      setIsConnected(false)
    } finally {
      setIsChecking(false)
    }
  }

  useEffect(() => {
    checkConnection()
  }, [apiBaseUrl])

  if (isConnected === null) {
    return (
      <Alert>
        <RefreshCw className="h-4 w-4 animate-spin" />
        <AlertDescription>Vérification de la connexion au serveur...</AlertDescription>
      </Alert>
    )
  }

  if (!isConnected) {
    return (
      <Alert variant="destructive">
        <AlertCircle className="h-4 w-4" />
        <AlertDescription className="flex items-center justify-between">
          <span>
            Impossible de se connecter au serveur Spring Boot ({apiBaseUrl}).
            <br />
            Vérifiez que votre backend est démarré sur le port 8080.
          </span>
          <Button onClick={checkConnection} disabled={isChecking} size="sm" variant="outline">
            <RefreshCw className={`h-4 w-4 mr-2 ${isChecking ? "animate-spin" : ""}`} />
            Réessayer
          </Button>
        </AlertDescription>
      </Alert>
    )
  }

  return (
    <Alert className="border-green-200 bg-green-50">
      <CheckCircle className="h-4 w-4 text-green-600" />
      <AlertDescription className="text-green-800">Connecté au serveur Spring Boot ({apiBaseUrl})</AlertDescription>
    </Alert>
  )
}
