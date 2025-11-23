import axios from 'axios';

const BASE_URL = 'https://mysterybox-back.onrender.com/api/ventas';

class VentaService {

    getAllVentas() {
        return axios.get(BASE_URL);
    }

    getVentaById(id) {
        return axios.get(`${BASE_URL}/${id}`);
    }

    createVenta(venta) {
        return axios.post(BASE_URL, venta);
    }

    updateVenta(id, venta) {
        return axios.put(`${BASE_URL}/${id}`, venta);
    }

    patchVenta(id, venta) {
        return axios.patch(`${BASE_URL}/${id}`, venta);
    }

    deleteVenta(id) {
        return axios.delete(`${BASE_URL}/${id}`);
    }

    getVentasByUsuario(usuarioId) {
        return axios.get(`${BASE_URL}/usuario/${usuarioId}`);
    }

    getVentasByEstadoId(estadoId) {
        return axios.get(`${BASE_URL}/estado/id/${estadoId}`);
    }

    getVentasByEstado(estado) {
        return axios.get(`${BASE_URL}/estado`, {
            params: { estado }
        });
    }

    getVentasByMetodoPago(metodoPagoId) {
        return axios.get(`${BASE_URL}/metodo-pago/${metodoPagoId}`);
    }

    getVentasByMetodoEnvio(metodoEnvioId) {
        return axios.get(`${BASE_URL}/metodo-envio/${metodoEnvioId}`);
    }
}

export default new VentaService();
