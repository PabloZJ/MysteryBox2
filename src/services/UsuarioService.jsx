import axios from "axios";

const BASE_URL = "https://mysterybox-back.onrender.com/api/usuarios";

const UsuarioService = {
  login: (correo, contrasena) =>
    axios.post(`${BASE_URL}/login`, { correo, contrasena }),

  createUsuario: (usuario) => axios.post(BASE_URL, usuario),

  getAllUsuarios: () => axios.get(BASE_URL),

  getUsuarioById: (id) => axios.get(`${BASE_URL}/${id}`),

  updateUsuario: (id, usuario) => axios.put(`${BASE_URL}/${id}`, usuario),

  updateUsuarioPatch: (id, data) => axios.patch(`${BASE_URL}/${id}`, data),
};

export default UsuarioService;
