import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { User } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import card1 from "@/assets/imgcard1.jpg";
import card2 from "@/assets/imgcard2.jpg";
import card3 from "@/assets/imgcard3.jpg";

const Profile = () => {
  const favoriteStores = [
    { id: 1, name: "El Campo Feliz", image: card1 },
    { id: 2, name: "Huerta Verde", image: card2 },
    { id: 3, name: "La Cosecha", image: card3 },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <div className="container mx-auto px-4 py-12">
        <div className="max-w-4xl mx-auto">
          {/* Profile Header */}
          <div className="bg-card rounded-lg p-8 mb-8 border border-border">
            <div className="flex items-start gap-6">
              <div className="w-32 h-32 bg-muted rounded-full flex items-center justify-center">
                <User className="h-16 w-16 text-muted-foreground" />
              </div>
              <div className="flex-1">
                <h1 className="text-3xl font-serif text-primary mb-2">Tu Perfil</h1>
                <p className="text-muted-foreground mb-4">juan@correo.com</p>
                <div className="space-y-2 text-sm">
                  <p><span className="font-medium">Teléfono:</span> +58 412 123 4567</p>
                  <p><span className="font-medium">Dirección:</span> Valencia, Carabobo</p>
                </div>
              </div>
              <Button variant="outline">Editar perfil</Button>
            </div>
          </div>

          {/* Order History */}
          <Card className="mb-8">
            <CardContent className="p-8">
              <h2 className="text-2xl font-serif text-primary mb-6">Historial de pedidos</h2>
              <div className="space-y-4">
                <div className="flex justify-between items-center py-4 border-b border-border">
                  <div>
                    <p className="font-medium">Pedido #1234</p>
                    <p className="text-sm text-muted-foreground">15 de Noviembre, 2024</p>
                  </div>
                  <div className="text-right">
                    <p className="font-medium">$28.50</p>
                    <p className="text-sm text-green-600">Entregado</p>
                  </div>
                </div>
                <div className="flex justify-between items-center py-4 border-b border-border">
                  <div>
                    <p className="font-medium">Pedido #1233</p>
                    <p className="text-sm text-muted-foreground">10 de Noviembre, 2024</p>
                  </div>
                  <div className="text-right">
                    <p className="font-medium">$45.20</p>
                    <p className="text-sm text-green-600">Entregado</p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Favorite Stores */}
          <Card>
            <CardContent className="p-8">
              <h2 className="text-2xl font-serif text-primary mb-6">Tus tiendas favoritas</h2>
              <div className="grid md:grid-cols-3 gap-6">
                {favoriteStores.map((store) => (
                  <div key={store.id} className="text-center">
                    <img 
                      src={store.image} 
                      alt={store.name}
                      className="w-full h-40 object-cover rounded-lg mb-3"
                    />
                    <h3 className="font-serif text-primary">{store.name}</h3>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default Profile;
