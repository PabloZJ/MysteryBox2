import axios from 'axios';

const BASE_URL = 'https://mysterybox-back.onrender.com/api/imagenes';

class ImagenService {

    getAllImagenes() {
        return axios.get(BASE_URL);
    }

    getImagenById(id) {
        return axios.get(`${BASE_URL}/${id}`);
    }

    createImagen(imagen) {
        return axios.post(BASE_URL, imagen);
    }

    updateImagen(id, imagen) {
        return axios.put(`${BASE_URL}/${id}`, imagen);
    }

    patchImagen(id, imagen) {
        return axios.patch(`${BASE_URL}/${id}`, imagen);
    }

    deleteImagen(id) {
        return axios.delete(`${BASE_URL}/${id}`);
    }

    getImagenesByProducto(productoId) {
        return axios.get(`${BASE_URL}/producto/${productoId}`);
    }
}

export default new ImagenService();
