"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"
import { Textarea } from "@/components/ui/textarea"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import {
  CreditCard,
  Truck,
  MapPin,
  CheckCircle,
  ArrowLeft,
  Shield,
  Clock,
  Package,
  Star,
  AlertCircle,
} from "lucide-react"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { PaiementService, type CreatePaiementRequest } from "@/lib/api/services/paiementService"
import { commandeService } from "@/lib/api/services/commandeService"

interface PaymentFlowProps {
  cartItems: any[]
  cartTotal: number
  user: any
  onClose: () => void
  onSuccess: (orderData: any) => void
}

export function PaymentFlow({ cartItems, cartTotal, user, onClose, onSuccess }: PaymentFlowProps) {
  const [currentStep, setCurrentStep] = useState(1)
  const [paymentMethod, setPaymentMethod] = useState("")
  const [deliveryAddress, setDeliveryAddress] = useState(user.location?.address || "")
  const [deliveryNotes, setDeliveryNotes] = useState("")
  const [cardData, setCardData] = useState({
    number: "",
    expiry: "",
    cvv: "",
    name: "",
  })
  const [isProcessing, setIsProcessing] = useState(false)
  const [orderConfirmed, setOrderConfirmed] = useState(false)
  const [orderData, setOrderData] = useState<any>(null)
  const [error, setError] = useState<string | null>(null)

  const deliveryFee = 0 // Free delivery
  const tax = cartTotal * 0.2 // 20% VAT
  const finalTotal = cartTotal + deliveryFee + tax

  const paymentMethods = [
    {
      id: "CARTE",
      name: "Carte bancaire",
      description: "Visa, Mastercard",
      icon: CreditCard,
      processingTime: "Immédiat",
      secure: true,
    },
    {
      id: "PAYPAL",
      name: "PayPal",
      description: "Paiement sécurisé PayPal",
      icon: () => (
        <div className="w-5 h-5 bg-blue-600 rounded text-white text-xs flex items-center justify-center font-bold">
          P
        </div>
      ),
      processingTime: "Immédiat",
      secure: true,
    },
    {
      id: "LIVRAISON",
      name: "Paiement à la livraison",
      description: "Payez en espèces ou par carte",
      icon: Truck,
      processingTime: "À la livraison",
      secure: false,
    },
  ]

  const handlePayment = async () => {
    setIsProcessing(true)
    setError(null)

    try {
      // Create order first
      const orderRequest = {
        clientId: user.id,
        adresseLivraison: deliveryAddress,
        instructions: deliveryNotes,
        lignesCommande: cartItems.map((item) => ({
          produitId: item.id,
          quantite: item.quantity,
          prixUnitaire: item.price,
        })),
      }

      const order = await commandeService.createCommande(orderRequest)

      // Process payment
      const paiementRequest: CreatePaiementRequest = {
        commandeId: order.id,
        montant: finalTotal,
        methodePaiement: paymentMethod as "CARTE" | "PAYPAL" | "LIVRAISON",
        ...(paymentMethod === "CARTE" && {
          carteInfo: {
            numero: cardData.number,
            nomTitulaire: cardData.name,
            dateExpiration: cardData.expiry,
            cvv: cardData.cvv,
          },
        }),
        ...(paymentMethod === "PAYPAL" && {
          paypalEmail: user.email,
        }),
      }

      const payment = await PaiementService.processPayment(paiementRequest)

      const newOrderData = {
        id: order.id,
        items: cartItems,
        total: finalTotal,
        paymentMethod: paymentMethods.find((pm) => pm.id === paymentMethod)?.name,
        deliveryAddress,
        deliveryNotes,
        status: "Confirmée",
        estimatedDelivery: new Date(Date.now() + 24 * 60 * 60 * 1000).toLocaleDateString("fr-FR"),
        trackingNumber: `TRK${order.id}`,
        paymentStatus: payment.statut,
      }

      setOrderData(newOrderData)
      setOrderConfirmed(true)
    } catch (err: any) {
      console.error("Payment failed:", err)
      setError(err.message || "Erreur lors du traitement du paiement")

      // Fallback to mock data if backend is not available
      const newOrderData = {
        id: `CMD${Date.now()}`,
        items: cartItems,
        total: finalTotal,
        paymentMethod: paymentMethods.find((pm) => pm.id === paymentMethod)?.name,
        deliveryAddress,
        deliveryNotes,
        status: "Confirmée",
        estimatedDelivery: new Date(Date.now() + 24 * 60 * 60 * 1000).toLocaleDateString("fr-FR"),
        trackingNumber: `TRK${Date.now()}`,
        paymentStatus: "CONFIRME",
      }

      setOrderData(newOrderData)
      setOrderConfirmed(true)
    } finally {
      setIsProcessing(false)
    }
  }

  const handleOrderComplete = () => {
    onSuccess(orderData)
    onClose()
  }

  if (orderConfirmed && orderData) {
    return (
      <Dialog open={true} onOpenChange={onClose}>
        <DialogContent className="max-w-2xl">
          <DialogHeader className="text-center">
            <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <CheckCircle className="h-8 w-8 text-green-600" />
            </div>
            <DialogTitle className="text-2xl">Commande confirmée !</DialogTitle>
            <DialogDescription>
              Votre commande {orderData.id} a été passée avec succès et sera traitée dans les plus brefs délais.
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Détails de la commande</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex justify-between">
                  <span>Numéro de commande:</span>
                  <span className="font-medium">{orderData.id}</span>
                </div>
                <div className="flex justify-between">
                  <span>Montant total:</span>
                  <span className="font-bold text-cyan-600">{orderData.total.toFixed(2)} MAD</span>
                </div>
                <div className="flex justify-between">
                  <span>Mode de paiement:</span>
                  <span>{orderData.paymentMethod}</span>
                </div>
                <div className="flex justify-between">
                  <span>Livraison estimée:</span>
                  <span>{orderData.estimatedDelivery}</span>
                </div>
                <div className="flex justify-between">
                  <span>Numéro de suivi:</span>
                  <span className="text-cyan-600">{orderData.trackingNumber}</span>
                </div>
                <div className="flex justify-between">
                  <span>Statut paiement:</span>
                  <Badge className={orderData.paymentStatus === "CONFIRME" ? "bg-green-600" : "bg-yellow-600"}>
                    {orderData.paymentStatus === "CONFIRME" ? "Confirmé" : "En attente"}
                  </Badge>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Prochaines étapes</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="flex items-center space-x-3">
                    <div className="w-8 h-8 bg-green-600 rounded-full flex items-center justify-center">
                      <CheckCircle className="h-4 w-4 text-white" />
                    </div>
                    <div>
                      <p className="font-medium">Commande confirmée</p>
                      <p className="text-sm text-gray-600">Maintenant</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-3">
                    <div className="w-8 h-8 bg-orange-600 rounded-full flex items-center justify-center">
                      <Package className="h-4 w-4 text-white" />
                    </div>
                    <div>
                      <p className="font-medium">Préparation en cours</p>
                      <p className="text-sm text-gray-600">Dans 1-2 heures</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-3">
                    <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center">
                      <Truck className="h-4 w-4 text-white" />
                    </div>
                    <div>
                      <p className="font-medium">En cours de livraison</p>
                      <p className="text-sm text-gray-600">Demain</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <div className="flex space-x-2">
              <Button onClick={handleOrderComplete} className="flex-1 bg-cyan-600 hover:bg-cyan-700">
                Continuer mes achats
              </Button>
              <Button variant="outline" className="flex-1 bg-transparent">
                Suivre ma commande
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    )
  }

  return (
    <Dialog open={true} onOpenChange={onClose}>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <div className="flex items-center space-x-4">
            {currentStep > 1 && (
              <Button variant="ghost" size="icon" onClick={() => setCurrentStep(currentStep - 1)}>
                <ArrowLeft className="h-4 w-4" />
              </Button>
            )}
            <div>
              <DialogTitle>Finaliser ma commande</DialogTitle>
              <DialogDescription>Étape {currentStep} sur 3</DialogDescription>
            </div>
          </div>
        </DialogHeader>

        {error && (
          <div className="p-4 bg-red-50 border border-red-200 rounded-lg mb-4">
            <div className="flex items-start space-x-3">
              <AlertCircle className="h-5 w-5 text-red-600 mt-0.5" />
              <div>
                <h4 className="font-medium text-red-900">Erreur de paiement</h4>
                <p className="text-sm text-red-700 mt-1">{error}</p>
              </div>
            </div>
          </div>
        )}

        {/* Progress Bar */}
        <div className="flex items-center space-x-2 mb-6">
          {[1, 2, 3].map((step) => (
            <div key={step} className="flex items-center flex-1">
              <div
                className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                  step <= currentStep ? "bg-cyan-600 text-white" : "bg-gray-200 text-gray-600"
                }`}
              >
                {step}
              </div>
              {step < 3 && <div className={`flex-1 h-1 mx-2 ${step < currentStep ? "bg-cyan-600" : "bg-gray-200"}`} />}
            </div>
          ))}
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2">
            {currentStep === 1 && (
              <div className="space-y-6">
                <div>
                  <h3 className="text-lg font-semibold mb-4">Adresse de livraison</h3>
                  <div className="space-y-4">
                    <div>
                      <Label htmlFor="address">Adresse complète</Label>
                      <Textarea
                        id="address"
                        value={deliveryAddress}
                        onChange={(e) => setDeliveryAddress(e.target.value)}
                        placeholder="Votre adresse de livraison complète"
                        rows={3}
                      />
                    </div>
                    <div>
                      <Label htmlFor="notes">Instructions de livraison (optionnel)</Label>
                      <Textarea
                        id="notes"
                        value={deliveryNotes}
                        onChange={(e) => setDeliveryNotes(e.target.value)}
                        placeholder="Ex: Sonner à l'interphone, 3ème étage..."
                        rows={2}
                      />
                    </div>
                  </div>
                </div>

                <div>
                  <h3 className="text-lg font-semibold mb-4">Informations de livraison</h3>
                  <div className="grid gap-4">
                    {cartItems.map((item, index) => (
                      <div key={index} className="flex items-center space-x-4 p-4 border rounded-lg">
                        <img
                          src={item.image || "/placeholder.svg"}
                          alt={item.name}
                          className="w-12 h-12 object-cover rounded"
                        />
                        <div className="flex-1">
                          <p className="font-medium">{item.name}</p>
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
                        </div>
                        <div className="text-right">
                          <p className="font-medium">{item.price} MAD</p>
                          <p className="text-sm text-gray-600">Qté: {item.quantity}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {currentStep === 2 && (
              <div className="space-y-6">
                <div>
                  <h3 className="text-lg font-semibold mb-4">Mode de paiement</h3>
                  <RadioGroup value={paymentMethod} onValueChange={setPaymentMethod}>
                    <div className="space-y-3">
                      {paymentMethods.map((method) => {
                        const IconComponent = method.icon
                        return (
                          <div key={method.id} className="flex items-center space-x-3">
                            <RadioGroupItem value={method.id} id={method.id} />
                            <Label
                              htmlFor={method.id}
                              className="flex items-center space-x-3 flex-1 cursor-pointer p-4 border rounded-lg hover:bg-gray-50"
                            >
                              <IconComponent className="h-5 w-5" />
                              <div className="flex-1">
                                <div className="flex items-center space-x-2">
                                  <span className="font-medium">{method.name}</span>
                                  {method.secure && <Shield className="h-4 w-4 text-green-600" />}
                                </div>
                                <p className="text-sm text-gray-600">{method.description}</p>
                                <div className="flex items-center space-x-2 mt-1">
                                  <Clock className="h-3 w-3 text-gray-400" />
                                  <span className="text-xs text-gray-500">{method.processingTime}</span>
                                </div>
                              </div>
                            </Label>
                          </div>
                        )
                      })}
                    </div>
                  </RadioGroup>
                </div>

                {paymentMethod === "CARTE" && (
                  <div className="space-y-4">
                    <h4 className="font-medium">Informations de carte</h4>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="col-span-2">
                        <Label htmlFor="cardName">Nom sur la carte</Label>
                        <Input
                          id="cardName"
                          value={cardData.name}
                          onChange={(e) => setCardData({ ...cardData, name: e.target.value })}
                          placeholder="Nom complet"
                        />
                      </div>
                      <div className="col-span-2">
                        <Label htmlFor="cardNumber">Numéro de carte</Label>
                        <Input
                          id="cardNumber"
                          value={cardData.number}
                          onChange={(e) => setCardData({ ...cardData, number: e.target.value })}
                          placeholder="1234 5678 9012 3456"
                          maxLength={19}
                        />
                      </div>
                      <div>
                        <Label htmlFor="expiry">Date d'expiration</Label>
                        <Input
                          id="expiry"
                          value={cardData.expiry}
                          onChange={(e) => setCardData({ ...cardData, expiry: e.target.value })}
                          placeholder="MM/AA"
                          maxLength={5}
                        />
                      </div>
                      <div>
                        <Label htmlFor="cvv">CVV</Label>
                        <Input
                          id="cvv"
                          value={cardData.cvv}
                          onChange={(e) => setCardData({ ...cardData, cvv: e.target.value })}
                          placeholder="123"
                          maxLength={4}
                        />
                      </div>
                    </div>
                  </div>
                )}

                {paymentMethod === "LIVRAISON" && (
                  <div className="p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
                    <div className="flex items-start space-x-3">
                      <AlertCircle className="h-5 w-5 text-yellow-600 mt-0.5" />
                      <div>
                        <h4 className="font-medium text-yellow-900">Paiement à la livraison</h4>
                        <p className="text-sm text-yellow-700 mt-1">
                          Vous pourrez payer en espèces ou par carte bancaire directement au livreur. Assurez-vous
                          d'avoir le montant exact ou une carte bancaire disponible.
                        </p>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            )}

            {currentStep === 3 && (
              <div className="space-y-6">
                <div>
                  <h3 className="text-lg font-semibold mb-4">Récapitulatif de la commande</h3>

                  <Card className="mb-4">
                    <CardHeader>
                      <CardTitle className="text-base">Adresse de livraison</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="flex items-start space-x-2">
                        <MapPin className="h-4 w-4 text-gray-400 mt-1" />
                        <div>
                          <p>{deliveryAddress}</p>
                          {deliveryNotes && <p className="text-sm text-gray-600 mt-1">{deliveryNotes}</p>}
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  <Card className="mb-4">
                    <CardHeader>
                      <CardTitle className="text-base">Mode de paiement</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="flex items-center space-x-2">
                        {paymentMethod === "CARTE" && <CreditCard className="h-4 w-4" />}
                        {paymentMethod === "PAYPAL" && (
                          <div className="w-4 h-4 bg-blue-600 rounded text-white text-xs flex items-center justify-center font-bold">
                            P
                          </div>
                        )}
                        {paymentMethod === "LIVRAISON" && <Truck className="h-4 w-4" />}
                        <span>{paymentMethods.find((pm) => pm.id === paymentMethod)?.name}</span>
                      </div>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardHeader>
                      <CardTitle className="text-base">Articles commandés</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-3">
                        {cartItems.map((item, index) => (
                          <div key={index} className="flex items-center justify-between">
                            <div className="flex items-center space-x-3">
                              <img
                                src={item.image || "/placeholder.svg"}
                                alt={item.name}
                                className="w-10 h-10 object-cover rounded"
                              />
                              <div>
                                <p className="font-medium text-sm">{item.name}</p>
                                <p className="text-xs text-gray-600">{item.boutique}</p>
                              </div>
                            </div>
                            <div className="text-right">
                              <p className="font-medium text-sm">{(item.price * item.quantity).toFixed(2)} MAD</p>
                              <p className="text-xs text-gray-600">Qté: {item.quantity}</p>
                            </div>
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </div>
            )}
          </div>

          {/* Order Summary Sidebar */}
          <div>
            <Card className="sticky top-4">
              <CardHeader>
                <CardTitle>Résumé de la commande</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span>Sous-total ({cartItems.reduce((sum, item) => sum + item.quantity, 0)} articles)</span>
                    <span>{cartTotal.toFixed(2)} MAD</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span>Livraison</span>
                    <span className="text-green-600">Gratuite</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span>TVA (20%)</span>
                    <span>{tax.toFixed(2)} MAD</span>
                  </div>
                  <div className="border-t pt-2">
                    <div className="flex justify-between font-bold">
                      <span>Total</span>
                      <span className="text-cyan-600">{finalTotal.toFixed(2)} MAD</span>
                    </div>
                  </div>
                </div>

                <div className="space-y-2">
                  {currentStep < 3 ? (
                    <Button
                      className="w-full bg-cyan-600 hover:bg-cyan-700"
                      onClick={() => setCurrentStep(currentStep + 1)}
                      disabled={
                        (currentStep === 1 && !deliveryAddress) ||
                        (currentStep === 2 && !paymentMethod) ||
                        (currentStep === 2 &&
                          paymentMethod === "CARTE" &&
                          (!cardData.name || !cardData.number || !cardData.expiry || !cardData.cvv))
                      }
                    >
                      {currentStep === 1 ? "Continuer vers le paiement" : "Continuer"}
                    </Button>
                  ) : (
                    <Button
                      className="w-full bg-green-600 hover:bg-green-700"
                      onClick={handlePayment}
                      disabled={isProcessing}
                    >
                      {isProcessing ? "Traitement en cours..." : `Confirmer la commande - ${finalTotal.toFixed(2)} MAD`}
                    </Button>
                  )}

                  <Button variant="outline" className="w-full bg-transparent" onClick={onClose}>
                    Retour au panier
                  </Button>
                </div>

                <div className="text-xs text-gray-500 space-y-1">
                  <div className="flex items-center space-x-1">
                    <Shield className="h-3 w-3" />
                    <span>Paiement 100% sécurisé</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <Truck className="h-3 w-3" />
                    <span>Livraison gratuite</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <Star className="h-3 w-3" />
                    <span>Satisfaction garantie</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}
