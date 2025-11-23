import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import Button from "../atoms/Button";
import { generarMensaje } from "../../utils/GenerarMensaje";
import "../../styles/organisms/AdminNavbar.css";

function AdminNavbar() {
  const { logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    generarMensaje("Sesión cerrada correctamente", "info");
    navigate("/");
  };

  return (
    <nav className="custom-navbar">
      <div className="logo-mysterybox">
        Mystery<span>Box</span>
      </div>

      <div className="nav-links">
        <Link to="/admin" className="nav-link">Dashboard</Link>
        <Link to="/admin/gestion-productos" className="nav-link">Gestión de Productos</Link>
        <Link to="/admin/reporte-usuarios" className="nav-link">Reporte Usuarios</Link>
      </div>

      <Button className="btn-register" onClick={handleLogout}>
        Cerrar sesión
      </Button>
    </nav>
  );
}

export default AdminNavbar;
