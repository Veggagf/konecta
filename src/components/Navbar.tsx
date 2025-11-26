import { Link, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ShoppingCart, User } from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import LogoImage from "@/assets/Konecta.png"; 

const Navbar = () => {
  const navigate = useNavigate();
  const { isLoggedIn, userRole } = useAuth();

  const vendorNavItems = [
    { to: "/vendedores/dashboard", label: "Tu Tienda" },
  ];

  const normalNavItems = [
    { to: "/tiendas", label: "Tiendas" },
    { to: "/vendedores", label: "Para Vendedores" },
  ];

  let displayedNavItems: { to: string; label: string }[] = [];

  if (isLoggedIn && userRole === 'vendedor') {
    displayedNavItems = vendorNavItems;
  } else {
    displayedNavItems = normalNavItems;
  }

  return (
    <nav className="sticky top-0 z-50 w-full bg-background/95 backdrop-blur border-b border-border">
      
      <div className="w-full px-6 md:px-12 py-4">
        
        <div className="grid grid-cols-3 items-center">
          
          <div className="flex justify-start">
            <Link to="/" className="flex items-center">
              <img 
                src={LogoImage} 
                alt="Logo Konecta" 
                className="h-24 w-auto" 
              />
            </Link>
          </div>
          
          <div className="hidden md:flex items-center justify-center gap-10">
            {displayedNavItems.map((item) => (
              <Link 
                key={item.to} 
                to={item.to} 
                className="text-foreground/80 hover:text-primary transition-colors font-medium"
              >
                {item.label}
              </Link>
            ))}
          </div>

          <div className="flex items-center justify-end gap-6">
            
            {(!isLoggedIn || userRole !== 'vendedor') && (
              <Button variant="ghost" size="icon" onClick={() => navigate("/carrito")}>
                <ShoppingCart className="h-5 w-5" />
              </Button>
            )}
            
            {isLoggedIn && (
              <Button variant="ghost" size="icon" onClick={() => navigate("/perfil")}>
                <User className="h-5 w-5" />
              </Button>
            )}
            
            {!isLoggedIn && (
              <Button 
                className="bg-primary text-primary-foreground hover:bg-primary/90 font-medium px-6"
                onClick={() => navigate("/login")}
              >
                Iniciar Sesión
              </Button>
            )}
            
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;