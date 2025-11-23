import axios from 'axios';

const BASE_URL = 'https://mysterybox-back.onrender.com/api/productos';

class ProductoService {

    getAllProductos() {
        return axios.get(BASE_URL);
    }

    getProductoById(id) {
        return axios.get(`${BASE_URL}/${id}`);
    }

    createProducto(producto) {
        return axios.post(BASE_URL, producto);
    }

    updateProducto(id, producto) {
        return axios.put(`${BASE_URL}/${id}`, producto);
    }

    patchProducto(id, producto) {
        return axios.patch(`${BASE_URL}/${id}`, producto);
    }

    deleteProducto(id) {
        return axios.delete(`${BASE_URL}/${id}`);
    }

    getProductosByCategoria(categoriaId) {
        return axios.get(`${BASE_URL}/categoria/${categoriaId}`);
    }
}

export default new ProductoService();
