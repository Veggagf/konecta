import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Trash2 } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import card1 from "@/assets/imgcard1.jpg";
import card2 from "@/assets/imgcard2.jpg";
import card3 from "../assets/imgcard3.jpg";
const Cart = () => {
  const cartItems = [
    { id: 1, name: "Tomates", price: 2.50, quantity: 2, unit: "kg", image: card1 },
    { id: 2, name: "Zanahorias", price: 1.80, quantity: 1.5, unit: "kg", image: card2 },
    { id: 3, name: "Cebollas", price: 1.50, quantity: 1, unit: "kg", image: card3 },
  ];

  const total = cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <div className="container mx-auto px-4 py-12">
        <h1 className="text-4xl md:text-5xl font-serif text-primary mb-8">
          Carrito de compras
        </h1>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Cart Items */}
          <div className="lg:col-span-2 space-y-4">
            {cartItems.map((item) => (
              <Card key={item.id}>
                <CardContent className="p-6">
                  <div className="flex gap-6">
                    <img 
                      src={item.image} 
                      alt={item.name}
                      className="w-32 h-32 object-cover rounded-lg"
                    />
                    <div className="flex-1">
                      <h3 className="text-2xl font-serif text-primary mb-2">{item.name}</h3>
                      <p className="text-muted-foreground mb-4">
                        {item.quantity} {item.unit} × ${item.price}
                      </p>
                      <div className="flex items-center justify-between">
                        <span className="text-xl font-semibold">
                          ${(item.price * item.quantity).toFixed(2)}
                        </span>
                        <Button variant="ghost" size="icon" className="text-destructive">
                          <Trash2 className="h-5 w-5" />
                        </Button>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Order Summary */}
          <div>
            <Card className="sticky top-24">
              <CardContent className="p-6">
                <h2 className="text-2xl font-serif text-primary mb-6">Resumen</h2>
                
                <div className="space-y-4 mb-6">
                  <div className="flex justify-between text-muted-foreground">
                    <span>Subtotal</span>
                    <span>${total.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-muted-foreground">
                    <span>Envío</span>
                    <span>$5.00</span>
                  </div>
                  <div className="pt-4 border-t border-border">
                    <div className="flex justify-between text-xl font-semibold">
                      <span>Total</span>
                      <span>${(total + 5).toFixed(2)}</span>
                    </div>
                  </div>
                </div>

                <Button 
                  className="w-full bg-primary text-primary-foreground hover:bg-primary/90"
                  size="lg"
                >
                  Proceder al pago
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default Cart;
