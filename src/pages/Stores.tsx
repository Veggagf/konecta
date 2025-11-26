import { Link } from "react-router-dom";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Search } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import card1 from "../assets/imgcard1.jpg";
import card2 from "../assets/imgcard2.jpg";
import card3 from "../assets/imgcard3.jpg";

const Stores = () => {
  const stores = [
    { id: 1, name: "El Campo Feliz", location: "Valencia", products: 120, image: card1 },
    { id: 2, name: "Huerta Verde", location: "Maracay", products: 85, image: card2 },
    { id: 3, name: "La Cosecha", location: "Caracas", products: 95, image: card3 },
    { id: 4, name: "Finca Natural", location: "Barquisimeto", products: 67, image: card1 },
    { id: 5, name: "Granja Orgánica", location: "Mérida", products: 110, image: card2 },
    { id: 6, name: "Tierra Fértil", location: "Valencia", products: 78, image: card3 },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <div className="container mx-auto px-4 py-12">
        <h1 className="text-4xl md:text-5xl font-serif text-primary mb-8 text-center">
          Tiendas disponibles
        </h1>

        {/* Search */}
        <div className="max-w-2xl mx-auto mb-12">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
            <Input
              placeholder="Buscar tiendas..."
              className="pl-10 bg-input"
            />
          </div>
        </div>

        {/* Stores Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {stores.map((store) => (
            <Link to={`/tienda/${store.id}`} key={store.id}>
              <Card className="overflow-hidden hover:shadow-lg transition-shadow h-full">
                <img 
                  src={store.image} 
                  alt={store.name}
                  className="w-full h-56 object-cover"
                />
                <CardContent className="p-6">
                  <h3 className="text-2xl font-serif text-primary mb-2">{store.name}</h3>
                  <p className="text-muted-foreground mb-1">{store.location}</p>
                  <p className="text-sm text-muted-foreground">{store.products} productos disponibles</p>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default Stores;
