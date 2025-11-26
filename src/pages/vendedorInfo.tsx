import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Store, TrendingUp, Users, Package } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import heroImage from "@/assets/imgprin2.jpg";

const VendorInfo = () => {
  const benefits = [
    {
      icon: Store,
      title: "Tu propia tienda online",
      description: "Crea tu tienda personalizada y muestra tus productos al mundo"
    },
    {
      icon: Users,
      title: "Alcance a más clientes",
      description: "Conecta con compradores de toda la región"
    },
    {
      icon: Package,
      title: "Gestión simple",
      description: "Panel intuitivo para gestionar productos y pedidos"
    },
    {
      icon: TrendingUp,
      title: "Crece tu negocio",
      description: "Herramientas para analizar y mejorar tus ventas"
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      {/* Hero */}
      <section className="relative h-[500px] overflow-hidden">
        <img 
          src={heroImage} 
          alt="Vendor opportunities" 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 to-black/30 flex items-center">
          <div className="container mx-auto px-4">
            <div className="max-w-2xl text-white">
              <h1 className="text-5xl md:text-6xl font-serif mb-6">
                Vende tus productos
              </h1>
              <p className="text-xl mb-8">
                Únete a nuestra plataforma y lleva tu negocio al siguiente nivel. 
                Conecta con miles de compradores que buscan productos frescos y de calidad.
              </p>
              <div className="flex gap-4">
                <Button 
                  size="lg"
                  className="bg-primary text-primary-foreground hover:bg-primary/90"
                  asChild
                >
                  <Link to="/vendedores/registro">Comenzar ahora</Link>
                </Button>
                <Button 
                  size="lg"
                  variant="outline"
                  className="bg-white/10 text-white border-white hover:bg-white/20"
                  asChild
                >
                  <Link to="/vendedores/login">Ya tengo cuenta</Link>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="container mx-auto px-4 py-20">
        <h2 className="text-4xl font-serif text-primary mb-12 text-center">
          ¿Por qué vender con nosotros?
        </h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {benefits.map((benefit) => (
            <Card key={benefit.title} className="text-center">
              <CardContent className="p-8">
                <benefit.icon className="h-16 w-16 mx-auto mb-4 text-primary" />
                <h3 className="text-xl font-serif text-primary mb-3">{benefit.title}</h3>
                <p className="text-muted-foreground">{benefit.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* How it works */}
      <section className="bg-card py-20">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-serif text-primary mb-12 text-center">
            Cómo funciona
          </h2>
          <div className="max-w-4xl mx-auto space-y-8">
            <div className="flex gap-6">
              <div className="flex-shrink-0 w-12 h-12 bg-primary text-primary-foreground rounded-full flex items-center justify-center text-xl font-semibold">
                1
              </div>
              <div>
                <h3 className="text-xl font-serif text-primary mb-2">Regístrate</h3>
                <p className="text-muted-foreground">
                  Crea tu cuenta y configura tu tienda con información básica
                </p>
              </div>
            </div>
            
            <div className="flex gap-6">
              <div className="flex-shrink-0 w-12 h-12 bg-primary text-primary-foreground rounded-full flex items-center justify-center text-xl font-semibold">
                2
              </div>
              <div>
                <h3 className="text-xl font-serif text-primary mb-2">Agrega productos</h3>
                <p className="text-muted-foreground">
                  Sube fotos y describe tus productos con precios y disponibilidad
                </p>
              </div>
            </div>
            
            <div className="flex gap-6">
              <div className="flex-shrink-0 w-12 h-12 bg-primary text-primary-foreground rounded-full flex items-center justify-center text-xl font-semibold">
                3
              </div>
              <div>
                <h3 className="text-xl font-serif text-primary mb-2">Recibe pedidos</h3>
                <p className="text-muted-foreground">
                  Gestiona los pedidos desde tu panel y coordina las entregas
                </p>
              </div>
            </div>

            <div className="flex gap-6">
              <div className="flex-shrink-0 w-12 h-12 bg-primary text-primary-foreground rounded-full flex items-center justify-center text-xl font-semibold">
                4
              </div>
              <div>
                <h3 className="text-xl font-serif text-primary mb-2">Crece tu negocio</h3>
                <p className="text-muted-foreground">
                  Analiza tus ventas y expande tu catálogo para aumentar tus ingresos
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="container mx-auto px-4 py-20">
        <div className="bg-primary text-primary-foreground rounded-lg p-12 text-center">
          <h2 className="text-4xl font-serif mb-6">
            ¿Listo para comenzar?
          </h2>
          <p className="text-xl mb-8 opacity-90">
            Únete a cientos de vendedores que ya están creciendo con Konecta
          </p>
          <Button 
            size="lg"
            variant="secondary"
            asChild
          >
            <Link to="/vendedores/registro">Crear mi tienda gratis</Link>
          </Button>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default VendorInfo;
