import React from "react";
import { Card } from "react-bootstrap";
import Button from "../atoms/Button";
import { useCart } from "../../context/CartContext";
import { useNavigate } from "react-router-dom";
import { generarMensaje } from "../../utils/GenerarMensaje";
import "../../styles/organisms/ProductCard.css";

function ProductCard({ product }) {
  const navigate = useNavigate();
  const { addToCart } = useCart();

  const handleAddToCart = () => {
    try {
      addToCart(product);
      generarMensaje(`${product.name} agregado al carrito`, "success");
    } catch (err) {
      console.error(err);
      generarMensaje(`No se pudo agregar ${product.name}`, "error");
    }
  };

  return (
    <Card className="product-card shadow-sm h-100 d-flex flex-column">
      <Card.Img
        className="product-image"
        variant="top"
        src={product.image}
        alt={product.name}
      />
      <Card.Body className="d-flex flex-column">
        <Card.Title className="product-card-title mb-2">
          {product.name}
        </Card.Title>
        <Card.Text
          className="product-card-description text-muted mb-2"
          style={{ flexGrow: 1 }}
        >
          {product.description.length > 60
            ? product.description.slice(0, 60) + "..."
            : product.description}
        </Card.Text>

        <h5 className="product-card-price text-primary mb-3">
          ${product.price.toLocaleString()}
        </h5>

        <div className="product-card-buttons d-flex justify-content-between mt-auto">
          <Button
            className="custom-view-button"
            variant="secondary"
            onClick={() => navigate(`/products/${product.id}`)}
          >
            Ver Detalle
          </Button>
          <Button className="custom-add-button" onClick={handleAddToCart}>
            Agregar
          </Button>
        </div>
      </Card.Body>
    </Card>
  );
}

export default ProductCard;
