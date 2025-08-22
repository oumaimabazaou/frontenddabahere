"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Label } from "@/components/ui/label"
import {
  MapPin,
  Package,
  Clock,
  CheckCircle,
  Navigation,
  Phone,
  MessageCircle,
  Star,
  Truck,
  AlertCircle,
  DollarSign,
  Route,
  Camera,
  User,
  Home,
  TrendingUp,
  Award,
  Target,
  BarChart3,
} from "lucide-react"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Textarea } from "@/components/ui/textarea"

interface DeliveryInterfaceProps {
  user: any
  onLogout: () => void
}

export function DeliveryInterface({ user, onLogout }: DeliveryInterfaceProps) {
  const [activeTab, setActiveTab] = useState("deliveries")
  const [selectedDelivery, setSelectedDelivery] = useState<any>(null)
  const [deliveryStatus, setDeliveryStatus] = useState("")
  const [deliveryNotes, setDeliveryNotes] = useState("")

  const [deliveries, setDeliveries] = useState([
    {
      id: "LIV001",
      client: "Ahmed Benali",
      address: "Rue Hassan II, Casablanca",
      phone: "+212 6 12 34 56 78",
      produit: "Crème Hydratante Bio",
      boutique: "Pharmacie Al Amal",
      boutiquePhone: "+212 5 22 12 34 56",
      montant: "89.99 MAD",
      commission: "8.99 MAD",
      statut: "En cours",
      distance: "2.3 km",
      tempsEstime: "15 min",
      priority: "high",
      pickupAddress: "123 Avenue Mohammed V, Casablanca",
      deliveryTime: "14:30",
      orderTime: "13:45",
      paymentMethod: "Carte bancaire",
      specialInstructions: "Sonner à l'interphone, appartement 3B",
    },
    {
      id: "LIV002",
      client: "Fatima Zahra",
      address: "Avenue Mohammed V, Rabat",
      phone: "+212 6 87 65 43 21",
      produit: "Sérum Vitamine C",
      boutique: "Beauty Corner",
      boutiquePhone: "+212 5 37 12 34 56",
      montant: "156.50 MAD",
      commission: "15.65 MAD",
      statut: "À récupérer",
      distance: "0.8 km",
      tempsEstime: "8 min",
      priority: "medium",
      pickupAddress: "456 Rue Allal Ben Abdellah, Rabat",
      deliveryTime: "15:00",
      orderTime: "14:15",
      paymentMethod: "PayPal",
      specialInstructions: "Livraison au bureau, 2ème étage",
    },
    {
      id: "LIV003",
      client: "Mohamed Alami",
      address: "Boulevard Zerktouni, Casablanca",
      phone: "+212 6 55 44 33 22",
      produit: "Masque Purifiant",
      boutique: "Cosmétique Moderne",
      boutiquePhone: "+212 5 22 98 76 54",
      montant: "45.00 MAD",
      commission: "4.50 MAD",
      statut: "Terminée",
      distance: "1.5 km",
      tempsEstime: "12 min",
      priority: "low",
      pickupAddress: "789 Rue de la Liberté, Casablanca",
      deliveryTime: "12:30",
      orderTime: "11:45",
      paymentMethod: "Paiement à la livraison",
      specialInstructions: "",
      completedAt: "12:45",
      rating: 5,
    },
  ])

  const stats = {
    livraisonsJour: 8,
    livraisonsTerminees: 6,
    tempsLivraison: 22,
    evaluation: 4.9,
    gains: 240.5,
    gainsHier: 198.3,
    distance: 45.2,
    efficacite: 95,
  }

  const hub = {
    name: user.hub?.name || "Hub Livraison Casablanca",
    address: "Zone Industrielle Sidi Bernoussi, Casablanca",
    phone: "+212 5 22 35 46 57",
    manager: "Youssef Bennani",
    zone: "Casablanca-Settat",
    livreurs: 24,
    vehicules: ["Moto", "Voiture", "Camionnette"],
  }

  const updateDeliveryStatus = (deliveryId: string, newStatus: string, notes?: string) => {
    setDeliveries((prev) =>
      prev.map((delivery) => {
        if (delivery.id === deliveryId) {
          const updated = { ...delivery, statut: newStatus }
          if (newStatus === "Terminée") {
            updated.completedAt = new Date().toLocaleTimeString("fr-FR", { hour: "2-digit", minute: "2-digit" })
          }
          if (notes) {
            updated.deliveryNotes = notes
          }
          return updated
        }
        return delivery
      }),
    )
  }

  const activeDeliveries = deliveries.filter((d) => d.statut !== "Terminée")
  const completedDeliveries = deliveries.filter((d) => d.statut === "Terminée")

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white border-b border-gray-200 px-6 py-4 sticky top-0 z-50">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-gradient-to-r from-green-600 to-blue-600 rounded-lg flex items-center justify-center">
                <Truck className="h-4 w-4 text-white" />
              </div>
              <h1 className="text-xl font-bold text-gray-900">DabaHere Livraison</h1>
            </div>
            <div className="flex items-center space-x-2">
              <Badge variant="secondary" className="bg-green-100 text-green-800">
                {hub.name}
              </Badge>
              <Badge className="bg-blue-600">Zone {hub.zone}</Badge>
            </div>
          </div>

          <div className="flex items-center space-x-4">
            <div className="text-right">
              <p className="text-sm font-medium text-gray-900">{user.name}</p>
              <p className="text-xs text-gray-600">Livreur actif • {stats.gains.toFixed(2)} MAD aujourd'hui</p>
            </div>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" className="relative h-8 w-8 rounded-full">
                  <Avatar className="h-8 w-8">
                    <AvatarImage src="/placeholder-user.jpg" alt={user.name} />
                    <AvatarFallback>{user.name.charAt(0)}</AvatarFallback>
                  </Avatar>
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent className="w-56" align="end">
                <DropdownMenuLabel>
                  <div className="flex flex-col space-y-1">
                    <p className="text-sm font-medium">{user.name}</p>
                    <p className="text-xs text-muted-foreground">{user.email}</p>
                  </div>
                </DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuItem onClick={() => setActiveTab("profile")}>
                  <User className="mr-2 h-4 w-4" />
                  Mon Profil
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => setActiveTab("stats")}>
                  <BarChart3 className="mr-2 h-4 w-4" />
                  Mes Statistiques
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem onClick={onLogout}>Se déconnecter</DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </div>
      </header>

      {/* Mobile-first navigation */}
      <div className="bg-white border-b border-gray-200 px-6 py-2">
        <div className="flex space-x-1 overflow-x-auto">
          <Button
            variant={activeTab === "deliveries" ? "default" : "ghost"}
            size="sm"
            onClick={() => setActiveTab("deliveries")}
            className="whitespace-nowrap"
          >
            <Truck className="mr-2 h-4 w-4" />
            Livraisons
            {activeDeliveries.length > 0 && (
              <Badge className="ml-2 h-5 w-5 rounded-full p-0 flex items-center justify-center text-xs bg-green-600">
                {activeDeliveries.length}
              </Badge>
            )}
          </Button>
          <Button
            variant={activeTab === "completed" ? "default" : "ghost"}
            size="sm"
            onClick={() => setActiveTab("completed")}
            className="whitespace-nowrap"
          >
            <CheckCircle className="mr-2 h-4 w-4" />
            Terminées
          </Button>
          <Button
            variant={activeTab === "stats" ? "default" : "ghost"}
            size="sm"
            onClick={() => setActiveTab("stats")}
            className="whitespace-nowrap"
          >
            <TrendingUp className="mr-2 h-4 w-4" />
            Stats
          </Button>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-6">
        {/* Stats Cards */}
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-4 mb-6">
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center space-x-2">
                <Package className="h-5 w-5 text-green-600" />
                <div>
                  <p className="text-2xl font-bold">{stats.livraisonsJour}</p>
                  <p className="text-xs text-gray-600">Livraisons</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-4">
              <div className="flex items-center space-x-2">
                <CheckCircle className="h-5 w-5 text-blue-600" />
                <div>
                  <p className="text-2xl font-bold">{stats.livraisonsTerminees}</p>
                  <p className="text-xs text-gray-600">Terminées</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-4">
              <div className="flex items-center space-x-2">
                <Clock className="h-5 w-5 text-orange-600" />
                <div>
                  <p className="text-2xl font-bold">{stats.tempsLivraison}min</p>
                  <p className="text-xs text-gray-600">Temps moyen</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-4">
              <div className="flex items-center space-x-2">
                <Star className="h-5 w-5 text-yellow-600" />
                <div>
                  <p className="text-2xl font-bold">{stats.evaluation}</p>
                  <p className="text-xs text-gray-600">Note</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-4">
              <div className="flex items-center space-x-2">
                <DollarSign className="h-5 w-5 text-green-600" />
                <div>
                  <p className="text-2xl font-bold">{stats.gains.toFixed(0)}</p>
                  <p className="text-xs text-gray-600">MAD gains</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {activeTab === "deliveries" && (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-2xl font-bold text-gray-900">Livraisons actives</h2>
              <Badge className="bg-green-600">{activeDeliveries.length} en cours</Badge>
            </div>

            {activeDeliveries.length === 0 ? (
              <Card>
                <CardContent className="p-12 text-center">
                  <Truck className="h-16 w-16 text-gray-400 mx-auto mb-4" />
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">Aucune livraison en cours</h3>
                  <p className="text-gray-600">
                    Vous recevrez une notification dès qu'une nouvelle livraison sera disponible
                  </p>
                </CardContent>
              </Card>
            ) : (
              <div className="grid gap-4">
                {activeDeliveries.map((delivery) => (
                  <Card key={delivery.id} className="overflow-hidden">
                    <CardContent className="p-6">
                      <div className="flex items-start justify-between mb-4">
                        <div className="flex items-center space-x-3">
                          <div
                            className={`w-3 h-3 rounded-full ${
                              delivery.priority === "high"
                                ? "bg-red-500"
                                : delivery.priority === "medium"
                                  ? "bg-yellow-500"
                                  : "bg-green-500"
                            }`}
                          />
                          <div>
                            <h3 className="font-semibold text-lg">{delivery.id}</h3>
                            <p className="text-gray-600">{delivery.boutique}</p>
                            <div className="flex items-center space-x-2 text-sm text-gray-500">
                              <Clock className="h-3 w-3" />
                              <span>Commandé à {delivery.orderTime}</span>
                              <span>•</span>
                              <span>Livraison prévue: {delivery.deliveryTime}</span>
                            </div>
                          </div>
                        </div>
                        <Badge
                          variant={delivery.statut === "En cours" ? "default" : "secondary"}
                          className={delivery.statut === "En cours" ? "bg-green-600" : "bg-orange-600"}
                        >
                          {delivery.statut}
                        </Badge>
                      </div>

                      <div className="grid md:grid-cols-2 gap-6">
                        <div className="space-y-4">
                          <div>
                            <h4 className="font-medium text-gray-900 mb-2 flex items-center">
                              <Package className="h-4 w-4 mr-2" />
                              Récupération
                            </h4>
                            <p className="text-sm text-gray-700">{delivery.boutique}</p>
                            <div className="flex items-center space-x-2 text-sm text-gray-600">
                              <MapPin className="h-4 w-4" />
                              <span>{delivery.pickupAddress}</span>
                            </div>
                            <div className="flex items-center space-x-2 text-sm text-gray-600">
                              <Phone className="h-4 w-4" />
                              <span>{delivery.boutiquePhone}</span>
                            </div>
                          </div>

                          <div>
                            <h4 className="font-medium text-gray-900 mb-2 flex items-center">
                              <Home className="h-4 w-4 mr-2" />
                              Livraison
                            </h4>
                            <p className="text-sm text-gray-700">{delivery.client}</p>
                            <div className="flex items-center space-x-2 text-sm text-gray-600">
                              <MapPin className="h-4 w-4" />
                              <span>{delivery.address}</span>
                            </div>
                            <div className="flex items-center space-x-2 text-sm text-gray-600">
                              <Phone className="h-4 w-4" />
                              <span>{delivery.phone}</span>
                            </div>
                            {delivery.specialInstructions && (
                              <div className="flex items-start space-x-2 text-sm text-blue-600 mt-2">
                                <AlertCircle className="h-4 w-4 mt-0.5" />
                                <span>{delivery.specialInstructions}</span>
                              </div>
                            )}
                          </div>
                        </div>

                        <div className="space-y-4">
                          <div>
                            <h4 className="font-medium text-gray-900 mb-2">Détails commande</h4>
                            <p className="text-sm text-gray-700">{delivery.produit}</p>
                            <div className="flex justify-between text-sm mt-2">
                              <span className="text-gray-600">Montant:</span>
                              <span className="font-medium">{delivery.montant}</span>
                            </div>
                            <div className="flex justify-between text-sm">
                              <span className="text-gray-600">Votre commission:</span>
                              <span className="font-medium text-green-600">{delivery.commission}</span>
                            </div>
                            <div className="flex justify-between text-sm">
                              <span className="text-gray-600">Paiement:</span>
                              <span className="text-sm">{delivery.paymentMethod}</span>
                            </div>
                          </div>

                          <div className="flex items-center justify-between text-sm">
                            <div className="flex items-center space-x-2 text-gray-600">
                              <Route className="h-4 w-4" />
                              <span>{delivery.distance}</span>
                            </div>
                            <div className="flex items-center space-x-2 text-gray-600">
                              <Clock className="h-4 w-4" />
                              <span>{delivery.tempsEstime}</span>
                            </div>
                          </div>
                        </div>
                      </div>

                      <div className="flex flex-wrap gap-2 mt-6">
                        <Button size="sm" variant="outline" className="flex-1 min-w-0 bg-transparent">
                          <Phone className="h-4 w-4 mr-2" />
                          Boutique
                        </Button>
                        <Button size="sm" variant="outline" className="flex-1 min-w-0 bg-transparent">
                          <Phone className="h-4 w-4 mr-2" />
                          Client
                        </Button>
                        <Button size="sm" variant="outline" className="flex-1 min-w-0 bg-transparent">
                          <MessageCircle className="h-4 w-4 mr-2" />
                          Message
                        </Button>
                      </div>

                      <div className="flex gap-2 mt-4">
                        <Button size="sm" className="flex-1 bg-blue-600 hover:bg-blue-700">
                          <Navigation className="h-4 w-4 mr-2" />
                          Itinéraire
                        </Button>
                        {delivery.statut === "À récupérer" && (
                          <Button
                            size="sm"
                            className="flex-1 bg-orange-600 hover:bg-orange-700"
                            onClick={() => updateDeliveryStatus(delivery.id, "En cours")}
                          >
                            <Package className="h-4 w-4 mr-2" />
                            Récupéré
                          </Button>
                        )}
                        {delivery.statut === "En cours" && (
                          <Dialog>
                            <DialogTrigger asChild>
                              <Button size="sm" className="flex-1 bg-green-600 hover:bg-green-700">
                                <CheckCircle className="h-4 w-4 mr-2" />
                                Livré
                              </Button>
                            </DialogTrigger>
                            <DialogContent>
                              <DialogHeader>
                                <DialogTitle>Confirmer la livraison</DialogTitle>
                                <DialogDescription>
                                  Confirmez que la commande {delivery.id} a été livrée avec succès
                                </DialogDescription>
                              </DialogHeader>
                              <div className="space-y-4">
                                <div>
                                  <Label htmlFor="notes">Notes de livraison (optionnel)</Label>
                                  <Textarea
                                    id="notes"
                                    placeholder="Ajouter des notes sur la livraison..."
                                    value={deliveryNotes}
                                    onChange={(e) => setDeliveryNotes(e.target.value)}
                                  />
                                </div>
                                <div className="flex space-x-2">
                                  <Button
                                    className="flex-1 bg-green-600 hover:bg-green-700"
                                    onClick={() => {
                                      updateDeliveryStatus(delivery.id, "Terminée", deliveryNotes)
                                      setDeliveryNotes("")
                                    }}
                                  >
                                    <CheckCircle className="h-4 w-4 mr-2" />
                                    Confirmer livraison
                                  </Button>
                                  <Button variant="outline" className="bg-transparent">
                                    <Camera className="h-4 w-4 mr-2" />
                                    Photo
                                  </Button>
                                </div>
                              </div>
                            </DialogContent>
                          </Dialog>
                        )}
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            )}
          </div>
        )}

        {activeTab === "completed" && (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-2xl font-bold text-gray-900">Livraisons terminées</h2>
              <Badge className="bg-blue-600">{completedDeliveries.length} aujourd'hui</Badge>
            </div>

            <div className="grid gap-4">
              {completedDeliveries.map((delivery) => (
                <Card key={delivery.id}>
                  <CardContent className="p-6">
                    <div className="flex items-start justify-between mb-4">
                      <div>
                        <h3 className="font-semibold text-lg">{delivery.id}</h3>
                        <p className="text-gray-600">{delivery.client}</p>
                        <p className="text-sm text-gray-500">
                          Terminée à {delivery.completedAt} • {delivery.distance} • {delivery.tempsEstime}
                        </p>
                      </div>
                      <div className="text-right">
                        <Badge className="bg-green-600 mb-2">Terminée</Badge>
                        {delivery.rating && (
                          <div className="flex items-center space-x-1">
                            <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                            <span className="text-sm font-medium">{delivery.rating}/5</span>
                          </div>
                        )}
                      </div>
                    </div>

                    <div className="grid md:grid-cols-3 gap-4">
                      <div>
                        <p className="text-sm text-gray-600">Produit</p>
                        <p className="font-medium">{delivery.produit}</p>
                      </div>
                      <div>
                        <p className="text-sm text-gray-600">Montant</p>
                        <p className="font-medium">{delivery.montant}</p>
                      </div>
                      <div>
                        <p className="text-sm text-gray-600">Commission</p>
                        <p className="font-medium text-green-600">{delivery.commission}</p>
                      </div>
                    </div>

                    {delivery.deliveryNotes && (
                      <div className="mt-4 p-3 bg-gray-50 rounded-lg">
                        <p className="text-sm text-gray-600 mb-1">Notes de livraison:</p>
                        <p className="text-sm">{delivery.deliveryNotes}</p>
                      </div>
                    )}
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        )}

        {activeTab === "stats" && (
          <div className="space-y-6">
            <h2 className="text-2xl font-bold text-gray-900">Mes Statistiques</h2>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <Card>
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm font-medium">Gains aujourd'hui</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold text-green-600">{stats.gains.toFixed(2)} MAD</div>
                  <p className="text-xs text-green-600">
                    +{(((stats.gains - stats.gainsHier) / stats.gainsHier) * 100).toFixed(1)}% vs hier
                  </p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm font-medium">Distance parcourue</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{stats.distance} km</div>
                  <p className="text-xs text-gray-600">Aujourd'hui</p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm font-medium">Efficacité</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{stats.efficacite}%</div>
                  <p className="text-xs text-green-600">Excellent performance</p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm font-medium">Note moyenne</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{stats.evaluation}/5</div>
                  <p className="text-xs text-gray-600">Basé sur {completedDeliveries.length} livraisons</p>
                </CardContent>
              </Card>
            </div>

            <Card>
              <CardHeader>
                <CardTitle>Informations du Hub</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-3">
                    <div>
                      <p className="text-sm text-gray-600">Hub de livraison</p>
                      <p className="font-medium">{hub.name}</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-600">Adresse</p>
                      <p className="text-sm">{hub.address}</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-600">Téléphone</p>
                      <p className="text-sm">{hub.phone}</p>
                    </div>
                  </div>
                  <div className="space-y-3">
                    <div>
                      <p className="text-sm text-gray-600">Manager</p>
                      <p className="font-medium">{hub.manager}</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-600">Zone de couverture</p>
                      <p className="text-sm">{hub.zone}</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-600">Équipe</p>
                      <p className="text-sm">{hub.livreurs} livreurs actifs</p>
                    </div>
                  </div>
                </div>

                <div>
                  <p className="text-sm text-gray-600 mb-2">Véhicules disponibles</p>
                  <div className="flex flex-wrap gap-2">
                    {hub.vehicules.map((vehicule, index) => (
                      <Badge key={index} variant="outline">
                        {vehicule}
                      </Badge>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Objectifs et Récompenses</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <Target className="h-5 w-5 text-blue-600" />
                      <span className="text-sm">Livraisons quotidiennes (8/10)</span>
                    </div>
                    <div className="w-24 bg-gray-200 rounded-full h-2">
                      <div className="bg-blue-600 h-2 rounded-full" style={{ width: "80%" }} />
                    </div>
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <Award className="h-5 w-5 text-green-600" />
                      <span className="text-sm">Note moyenne (4.9/5.0)</span>
                    </div>
                    <div className="w-24 bg-gray-200 rounded-full h-2">
                      <div className="bg-green-600 h-2 rounded-full" style={{ width: "98%" }} />
                    </div>
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <DollarSign className="h-5 w-5 text-yellow-600" />
                      <span className="text-sm">Gains hebdomadaires (1,680/2,000 MAD)</span>
                    </div>
                    <div className="w-24 bg-gray-200 rounded-full h-2">
                      <div className="bg-yellow-600 h-2 rounded-full" style={{ width: "84%" }} />
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        )}
      </div>
    </div>
  )
}
