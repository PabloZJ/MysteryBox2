import React, { useEffect, useState } from "react";
import { Container, Table, Spinner } from "react-bootstrap";
import { useParams } from "react-router-dom";
import VentaProductoService from "../../services/VentaProductoService";
import Button from "../../components/atoms/Button";
import Text from "../../components/atoms/Text";
import "../../styles/pages/PedidoDetalle.css";

function PedidoDetalle() {
    const { id: ventaId } = useParams();
    const [productos, setProductos] = useState([]);
    const [cargando, setCargando] = useState(true);

    const cargarProductos = async () => {
        setCargando(true);
        try {
            const res = await VentaProductoService.getVentaProductosByVenta(ventaId);
            setProductos(Array.isArray(res.data) ? res.data : []);
        } catch (err) {
            console.error("Error cargando productos del pedido:", err);
            setProductos([]);
        } finally {
            setCargando(false);
        }
    };

    useEffect(() => {
        cargarProductos();
    }, [ventaId]);

    if (cargando) {
        return (
            <Container className="pedido-page">
                <div className="pedido-container pedido-loading">
                <Spinner animation="border" />
                </div>
            </Container>
        );
    }

    if (productos.length === 0) {
        return (
        <Container className="pedido-page">
            <div className="pedido-container pedido-empty">
                <Text variant="h2">No hay productos en este pedido</Text>
            </div>
        </Container>
    );
    }

    return (
        <Container className="pedido-page">
        <div className="pedido-container">
            <Text variant="h1" className="pedido-title">
            Productos del Pedido
            </Text>
            <Table striped bordered hover responsive className="pedido-table">
            <thead>
                <tr>
                <th>Nombre</th>
                <th>Categoría</th>
                <th>Precio</th>
                <th>Cantidad</th>
                <th>Total</th>
                </tr>
            </thead>
            <tbody>
                {productos.map((p) => (
                <tr key={p.id}>
                    <td>{p.producto.nombre}</td>
                    <td>{p.producto.categoria?.nombre || "Sin categoría"}</td>
                    <td>${p.producto.precio.toLocaleString()}</td>
                    <td>{p.cantidad}</td>
                    <td>${(p.producto.precio * p.cantidad).toLocaleString()}</td>
                </tr>
                ))}
            </tbody>
            </Table>
        </div>
        </Container>
    );
}

export default PedidoDetalle;
