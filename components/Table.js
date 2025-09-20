// components/Table.js
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { Pencil, Trash2, Save } from "lucide-react";

export default function Table({
  columns,
  data,
  tipo, // "clientes", "productos", "ordenes"
  searchPlaceholder,
  onEdit,
  onDelete,
  onSave,
}) {
  const [rows, setRows] = useState(data);
  const [search, setSearch] = useState("");
  const [editingRow, setEditingRow] = useState(null);
  const [editedValues, setEditedValues] = useState({});
  const [confirmDelete, setConfirmDelete] = useState(false); // 👈 estado modal
  const [rowToDelete, setRowToDelete] = useState(null); // 👈 registro seleccionado

  // Filtrado
  const filteredRows = rows.filter((row) =>
    columns.some((col) => {
      const key = col.toLowerCase();
      return String(row[key] || "")
        .toLowerCase()
        .includes(search.toLowerCase());
    })
  );

  const getStatusClass = (estado) => {
    switch ((estado || "").toLowerCase()) {
      case "entregado":
        return "bg-green-200 text-green-800";
      case "pendiente":
        return "bg-orange-200 text-orange-800";
      case "cancelado":
        return "bg-red-200 text-red-800";
      default:
        return "bg-gray-200 text-gray-800";
    }
  };

  const handleEdit = (row) => {
    setEditingRow(row);
    setEditedValues(row);
  };

  const handleSave = () => {
    if (onSave) onSave(editedValues);
    setEditingRow(null);
  };

  const handleDeleteClick = (row) => {
    setRowToDelete(row);
    setConfirmDelete(true);
  };

  const confirmDeleteRow = () => {
    if (onDelete && rowToDelete) onDelete(rowToDelete);
    setConfirmDelete(false);
    setRowToDelete(null);
  };

  return (
    <div className="overflow-x-auto bg-white dark:bg-gray-800 shadow rounded-lg">
      {/* Header con título + buscador */}
      <div className="flex justify-between items-center p-4 border-b dark:border-gray-700">
        <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-100">
          {tipo === "clientes"
            ? "Clientes"
            : tipo === "productos"
              ? "Productos"
              : tipo === "ordenes"
                ? "Órdenes"
                : tipo === "notificaciones"
                  ? "Notificaciones"
                  : tipo === "configuracion"
                    ? "Configuración"
                    : tipo === "mensajes"
                      ? "Mensajes"
                      : tipo === "ayuda"
                        ? "Ayuda"
                        : "Panel"
          }
        </h3>

        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder={searchPlaceholder}
          className="px-3 py-1 text-sm rounded border border-gray-300 dark:border-gray-600 focus:outline-none focus:ring focus:ring-blue-500 dark:bg-gray-700 dark:text-white w-48"
        />
      </div>

      <table className="min-w-full text-sm text-left">
        <thead className="bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300">
          <tr>
            {columns.map((col, i) => (
              <th
                key={i}
                className="px-4 py-3 font-semibold border-b border-gray-200 dark:border-gray-600"
              >
                {col}
              </th>
            ))}
            <th className="px-4 py-3 border-b border-gray-200 dark:border-gray-600">
              Acciones
            </th>
          </tr>
        </thead>
        <tbody>
          {filteredRows.map((row, i) => (
            <motion.tr
              key={i}
              whileHover={{ scale: 1.01, backgroundColor: "rgba(0,0,0,0.03)" }}
              transition={{ duration: 0.2 }}
              className={`border-b border-gray-200 dark:border-gray-700 ${editingRow === row ? "bg-white/30 dark:bg-gray-700/30" : ""
                }`}
            >
              {columns.map((col, j) => {
                const key = col.toLowerCase();
                const value =
                  editingRow === row ? editedValues[key] : row[key] || "";

                // Nombre + imagen
                if (key === "nombre" && (row.imagen || row.image)) {
                  return (
                    <td
                      key={j}
                      className="px-4 py-3 text-gray-700 dark:text-gray-200"
                    >
                      <div className="flex items-center gap-3">
                        <Image
                          src={`/images/${row.imagen || row.image}`}
                          alt={row.nombre}
                          width={40}
                          height={40}
                          className="rounded-full object-cover"
                        />
                        {editingRow === row ? (
                          <input
                            className="border px-2 rounded bg-transparent"
                            value={value}
                            onChange={(e) =>
                              setEditedValues({
                                ...editedValues,
                                [key]: e.target.value,
                              })
                            }
                          />
                        ) : (
                          <span>{value}</span>
                        )}
                      </div>
                    </td>
                  );
                }

                // Estado badge
                if (key === "estado" && tipo === "ordenes") {
                  return (
                    <td key={j} className="px-4 py-3">
                      <span
                        className={`px-2 py-1 rounded-full text-xs font-semibold ${getStatusClass(
                          value
                        )}`}
                      >
                        {value}
                      </span>
                    </td>
                  );
                }

                return (
                  <td
                    key={j}
                    className="px-4 py-3 text-gray-700 dark:text-gray-200"
                  >
                    {editingRow === row ? (
                      <input
                        className="border px-2 rounded bg-transparent"
                        value={value}
                        onChange={(e) =>
                          setEditedValues({
                            ...editedValues,
                            [key]: e.target.value,
                          })
                        }
                      />
                    ) : (
                      value
                    )}
                  </td>
                );
              })}
              <td className="px-4 py-3 flex gap-2">
                {editingRow === row ? (
                  <button
                    onClick={handleSave}
                    className="p-1 rounded hover:bg-green-100 dark:hover:bg-green-900"
                  >
                    <Save className="w-4 h-4 text-green-500" />
                  </button>
                ) : (
                  <>
                    <button
                      onClick={() => handleEdit(row)}
                      className="p-1 rounded hover:bg-blue-100 dark:hover:bg-blue-900"
                    >
                      <Pencil className="w-4 h-4 text-blue-500" />
                    </button>
                    <button
                      onClick={() => handleDeleteClick(row)}
                      className="p-1 rounded hover:bg-red-100 dark:hover:bg-red-900"
                    >
                      <Trash2 className="w-4 h-4 text-red-500" />
                    </button>
                  </>
                )}
              </td>
            </motion.tr>
          ))}
        </tbody>
      </table>

      {/* Modal de confirmación con animación */}
      <AnimatePresence>
        {confirmDelete && (
          <motion.div
            className="fixed inset-0 flex items-center justify-center bg-black/50 z-50"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.div
              className="bg-white dark:bg-gray-800 p-6 rounded shadow-lg w-80"
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
            >
              <h3 className="text-lg font-semibold mb-4 text-gray-800 dark:text-gray-200">
                ¿Desea eliminar este registro?
              </h3>
              <div className="flex justify-end gap-3">
                <button
                  onClick={() => setConfirmDelete(false)}
                  className="px-3 py-1 rounded bg-gray-200 dark:bg-gray-700 text-gray-800 dark:text-gray-200"
                >
                  Cancelar
                </button>
                <button
                  onClick={confirmDeleteRow}
                  className="px-3 py-1 rounded bg-red-600 text-white"
                >
                  Eliminar
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
