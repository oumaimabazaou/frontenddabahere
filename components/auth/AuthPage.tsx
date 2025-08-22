"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { MapPin, Store, Truck, ShoppingBag } from "lucide-react"
import { useAuth } from "@/hooks/use-auth"

type UserType = "client" | "vendor" | "delivery"

interface AuthPageProps {
  onLogin?: (user: any) => void
}

export function AuthPage({ onLogin }: AuthPageProps) {
  const [activeTab, setActiveTab] = useState<UserType>("client")
  const [isLogin, setIsLogin] = useState(true)
  const [formData, setFormData] = useState({
    email: "",
    password: "",
    name: "",
    phone: "",
    address: "",
    boutiqueName: "",
    hubName: "",
  })

  const { login, register, isLoading, error } = useAuth()

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    try {
      let response
      if (isLogin) {
        response = await login({
          email: formData.email,
          password: formData.password,
        })
      } else {
        const registerData = {
          name: formData.name,
          email: formData.email,
          password: formData.password,
          type: activeTab,
          phone: formData.phone,
          address: formData.address,
          ...(formData.boutiqueName?.trim() && { boutiqueName: formData.boutiqueName.trim() }),
          ...(formData.hubName?.trim() && { hubName: formData.hubName.trim() }),
        }

        response = await register(registerData)
      }

      if (response && onLogin) {
        onLogin(response.user)
      }
    } catch (err) {
      console.error("Erreur lors de la soumission :", err)
    }
  }

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { id, value } = e.target
    setFormData((prev) => ({
      ...prev,
      [id]: value,
    }))
  }

  const userTypeConfig = {
    client: {
      title: "Client",
      description: "Découvrez et achetez des produits locaux",
      icon: ShoppingBag,
      color: "bg-cyan-600",
      inactiveColor: "bg-gray-200 text-gray-700",
      features: ["Géolocalisation intelligente", "Paiement sécurisé", "Suivi de livraison"],
    },
    vendor: {
      title: "Vendeur",
      description: "Gérez votre boutique et vos produits",
      icon: Store,
      color: "bg-orange-500",
      inactiveColor: "bg-gray-200 text-gray-700",
      features: ["Tableau de bord complet", "Gestion des stocks", "Analytics avancés"],
    },
    delivery: {
      title: "Livreur",
      description: "Livrez des commandes dans votre zone",
      icon: Truck,
      color: "bg-green-600",
      inactiveColor: "bg-gray-200 text-gray-700",
      features: ["Itinéraires optimisés", "Notifications temps réel", "Gestion des livraisons"],
    },
  }

  const currentConfig = userTypeConfig[activeTab]
  const CurrentIcon = currentConfig.icon

  return (
    <div className="min-h-screen bg-gradient-to-br from-cyan-50 via-white to-orange-50">
      <header className="bg-white shadow-sm">
        <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">
          <div className="flex items-center space-x-2">
            <MapPin className="h-6 w-6 text-cyan-600" />
            <span className="text-xl font-bold text-gray-800">DabaHere</span>
          </div>
          <div className="space-x-4">
            <Badge variant="secondary" className="text-sm">
              Beta
            </Badge>
          </div>
        </div>
      </header>

      <div className="max-w-6xl mx-auto px-6 py-12">
        <div className="flex justify-center space-x-4 mb-8">
          {Object.entries(userTypeConfig).map(([type, config]) => {
            const IconComponent = config.icon
            const isActive = activeTab === type

            return (
              <button
                key={type}
                onClick={() => setActiveTab(type as UserType)}
                className={`flex items-center space-x-2 px-4 py-2 rounded-lg transition-all duration-200 ${
                  isActive ? `${config.color} text-white` : config.inactiveColor
                }`}
              >
                <IconComponent className="h-5 w-5" />
                <span>{config.title}</span>
              </button>
            )
          })}
        </div>

        <Card className="shadow-xl">
          <CardHeader className="text-center">
            <CurrentIcon className="h-12 w-12 mx-auto mb-2 text-cyan-600" />
            <CardTitle className="text-2xl font-bold">{isLogin ? "Connexion" : "Inscription"}</CardTitle>
            <CardDescription>{currentConfig.description}</CardDescription>
          </CardHeader>

          <CardContent>
            {error && (
              <Alert variant="destructive" className="mb-4">
                <AlertDescription>{error}</AlertDescription>
              </Alert>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              {!isLogin && (
                <div className="space-y-2">
                  <Label htmlFor="name">Nom complet</Label>
                  <Input id="name" type="text" value={formData.name} onChange={handleInputChange} required={!isLogin} />
                </div>
              )}

              <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <Input id="email" type="email" value={formData.email} onChange={handleInputChange} required />
              </div>

              <div className="space-y-2">
                <Label htmlFor="password">Mot de passe</Label>
                <Input id="password" type="password" value={formData.password} onChange={handleInputChange} required />
              </div>

              {!isLogin && (
                <>
                  <div className="space-y-2">
                    <Label htmlFor="phone">Téléphone</Label>
                    <Input
                      id="phone"
                      type="tel"
                      value={formData.phone}
                      onChange={handleInputChange}
                      required={!isLogin}
                      placeholder="Ex: +212612345678"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="address">Adresse</Label>
                    <Input
                      id="address"
                      type="text"
                      value={formData.address}
                      onChange={handleInputChange}
                      required={!isLogin}
                    />
                  </div>

                  {activeTab === "vendor" && (
                    <div className="space-y-2">
                      <Label htmlFor="boutiqueName">Nom de la boutique</Label>
                      <Input
                        id="boutiqueName"
                        type="text"
                        value={formData.boutiqueName}
                        onChange={handleInputChange}
                        placeholder="Nom de votre boutique"
                      />
                    </div>
                  )}

                  {activeTab === "delivery" && (
                    <div className="space-y-2">
                      <Label htmlFor="hubName">Nom du hub</Label>
                      <Input
                        id="hubName"
                        type="text"
                        value={formData.hubName}
                        onChange={handleInputChange}
                        placeholder="Nom de votre hub de livraison"
                      />
                    </div>
                  )}
                </>
              )}

              <Button type="submit" className="w-full bg-cyan-600 hover:bg-cyan-700" disabled={isLoading}>
                {isLoading ? "Chargement..." : isLogin ? "Se connecter" : "S'inscrire"}
              </Button>
            </form>

            <div className="mt-6 text-center">
              <button
                type="button"
                onClick={() => setIsLogin(!isLogin)}
                className="text-cyan-600 hover:text-cyan-700 text-sm transition-colors"
              >
                {isLogin ? "Pas de compte ? S'inscrire" : "Déjà un compte ? Se connecter"}
              </button>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="max-w-6xl mx-auto px-6 py-12 grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="text-center">
          <div className="text-4xl font-bold text-cyan-600">150+</div>
          <p className="text-gray-600">Vendeurs inscrits</p>
        </div>
        <div className="text-center">
          <div className="text-4xl font-bold text-cyan-600">5000+</div>
          <p className="text-gray-600">Produits disponibles</p>
        </div>
        <div className="text-center">
          <div className="text-4xl font-bold text-cyan-600">200+</div>
          <p className="text-gray-600">Livreurs actifs</p>
        </div>
      </div>
    </div>
  )
}

export default AuthPage
