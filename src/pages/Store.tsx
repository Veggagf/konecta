import { useParams, Link } from "react-router-dom";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { MapPin } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import heroImage from "@/assets/imgprin1.jpg";
import tomatoesImage from "@/assets/tomato.jpg";
import carrotsImage from "@/assets/carrot.jpg";
import onionsImage from "@/assets/onion.jpg";
import pimientoImage from "@/assets/pimiento.jpg";
import lechugaImage from "@/assets/lechuga.jpg";
import calabacinImage from "@/assets/calabacin.jpg";
import eloteImage from "@/assets/elote.jpg";
import pepinoImage from "@/assets/pepino.jpg";


const Store = () => {
  const { id } = useParams();

  const products = [
    { id: 1, name: "Tomates", price: 2.50, unit: "kg", image: tomatoesImage },
    { id: 2, name: "Zanahorias", price: 1.80, unit: "kg", image: carrotsImage },
    { id: 3, name: "Cebollas", price: 1.50, unit: "kg", image: onionsImage },
    { id: 4, name: "Pimientos", price: 3.00, unit: "kg", image: pimientoImage },
    { id: 5, name: "Lechugas", price: 2.20, unit: "unidad", image: lechugaImage },
    { id: 6, name: "Calabacines", price: 2.80, unit: "kg", image: calabacinImage },
    { id: 7, name: "Pepinos", price: 2.00, unit: "kg", image: pepinoImage },
    { id: 8, name: "Elote", price: 2.60, unit: "kg", image: eloteImage },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      {/* Store Header */}
      <div className="relative h-[300px] overflow-hidden">
        <img 
          src={heroImage} 
          alt="Store banner" 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 to-black/30 flex items-center">
          <div className="container mx-auto px-4">
            <h1 className="text-4xl md:text-5xl font-serif text-white mb-4">
              El Campo Feliz
            </h1>
            <div className="flex items-center gap-2 text-white/90">
              <MapPin className="h-5 w-5" />
              <span>Ecuador</span>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-12">
        <div className="mb-8">
          <p className="text-lg text-muted-foreground max-w-3xl">
            Productos frescos y orgánicos directo del campo. Cosechamos cada día para 
            garantizar la máxima calidad y frescura en cada producto.
          </p>
        </div>

        <h2 className="text-3xl font-serif text-primary mb-8">Productos</h2>

        {/* Products Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {products.map((product) => (
            <Link to={`/producto/${product.id}`} key={product.id}>
              <Card className="overflow-hidden hover:shadow-lg transition-shadow h-full">
                <img 
                  src={product.image} 
                  alt={product.name}
                  className="w-full h-48 object-cover"
                />
                <CardContent className="p-4">
                  <h3 className="text-lg font-serif text-primary mb-2">{product.name}</h3>
                  <div className="flex items-baseline gap-1">
                    <span className="text-2xl font-semibold text-foreground">${product.price}</span>
                    <span className="text-sm text-muted-foreground">/ {product.unit}</span>
                  </div>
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

export default Store;
