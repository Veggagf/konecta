import { useState } from 'react';
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Plus, Package, ShoppingBag, TrendingUp } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogFooter,
} from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";


const VendorDashboard = () => {
  
  const stats = [
    { label: "Productos", value: "24", icon: Package, color: "text-blue-600" },
    { label: "Pedidos", value: "47", icon: ShoppingBag, color: "text-green-600" },
    { label: "Ventas", value: "$1,245", icon: TrendingUp, color: "text-purple-600" },
  ];

  const recentOrders = [
    { id: "#1245", customer: "Juan Pérez", total: "$28.50", status: "Pendiente" },
    { id: "#1244", customer: "María González", total: "$45.20", status: "Completado" },
    { id: "#1243", customer: "Carlos Ruiz", total: "$32.80", status: "En camino" },
  ];

  const handleSaveProduct = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Producto guardado.");
  }

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <div className="container mx-auto px-4 py-12">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-4xl font-serif text-primary">Panel de Vendedor</h1>
          
          <Dialog>
            <DialogTrigger asChild>
              <Button 
                className="bg-primary text-primary-foreground hover:bg-primary/90"
              >
                <Plus className="h-5 w-5 mr-2" />
                Nuevo Producto
              </Button>
            </DialogTrigger>
            
            <DialogContent className="sm:max-w-[450px]">
              <DialogHeader>
                <DialogTitle className="text-primary">Agregar Nuevo Producto</DialogTitle>
              </DialogHeader>
              
              <form onSubmit={handleSaveProduct} className="grid gap-4 py-4">
                
                <div className="grid gap-2">
                  <Label htmlFor="image">Imagen del Producto</Label>
                  <Input id="image" type="file" accept="image/*" required />
                </div>
                
                <div className="grid gap-2">
                  <Label htmlFor="name">Nombre del Producto</Label>
                  <Input id="name" placeholder="Ej. Taza de Cerámica Artesanal" required />
                </div>
                
                <div className="grid gap-2">
                  <Label htmlFor="description">Descripción</Label>
                  <Textarea id="description" placeholder="Describe tu producto en detalle..." required />
                </div>
                
                <div className="grid gap-2">
                  <Label htmlFor="price">Precio ($)</Label>
                  <Input id="price" type="number" step="0.01" placeholder="Ej. 25.00" required />
                </div>
              
                <DialogFooter>
                  <Button type="submit">Guardar Producto</Button>
                </DialogFooter>
              </form>
              
            </DialogContent>
          </Dialog>
          
        </div>

        {/* Stats */}
        <div className="grid md:grid-cols-3 gap-6 mb-8">
          {stats.map((stat) => (
            <Card key={stat.label}>
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground mb-1">{stat.label}</p>
                    <p className="text-3xl font-semibold">{stat.value}</p>
                  </div>
                  <stat.icon className={`h-12 w-12 ${stat.color}`} />
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Recent Orders */}
        <Card>
          <CardContent className="p-6">
            <h2 className="text-2xl font-serif text-primary mb-6">Pedidos recientes</h2>
            <div className="space-y-4">
              {recentOrders.map((order) => (
                <div 
                  key={order.id}
                  className="flex items-center justify-between py-4 border-b border-border last:border-0"
                >
                  <div>
                    <p className="font-medium">{order.id}</p>
                    <p className="text-sm text-muted-foreground">{order.customer}</p>
                  </div>
                  <div className="text-right">
                    <p className="font-medium">{order.total}</p>
                    <p className="text-sm text-muted-foreground">{order.status}</p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

      </div>

      <Footer />
    </div>
  );
};

export default VendorDashboard;