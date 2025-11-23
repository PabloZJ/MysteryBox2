import React, { useState } from 'react';
import { Container } from 'react-bootstrap';
import Text from '../../components/atoms/Text.jsx';
import DynamicForm from '../../components/molecules/DynamicForm.jsx';
import Button from '../../components/atoms/Button.jsx';
import { generarMensaje } from '../../utils/GenerarMensaje';
import "../../styles/pages/Contacto.css";

function Contacto() {
    const initialFormData = { name: '', email: '', mensaje: '' };
    const [formData, setFormData] = useState(initialFormData);

    const handleSubmit = () => {
        let hasError = false;

        if (!formData.name.trim()) {
            generarMensaje("El nombre es obligatorio", "warning");
            hasError = true;
        } else if (formData.name.trim().length < 3) {
            generarMensaje("El nombre debe tener al menos 3 caracteres", "warning");
            hasError = true;
        }

        if (!formData.email.trim()) {
            generarMensaje("El correo es obligatorio", "warning");
            hasError = true;
        } else {
            const parts = formData.email.split("@");
            if (parts.length !== 2) {
                generarMensaje("Correo debe contener un @", "warning");
                hasError = true;
            } else {
                if (!parts[0] || parts[0].length < 3) {
                    generarMensaje("Falta el nombre antes del @ o es muy corto", "warning");
                    hasError = true;
                }
                if (!parts[1].includes(".")) {
                    generarMensaje("Falta un . en el dominio", "warning");
                    hasError = true;
                } else {
                    const domainParts = parts[1].split(".");
                    if (!domainParts[0]) {
                        generarMensaje("Falta el dominio principal antes del .", "warning");
                        hasError = true;
                    }
                    if (!domainParts[1] || domainParts[1].length < 2) {
                        generarMensaje("El dominio debe tener al menos 2 caracteres después del .", "warning");
                        hasError = true;
                    }
                }
            }
        }

        if (!formData.mensaje.trim()) {
            generarMensaje("El mensaje es obligatorio", "warning");
            hasError = true;
        } else if (formData.mensaje.trim().length < 10) {
            generarMensaje("El mensaje debe tener al menos 10 caracteres", "warning");
            hasError = true;
        }

        if (!hasError) {
            generarMensaje("Formulario enviado correctamente", "success");
            setFormData(initialFormData);
        }
    };

    const handleClear = () => {
        setFormData(initialFormData);
    };

    const formInputs = [
        {
            id: 'name',
            type: 'text',
            label: 'Nombre',
            placeholder: 'Ej: Juanito Perez',
            value: formData.name,
            onChange: (e) => setFormData({ ...formData, name: e.target.value }),
            required: true
        },
        {
            id: 'email',
            type: 'email',
            label: 'Correo',
            placeholder: 'Ej: correo@dominio.com',
            value: formData.email,
            onChange: (e) => setFormData({ ...formData, email: e.target.value }),
            required: true
        },
        {
            id: 'mensaje',
            type: 'textarea',
            label: 'Mensaje',
            placeholder: 'Escribe tu mensaje aquí...',
            rows: 3,
            value: formData.mensaje,
            onChange: (e) => setFormData({ ...formData, mensaje: e.target.value }),
            required: true
        },
    ];

    return (
        <Container className="my-5 contact-form">
            <Text variant="h1" className="mb-3 text-center">Contacto</Text>
            <Text variant="p" className="mb-4 text-center">
                Llena el formulario para poder contactarte
            </Text>
            <DynamicForm inputs={formInputs} onSubmit={handleSubmit} />
            <div className="mt-3 d-flex justify-content-center">
                <Button variant="primary" onClick={handleSubmit} className="me-2">
                    Enviar
                </Button>
                <Button variant="secondary" onClick={handleClear}>
                    Limpiar
                </Button>
            </div>
        </Container>
    );
}

export default Contacto;
