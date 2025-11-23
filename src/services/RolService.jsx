import axios from 'axios';

const BASE_URL = 'https://mysterybox-back.onrender.com/api/roles';

class RolService {

    getAllRoles() {
        return axios.get(BASE_URL);
    }

    getRolById(id) {
        return axios.get(`${BASE_URL}/${id}`);
    }

    createRol(rol) {
        return axios.post(BASE_URL, rol);
    }

    updateRol(id, rol) {
        return axios.put(`${BASE_URL}/${id}`, rol);
    }

    patchRol(id, rol) {
        return axios.patch(`${BASE_URL}/${id}`, rol);
    }

    deleteRol(id) {
        return axios.delete(`${BASE_URL}/${id}`);
    }
}

export default new RolService();
