import React, { useState } from "react";
import {
  Navbar,
  Nav,
  Container,
  Button,
  Dropdown,
  Modal,
} from "react-bootstrap";
import { Link } from "react-router-dom";
import { useAuth } from "../../context/AuthContext.jsx";
import { useCart } from "../../context/CartContext.jsx";
import UsuarioService from "../../services/UsuarioService.jsx";
import { generarMensaje } from "../../utils/GenerarMensaje";
import "../../styles/organisms/Navbar.css";

function NavBar() {
  const { user, setUser, logout, isAdmin } = useAuth();
  const { cart } = useCart();
  const cartQuantity = cart.reduce((acc, item) => acc + item.quantity, 0);

  const [showModal, setShowModal] = useState(false);
  const [username, setUsername] = useState("");
  const [correo, setCorreo] = useState("");
  const [saving, setSaving] = useState(false);

  const handleLogout = () => {
    logout();
    generarMensaje("Has cerrado sesión", "info");
  };

  const handleOpenModal = () => {
    if (user) {
      setUsername(user.username || "");
      setCorreo(user.correo || "");
    }
    setShowModal(true);
  };

  const handleSave = async (e) => {
    e.preventDefault();

    if (!username || username.trim().length < 3) {
      generarMensaje(
        "El nombre de usuario debe tener al menos 3 caracteres",
        "warning"
      );
      return;
    }
    if (!correo || !/^[\w-.]+@([\w-]+\.)+[\w-]{2,4}$/.test(correo)) {
      generarMensaje("Ingresa un correo válido", "warning");
      return;
    }

    setSaving(true);
    try {
      const data = { username, correo };
      const res = await UsuarioService.updateUsuarioPatch(user.id, data);
      if (res.data) {
        const updatedUser = await UsuarioService.getUsuarioById(user.id);
        setUser(updatedUser.data);
        localStorage.setItem("activeUser", JSON.stringify(updatedUser.data));
        setShowModal(false);
        generarMensaje("Perfil actualizado correctamente", "success");
      } else {
        generarMensaje("No se pudo actualizar el perfil", "error");
      }
    } catch (err) {
      console.error(err.response?.data || err);
      generarMensaje("Error al actualizar perfil", "error");
    } finally {
      setSaving(false);
    }
  };

  return (
    <>
      <Navbar expand="lg" className="custom-navbar">
        <Container>
          <Navbar.Brand className="logo-mysterybox">
            Mystery<span>Box</span>
          </Navbar.Brand>

          <Navbar.Toggle aria-controls="basic-navbar-nav" />
          <Navbar.Collapse id="basic-navbar-nav">
            <Nav className="me-auto">
              <Nav.Link as={Link} to="/">
                Inicio
              </Nav.Link>
              <Nav.Link as={Link} to="/products">
                Productos
              </Nav.Link>
              <Nav.Link as={Link} to="/contacto">
                Contacto
              </Nav.Link>
              <Nav.Link as={Link} to="/blog">
                Blog
              </Nav.Link>
              <Nav.Link as={Link} to="/nosotros">
                Nosotros
              </Nav.Link>
            </Nav>

            <Nav className="align-items-center">
              {user && !isAdmin && (
                <Nav.Link as={Link} to="/pedido" className="me-3">
                  Pedidos
                </Nav.Link>
              )}

              <Nav.Link
                as={Link}
                to="/carrito"
                className="cart-link me-3 position-relative"
              >
                <i className="bi bi-cart3 cart-icon"></i>
                {cartQuantity > 0 && (
                  <span className="cart-badge">{cartQuantity}</span>
                )}
              </Nav.Link>

              {user ? (
                <Dropdown align="end">
                  <Dropdown.Toggle
                    id="dropdown-user"
                    className="custom-user-toggle no-arrow"
                  >
                    <i className="bi bi-person userh-icon"></i>
                  </Dropdown.Toggle>

                  <Dropdown.Menu className="user-dropdown-menu">
                    <div className="p-2">
                      <p>
                        <strong>Usuario:</strong> {user.username}
                      </p>
                      <p>
                        <strong>Correo:</strong> {user.correo}
                      </p>

                      <Button
                        className="dropdown-btn-edit mb-2"
                        onClick={handleOpenModal}
                      >
                        Editar Perfil
                      </Button>

                      <Button
                        className="dropdown-btn-logout"
                        onClick={handleLogout}
                      >
                        Cerrar sesión
                      </Button>
                    </div>
                  </Dropdown.Menu>
                </Dropdown>
              ) : (
                <>
                  <Button as={Link} to="/login" className="btn-login me-2">
                    Iniciar sesión
                  </Button>
                  <Button as={Link} to="/registrar" className="btn-register">
                    Registrarse
                  </Button>
                </>
              )}
            </Nav>
          </Navbar.Collapse>
        </Container>
      </Navbar>

      <Modal show={showModal} onHide={() => setShowModal(false)} centered>
        <Modal.Header closeButton className="modal-header-custom">
          <Modal.Title className="modal-title-custom">
            Editar Perfil
          </Modal.Title>
        </Modal.Header>

        <Modal.Body className="modal-body-custom">
          <form onSubmit={handleSave}>
            <div className="mb-3">
              <label className="modal-label">Nombre de usuario</label>
              <input
                className="modal-input"
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="Ingresa tu nombre de usuario"
                required
              />
            </div>

            <div className="mb-4">
              <label className="modal-label">Correo</label>
              <input
                className="modal-input"
                type="email"
                value={correo}
                onChange={(e) => setCorreo(e.target.value)}
                placeholder="ejemplo@correo.com"
                required
              />
            </div>

            <button
              type="submit"
              className="modal-save-btn w-100"
              disabled={saving}
            >
              {saving ? <div className="spin"></div> : "Guardar cambios"}
            </button>
          </form>
        </Modal.Body>
      </Modal>
    </>
  );
}

export default NavBar;
