import React, { useEffect, useState } from "react";
import { Container, Row, Col, Card, Spinner } from "react-bootstrap";
import axios from "axios";
import "../../styles/pages/AdminHome.css";

export default function AdminHome() {
  const [cargando, setCargando] = useState(true);
  const [estadisticas, setEstadisticas] = useState({
    usuarios: 0,
    ventas: 0,
    productos: 0,
    categorias: 0,
  });

  const cargarEstadisticas = async () => {
    setCargando(true);
    try {
      const [resUsuarios, resVentas, resProductos, resCategorias] =
        await Promise.all([
          axios.get("https://mysterybox-back.onrender.com/api/usuarios"),
          axios.get("https://mysterybox-back.onrender.com/api/ventas"),
          axios.get("https://mysterybox-back.onrender.com/api/productos"),
          axios.get("https://mysterybox-back.onrender.com/api/categorias"),
        ]);

      setEstadisticas({
        usuarios: resUsuarios.data.length,
        ventas: resVentas.data.length,
        productos: resProductos.data.length,
        categorias: resCategorias.data.length,
      });
    } catch (err) {
      console.error("Error cargando estadísticas:", err);
    } finally {
      setCargando(false);
    }
  };

  useEffect(() => {
    cargarEstadisticas();
  }, []);

  return (
    <Container className="admin-dashboard my-5">
      <h2 className="mb-4">Dashboard Administrativo</h2>

      {cargando ? (
        <div className="spinner-container">
          <Spinner animation="border" />
        </div>
      ) : (
        <Row className="g-4">
          <Col xs={12} sm={6} md={3}>
            <Card className="text-center shadow-sm p-3">
              <Card.Body>
                <Card.Title>Usuarios</Card.Title>
                <h3>{estadisticas.usuarios}</h3>
              </Card.Body>
            </Card>
          </Col>
          <Col xs={12} sm={6} md={3}>
            <Card className="text-center shadow-sm p-3">
              <Card.Body>
                <Card.Title>Ventas</Card.Title>
                <h3>{estadisticas.ventas}</h3>
              </Card.Body>
            </Card>
          </Col>
          <Col xs={12} sm={6} md={3}>
            <Card className="text-center shadow-sm p-3">
              <Card.Body>
                <Card.Title>Productos</Card.Title>
                <h3>{estadisticas.productos}</h3>
              </Card.Body>
            </Card>
          </Col>
          <Col xs={12} sm={6} md={3}>
            <Card className="text-center shadow-sm p-3">
              <Card.Body>
                <Card.Title>Categorías</Card.Title>
                <h3>{estadisticas.categorias}</h3>
              </Card.Body>
            </Card>
          </Col>
        </Row>
      )}
    </Container>
  );
}
