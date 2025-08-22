"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { CheckCircle, XCircle, Loader2 } from "lucide-react"

export function ConnectionTest() {
  const [testResults, setTestResults] = useState<Record<string, "pending" | "success" | "error">>({})
  const [testing, setTesting] = useState(false)

  const testEndpoints = [
    { name: "Eureka Server", url: "http://localhost:8761" },
    { name: "API Gateway Health", url: "http://localhost:8098/actuator/health" },
    { name: "Boutique Service", url: "http://localhost:8098/boutique-service/api/categories" },
  ]

  const testConnection = async (endpoint: { name: string; url: string }) => {
    setTestResults((prev) => ({ ...prev, [endpoint.name]: "pending" }))

    try {
      const response = await fetch(endpoint.url, {
        method: "GET",
        mode: "cors",
        credentials: "include",
        headers: {
          Authorization: `Basic ${btoa("admin:admin123")}`,
        },
      })

      if (response.ok) {
        setTestResults((prev) => ({ ...prev, [endpoint.name]: "success" }))
      } else {
        setTestResults((prev) => ({ ...prev, [endpoint.name]: "error" }))
      }
    } catch (error) {
      console.error(`Test failed for ${endpoint.name}:`, error)
      setTestResults((prev) => ({ ...prev, [endpoint.name]: "error" }))
    }
  }

  const runAllTests = async () => {
    setTesting(true)
    setTestResults({})

    for (const endpoint of testEndpoints) {
      await testConnection(endpoint)
      // Attendre un peu entre les tests
      await new Promise((resolve) => setTimeout(resolve, 500))
    }

    setTesting(false)
  }

  const getStatusIcon = (status: "pending" | "success" | "error" | undefined) => {
    switch (status) {
      case "pending":
        return <Loader2 className="h-4 w-4 animate-spin" />
      case "success":
        return <CheckCircle className="h-4 w-4 text-green-500" />
      case "error":
        return <XCircle className="h-4 w-4 text-red-500" />
      default:
        return null
    }
  }

  const getStatusBadge = (status: "pending" | "success" | "error" | undefined) => {
    switch (status) {
      case "pending":
        return <Badge variant="secondary">Test en cours...</Badge>
      case "success":
        return (
          <Badge variant="default" className="bg-green-500">
            Connecté
          </Badge>
        )
      case "error":
        return <Badge variant="destructive">Erreur</Badge>
      default:
        return <Badge variant="outline">Non testé</Badge>
    }
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Test de Connexion Backend</CardTitle>
        <CardDescription>Vérifiez que vos services Spring Boot sont accessibles</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <Button onClick={runAllTests} disabled={testing} className="w-full">
          {testing ? (
            <>
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              Test en cours...
            </>
          ) : (
            "Tester la Connexion"
          )}
        </Button>

        <div className="space-y-2">
          {testEndpoints.map((endpoint) => (
            <div key={endpoint.name} className="flex items-center justify-between p-3 border rounded-lg">
              <div className="flex items-center space-x-2">
                {getStatusIcon(testResults[endpoint.name])}
                <span className="font-medium">{endpoint.name}</span>
              </div>
              <div className="flex items-center space-x-2">
                {getStatusBadge(testResults[endpoint.name])}
                <code className="text-xs text-muted-foreground">{endpoint.url}</code>
              </div>
            </div>
          ))}
        </div>

        {Object.keys(testResults).length > 0 && (
          <div className="mt-4 p-3 bg-muted rounded-lg">
            <p className="text-sm text-muted-foreground">
              Si des tests échouent, vérifiez que vos services Spring Boot sont démarrés dans IntelliJ et que l'API
              Gateway peut accéder aux microservices via Eureka.
            </p>
          </div>
        )}
      </CardContent>
    </Card>
  )
}
