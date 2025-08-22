"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { CheckCircle, XCircle, Clock, AlertTriangle } from "lucide-react"

interface ServiceStatus {
  name: string
  url: string
  status: "checking" | "success" | "error"
  message: string
  details?: string
}

export function ConnectionDiagnostic() {
  const [services, setServices] = useState<ServiceStatus[]>([
    {
      name: "Eureka Server",
      url: "http://localhost:8761",
      status: "checking",
      message: "Vérification en cours...",
    },
    {
      name: "API Gateway",
      url: "http://localhost:8098/actuator/health",
      status: "checking",
      message: "Vérification en cours...",
    },
    {
      name: "Boutique Service",
      url: "http://localhost:8098/boutique-service/api/categories",
      status: "checking",
      message: "Vérification en cours...",
    },
    {
      name: "User Service",
      url: "http://localhost:8098/userservice/api/users",
      status: "checking",
      message: "Vérification en cours...",
    },
  ])

  const [isRunning, setIsRunning] = useState(false)

  const testService = async (service: ServiceStatus): Promise<ServiceStatus> => {
    try {
      const controller = new AbortController()
      const timeoutId = setTimeout(() => controller.abort(), 5000)

      const config: RequestInit = {
        method: "GET",
        signal: controller.signal,
        mode: "cors",
        credentials: "include",
        headers: {
          "Content-Type": "application/json",
        },
      }

      // Ajouter l'authentification pour l'API Gateway
      if (service.url.includes("8098")) {
        const username = process.env.NEXT_PUBLIC_AUTH_USERNAME || "admin"
        const password = process.env.NEXT_PUBLIC_AUTH_PASSWORD || "admin123"
        const credentials = btoa(`${username}:${password}`)
        config.headers = {
          ...config.headers,
          Authorization: `Basic ${credentials}`,
        }
      }

      const response = await fetch(service.url, config)
      clearTimeout(timeoutId)

      if (response.ok) {
        const contentType = response.headers.get("content-type")
        let responseData = ""

        if (contentType && contentType.includes("application/json")) {
          const data = await response.json()
          responseData = JSON.stringify(data, null, 2).substring(0, 200) + "..."
        } else {
          responseData = await response.text()
          responseData = responseData.substring(0, 200) + "..."
        }

        return {
          ...service,
          status: "success",
          message: `✅ Service accessible (${response.status})`,
          details: responseData,
        }
      } else {
        return {
          ...service,
          status: "error",
          message: `❌ Erreur HTTP ${response.status}`,
          details: await response.text(),
        }
      }
    } catch (error) {
      if (error instanceof Error) {
        if (error.name === "AbortError") {
          return {
            ...service,
            status: "error",
            message: "⏱️ Timeout - Service non accessible",
            details: "Le service ne répond pas dans les 5 secondes",
          }
        }

        if (error.message.includes("fetch")) {
          return {
            ...service,
            status: "error",
            message: "🔌 Connexion impossible",
            details: "Le service n'est probablement pas démarré ou n'écoute pas sur ce port",
          }
        }

        return {
          ...service,
          status: "error",
          message: `❌ Erreur: ${error.message}`,
          details: error.stack,
        }
      }

      return {
        ...service,
        status: "error",
        message: "❌ Erreur inconnue",
        details: String(error),
      }
    }
  }

  const runDiagnostic = async () => {
    setIsRunning(true)

    // Reset tous les services à "checking"
    setServices((prev) =>
      prev.map((service) => ({
        ...service,
        status: "checking" as const,
        message: "Vérification en cours...",
        details: undefined,
      })),
    )

    // Tester chaque service séquentiellement
    for (let i = 0; i < services.length; i++) {
      const service = services[i]
      const result = await testService(service)

      setServices((prev) => prev.map((s, index) => (index === i ? result : s)))

      // Attendre un peu entre chaque test
      await new Promise((resolve) => setTimeout(resolve, 500))
    }

    setIsRunning(false)
  }

  useEffect(() => {
    runDiagnostic()
  }, [])

  const getStatusIcon = (status: ServiceStatus["status"]) => {
    switch (status) {
      case "checking":
        return <Clock className="h-5 w-5 text-yellow-500 animate-spin" />
      case "success":
        return <CheckCircle className="h-5 w-5 text-green-500" />
      case "error":
        return <XCircle className="h-5 w-5 text-red-500" />
    }
  }

  const getStatusBadge = (status: ServiceStatus["status"]) => {
    switch (status) {
      case "checking":
        return <Badge variant="secondary">En cours...</Badge>
      case "success":
        return (
          <Badge variant="default" className="bg-green-500">
            Accessible
          </Badge>
        )
      case "error":
        return <Badge variant="destructive">Erreur</Badge>
    }
  }

  const allSuccess = services.every((s) => s.status === "success")
  const hasErrors = services.some((s) => s.status === "error")

  return (
    <Card className="w-full max-w-4xl mx-auto">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <AlertTriangle className="h-5 w-5" />
          Diagnostic de Connexion Backend
        </CardTitle>
        <CardDescription>Test de connectivité avec vos services Spring Boot</CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Variables d'environnement */}
        <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
          <h4 className="font-medium mb-2">Configuration Actuelle:</h4>
          <div className="text-sm space-y-1">
            <p>
              <strong>API Base URL:</strong> {process.env.NEXT_PUBLIC_API_BASE_URL || "Non configuré"}
            </p>
            <p>
              <strong>Auth Username:</strong> {process.env.NEXT_PUBLIC_AUTH_USERNAME || "Non configuré"}
            </p>
            <p>
              <strong>Auth Password:</strong> {process.env.NEXT_PUBLIC_AUTH_PASSWORD ? "***" : "Non configuré"}
            </p>
          </div>
        </div>

        {/* Status global */}
        {allSuccess && (
          <div className="p-4 bg-green-50 border border-green-200 rounded-lg">
            <p className="text-green-800 font-medium">
              ✅ Tous les services sont accessibles ! La liaison backend-frontend est opérationnelle.
            </p>
          </div>
        )}

        {hasErrors && !isRunning && (
          <div className="p-4 bg-red-50 border border-red-200 rounded-lg">
            <p className="text-red-800 font-medium">
              ❌ Certains services ne sont pas accessibles. Vérifiez qu'ils sont démarrés dans IntelliJ.
            </p>
          </div>
        )}

        {/* Liste des services */}
        <div className="space-y-4">
          {services.map((service, index) => (
            <div key={index} className="border rounded-lg p-4">
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-3">
                  {getStatusIcon(service.status)}
                  <div>
                    <h4 className="font-medium">{service.name}</h4>
                    <p className="text-sm text-gray-500">{service.url}</p>
                  </div>
                </div>
                {getStatusBadge(service.status)}
              </div>

              <p className="text-sm mb-2">{service.message}</p>

              {service.details && (
                <details className="text-xs">
                  <summary className="cursor-pointer text-gray-600 hover:text-gray-800">Voir les détails</summary>
                  <pre className="mt-2 p-2 bg-gray-100 rounded text-xs overflow-x-auto">{service.details}</pre>
                </details>
              )}
            </div>
          ))}
        </div>

        {/* Actions */}
        <div className="flex gap-4">
          <Button onClick={runDiagnostic} disabled={isRunning} className="flex-1">
            {isRunning ? "Test en cours..." : "🔄 Relancer le Diagnostic"}
          </Button>
        </div>

        {/* Instructions */}
        <div className="p-4 bg-gray-50 border border-gray-200 rounded-lg">
          <h4 className="font-medium mb-2">Si des services ne sont pas accessibles:</h4>
          <ol className="text-sm space-y-1 list-decimal list-inside">
            <li>Vérifiez que tous vos services sont démarrés dans IntelliJ</li>
            <li>Consultez http://localhost:8761 pour voir les services enregistrés dans Eureka</li>
            <li>Vérifiez les logs de vos services pour des erreurs</li>
            <li>Assurez-vous que les variables d'environnement sont configurées dans v0 Project Settings</li>
          </ol>
        </div>
      </CardContent>
    </Card>
  )
}
