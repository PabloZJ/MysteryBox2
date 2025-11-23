import React from "react";
import Button from "../atoms/Button";
import Text from "../atoms/Text";
import Image from "../atoms/Image";
import "../../styles/templates/Section.css";

function Section({ content, onCreate }) {
  if (!content || !Array.isArray(content)) return null;

  const headerMap = {
    nombre: "nombre",
    descripcion: "descripcion",
    descripción: "descripcion",
    categoria: "categoria",
    categoría: "categoria",
    precio: "precio",
    imagen: "imagenUrl",
    acciones: "acciones",
  };

  return (
    <div className="section-container">
      {content.map((section, index) => (
        <div key={index} className="section-box">
          <div className="section-header">
            <Text variant="h2" className="section-title">
              {section.title}
            </Text>
            {onCreate && (
              <Button onClick={onCreate} className="btn-create">
                Crear Producto
              </Button>
            )}
          </div>

          <div className="table-container">
            <table className="section-table">
              <thead>
                <tr>
                  {section.headers
                    .filter((h) => h.toLowerCase() !== "id")
                    .map((header, i) => (
                      <th key={i}>{header}</th>
                    ))}
                </tr>
              </thead>
              <tbody>
                {section.data?.length > 0 ? (
                  section.data.map((row, rowIndex) => (
                    <tr key={rowIndex}>
                      {section.headers
                        .filter((h) => h.toLowerCase() !== "id")
                        .map((header, colIndex) => {
                          const key =
                            headerMap[header.toLowerCase()] ||
                            header.toLowerCase();

                          if (key === "imagenUrl") {
                            return (
                              <td key={colIndex}>
                                {row.imagenUrl ? (
                                  <Image
                                    src={row.imagenUrl}
                                    alt="Producto"
                                    className="product-image"
                                  />
                                ) : (
                                  <Text
                                    variant="span"
                                    className="text-gray-400 text-sm"
                                  >
                                    Sin imagen
                                  </Text>
                                )}
                              </td>
                            );
                          }

                          if (key === "acciones") {
                            return (
                              <td key={colIndex} className="actions-cell">
                                <Button
                                  onClick={row.onEdit}
                                  className="btn-edit"
                                >
                                  Editar
                                </Button>
                                <Button
                                  onClick={row.onDelete}
                                  className="btn-delete"
                                >
                                  Eliminar
                                </Button>
                              </td>
                            );
                          }

                          return <td key={colIndex}>{row[key] ?? ""}</td>;
                        })}
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td
                      colSpan={section.headers.length - 1}
                      className="no-data"
                    >
                      No hay registros
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      ))}
    </div>
  );
}

export default Section;
