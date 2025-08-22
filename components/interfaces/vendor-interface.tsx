"use client";

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Home,
  Package,
  ShoppingCart,
  Users,
  BarChart3,
  Settings,
  Plus,
  Bell,
  TrendingUp,
  AlertTriangle,
  Search,
  Edit,
  Trash2,
  Eye,
  MapPin,
  Globe,
  Percent,
  Calendar,
  Star,
  CheckCircle,
  Truck,
} from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";

interface VendorInterfaceProps {
  user: any;
  onLogout: () => void;
}

export function VendorInterface({ user, onLogout }: VendorInterfaceProps) {
  const [activeTab, setActiveTab] = useState("overview");
  const [showRegisterForm, setShowRegisterForm] = useState(false);
  const [formData, setFormData] = useState({
    email: "",
    name: "",
    phone: "",
    address: "",
  });

  const { boutique, isLoading, error } = useVendorData(user.id, user.boutique?.id);

  const handleRegister = async (e) => {
    e.preventDefault();
    if (!formData.email || !formData.name || !formData.phone || !formData.address) {
      alert("Tous les champs sont requis !");
      return;
    }

    const response = await fetch("http://localhost:8087/api/auth/register", { // Changé ici
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        email: formData.email,
        password: "password123", // Ajouté un mot de passe par défaut (à adapter)
        name: formData.name,
        type: "VENDEUR", // Ajouté pour correspondre à AuthController
        phone: formData.phone,
        address: formData.address,
      }),
    });

    if (response.ok) {
      alert("Inscription réussie !");
      setShowRegisterForm(false);
      window.location.reload(); // Recharge la page pour récupérer la boutique
    } else {
      const errorData = await response.json();
      alert("Erreur : " + (errorData.error || "Inscription échouée"));
    }
  };

  if (isLoading) return <div className="text-center py-10">Chargement...</div>;
  if (error) return <div className="text-center py-10 text-red-600">Erreur : {error}</div>;

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white border-b border-gray-200 px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-gradient-to-r from-cyan-600 to-orange-500 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-sm">DH</span>
              </div>
              <h1 className="text-xl font-bold text-gray-900">DabaHere Vendeur</h1>
            </div>
            <div className="flex items-center space-x-2">
              <Badge variant="secondary" className="bg-orange-100 text-orange-800">
                {boutique.nomBoutique || "Ma Boutique"}
              </Badge>
              <Badge className={boutique.type === "local" ? "bg-green-600" : "bg-blue-600"}>
                {boutique.type === "local" ? (
                  <>
                    <MapPin className="h-3 w-3 mr-1" />
                    Local
                  </>
                ) : (
                  <>
                    <Globe className="h-3 w-3 mr-1" />
                    International
                  </>
                )}
              </Badge>
            </div>
          </div>

          <div className="flex items-center space-x-4">
            <Button variant="ghost" size="icon" className="relative">
              <Bell className="h-5 w-5" />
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
                <DropdownMenuItem onClick={() => setActiveTab("settings")}>
                  <Settings className="mr-2 h-4 w-4" />
                  Paramètres boutique
                </DropdownMenuItem>
                <DropdownMenuItem onClick={onLogout}>Se déconnecter</DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </div>
      </header>

      <div className="flex">
        <aside className="w-64 bg-white border-r border-gray-200 min-h-screen">
          <nav className="p-4 space-y-2">
            <Button
              variant={activeTab === "overview" ? "default" : "ghost"}
              className="w-full justify-start"
              onClick={() => setActiveTab("overview")}
            >
              <Home className="mr-2 h-4 w-4" />
              Tableau de bord
            </Button>
            <Button
              variant={activeTab === "products" ? "default" : "ghost"}
              className="w-full justify-start"
              onClick={() => setActiveTab("products")}
            >
              <Package className="mr-2 h-4 w-4" />
              Produits
            </Button>
            <Button
              variant={activeTab === "orders" ? "default" : "ghost"}
              className="w-full justify-start"
              onClick={() => setActiveTab("orders")}
            >
              <ShoppingCart className="mr-2 h-4 w-4" />
              Commandes
            </Button>
            <Button
              variant={activeTab === "customers" ? "default" : "ghost"}
              className="w-full justify-start"
              onClick={() => setActiveTab("customers")}
            >
              <Users className="mr-2 h-4 w-4" />
              Clients
            </Button>
            <Button
              variant={activeTab === "promotions" ? "default" : "ghost"}
              className="w-full justify-start"
              onClick={() => setActiveTab("promotions")}
            >
              <Percent className="mr-2 h-4 w-4" />
              Promotions
            </Button>
            <Button
              variant={activeTab === "analytics" ? "default" : "ghost"}
              className="w-full justify-start"
              onClick={() => setActiveTab("analytics")}
            >
              <BarChart3 className="mr-2 h-4 w-4" />
              Analytics
            </Button>
          </nav>
        </aside>

        <main className="flex-1 p-6">
          {activeTab === "overview" && (
            <Card>
              <CardHeader>
                <CardTitle>Bienvenue, {user.name}</CardTitle>
                <CardDescription>
                  Boutique : {boutique.nomBoutique || "Non définie"} | Adresse : {boutique.adresse || "Non définie"}
                </CardDescription>
              </CardHeader>
              <CardContent>
                {/* Ajoute des stats ou détails ici si nécessaire */}
              </CardContent>
            </Card>
          )}
          {!boutique.idBoutique && (
            <Button onClick={() => setShowRegisterForm(true)} className="mt-4">
              S'inscrire comme Vendeur
            </Button>
          )}
          <Dialog open={showRegisterForm} onOpenChange={setShowRegisterForm}>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Inscription Vendeur</DialogTitle>
                <DialogDescription>Entrez vos informations pour vous inscrire.</DialogDescription>
              </DialogHeader>
              <form onSubmit={handleRegister} className="space-y-4">
                <div>
                  <Label htmlFor="email">Email</Label>
                  <Input
                    id="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="votre@email.com"
                  />
                </div>
                <div>
                  <Label htmlFor="name">Nom</Label>
                  <Input
                    id="name"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="Votre nom"
                  />
                </div>
                <div>
                  <Label htmlFor="phone">Téléphone</Label>
                  <Input
                    id="phone"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    placeholder="+212123456789"
                  />
                </div>
                <div>
                  <Label htmlFor="address">Adresse</Label>
                  <Input
                    id="address"
                    value={formData.address}
                    onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                    placeholder="123 Rue Test, Casablanca"
                  />
                </div>
                <Button type="submit">S'inscrire</Button>
              </form>
            </DialogContent>
          </Dialog>
        </main>
      </div>
    </div>
  );
}

// Hook personnalisé pour récupérer les données dynamiques
function useVendorData(vendorId: string, boutiqueId: string | undefined) {
  const [boutique, setBoutique] = useState({
    idBoutique: 0,
    nomBoutique: "",
    description: "",
    adresse: "",
    latitude: null,
    longitude: null,
    horairesOuverture: "",
    contact: "",
    photoBoutique: "",
    autorisationImage: "",
    ville: "",
    codePostal: 0,
    pays: "",
    rayonLivraison: 0,
    dateCreation: null,
    active: false,
    idVendeur: "",
    type: "local", // Ajouté pour compatibilité avec le badge
  });
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!vendorId) {
      setError("ID vendeur non défini");
      setIsLoading(false);
      return;
    }

    setIsLoading(true);
    fetch(`http://localhost:8087/api/vendeurs/${vendorId}/boutique`)
      .then((res) => {
        if (!res.ok) throw new Error("Boutique non trouvée");
        return res.json();
      })
      .then((data) => {
        setBoutique({
          ...data,
          type: data.type || "local", // Défaut si non défini
        });
      })
      .catch((err) => {
        setError("Erreur lors du chargement des données : " + err.message);
        console.error(err);
      })
      .finally(() => setIsLoading(false));
  }, [vendorId]);

  return { boutique, isLoading, error };
}