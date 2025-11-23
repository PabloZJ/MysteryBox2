import React, { useState, useEffect } from "react";
import Button from "../atoms/Button";
import Text from "../atoms/Text";
import { generarMensaje } from "../../utils/GenerarMensaje";
import "../../styles/organisms/CreateModal.css";

export default function CreateModal({
    isOpen,
    onClose,
    onSubmit,
    inputsConfig,
    title,
    submitText,
    initialData = {},
}) {
    const [formData, setFormData] = useState(initialData);
    const [loading, setLoading] = useState(false);
    useEffect(() => {
    setFormData({
        ...initialData,
        imagenPreview: initialData.imagenPreview || null,
    });
    }, [initialData]);
    if (!isOpen) return null;
    const handleChange = (e) => {
    const { name, value, files, type } = e.target;
    setFormData({
        ...formData,
        [name]: type === "file" ? files : value,
        ...(type === "file" && files.length > 0
        ? { imagenPreview: URL.createObjectURL(files[0]) }
        : {}),
    });
    };

    const handleSubmit = async (e) => {
    e.preventDefault();

    for (let input of inputsConfig) {
        const val = formData[input.name];

        if (input.required  && input.type !== "file" && (!val || val.toString().trim() === "")) {
            generarMensaje(`${input.placeholder} es obligatorio`, "warning");
            return;
        }

        if (input.type === "text" && val && val.toString().trim().length < 3) {
            generarMensaje(`${input.placeholder} debe tener al menos 3 caracteres`,"warning");
            return;
        }

        if (input.type === "number" && (val === undefined || val <= 0)) {
            generarMensaje(`${input.placeholder} debe ser mayor que 0`, "warning");
            return;
        }

        if (input.type === "textarea" && val && val.toString().trim().length < 10) {
            generarMensaje(`${input.placeholder} debe tener al menos 10 caracteres`,"warning");
            return;
        }

        if (input.type === "select" && (!val || val.toString() === "")) {
            generarMensaje(`Debes seleccionar una categoría`, "warning");
            return;
        }

        if (input.type === "file") {
            if ((!val || val.length === 0) && !formData.imagenPreview) {
                generarMensaje(`Debes subir una imagen`, "warning");
                return;
            } 
            else if (val && val.length > 0) {
                const file = val[0];
                const validTypes = ["image/jpeg", "image/png", "image/jpg"];
        if (!validTypes.includes(file.type)) {
            generarMensaje(`Formato de imagen no válido (solo jpg/png)`,"warning");
            return;
        }
        }
    }
}

    setLoading(true);
        try {
            await onSubmit(formData);
        } finally {
            setLoading(false);
        }
    };

    return (
    <div className="modal-overlay">
        <div className="modal-container">
        <button onClick={onClose} className="modal-close">
            x
        </button>
        <Text variant="h2" className="modal-title">
            {title}
        </Text>

        <form onSubmit={handleSubmit} className="modal-form">
            {inputsConfig.map((input, idx) => (
            <div key={idx} className="modal-field">
                <Text variant="label" className="modal-label">
                    {input.placeholder}
                </Text>

                {input.type === "textarea" ? (
                <textarea
                    name={input.name}
                    value={formData[input.name] || ""}
                    onChange={handleChange}
                    className="modal-input"
                    rows={4}
                />
                ) : input.type === "select" ? (
                <select
                    name={input.name}
                    value={formData[input.name]?.toString() || ""}
                    onChange={handleChange}
                    className="modal-input"
                >
                <option value="" disabled>
                    {input.placeholder}
                </option>
                {input.options?.map((cat) => (
                    <option key={cat.id} value={cat.id.toString()}>
                        {cat.nombre}
                    </option>
                    ))}
                </select>
                ) : (
                <>
                    <input
                        type={input.type}
                        name={input.name}
                        value={
                        input.type !== "file" ? formData[input.name] || "": undefined
                        }
                        onChange={handleChange}
                        className="modal-input"
                    />
                    {input.type === "file" && formData.imagenPreview && (
                    <div className="image-preview">
                        <img
                            src={formData.imagenPreview}
                            alt="Preview"
                            className="preview-img"
                        />
                    </div>
                    )}
                </>
                )}
            </div>
            ))}

            <Button type="submit" disabled={loading} className="modal-submit w-full">
                {loading ? <div className="spinner"></div> : submitText}
            </Button>
        </form>
        </div>
    </div>
    );
}
