import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import registerimgv from "@/assets/registervendedor.jpg";

const VendorRegister = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    storeName: "",
    ownerName: "",
    email: "",
    phone: "",
    location: "",
    description: "",
    password: "",
    confirmPassword: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // TODO: Implement vendor registration
    navigate("/vendedores/login");
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.id]: e.target.value,
    });
  };

  return (
    <div className="min-h-screen bg-background flex">
      <div className="w-full lg:w-1/2 flex items-center justify-center p-8">
        <div className="w-full max-w-md">
          <Link to="/" className="text-4xl font-serif text-primary mb-8 block">
            Konecta
          </Link>
          
          <Card className="border-border">
            <CardHeader>
              <CardTitle className="text-2xl font-serif">Crear Tienda</CardTitle>
              <CardDescription>Regístrate como vendedor</CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="storeName">Nombre de la tienda</Label>
                  <Input
                    id="storeName"
                    type="text"
                    placeholder="Mi Huerta"
                    value={formData.storeName}
                    onChange={handleChange}
                    required
                    className="bg-input"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="ownerName">Nombre del propietario</Label>
                  <Input
                    id="ownerName"
                    type="text"
                    placeholder="María González"
                    value={formData.ownerName}
                    onChange={handleChange}
                    required
                    className="bg-input"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="email">Correo</Label>
                  <Input
                    id="email"
                    type="email"
                    placeholder="vendedor@correo.com"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="bg-input"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="phone">Teléfono</Label>
                  <Input
                    id="phone"
                    type="tel"
                    placeholder="+58 412 123 4567"
                    value={formData.phone}
                    onChange={handleChange}
                    required
                    className="bg-input"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="location">Ubicación</Label>
                  <Input
                    id="location"
                    type="text"
                    placeholder="Valencia, Carabobo"
                    value={formData.location}
                    onChange={handleChange}
                    required
                    className="bg-input"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="description">Descripción de tu tienda</Label>
                  <Textarea
                    id="description"
                    placeholder="Cuéntanos sobre tu tienda..."
                    value={formData.description}
                    onChange={handleChange}
                    className="bg-input"
                    rows={3}
                  />
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="password">Contraseña</Label>
                  <Input
                    id="password"
                    type="password"
                    placeholder="••••••••"
                    value={formData.password}
                    onChange={handleChange}
                    required
                    className="bg-input"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="confirmPassword">Confirmar contraseña</Label>
                  <Input
                    id="confirmPassword"
                    type="password"
                    placeholder="••••••••"
                    value={formData.confirmPassword}
                    onChange={handleChange}
                    required
                    className="bg-input"
                  />
                </div>

                <Button 
                  type="submit" 
                  className="w-full bg-primary text-primary-foreground hover:bg-primary/90"
                >
                  Crear tienda
                </Button>

                <div className="text-center text-sm">
                  <span className="text-muted-foreground">¿Ya tienes cuenta? </span>
                  <Link to="/vendedores/login" className="text-primary hover:underline">
                    Inicia sesión
                  </Link>
                </div>
              </form>
            </CardContent>
          </Card>
        </div>
      </div>

      <div className="hidden lg:block lg:w-1/2 relative">
        <img
          src={registerimgv}
          alt="Fresh vegetables"
          className="absolute inset-0 w-full h-full object-cover"
        />
      </div>
    </div>
  );
};

export default VendorRegister;
