import React, { useEffect, useState } from "react";
import { Container, Table, Spinner } from "react-bootstrap";
import VentaService from "../../services/VentaService";
import Text from "../../components/atoms/Text";
import "../../styles/pages/Reporte.css";

export default function ReporteUsuarios() {
  const [ventas, setVentas] = useState([]);
  const [loading, setLoading] = useState(true);

  const cargarVentas = async () => {
    setLoading(true);
    try {
      const res = await VentaService.getAllVentas();
      setVentas(res.data);
    } catch (err) {
      console.error("Error al cargar ventas:", err);
      setVentas([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    cargarVentas();
  }, []);

  if (loading) {
    return (
      <Container className="reporte-page">
        <div
          className="d-flex justify-content-center align-items-center"
          style={{ minHeight: "60vh" }}
        >
          <Spinner animation="border" />
        </div>
      </Container>
    );
  }

  if (ventas.length === 0) {
    return (
      <Container className="reporte-page">
        <div
          className="reporte-container reporte-empty"
          style={{ minHeight: "60vh" }}
        >
          <Text variant="h2">No hay ventas registradas</Text>
        </div>
      </Container>
    );
  }

  return (
    <Container className="reporte-page">
      <div className="reporte-container">
        <Text variant="h1" className="reporte-title">
          Reporte de Ventas
        </Text>
        <Table striped bordered hover responsive className="reporte-table">
          <thead>
            <tr>
              <th>ID Venta</th>
              <th>Usuario</th>
              <th>Correo</th>
              <th>Fecha</th>
              <th>Total</th>
              <th>Estado</th>
            </tr>
          </thead>
          <tbody>
            {ventas.map((venta) => (
              <tr key={venta.id}>
                <td>{venta.id}</td>
                <td>{venta.usuario?.username || "Sin nombre"}</td>
                <td>{venta.usuario?.correo || "Sin correo"}</td>
                <td>{new Date(venta.fecha).toLocaleDateString()}</td>
                <td>${venta.total.toLocaleString()}</td>
                <td>{venta.estado?.nombre || "Desconocido"}</td>
              </tr>
            ))}
          </tbody>
        </Table>
      </div>
    </Container>
  );
}
