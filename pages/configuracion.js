import { useState } from "react";
import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";
import Table from "../components/Table";

export default function Configuracion() {
  const [data, setData] = useState([
    { id: 1, parametro: "Tema", valor: "Claro" },
    { id: 2, parametro: "Idioma", valor: "Español" },
    { id: 3, parametro: "Notificaciones", valor: "Activadas" },
  ]);

  const columnas = ["Parametro", "Valor"];

  const handleDelete = (id) => setData(data.filter((item) => item.id !== id));
  const handleUpdate = (updatedRow) =>
    setData(data.map((item) => (item.id === updatedRow.id ? updatedRow : item)));

  return (
    <div className="flex min-h-screen bg-gray-100 dark:bg-gray-900">
      <Sidebar />
      <div className="flex-1 p-6">
        <Navbar />
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">Configuración</h2>
        <Table data={data} columns={columnas} onDelete={handleDelete} onUpdate={handleUpdate} searchPlaceholder="Buscar configuración..." />
      </div>
    </div>
  );
}
