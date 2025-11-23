import axios from 'axios';

const BASE_URL = 'https://mysterybox-back.onrender.com/api/estados';

class EstadoService {

    getAllEstados() {
        return axios.get(BASE_URL);
    }

    getEstadoById(id) {
        return axios.get(`${BASE_URL}/${id}`);
    }

    createEstado(estado) {
        return axios.post(BASE_URL, estado);
    }

    updateEstado(id, estado) {
        return axios.put(`${BASE_URL}/${id}`, estado);
    }

    patchEstado(id, estado) {
        return axios.patch(`${BASE_URL}/${id}`, estado);
    }

    deleteEstado(id) {
        return axios.delete(`${BASE_URL}/${id}`);
    }

    getEstadoByNombre(nombre) {
        return axios.get(`${BASE_URL}/nombre/${nombre}`);
    }
}

export default new EstadoService();
