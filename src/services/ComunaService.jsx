import axios from 'axios';

const BASE_URL = 'https://mysterybox-back.onrender.com/api/comunas';

class ComunaService {

    getAllComunas() {
        return axios.get(BASE_URL);
    }

    getComunaById(id) {
        return axios.get(`${BASE_URL}/${id}`);
    }

    createComuna(comuna) {
        return axios.post(BASE_URL, comuna);
    }

    updateComuna(id, comuna) {
        return axios.put(`${BASE_URL}/${id}`, comuna);
    }

    patchComuna(id, comuna) {
        return axios.patch(`${BASE_URL}/${id}`, comuna);
    }

    deleteComuna(id) {
        return axios.delete(`${BASE_URL}/${id}`);
    }

    getComunasByRegion(regionId) {
        return axios.get(`${BASE_URL}/region/${regionId}`);
    }

    getComunaByNombre(nombre) {
        return axios.get(`${BASE_URL}/nombre/${nombre}`);
    }
}

export default new ComunaService();
