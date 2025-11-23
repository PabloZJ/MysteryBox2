import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext.jsx";
import DynamicForm from "../../components/molecules/DynamicForm.jsx";
import Button from "../../components/atoms/Button.jsx";
import { generarMensaje } from "../../utils/GenerarMensaje";
import "../../styles/pages/Login.css";

function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();

  const initialFormData = { correo: "", contrasena: "" };
  const [formData, setFormData] = useState(initialFormData);

  const validate = () => {
    let valid = true;

    if (!formData.correo.trim()) {
      generarMensaje("El correo es obligatorio", "warning");
      valid = false;
    } else {
      const parts = formData.correo.split("@");
      if (parts.length !== 2) {
        generarMensaje("El correo debe contener un '@'", "warning");
        valid = false;
      } else {
        if (!parts[0] || parts[0].length < 3) {
          generarMensaje(
            "Falta el nombre antes del '@' o es muy corto",
            "warning"
          );
          valid = false;
        }
        if (!parts[1].includes(".")) {
          generarMensaje("Falta un '.' en el dominio", "warning");
          valid = false;
        } else {
          const domainParts = parts[1].split(".");
          if (!domainParts[0]) {
            generarMensaje(
              "Falta el dominio principal antes del '.'",
              "warning"
            );
            valid = false;
          }
          if (!domainParts[1] || domainParts[1].length < 2) {
            generarMensaje(
              "El dominio debe tener al menos 2 caracteres después del '.'",
              "warning"
            );
            valid = false;
          }
        }
      }
    }

    if (!formData.contrasena.trim()) {
      generarMensaje("La contraseña es obligatoria", "warning");
      valid = false;
    } else if (formData.contrasena.length < 6) {
      generarMensaje(
        "La contraseña debe tener al menos 6 caracteres",
        "warning"
      );
      valid = false;
    }

    return valid;
  };

  const handleSubmit = async () => {
    if (!validate()) return;

    try {
      const res = await login(formData.correo, formData.contrasena);

      if (res.success) {
        generarMensaje("Inicio de sesión exitoso", "success");

        if (res.user.rol.id === 1) navigate("/admin", { replace: true });
        else navigate("/", { replace: true });
      } else {
        generarMensaje(res.message || "Credenciales incorrectas", "warning");
      }
    } catch (err) {
      console.error(err);
      generarMensaje("Error al iniciar sesión. Intenta nuevamente", "warning");
    }
  };

  const formInputs = [
    {
      id: "correo",
      type: "email",
      label: "Correo",
      placeholder: "Ej: usuario@dominio.com",
      value: formData.correo,
      onChange: (e) => setFormData({ ...formData, correo: e.target.value }),
      required: true,
    },
    {
      id: "contrasena",
      type: "password",
      label: "Contraseña",
      placeholder: "Ingresa tu contraseña (mínimo 6 caracteres)",
      value: formData.contrasena,
      onChange: (e) => setFormData({ ...formData, contrasena: e.target.value }),
      required: true,
    },
  ];

  return (
    <div className="login-page">
      <h1 className="text-center mb-2">Iniciar Sesión</h1>

      <div className="login-icon-container">
        <i className="bi bi-person-circle login-icon"></i>
      </div>

      <DynamicForm inputs={formInputs} onSubmit={handleSubmit} />

      <div className="mt-3 d-flex justify-content-center">
        <Button variant="primary" onClick={handleSubmit}>
          Iniciar Sesión
        </Button>
      </div>
    </div>
  );
}

export default Login;
