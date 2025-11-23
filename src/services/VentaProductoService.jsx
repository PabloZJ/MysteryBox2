import axios from 'axios';

const BASE_URL = 'https://mysterybox-back.onrender.com/api/ventas-productos';

class VentaProductoService {

    getAllVentaProductos() {
        return axios.get(BASE_URL);
    }

    getVentaProductoById(id) {
        return axios.get(`${BASE_URL}/${id}`);
    }

    createVentaProducto(ventaProducto) {
        return axios.post(BASE_URL, ventaProducto);
    }

    updateVentaProducto(id, ventaProducto) {
        return axios.put(`${BASE_URL}/${id}`, ventaProducto);
    }

    patchVentaProducto(id, ventaProducto) {
        return axios.patch(`${BASE_URL}/${id}`, ventaProducto);
    }

    deleteVentaProducto(id) {
        return axios.delete(`${BASE_URL}/${id}`);
    }

    getVentaProductosByVenta(ventaId) {
        return axios.get(`${BASE_URL}/venta/${ventaId}`);
    }

    getVentaProductosByProducto(productoId) {
        return axios.get(`${BASE_URL}/producto/${productoId}`);
    }
}

export default new VentaProductoService();
