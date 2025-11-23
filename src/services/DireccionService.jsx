import axios from 'axios';

const BASE_URL = 'https://mysterybox-back.onrender.com/api/direcciones';

class DireccionService {

    getAllDirecciones() {
        return axios.get(BASE_URL);
    }

    getDireccionById(id) {
        return axios.get(`${BASE_URL}/${id}`);
    }

    createDireccion(direccion) {
        return axios.post(BASE_URL, direccion);
    }

    updateDireccion(id, direccion) {
        return axios.put(`${BASE_URL}/${id}`, direccion);
    }

    patchDireccion(id, direccion) {
        return axios.patch(`${BASE_URL}/${id}`, direccion);
    }

    deleteDireccion(id) {
        return axios.delete(`${BASE_URL}/${id}`);
    }

    getDireccionesByUsuario(usuarioId) {
        return axios.get(`${BASE_URL}/usuario/${usuarioId}`);
    }

    getDireccionesByComuna(comunaId) {
        return axios.get(`${BASE_URL}/comuna/${comunaId}`);
    }
}

export default new DireccionService();
