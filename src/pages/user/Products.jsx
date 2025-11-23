import React, { useState, useEffect } from "react";
import { Container, Row, Col, Spinner } from "react-bootstrap";
import ProductCard from "../../components/organisms/ProductCard";
import ProductoService from "../../services/ProductoService";
import ImagenService from "../../services/ImagenService";


function Products() {
  const [productos, setProductos] = useState([]);
  const [loading, setLoading] = useState(true);

  const loadProductos = async () => {
    setLoading(true);
    try {
      const res = await ProductoService.getAllProductos();
      const productosConImagen = await Promise.all(
        res.data.map(async (p) => {
          const imgs = await ImagenService.getImagenesByProducto(p.id);
          return {
            id: p.id,
            name: p.nombre,
            description: p.descripcion,
            price: p.precio,
            image: imgs.data[0]?.url || null,
          };
        })
      );
      setProductos(productosConImagen);
    } catch (err) {
      console.error(err);
    }
    setLoading(false);
  };

  useEffect(() => {
    loadProductos();
  }, []);

if (loading) {
  return (
    <div 
      className="d-flex justify-content-center align-items-center"
      style={{ minHeight: "100vh" }}
    >
      <Spinner animation="border" />
    </div>
  );
}


  return (
    <Container className="my-5">
      <h1 className="mb-4 text-center">Productos</h1>
      <Row className="g-4">
        {productos.map((product) => (
          <Col key={product.id} xs={12} sm={6} md={4} lg={3}>
            <ProductCard product={product} />
          </Col>
        ))}
      </Row>
    </Container>
  );
}

export default Products;
