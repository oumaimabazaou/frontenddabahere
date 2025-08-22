"use client"

import { useState } from "react"
import { ShoppingCart, Plus, Minus, Trash2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { usePanier } from "@/hooks/use-panier"

interface PanierWidgetProps {
  clientId: string
}

export function PanierWidget({ clientId }: PanierWidgetProps) {
  const [isOpen, setIsOpen] = useState(false)
  const { panier, loading, totalItems, totalPrice, updateQuantite, removeFromPanier } = usePanier(clientId)

  if (loading) {
    return (
      <Button variant="outline" size="sm" disabled>
        <ShoppingCart className="h-4 w-4" />
      </Button>
    )
  }

  return (
    <div className="relative">
      <Button variant="outline" size="sm" onClick={() => setIsOpen(!isOpen)} className="relative">
        <ShoppingCart className="h-4 w-4" />
        {totalItems > 0 && (
          <Badge variant="destructive" className="absolute -top-2 -right-2 h-5 w-5 rounded-full p-0 text-xs">
            {totalItems}
          </Badge>
        )}
      </Button>

      {isOpen && (
        <Card className="absolute right-0 top-12 w-80 z-50 shadow-lg">
          <CardHeader>
            <CardTitle className="text-lg">Panier ({totalItems} articles)</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {panier.length === 0 ? (
              <p className="text-muted-foreground text-center py-4">Votre panier est vide</p>
            ) : (
              <>
                {panier.map((item) => (
                  <div key={item.id} className="flex items-center justify-between border-b pb-2">
                    <div className="flex-1">
                      <h4 className="font-medium">{item.produit?.nom || `Produit ${item.produitId}`}</h4>
                      <p className="text-sm text-muted-foreground">
                        {item.produit?.prix || 0} DH × {item.quantite}
                      </p>
                    </div>
                    <div className="flex items-center gap-2">
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => updateQuantite(item.id!, Math.max(1, item.quantite - 1))}
                      >
                        <Minus className="h-3 w-3" />
                      </Button>
                      <span className="w-8 text-center">{item.quantite}</span>
                      <Button size="sm" variant="outline" onClick={() => updateQuantite(item.id!, item.quantite + 1)}>
                        <Plus className="h-3 w-3" />
                      </Button>
                      <Button size="sm" variant="destructive" onClick={() => removeFromPanier(item.id!)}>
                        <Trash2 className="h-3 w-3" />
                      </Button>
                    </div>
                  </div>
                ))}
                <div className="pt-4 border-t">
                  <div className="flex justify-between font-semibold">
                    <span>Total:</span>
                    <span>{totalPrice.toFixed(2)} DH</span>
                  </div>
                  <Button className="w-full mt-2">Passer la commande</Button>
                </div>
              </>
            )}
          </CardContent>
        </Card>
      )}
    </div>
  )
}
