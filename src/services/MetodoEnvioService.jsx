import axios from 'axios';

const BASE_URL = 'https://mysterybox-back.onrender.com/api/imagenes';

class MetodoEnvioService {
    getAllMetodosEnvio() {
        return axios.get(BASE_URL);
    }

    getMetodoEnvioById(id) {
        return axios.get(`${BASE_URL}/${id}`);
    }

    createMetodoEnvio(metodoEnvio) {
        return axios.post(BASE_URL, metodoEnvio);
    }

    updateMetodoEnvio(id, metodoEnvio) {
        return axios.put(`${BASE_URL}/${id}`, metodoEnvio);
    }

    patchMetodoEnvio(id, metodoEnvio) {
        return axios.patch(`${BASE_URL}/${id}`, metodoEnvio);
    }

    deleteMetodoEnvio(id) {
        return axios.delete(`${BASE_URL}/${id}`);
    }
}

export default new MetodoEnvioService();
