import react, { createContext, useContext, useState, useEffect } from "react";
import UsuarioService from "../services/UsuarioService";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);

  const isAuthenticated = !!user;
  const isAdmin = user?.rol?.id === 1;

  useEffect(() => {
    const stored = localStorage.getItem("activeUser");
    if (stored) setUser(JSON.parse(stored));
  }, []);

  const login = async (correo, contrasena) => {
    try {
      const res = await UsuarioService.login(correo, contrasena);
      const usuario = res.data;

      if (!usuario || !usuario.correo || !usuario.rol) {
        return { success: false, message: "Credenciales inválidas" };
      }

      setUser(usuario);
      localStorage.setItem("activeUser", JSON.stringify(usuario));

      return { success: true, user: usuario };
    } catch (err) {
      const message =
        typeof err.response?.data === "string"
          ? err.response.data
          : "Error al iniciar sesión";
      return { success: false, message };
    }
  };

  const register = async (correo, contrasena) => {
    try {
      const body = {
        correo,
        contrasena,
        username: correo.split("@")[0],
        rol: { id: 2 },
      };

      const res = await UsuarioService.createUsuario(body);
      if (!res.data) return { success: false, message: "Error al registrar" };

      await new Promise((resolve) => setTimeout(resolve, 300));

      const loginRes = await login(correo, contrasena);
      if (!loginRes.success) {
        return {
          success: false,
          message: "Usuario registrado, pero iniciar sesión manualmente",
        };
      }

      return { success: true };
    } catch (err) {
      const message =
        typeof err.response?.data === "string"
          ? err.response.data
          : "Error al registrar";
      return { success: false, message };
    }
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem("activeUser");
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        setUser,
        isAdmin,
        isAuthenticated,
        login,
        register,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
