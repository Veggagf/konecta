import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import heroImage from "@/assets/imgprin1.jpg";
import tomatoesImage from "@/assets/imgprin2.jpg";
import card1 from "@/assets/imgcard1.jpg";
import card2 from "@/assets/imgcard2.jpg";
import card3 from "@/assets/imgcard3.jpg";

const Home = () => {
  const featuredStores = [
    { id: 1, name: "El Campo Feliz", image: card3, products: "120+" },
    { id: 2, name: "Huerta Verde", image: card1, products: "85+" },
    { id: 3, name: "La Cosecha", image: card2, products: "95+" },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      {/* Hero Section */}
      <section className="relative h-[600px] overflow-hidden">
        <img 
          src={heroImage} 
          alt="Fresh vegetables" 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 to-black/20 flex items-center justify-center">
          <div className="text-center text-white max-w-3xl px-4">
            <h1 className="text-5xl md:text-7xl font-serif mb-6">Konecta</h1>
            <p className="text-xl md:text-2xl mb-8 font-light">
              Del campo a tu mesa
            </p>
            <Button 
              size="lg"
              className="bg-primary text-primary-foreground hover:bg-primary/90 text-lg px-8"
              asChild
            >
              <Link to="/tiendas">Explorar</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Introduction */}
      <section className="container mx-auto px-4 py-20">
        <div className="text-center max-w-3xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-serif text-primary mb-6">
            Pequeños negocios con el mundo
          </h2>
          <p className="text-lg text-muted-foreground leading-relaxed">
            Conectamos a productores locales con consumidores que buscan productos frescos, 
            orgánicos y de calidad. Apoya a tu comunidad y disfruta de lo mejor de cada cosecha.
          </p>
        </div>
      </section>

      {/* Farm to Table Section */}
      <section className="bg-card py-20">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-serif text-primary mb-6">
                Frescura garantizada
              </h2>
              <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
                Todos nuestros productos son cosechados el mismo día de tu pedido, 
                garantizando la máxima frescura y calidad en cada entrega.
              </p>
              <Button 
                className="bg-primary text-primary-foreground hover:bg-primary/90"
                asChild
              >
                <Link to="/tiendas">Ver tiendas</Link>
              </Button>
            </div>
            <div>
              <img 
                src={tomatoesImage} 
                alt="Fresh produce" 
                className="rounded-lg shadow-lg w-full h-[400px] object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Featured Stores */}
      <section className="container mx-auto px-4 py-20">
        <h2 className="text-3xl md:text-4xl font-serif text-primary mb-12 text-center">
          Tiendas destacadas
        </h2>
        <div className="grid md:grid-cols-3 gap-8">
          {featuredStores.map((store) => (
            <Link to={`/tienda/${store.id}`} key={store.id}>
              <Card className="overflow-hidden hover:shadow-lg transition-shadow">
                <img 
                  src={store.image} 
                  alt={store.name}
                  className="w-full h-64 object-cover"
                />
                <CardContent className="p-6">
                  <h3 className="text-xl font-serif text-primary mb-2">{store.name}</h3>
                  <p className="text-muted-foreground">{store.products} productos</p>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
        <div className="text-center mt-12">
          <Button 
            variant="outline" 
            size="lg"
            className="border-primary text-primary hover:bg-primary hover:text-primary-foreground"
            asChild
          >
            <Link to="/tiendas">Ver todas las tiendas</Link>
          </Button>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Home;
