import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer className="bg-card border-t border-border mt-20">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <h3 className="text-xl font-serif text-primary mb-4">Konecta</h3>
            <p className="text-sm text-muted-foreground">
              Conectando pequeños negocios con el mundo
            </p>
          </div>
          
          <div>
            <h4 className="font-semibold mb-4 text-foreground">Comprar</h4>
            <ul className="space-y-2">
              <li><Link to="/tiendas" className="text-sm text-muted-foreground hover:text-primary">Tiendas</Link></li>
              <li><Link to="/productos" className="text-sm text-muted-foreground hover:text-primary">Productos</Link></li>
              <li><Link to="/carrito" className="text-sm text-muted-foreground hover:text-primary">Carrito</Link></li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-semibold mb-4 text-foreground">Vender</h4>
            <ul className="space-y-2">
              <li><Link to="/vendedores" className="text-sm text-muted-foreground hover:text-primary">Para Vendedores</Link></li>
              <li><Link to="/vendedores/registro" className="text-sm text-muted-foreground hover:text-primary">Registrarse</Link></li>
              <li><Link to="/vendedores/login" className="text-sm text-muted-foreground hover:text-primary">Iniciar Sesión</Link></li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-semibold mb-4 text-foreground">Información</h4>
            <ul className="space-y-2">
              <li><Link to="/nosotros" className="text-sm text-muted-foreground hover:text-primary">Sobre Nosotros</Link></li>
              <li><Link to="/contacto" className="text-sm text-muted-foreground hover:text-primary">Contacto</Link></li>
              <li><Link to="/ayuda" className="text-sm text-muted-foreground hover:text-primary">Ayuda</Link></li>
            </ul>
          </div>
        </div>
        
        <div className="mt-8 pt-8 border-t border-border text-center text-sm text-muted-foreground">
          <p>&copy; 2024 Konecta. Todos los derechos reservados.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
