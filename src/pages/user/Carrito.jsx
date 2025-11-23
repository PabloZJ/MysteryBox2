import React, { useState } from 'react';
import { Container } from "react-bootstrap";
import { useCart } from "../../context/CartContext";
import CartTable from "../../components/organisms/CartTable";
import Button from "../../components/atoms/Button";
import Text from "../../components/atoms/Text";
import { useAuth } from "../../context/AuthContext";
import VentaService from "../../services/VentaService";
import VentaProductoService from "../../services/VentaProductoService";
import { generarMensaje } from "../../utils/GenerarMensaje";
import "../../styles/pages/Carrito.css";

function Carrito() {
    const { cart, removeFromCart, clearCart, total } = useCart();
    const { user, isAuthenticated } = useAuth();
    const [loading, setLoading] = useState(false);

    if (cart.length === 0) {
        return (
            <div className="cart-page" style={{ minHeight: "60vh" }}>
                <Container className="cart-container text-center">
                    <Text variant="h2" className="cart-empty">Tu carrito está vacío</Text>
                </Container>
            </div>
        );
    }

    const handleCheckout = async () => {
        if (!isAuthenticated) {
            generarMensaje("Debes iniciar sesión para completar la compra.", "warning");
            return;
        }

        setLoading(true);

        try {
            const ventaData = {
                fecha: new Date().toISOString(),
                total: total,
                usuario: { id: user.id },
                estado: { id: 1 },
                metodoPago: { id: 1 },
                metodoEnvio: { id: 1 }
            };

            const ventaRes = await VentaService.createVenta(ventaData);
            const ventaCreada = ventaRes.data;

            for (const item of cart) {
                const ventaProductoData = {
                    venta: { id: ventaCreada.id },
                    producto: { id: item.id },
                    cantidad: item.quantity
                };
                await VentaProductoService.createVentaProducto(ventaProductoData);
            }

            clearCart();
            generarMensaje("Compra realizada correctamente!", "success");

        } catch (error) {
            console.error("Error al procesar la compra:", error);
            generarMensaje("Error al procesar la compra. Intenta nuevamente.", "error");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="cart-page">
            <Container className="cart-container">
                <Text variant="h1" className="cart-title">Tu Carrito</Text>
                <CartTable cart={cart} onRemove={removeFromCart} className="cart-table" />
                <div className="d-flex justify-content-between align-items-center mt-4 flex-wrap">
                    <Text variant="h4" className="cart-total">Total: ${total.toLocaleString()}</Text>
                    <div className="cart-buttons mt-2 mt-md-0">
                        <Button variant="outline-danger" onClick={() => { clearCart(); generarMensaje("Carrito vaciado", "warning"); }} className="me-2">
                            Vaciar carrito
                        </Button>
                        <Button variant="success" onClick={handleCheckout} disabled={loading}>
                            {loading ? "Procesando..." : "Finalizar compra"}
                        </Button>
                    </div>
                </div>
            </Container>
        </div>
    );
}

export default Carrito;
