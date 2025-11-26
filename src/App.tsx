import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { AuthProvider } from "@/context/AuthContext"; // <--- 1. IMPORTAR AQUÍ

// ... tus imports de páginas (Home, Login, etc.) ...
import Home from "@/pages/Home";
import Login from "@/pages/Login";
import Register from "@/pages/Register";
import Stores from "@/pages/Stores";
import Store from "@/pages/Store";
import Product from "@/pages/Product";
import Cart from "@/pages/Cart";
import Profile from "@/pages/Profile";
import VendorLogin from "@/pages/VendedorLogin";
import VendorRegister from "@/pages/VendedorRegister";
import VendorDashboard from "@/pages/VendedorDashboard";
import VendorInfo from "@/pages/vendedorInfo";
import NotFound from "@/pages/NotFound";
// IMPORTANTE: Si tienes un componente Navbar global, impórtalo aquí también.
// import Navbar from "@/components/Navbar"; 

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    {/* 2. ENVOLVER LA APP CON AUTHPROVIDER */}
    <AuthProvider> 
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          {/* Si quieres que el Navbar salga en TODAS las páginas, ponlo aquí */}
          {/* <Navbar /> */} 
          
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/login" element={<Login />} />
            <Route path="/registro" element={<Register />} />
            <Route path="/tiendas" element={<Stores />} />
            <Route path="/tienda/:id" element={<Store />} />
            <Route path="/producto/:id" element={<Product />} />
            <Route path="/carrito" element={<Cart />} />
            <Route path="/perfil" element={<Profile />} />
            <Route path="/vendedores" element={<VendorInfo />} />
            <Route path="/vendedores/login" element={<VendorLogin />} />
            <Route path="/vendedores/registro" element={<VendorRegister />} />
            <Route path="/vendedores/dashboard" element={<VendorDashboard />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </BrowserRouter>
      </TooltipProvider>
    </AuthProvider>
  </QueryClientProvider>
);

export default App;