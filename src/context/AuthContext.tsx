// src/context/AuthContext.jsx
import React, { createContext, useContext, useState, useEffect } from "react";

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  // 1. Intentamos leer el usuario del localStorage al cargar la app
  const [user, setUser] = useState(() => {
    try {
      const storedUser = localStorage.getItem("konecta_user");
      return storedUser ? JSON.parse(storedUser) : null;
    } catch (error) {
      return null;
    }
  });

  // 2. Cada vez que 'user' cambie, actualizamos el localStorage
  useEffect(() => {
    if (user) {
      localStorage.setItem("konecta_user", JSON.stringify(user));
    } else {
      localStorage.removeItem("konecta_user");
    }
  }, [user]);

  // 3. Funciones para usar en tus páginas de Login
  const login = (userData) => {
    // userData debe ser un objeto: { name: "Juan", role: "vendedor", email: "..." }
    setUser(userData);
  };

  const logout = () => {
    setUser(null);
  };

  // 4. Calculamos los valores para el Navbar
  const isLoggedIn = !!user;
  const userRole = user?.role; // Asegúrate de guardar el rol como 'role'

  return (
    <AuthContext.Provider value={{ user, isLoggedIn, userRole, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);