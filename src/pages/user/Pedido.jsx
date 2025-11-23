import React, { useEffect, useState } from "react";
import { Container, Table, Spinner } from "react-bootstrap";
import { useAuth } from "../../context/AuthContext";
import VentaService from "../../services/VentaService";
import { useNavigate } from "react-router-dom";
import Text from "../../components/atoms/Text";
import Button from "../../components/atoms/Button";
import { generarMensaje } from "../../utils/GenerarMensaje";
import "../../styles/pages/Pedido.css";

function Pedido() {
    const { user, isAuthenticated } = useAuth();
    const navigate = useNavigate();
    const [ventas, setVentas] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        if (!isAuthenticated) return;

    const fetchVentas = async () => {
        try {
            const res = await VentaService.getVentasByUsuario(user.id);
            setVentas(Array.isArray(res.data) ? res.data : []);
        } catch (err) {
            console.error("Error al obtener pedidos:", err);
            setVentas([]);
            generarMensaje("Error al cargar tus pedidos", "error");
        } finally {
            setLoading(false);
        }
    };

    fetchVentas();
    }, [user, isAuthenticated]);

    const handleCancelar = async (ventaId) => {
        if (!window.confirm("¿Seguro quieres cancelar este pedido?")) return;

        try {
            await VentaService.deleteVenta(ventaId);
            setVentas(ventas.filter((v) => v.id !== ventaId));
            generarMensaje("Pedido cancelado correctamente", "success");
        } catch (err) {
            console.error(
                "Error al cancelar pedido:",
                err.response?.data || err.message
        );
            generarMensaje("No se pudo cancelar el pedido", "error");
        }
    };

    if (!isAuthenticated) {
        return (
            <Container className="pedido-page">
                <div
                    className="pedido-container pedido-empty"
                    style={{ minHeight: "60vh" }}
                    >
                    <Text variant="h2">Debes iniciar sesión para ver tus pedidos</Text>
                </div>
            </Container>
        );
    }

    if (loading) {
        return (
            <Container className="pedido-page">
                <div className="d-flex justify-content-center align-items-center" style={{ minHeight: "60vh" }}>
                    <Spinner animation="border" />
                </div>
            </Container>
        );
    }

    if (ventas.length === 0) {
        return (
        <Container className="pedido-page">
            <div className="pedido-container pedido-empty" style={{ minHeight: "60vh" }}>
                <Text variant="h2">No tienes pedidos realizados</Text>
            </div>
        </Container>
    );
    }

    return (
        <Container className="pedido-page">
        <div className="pedido-container">
            <Text variant="h1" className="pedido-title">
            Mis Pedidos
            </Text>
            <Table striped bordered hover responsive className="pedido-table">
            <thead>
                <tr>
                <th>ID</th>
                <th>Fecha</th>
                <th>Total</th>
                <th>Estado</th>
                <th>Acciones</th>
                </tr>
            </thead>
            <tbody>
                {ventas.map((venta) => (
                <tr key={venta.id}>
                    <td>{venta.id}</td>
                    <td>{new Date(venta.fecha).toLocaleString()}</td>
                    <td>${venta.total.toLocaleString()}</td>
                    <td>{venta.estado?.nombre || "Desconocido"}</td>
                    <td>
                    <div className="pedido-actions">
                        <Button
                        variant="secondary"
                        onClick={() => navigate(`/pedido/${venta.id}`)}
                        >
                        Detalles
                        </Button>
                        {venta.estado?.id !== 3 && (
                        <Button
                            variant="danger"
                            onClick={() => handleCancelar(venta.id)}
                        >
                            Cancelar
                        </Button>
                        )}
                    </div>
                    </td>
                </tr>
                ))}
            </tbody>
            </Table>
        </div>
        </Container>
    );
}

export default Pedido;
