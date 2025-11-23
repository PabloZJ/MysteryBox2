import React, { useState, useEffect } from "react";
import Section from "../../components/templates/Section";
import CreateModal from "../../components/organisms/CreateModal";
import ProductoService from "../../services/ProductoService";
import ImagenService from "../../services/ImagenService";
import CategoriaService from "../../services/CategoriaService";
import { uploadToImgBB } from "../../utils/uploadImage";
import { generarMensaje } from "../../utils/GenerarMensaje";
import "../../styles/pages/Gestor.css";

function Gestor() {
  const [productos, setProductos] = useState([]);
  const [categorias, setCategorias] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingProducto, setEditingProducto] = useState(null);

  const loadCategorias = async () => {
    try {
      const res = await CategoriaService.getAllCategorias();
      setCategorias(res.data.map((c) => ({ ...c, id: c.id.toString() })));
    } catch (error) {
      console.error(error);
      generarMensaje("Error al cargar categorías", "warning");
    }
  };

  const loadProductos = async () => {
    try {
      const res = await ProductoService.getAllProductos();
      const productosConImagen = await Promise.all(
        res.data.map(async (p) => {
          const imgs = await ImagenService.getImagenesByProducto(p.id);
          return {
            id: p.id,
            nombre: p.nombre,
            descripcion: p.descripcion,
            precio: p.precio,
            categoria: p.categoria?.nombre || "",
            categoriaId: p.categoria?.id?.toString() || "",
            imagenUrl: imgs.data[0]?.url || null,
          };
        })
      );
      setProductos(productosConImagen);
    } catch (error) {
      console.error(error);
      generarMensaje("Error al cargar productos", "warning");
    }
  };

  useEffect(() => {
    loadCategorias();
    loadProductos();
  }, []);

  const handleOpenEdit = (prod) => {
    setEditingProducto({
      id: prod.id,
      nombre: prod.nombre,
      descripcion: prod.descripcion,
      precio: prod.precio,
      categoria: prod.categoriaId || "",
      imagenPreview: prod.imagenUrl || null,
    });
    setIsModalOpen(true);
  };

  const handleCreate = async (formData) => {
    try {
      let productoFinal;

      if (editingProducto) {
        const res = await ProductoService.updateProducto(editingProducto.id, {
          nombre: formData.nombre,
          descripcion: formData.descripcion,
          precio: parseFloat(formData.precio),
          categoria: { id: parseInt(formData.categoria) },
        });
        productoFinal = res.data;

        const imgsActuales = await ImagenService.getImagenesByProducto(
          productoFinal.id
        );
        const imgActual = imgsActuales.data[0];

        if (formData.imagen?.length > 0) {
          if (imgActual) await ImagenService.deleteImagen(imgActual.id);
          const upload = await uploadToImgBB(formData.imagen[0]);
          await ImagenService.createImagen({
            url: upload.url,
            producto: { id: productoFinal.id },
          });
        }
      } else {
        const res = await ProductoService.createProducto({
          nombre: formData.nombre,
          descripcion: formData.descripcion,
          precio: parseFloat(formData.precio),
          categoria: { id: parseInt(formData.categoria) },
        });
        productoFinal = res.data;

        if (formData.imagen?.length > 0) {
          const upload = await uploadToImgBB(formData.imagen[0]);
          await ImagenService.createImagen({
            url: upload.url,
            producto: { id: productoFinal.id },
          });
        }
      }

      generarMensaje(
        editingProducto ? "Producto actualizado" : "Producto creado",
        "success"
      );
      setEditingProducto(null);
      setIsModalOpen(false);
      await loadProductos();
    } catch (error) {
      console.error(error);
      generarMensaje("Error al guardar producto", "warning");
    }
  };

  const handleDelete = async (id) => {
    if (!confirm("¿Eliminar producto?")) return;
    try {
      await ProductoService.deleteProducto(id);
      generarMensaje("Producto eliminado", "success");
      await loadProductos();
    } catch (error) {
      console.error(error);
      generarMensaje("Error al eliminar", "warning");
    }
  };

  const pageData = [
    {
      title: "Gestor de Productos",
      headers: [
        "ID",
        "Nombre",
        "Descripción",
        "Precio",
        "Categoría",
        "Imagen",
        "Acciones",
      ],
      data: productos.map((p) => ({
        ...p,
        onEdit: () => handleOpenEdit(p),
        onDelete: () => handleDelete(p.id),
      })),
    },
  ];

  const modalInitialData = editingProducto
    ? {
        nombre: editingProducto.nombre || "",
        descripcion: editingProducto.descripcion || "",
        precio: editingProducto.precio || "",
        categoria: editingProducto.categoria || "",
        imagenPreview: editingProducto.imagenPreview || null,
      }
    : {};

  return (
    <div className="gestor-page">
      <Section content={pageData} onCreate={() => setIsModalOpen(true)} />

      <CreateModal
        isOpen={isModalOpen}
        onClose={() => {
          setIsModalOpen(false);
          setEditingProducto(null);
        }}
        onSubmit={handleCreate}
        inputsConfig={[
          {
            name: "nombre",
            type: "text",
            placeholder: "Nombre",
            required: true,
          },
          {
            name: "descripcion",
            type: "textarea",
            placeholder: "Descripción",
            required: true,
          },
          {
            name: "precio",
            type: "number",
            placeholder: "Precio",
            required: true,
          },
          {
            name: "categoria",
            type: "select",
            placeholder: "Selecciona categoría",
            required: true,
            options: categorias,
          },
          {
            name: "imagen",
            type: "file",
            placeholder: "Imagen",
            required: true,
          },
        ]}
        title={editingProducto ? "Editar Producto" : "Crear Producto"}
        submitText={editingProducto ? "Actualizar" : "Crear"}
        loading={false}
        initialData={modalInitialData}
      />
    </div>
  );
}

export default Gestor;
