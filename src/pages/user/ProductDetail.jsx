import React, { useEffect, useState } from "react";
import { Container, Card, Spinner } from "react-bootstrap";
import { useParams } from "react-router-dom";
import { useCart } from "../../context/CartContext";
import ProductoService from "../../services/ProductoService";
import ImagenService from "../../services/ImagenService";
import Button from "../../components/atoms/Button";
import { generarMensaje } from "../../utils/GenerarMensaje";
import "../../styles/pages/ProductDetail.css";

function DetalleProducto() {
  const { id } = useParams();
  const { addToCart } = useCart();
  const [producto, setProducto] = useState(null);
  const [cargando, setCargando] = useState(true);

  const cargarProducto = async () => {
    setCargando(true);
    try {
      const res = await ProductoService.getProductoById(id);
      const imgs = await ImagenService.getImagenesByProducto(id);

      if (!res.data) {
        setProducto(null);
        return;
      }

      setProducto({
        id: res.data.id,
        nombre: res.data.nombre || "Sin nombre",
        descripcion: res.data.descripcion || "Sin descripción",
        precio: res.data.precio || 0,
        imagen: imgs.data?.[0]?.url || "/default-image.jpg",
      });
    } catch (err) {
      console.error("Error cargando el producto:", err);
      setProducto(null);
    } finally {
      setCargando(false);
    }
  };

  useEffect(() => {
    cargarProducto();
  }, [id]);

  if (cargando) {
    return (
      <div
        className="d-flex justify-content-center align-items-center my-5"
        style={{ minHeight: "60vh" }}
      >
        <Spinner animation="border" />
      </div>
    );
  }

  if (!producto) {
    return (
      <Container className="my-5 text-center" style={{ minHeight: "60vh" }}>
        Producto no encontrado
      </Container>
    );
  }

  const handleAgregar = () => {
    addToCart({ ...producto, cantidad: 1 });
    generarMensaje(`${producto.nombre} agregado al carrito`, "success");
  };

  return (
    <Container className="my-5" style={{ minHeight: "60vh" }}>
      <Card className="product-detail-card shadow-sm mx-auto">
        <Card.Img
          variant="top"
          src={producto.imagen}
          alt={producto.nombre}
          className="product-detail-image"
        />
        <Card.Body className="text-center">
          <Card.Title className="mb-2">{producto.nombre}</Card.Title>
          <Card.Text className="mb-3">{producto.descripcion}</Card.Text>
          <h4 className="text-primary mb-3">
            ${producto.precio.toLocaleString()}
          </h4>
          <Button
            className="btn-add"
            onClick={handleAgregar}
          >
            Agregar al Carrito
          </Button>
        </Card.Body>
      </Card>
    </Container>
  );
}

export default DetalleProducto;
