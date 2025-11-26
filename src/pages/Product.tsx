import { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Minus, Plus } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import tomatoesImage from "@/assets/tomato.jpg";

const Product = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { toast } = useToast();
  const [quantity, setQuantity] = useState(1);

  const product = {
    id: 1,
    name: "Tomate",
    price: 2.50,
    unit: "kg",
    description: "Tomates frescos y orgánicos, cosechados el mismo día. Perfectos para ensaladas y salsas.",
    image: tomatoesImage,
    store: "El Campo Feliz"
  };

  const handleAddToCart = () => {
    toast({
      title: "Producto agregado",
      description: `${quantity} kg de ${product.name} agregado al carrito`,
    });
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <div className="container mx-auto px-4 py-12">
        <div className="grid md:grid-cols-2 gap-12 max-w-6xl mx-auto">
          {/* Product Image */}
          <div className="rounded-lg overflow-hidden">
            <img 
              src={product.image} 
              alt={product.name}
              className="w-full h-[500px] object-cover"
            />
          </div>

          {/* Product Info */}
          <div className="flex flex-col justify-center">
            <h1 className="text-4xl md:text-5xl font-serif text-primary mb-4">
              {product.name}
            </h1>
            
            <div className="flex items-baseline gap-2 mb-6">
              <span className="text-4xl font-semibold text-foreground">${product.price}</span>
              <span className="text-xl text-muted-foreground">/ {product.unit}</span>
            </div>

            <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
              {product.description}
            </p>

            <div className="space-y-6">
              <div>
                <Label htmlFor="quantity" className="text-base mb-2 block">
                  Cantidad ({product.unit})
                </Label>
                <div className="flex items-center gap-4">
                  <Button
                    variant="outline"
                    size="icon"
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  >
                    <Minus className="h-4 w-4" />
                  </Button>
                  <Input
                    id="quantity"
                    type="number"
                    value={quantity}
                    onChange={(e) => setQuantity(Math.max(1, parseInt(e.target.value) || 1))}
                    className="w-24 text-center"
                    min="1"
                  />
                  <Button
                    variant="outline"
                    size="icon"
                    onClick={() => setQuantity(quantity + 1)}
                  >
                    <Plus className="h-4 w-4" />
                  </Button>
                </div>
              </div>

              <div className="pt-4">
                <div className="flex items-baseline gap-2 mb-4">
                  <span className="text-sm text-muted-foreground">Total:</span>
                  <span className="text-3xl font-semibold text-foreground">
                    ${(product.price * quantity).toFixed(2)}
                  </span>
                </div>
                
                <Button 
                  size="lg"
                  className="w-full bg-primary text-primary-foreground hover:bg-primary/90 text-lg"
                  onClick={handleAddToCart}
                >
                  Agregar al carrito
                </Button>
              </div>
            </div>

            <div className="mt-8 pt-8 border-t border-border">
              <p className="text-sm text-muted-foreground">
                Vendido por:{" "}
                <span className="text-foreground font-medium">{product.store}</span>
              </p>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default Product;
