"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import {
  Search,
  MapPin,
  ShoppingCart,
  Heart,
  User,
  Package,
  Star,
  Filter,
  Plus,
  Minus,
  CreditCard,
  Truck,
  Phone,
  Edit,
  Save,
  X,
  Globe,
  MapIcon,
  Store,
  Eye,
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
import { PaymentFlow } from "@/components/payment/payment-flow"
import { useAuth } from "@/hooks/use-auth"
import { panierService } from "@/lib/api/services/panierService"

interface ClientInterfaceProps {
  user: any
  onLogout: () => void
}

export function ClientInterface({ user, onLogout }: ClientInterfaceProps) {
  const { updateProfile } = useAuth()
  const [activeTab, setActiveTab] = useState("home")
  const [cartItems, setCartItems] = useState<any[]>([])
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null)
  const [isEditingProfile, setIsEditingProfile] = useState(false)
  const [showPaymentFlow, setShowPaymentFlow] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const [profileData, setProfileData] = useState({
    name: user.name,
    email: user.email,
    phone: "+212 6 12 34 56 78",
    address: user.location?.address || "",
    preferences: "Produits bio, livraison rapide",
  })

  const categories = [
    { id: 1, name: "Pharmaceutique", icon: "💊", count: 1250, color: "bg-blue-100 text-blue-800" },
    { id: 2, name: "Cosmétique", icon: "💄", count: 890, color: "bg-pink-100 text-pink-800" },
    { id: 3, name: "Beauté", icon: "✨", count: 650, color: "bg-purple-100 text-purple-800" },
    { id: 4, name: "Soins", icon: "🧴", count: 420, color: "bg-green-100 text-green-800" },
    { id: 5, name: "Parfums", icon: "🌸", count: 320, color: "bg-yellow-100 text-yellow-800" },
    { id: 6, name: "Hygiène", icon: "🧼", count: 280, color: "bg-cyan-100 text-cyan-800" },
  ]

  const nearbyBoutiques = [
    {
      id: 1,
      name: "Pharmacie Al Amal",
      address: "Rue Hassan II, Casablanca",
      distance: "0.5 km",
      rating: 4.8,
      reviews: 124,
      type: "local",
      specialties: ["Pharmaceutique", "Soins"],
      image: "/placeholder.svg?height=100&width=100",
    },
    {
      id: 2,
      name: "Beauty Corner",
      address: "Avenue Mohammed V, Casablanca",
      distance: "1.2 km",
      rating: 4.9,
      reviews: 89,
      type: "local",
      specialties: ["Cosmétique", "Beauté"],
      image: "/placeholder.svg?height=100&width=100",
    },
    {
      id: 3,
      name: "Global Beauty Store",
      address: "International",
      distance: "Global",
      rating: 4.7,
      reviews: 2340,
      type: "international",
      specialties: ["Cosmétique", "Parfums"],
      image: "/placeholder.svg?height=100&width=100",
    },
  ]

  const nearbyProducts = [
    {
      id: 1,
      name: "Crème Hydratante Bio",
      price: 89.99,
      originalPrice: 120.0,
      image: "/placeholder.svg?height=200&width=200",
      boutique: "Pharmacie Al Amal",
      boutiqueType: "local",
      distance: "0.5 km",
      rating: 4.8,
      reviews: 124,
      discount: 25,
      category: "Soins",
      inStock: true,
      deliveryTime: "30 min",
    },
    {
      id: 2,
      name: "Sérum Vitamine C",
      price: 156.5,
      originalPrice: 180.0,
      image: "/placeholder.svg?height=200&width=200",
      boutique: "Beauty Corner",
      boutiqueType: "local",
      distance: "1.2 km",
      rating: 4.9,
      reviews: 89,
      discount: 13,
      category: "Cosmétique",
      inStock: true,
      deliveryTime: "45 min",
    },
    {
      id: 3,
      name: "Parfum Premium",
      price: 299.0,
      originalPrice: null,
      image: "/placeholder.svg?height=200&width=200",
      boutique: "Global Beauty Store",
      boutiqueType: "international",
      distance: "Global",
      rating: 4.7,
      reviews: 567,
      discount: 0,
      category: "Parfums",
      inStock: true,
      deliveryTime: "3-5 jours",
    },
  ]

  const myOrders = [
    {
      id: "CMD001",
      date: "2024-01-15",
      status: "Livrée",
      total: 245.5,
      items: 3,
      boutique: "Pharmacie Al Amal",
      trackingNumber: "TRK123456789",
      deliveryAddress: user.location?.address,
      estimatedDelivery: "2024-01-16",
    },
    {
      id: "CMD002",
      date: "2024-01-18",
      status: "En transit",
      total: 156.5,
      items: 1,
      boutique: "Beauty Corner",
      trackingNumber: "TRK987654321",
      deliveryAddress: user.location?.address,
      estimatedDelivery: "2024-01-20",
    },
  ]

  const addToCart = async (product: any) => {
    try {
      setIsLoading(true)

      // Try to add to backend cart first
      await panierService.addToPanier({
        clientId: user.id,
        produitId: product.id,
        quantite: 1,
        prixUnitaire: product.price,
      })

      // Update local state
      setCartItems((prev) => {
        const existing = prev.find((item) => item.id === product.id)
        if (existing) {
          return prev.map((item) => (item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item))
        }
        return [...prev, { ...product, quantity: 1 }]
      })
    } catch (err: any) {
      console.error("Failed to add to cart:", err)
      // Fallback to local state only
      setCartItems((prev) => {
        const existing = prev.find((item) => item.id === product.id)
        if (existing) {
          return prev.map((item) => (item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item))
        }
        return [...prev, { ...product, quantity: 1 }]
      })
    } finally {
      setIsLoading(false)
    }
  }

  const updateCartQuantity = (productId: number, change: number) => {
    setCartItems((prev) =>
      prev
        .map((item) => {
          if (item.id === productId) {
            const newQuantity = Math.max(0, item.quantity + change)
            return newQuantity === 0 ? null : { ...item, quantity: newQuantity }
          }
          return item
        })
        .filter(Boolean),
    )
  }

  const removeFromCart = (productId: number) => {
    setCartItems((prev) => prev.filter((item) => item.id !== productId))
  }

  const cartTotal = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0)
  const cartItemsCount = cartItems.reduce((sum, item) => sum + item.quantity, 0)

  const filteredProducts = nearbyProducts.filter(
    (product) =>
      (!selectedCategory || product.category === selectedCategory) &&
      (searchQuery === "" || product.name.toLowerCase().includes(searchQuery.toLowerCase())),
  )

  const saveProfile = async () => {
    try {
      setIsLoading(true)
      await updateProfile(profileData)
      setIsEditingProfile(false)
    } catch (err: any) {
      console.error("Failed to update profile:", err)
      setError("Erreur lors de la mise à jour du profil")
      // Still close editing mode for better UX
      setIsEditingProfile(false)
    } finally {
      setIsLoading(false)
    }
  }

  const handlePaymentSuccess = async (orderData: any) => {
    try {
      // Clear backend cart
      await panierService.clearPanier(user.id)
    } catch (err) {
      console.error("Failed to clear backend cart:", err)
    }

    // Clear local cart
    setCartItems([])
    // Switch to orders tab to show the new order
    setActiveTab("orders")
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 px-6 py-4 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <div className="w-8 h-8 bg-gradient-to-r from-cyan-600 to-orange-500 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-sm">DH</span>
            </div>
            <h1 className="text-xl font-bold text-gray-900">DabaHere</h1>
            <div className="flex items-center space-x-2 text-sm text-gray-600">
              <MapPin className="h-4 w-4" />
              <span>{user.location?.address}</span>
            </div>
          </div>

          <div className="flex-1 max-w-2xl mx-8">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
              <Input
                placeholder="Rechercher des produits près de chez vous..."
                className="pl-10 pr-4 py-2 w-full"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
          </div>

          <div className="flex items-center space-x-4">
            <Button variant="ghost" size="icon" className="relative">
              <Heart className="h-5 w-5" />
            </Button>
            <Button variant="ghost" size="icon" className="relative" onClick={() => setActiveTab("cart")}>
              <ShoppingCart className="h-5 w-5" />
              {cartItemsCount > 0 && (
                <Badge className="absolute -top-2 -right-2 h-5 w-5 rounded-full p-0 flex items-center justify-center text-xs bg-cyan-600">
                  {cartItemsCount}
                </Badge>
              )}
            </Button>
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
                <DropdownMenuItem onClick={() => setActiveTab("orders")}>
                  <Package className="mr-2 h-4 w-4" />
                  Mes Commandes
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => setActiveTab("boutiques")}>
                  <Store className="mr-2 h-4 w-4" />
                  Boutiques
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem onClick={onLogout}>Se déconnecter</DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-6 py-8">
        {activeTab === "home" && (
          <div className="space-y-8">
            {/* Categories */}
            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Catégories populaires</h2>
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
                {categories.map((category) => (
                  <Card
                    key={category.id}
                    className={`cursor-pointer hover:shadow-lg transition-shadow ${
                      selectedCategory === category.name ? "ring-2 ring-cyan-500" : ""
                    }`}
                    onClick={() => setSelectedCategory(selectedCategory === category.name ? null : category.name)}
                  >
                    <CardContent className="p-4 text-center">
                      <div className="text-3xl mb-2">{category.icon}</div>
                      <h3 className="font-semibold text-gray-900 text-sm">{category.name}</h3>
                      <Badge variant="secondary" className={`text-xs mt-1 ${category.color}`}>
                        {category.count}
                      </Badge>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>

            {/* Nearby Products */}
            <div>
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold text-gray-900">
                  {selectedCategory ? `${selectedCategory} près de chez vous` : "Produits près de chez vous"}
                </h2>
                <div className="flex space-x-2">
                  {selectedCategory && (
                    <Button variant="outline" onClick={() => setSelectedCategory(null)}>
                      <X className="mr-2 h-4 w-4" />
                      Effacer filtre
                    </Button>
                  )}
                  <Button variant="outline">
                    <Filter className="mr-2 h-4 w-4" />
                    Filtres
                  </Button>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredProducts.map((product) => (
                  <Card key={product.id} className="overflow-hidden hover:shadow-lg transition-shadow">
                    <div className="relative">
                      <img
                        src={product.image || "/placeholder.svg"}
                        alt={product.name}
                        className="w-full h-48 object-cover"
                      />
                      {product.discount > 0 && (
                        <Badge className="absolute top-2 left-2 bg-red-500">-{product.discount}%</Badge>
                      )}
                      <Badge
                        className={`absolute top-2 right-2 ${
                          product.boutiqueType === "local" ? "bg-green-600" : "bg-blue-600"
                        }`}
                      >
                        {product.boutiqueType === "local" ? (
                          <>
                            <MapIcon className="h-3 w-3 mr-1" />
                            Local
                          </>
                        ) : (
                          <>
                            <Globe className="h-3 w-3 mr-1" />
                            Global
                          </>
                        )}
                      </Badge>
                      <Button
                        size="icon"
                        variant="ghost"
                        className="absolute bottom-2 right-2 bg-white/80 hover:bg-white"
                      >
                        <Heart className="h-4 w-4" />
                      </Button>
                    </div>

                    <CardContent className="p-4">
                      <div className="space-y-2">
                        <div className="flex items-start justify-between">
                          <h3 className="font-semibold text-gray-900">{product.name}</h3>
                          <Badge variant="outline" className="text-xs">
                            {product.category}
                          </Badge>
                        </div>
                        <div className="flex items-center space-x-2 text-sm text-gray-600">
                          <Store className="h-3 w-3" />
                          <span>{product.boutique}</span>
                          <span>•</span>
                          <span>{product.distance}</span>
                        </div>
                        <div className="flex items-center justify-between">
                          <div className="flex items-center space-x-1">
                            <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                            <span className="text-sm font-medium">{product.rating}</span>
                            <span className="text-sm text-gray-600">({product.reviews})</span>
                          </div>
                          <div className="flex items-center space-x-1 text-sm text-gray-600">
                            <Truck className="h-3 w-3" />
                            <span>{product.deliveryTime}</span>
                          </div>
                        </div>
                        <div className="flex items-center justify-between">
                          <div className="flex items-center space-x-2">
                            <span className="text-lg font-bold text-cyan-600">{product.price} MAD</span>
                            {product.originalPrice && (
                              <span className="text-sm text-gray-500 line-through">{product.originalPrice} MAD</span>
                            )}
                          </div>
                          <Button
                            size="sm"
                            onClick={() => addToCart(product)}
                            className="bg-cyan-600 hover:bg-cyan-700"
                            disabled={!product.inStock}
                          >
                            <Plus className="h-4 w-4 mr-1" />
                            {product.inStock ? "Ajouter" : "Rupture"}
                          </Button>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          </div>
        )}

        {activeTab === "boutiques" && (
          <div className="space-y-6">
            <h2 className="text-2xl font-bold text-gray-900">Boutiques près de chez vous</h2>

            <div className="grid gap-6">
              {nearbyBoutiques.map((boutique) => (
                <Card key={boutique.id} className="overflow-hidden hover:shadow-lg transition-shadow">
                  <CardContent className="p-6">
                    <div className="flex items-start space-x-4">
                      <img
                        src={boutique.image || "/placeholder.svg"}
                        alt={boutique.name}
                        className="w-20 h-20 object-cover rounded-lg"
                      />
                      <div className="flex-1">
                        <div className="flex items-start justify-between">
                          <div>
                            <h3 className="text-xl font-semibold text-gray-900">{boutique.name}</h3>
                            <div className="flex items-center space-x-2 text-gray-600 mt-1">
                              <MapPin className="h-4 w-4" />
                              <span>{boutique.address}</span>
                              <span>•</span>
                              <span>{boutique.distance}</span>
                            </div>
                          </div>
                          <Badge
                            className={
                              boutique.type === "local" ? "bg-green-100 text-green-800" : "bg-blue-100 text-blue-800"
                            }
                          >
                            {boutique.type === "local" ? "Local" : "International"}
                          </Badge>
                        </div>

                        <div className="flex items-center space-x-4 mt-3">
                          <div className="flex flex-wrap gap-2">
                            {boutique.specialties.map((specialty, index) => (
                              <Badge key={index} variant="outline" className="text-xs">
                                {specialty}
                              </Badge>
                            ))}
                          </div>
                          <div className="flex space-x-2">
                            <Button variant="outline" size="sm">
                              <Eye className="h-4 w-4 mr-2" />
                              Voir produits
                            </Button>
                            <Button variant="outline" size="sm">
                              <Phone className="h-4 w-4 mr-2" />
                              Contacter
                            </Button>
                          </div>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        )}

        {activeTab === "cart" && (
          <div className="max-w-4xl mx-auto">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Mon Panier</h2>

            {cartItems.length === 0 ? (
              <Card>
                <CardContent className="p-12 text-center">
                  <ShoppingCart className="h-16 w-16 text-gray-400 mx-auto mb-4" />
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">Votre panier est vide</h3>
                  <p className="text-gray-600 mb-4">Découvrez nos produits et ajoutez-les à votre panier</p>
                  <Button onClick={() => setActiveTab("home")} className="bg-cyan-600 hover:bg-cyan-700">
                    Continuer mes achats
                  </Button>
                </CardContent>
              </Card>
            ) : (
              <div className="grid lg:grid-cols-3 gap-8">
                <div className="lg:col-span-2 space-y-4">
                  {cartItems.map((item) => (
                    <Card key={item.id}>
                      <CardContent className="p-4">
                        <div className="flex items-center space-x-4">
                          <img
                            src={item.image || "/placeholder.svg"}
                            alt={item.name}
                            className="w-16 h-16 object-cover rounded-lg"
                          />
                          <div className="flex-1">
                            <h3 className="font-semibold text-gray-900">{item.name}</h3>
                            <p className="text-sm text-gray-600">{item.boutique}</p>
                            <div className="flex items-center space-x-2 mt-1">
                              <Badge
                                className={
                                  item.boutiqueType === "local"
                                    ? "bg-green-100 text-green-800"
                                    : "bg-blue-100 text-blue-800"
                                }
                              >
                                {item.boutiqueType === "local" ? "Local" : "Global"}
                              </Badge>
                              <span className="text-sm text-gray-600">Livraison: {item.deliveryTime}</span>
                            </div>
                            <p className="text-lg font-bold text-cyan-600 mt-1">{item.price} MAD</p>
                          </div>
                          <div className="flex items-center space-x-2">
                            <Button size="icon" variant="outline" onClick={() => updateCartQuantity(item.id, -1)}>
                              <Minus className="h-4 w-4" />
                            </Button>
                            <span className="w-8 text-center font-medium">{item.quantity}</span>
                            <Button size="icon" variant="outline" onClick={() => updateCartQuantity(item.id, 1)}>
                              <Plus className="h-4 w-4" />
                            </Button>
                          </div>
                          <Button
                            size="icon"
                            variant="ghost"
                            onClick={() => removeFromCart(item.id)}
                            className="text-red-600 hover:text-red-700"
                          >
                            <X className="h-4 w-4" />
                          </Button>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>

                <div>
                  <Card>
                    <CardHeader>
                      <CardTitle>Résumé de la commande</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="flex justify-between">
                        <span>Sous-total ({cartItemsCount} articles)</span>
                        <span>{cartTotal.toFixed(2)} MAD</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Livraison</span>
                        <span className="text-green-600">Gratuite</span>
                      </div>
                      <div className="flex justify-between text-sm text-gray-600">
                        <span>TVA incluse</span>
                        <span>{(cartTotal * 0.2).toFixed(2)} MAD</span>
                      </div>
                      <div className="border-t pt-4">
                        <div className="flex justify-between font-bold text-lg">
                          <span>Total</span>
                          <span className="text-cyan-600">{cartTotal.toFixed(2)} MAD</span>
                        </div>
                      </div>

                      <div className="space-y-2">
                        <Dialog>
                          <DialogTrigger asChild>
                            <Button className="w-full bg-cyan-600 hover:bg-cyan-700">
                              <CreditCard className="mr-2 h-4 w-4" />
                              Procéder au paiement
                            </Button>
                          </DialogTrigger>
                          <DialogContent className="max-w-md">
                            <DialogHeader>
                              <DialogTitle>Choisir le mode de paiement</DialogTitle>
                              <DialogDescription>Sélectionnez votre méthode de paiement préférée</DialogDescription>
                            </DialogHeader>
                            <div className="space-y-4">
                              <Button
                                className="w-full justify-start bg-transparent"
                                variant="outline"
                                onClick={() => setShowPaymentFlow(true)}
                              >
                                <CreditCard className="mr-2 h-4 w-4" />
                                Carte Visa/Mastercard
                              </Button>
                              <Button
                                className="w-full justify-start bg-transparent"
                                variant="outline"
                                onClick={() => setShowPaymentFlow(true)}
                              >
                                <div className="w-4 h-4 mr-2 bg-blue-600 rounded text-white text-xs flex items-center justify-center">
                                  P
                                </div>
                                PayPal
                              </Button>
                              <Button
                                className="w-full justify-start bg-transparent"
                                variant="outline"
                                onClick={() => setShowPaymentFlow(true)}
                              >
                                <Truck className="mr-2 h-4 w-4" />
                                Paiement à la livraison
                              </Button>
                            </div>
                          </DialogContent>
                        </Dialog>

                        <Button variant="outline" className="w-full bg-transparent">
                          Continuer mes achats
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </div>
            )}
          </div>
        )}

        {activeTab === "orders" && (
          <div className="max-w-4xl mx-auto space-y-6">
            <h2 className="text-2xl font-bold text-gray-900">Mes Commandes</h2>

            {myOrders.map((order) => (
              <Card key={order.id}>
                <CardContent className="p-6">
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <h3 className="text-lg font-semibold">Commande {order.id}</h3>
                      <p className="text-gray-600">Passée le {new Date(order.date).toLocaleDateString("fr-FR")}</p>
                      <p className="text-sm text-gray-600">{order.boutique}</p>
                    </div>
                    <Badge
                      variant={
                        order.status === "Livrée" ? "default" : order.status === "En transit" ? "secondary" : "outline"
                      }
                      className={
                        order.status === "Livrée" ? "bg-green-600" : order.status === "En transit" ? "bg-blue-600" : ""
                      }
                    >
                      {order.status}
                    </Badge>
                  </div>

                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <div className="flex justify-between">
                        <span className="text-gray-600">Articles:</span>
                        <span>{order.items}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Total:</span>
                        <span className="font-semibold">{order.total} MAD</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Suivi:</span>
                        <span className="text-cyan-600">{order.trackingNumber}</span>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <div>
                        <span className="text-gray-600">Adresse de livraison:</span>
                        <p className="text-sm">{order.deliveryAddress}</p>
                      </div>
                      {order.status !== "Livrée" && (
                        <div>
                          <span className="text-gray-600">Livraison estimée:</span>
                          <p className="text-sm">{new Date(order.estimatedDelivery).toLocaleDateString("fr-FR")}</p>
                        </div>
                      )}
                    </div>
                  </div>

                  <div className="flex space-x-2 mt-4">
                    <Button variant="outline" size="sm">
                      <Eye className="mr-2 h-4 w-4" />
                      Détails
                    </Button>
                    {order.status === "En transit" && (
                      <Button variant="outline" size="sm">
                        <Truck className="mr-2 h-4 w-4" />
                        Suivre
                      </Button>
                    )}
                    {order.status === "Livrée" && (
                      <Button variant="outline" size="sm">
                        <Star className="mr-2 h-4 w-4" />
                        Évaluer
                      </Button>
                    )}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}

        {activeTab === "profile" && (
          <div className="max-w-2xl mx-auto">
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle>Mon Profil</CardTitle>
                  <Button
                    variant="outline"
                    onClick={() => (isEditingProfile ? saveProfile() : setIsEditingProfile(true))}
                  >
                    {isEditingProfile ? (
                      <>
                        <Save className="mr-2 h-4 w-4" />
                        Sauvegarder
                      </>
                    ) : (
                      <>
                        <Edit className="mr-2 h-4 w-4" />
                        Modifier
                      </>
                    )}
                  </Button>
                </div>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="flex items-center space-x-4">
                  <Avatar className="h-20 w-20">
                    <AvatarImage src="/placeholder-user.jpg" alt={user.name} />
                    <AvatarFallback className="text-2xl">{user.name.charAt(0)}</AvatarFallback>
                  </Avatar>
                  <div>
                    <h3 className="text-xl font-semibold">{profileData.name}</h3>
                    <p className="text-gray-600">{profileData.email}</p>
                    <Badge className="mt-1 bg-cyan-100 text-cyan-800">Client Premium</Badge>
                  </div>
                </div>

                <div className="grid gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="name">Nom complet</Label>
                    <Input
                      id="name"
                      value={profileData.name}
                      onChange={(e) => setProfileData({ ...profileData, name: e.target.value })}
                      disabled={!isEditingProfile}
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="email">Email</Label>
                    <Input
                      id="email"
                      type="email"
                      value={profileData.email}
                      onChange={(e) => setProfileData({ ...profileData, email: e.target.value })}
                      disabled={!isEditingProfile}
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="phone">Téléphone</Label>
                    <Input
                      id="phone"
                      value={profileData.phone}
                      onChange={(e) => setProfileData({ ...profileData, phone: e.target.value })}
                      disabled={!isEditingProfile}
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="address">Adresse</Label>
                    <Textarea
                      id="address"
                      value={profileData.address}
                      onChange={(e) => setProfileData({ ...profileData, address: e.target.value })}
                      disabled={!isEditingProfile}
                      rows={3}
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="preferences">Préférences</Label>
                    <Textarea
                      id="preferences"
                      value={profileData.preferences}
                      onChange={(e) => setProfileData({ ...profileData, preferences: e.target.value })}
                      disabled={!isEditingProfile}
                      rows={2}
                      placeholder="Vos préférences d'achat..."
                    />
                  </div>
                </div>

                {isEditingProfile && (
                  <div className="flex space-x-2">
                    <Button onClick={saveProfile} className="bg-cyan-600 hover:bg-cyan-700">
                      <Save className="mr-2 h-4 w-4" />
                      Sauvegarder
                    </Button>
                    <Button variant="outline" onClick={() => setIsEditingProfile(false)}>
                      <X className="mr-2 h-4 w-4" />
                      Annuler
                    </Button>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        )}
      </div>

      {/* Added PaymentFlow component */}
      {showPaymentFlow && (
        <PaymentFlow
          cartItems={cartItems}
          cartTotal={cartTotal}
          user={user}
          onClose={() => setShowPaymentFlow(false)}
          onSuccess={handlePaymentSuccess}
        />
      )}
    </div>
  )
}
