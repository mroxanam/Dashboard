import { useState } from "react";
import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";
import Table from "../components/Table";

export default function Notificaciones() {
  const [data, setData] = useState([
    { id: 1, tipo: "Email", estado: "Activada" },
    { id: 2, tipo: "SMS", estado: "Desactivada" },
    { id: 3, tipo: "Push", estado: "Activada" },
  ]);

  const columnas = ["Tipo", "Estado"];

  const handleDelete = (id) => setData(data.filter((item) => item.id !== id));
  const handleUpdate = (updatedRow) =>
    setData(data.map((item) => (item.id === updatedRow.id ? updatedRow : item)));

  return (
    <div className="flex min-h-screen bg-gray-100 dark:bg-gray-900">
      <Sidebar />
      <div className="flex-1 p-6">
        <Navbar />
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">Notificaciones</h2>
        <Table data={data} columns={columnas} onDelete={handleDelete} onUpdate={handleUpdate} searchPlaceholder="Buscar notificaciones..." />
      </div>
    </div>
  );
}
