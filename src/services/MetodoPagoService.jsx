import axios from 'axios';

const BASE_URL = 'https://mysterybox-back.onrender.com/api/metodos-pago';

class MetodoPagoService {

    getAllMetodosPago() {
        return axios.get(BASE_URL);
    }

    getMetodoPagoById(id) {
        return axios.get(`${BASE_URL}/${id}`);
    }

    createMetodoPago(metodoPago) {
        return axios.post(BASE_URL, metodoPago);
    }

    updateMetodoPago(id, metodoPago) {
        return axios.put(`${BASE_URL}/${id}`, metodoPago);
    }

    patchMetodoPago(id, metodoPago) {
        return axios.patch(`${BASE_URL}/${id}`, metodoPago);
    }

    deleteMetodoPago(id) {
        return axios.delete(`${BASE_URL}/${id}`);
    }
}

export default new MetodoPagoService();
