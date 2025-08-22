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
  onLogin: (user: any) => void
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
        const registerData: any = {
          name: formData.name,
          email: formData.email,
          password: formData.password,
          type: activeTab,
          phone: formData.phone,
          address: formData.address,
        }

        if (activeTab === "vendor" && formData.boutiqueName?.trim()) {
          registerData.boutiqueName = formData.boutiqueName.trim()
        }

        if (activeTab === "delivery" && formData.hubName?.trim()) {
          registerData.hubName = formData.hubName.trim()
        }

        response = await register(registerData)
      }

      if (response) {
        onLogin(response.user)
      }
    } catch (err) {
      console.error("Erreur lors de la soumission :", err)
    }
  }

  const userTypeConfig = {
    client: {
      title: "Client",
      description: "Découvrez et achetez des produits locaux",
      icon: ShoppingBag,
      color: "bg-cyan-600",
      features: ["Géolocalisation intelligente", "Paiement sécurisé", "Suivi de livraison"],
    },
    vendor: {
      title: "Vendeur",
      description: "Gérez votre boutique et vos produits",
      icon: Store,
      color: "bg-orange-500",
      features: ["Tableau de bord complet", "Gestion des stocks", "Analytics avancés"],
    },
    delivery: {
      title: "Livreur",
      description: "Livrez des commandes dans votre zone",
      icon: Truck,
      color: "bg-green-600",
      features: ["Itinéraires optimisés", "Notifications temps réel", "Gestion des livraisons"],
    },
  }

  const currentConfig = userTypeConfig[activeTab]
  const IconComponent = currentConfig.icon

  return (
    <div className="min-h-screen bg-gradient-to-br from-cyan-50 via-white to-orange-50">
      {/* Header */}
      <header className="bg-white/80 backdrop-blur-sm border-b border-gray-200 px-6 py-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-gradient-to-r from-cyan-600 to-orange-500 rounded-xl flex items-center justify-center">
              <span className="text-white font-bold text-lg">DH</span>
            </div>
            <div>
              <h1 className="text-2xl font-bold bg-gradient-to-r from-cyan-600 to-orange-500 bg-clip-text text-transparent">
                DabaHere
              </h1>
              <p className="text-sm text-gray-600">Find What You Need, Right Here</p>
            </div>
          </div>
          <div className="flex items-center space-x-6">
            <div className="flex items-center space-x-2 text-sm text-gray-600">
              <MapPin className="h-4 w-4" />
              <span>Local vers Global</span>
            </div>
            <Badge variant="secondary" className="bg-cyan-100 text-cyan-800">
              Pharmaceutique • Cosmétique • Beauté
            </Badge>
          </div>
        </div>
      </header>

      <div className="max-w-6xl mx-auto px-6 py-12">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Rejoignez la révolution du commerce local</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Connectez-vous en tant que client, vendeur ou livreur et découvrez une nouvelle façon de faire du commerce
            qui unit le local et le global.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* User Type Selection */}
          <div className="space-y-6">
            <h3 className="text-2xl font-bold text-gray-900">Choisissez votre profil</h3>

            <div className="grid gap-4">
              {Object.entries(userTypeConfig).map(([type, config]) => {
                const Icon = config.icon
                return (
                  <Card
                    key={type}
                    className={`cursor-pointer transition-all duration-200 hover:shadow-lg ${
                      activeTab === type ? "ring-2 ring-cyan-500 shadow-lg" : ""
                    }`}
                    onClick={() => setActiveTab(type as UserType)}
                  >
                    <CardContent className="p-6">
                      <div className="flex items-start space-x-4">
                        <div className={`w-12 h-12 ${config.color} rounded-lg flex items-center justify-center`}>
                          <Icon className="h-6 w-6 text-white" />
                        </div>
                        <div className="flex-1">
                          <h4 className="text-lg font-semibold text-gray-900">{config.title}</h4>
                          <p className="text-gray-600 mb-3">{config.description}</p>
                          <div className="flex flex-wrap gap-2">
                            {config.features.map((feature, index) => (
                              <Badge key={index} variant="outline" className="text-xs">
                                {feature}
                              </Badge>
                            ))}
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                )
              })}
            </div>
          </div>

          {/* Authentication Form */}
          <Card className="shadow-xl">
            <CardHeader className="text-center">
              <div
                className={`w-16 h-16 ${currentConfig.color} rounded-xl flex items-center justify-center mx-auto mb-4`}
              >
                <IconComponent className="h-8 w-8 text-white" />
              </div>
              <CardTitle className="text-2xl">
                {isLogin ? "Connexion" : "Inscription"} {currentConfig.title}
              </CardTitle>
              <CardDescription>
                {isLogin ? "Connectez-vous à votre compte" : "Créez votre compte"} {currentConfig.title.toLowerCase()}
              </CardDescription>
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
                    <Input
                      id="name"
                      type="text"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      required={!isLogin}
                    />
                  </div>
                )}

                <div className="space-y-2">
                  <Label htmlFor="email">Email</Label>
                  <Input
                    id="email"
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    required
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="password">Mot de passe</Label>
                  <Input
                    id="password"
                    type="password"
                    value={formData.password}
                    onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                    required
                  />
                </div>

                {!isLogin && (
                  <>
                    <div className="space-y-2">
                      <Label htmlFor="phone">Téléphone</Label>
                      <Input
                        id="phone"
                        type="tel"
                        placeholder="Ex: +212612345678"
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        required={!isLogin}
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="address">Adresse</Label>
                      <Input
                        id="address"
                        type="text"
                        placeholder="Votre adresse complète"
                        value={formData.address}
                        onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                        required={!isLogin}
                      />
                    </div>

                    {activeTab === "vendor" && (
                      <div className="space-y-2">
                        <Label htmlFor="boutiqueName">Nom de la boutique</Label>
                        <Input
                          id="boutiqueName"
                          type="text"
                          placeholder="Le nom de votre boutique"
                          value={formData.boutiqueName}
                          onChange={(e) => setFormData({ ...formData, boutiqueName: e.target.value })}
                        />
                      </div>
                    )}

                    {activeTab === "delivery" && (
                      <div className="space-y-2">
                        <Label htmlFor="hubName">Hub de livraison</Label>
                        <Input
                          id="hubName"
                          type="text"
                          placeholder="Votre hub de livraison"
                          value={formData.hubName}
                          onChange={(e) => setFormData({ ...formData, hubName: e.target.value })}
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
                  className="text-cyan-600 hover:text-cyan-700 text-sm"
                >
                  {isLogin ? "Pas de compte ? S'inscrire" : "Déjà un compte ? Se connecter"}
                </button>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Stats Section */}
        <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
          <div>
            <div className="text-3xl font-bold text-cyan-600 mb-2">10,000+</div>
            <div className="text-gray-600">Produits disponibles</div>
          </div>
          <div>
            <div className="text-3xl font-bold text-orange-500 mb-2">500+</div>
            <div className="text-gray-600">Boutiques partenaires</div>
          </div>
          <div>
            <div className="text-3xl font-bold text-green-600 mb-2">50+</div>
            <div className="text-gray-600">Livreurs actifs</div>
          </div>
        </div>
      </div>
    </div>
  )
}
