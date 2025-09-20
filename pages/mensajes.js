import { useState } from "react";
import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";
import Table from "../components/Table";

export default function Mensajes() {
  const [data, setData] = useState([
    { id: 1, usuario: "Juan", mensaje: "Consulta sobre producto A" },
    { id: 2, usuario: "Maria", mensaje: "Problema con la entrega" },
    { id: 3, usuario: "Carlos", mensaje: "Reclamo sobre factura" },
  ]);

  const columnas = ["Usuario", "Mensaje"];

  const handleDelete = (id) => setData(data.filter((item) => item.id !== id));
  const handleUpdate = (updatedRow) =>
    setData(data.map((item) => (item.id === updatedRow.id ? updatedRow : item)));

  return (
    <div className="flex min-h-screen bg-gray-100 dark:bg-gray-900">
      <Sidebar />
      <div className="flex-1 p-6">
        <Navbar />
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">Mensajes</h2>
        <Table data={data} columns={columnas} onDelete={handleDelete} onUpdate={handleUpdate} searchPlaceholder="Buscar mensajes..." />
      </div>
    </div>
  );
}
