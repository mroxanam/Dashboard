import { useState } from "react";
import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";
import Table from "../components/Table";

export default function Ayuda() {
  const [data, setData] = useState([
    { id: 1, tema: "Cómo registrarse", detalle: "Guía paso a paso para registrarse en la app" },
    { id: 2, tema: "Recuperar contraseña", detalle: "Instrucciones para recuperar contraseña" },
    { id: 3, tema: "Contactar soporte", detalle: "Formas de contactarnos ante problemas" },
  ]);

  const columnas = ["Tema", "Detalle"];

  const handleDelete = (id) => setData(data.filter((item) => item.id !== id));
  const handleUpdate = (updatedRow) =>
    setData(data.map((item) => (item.id === updatedRow.id ? updatedRow : item)));

  return (
    <div className="flex min-h-screen bg-gray-100 dark:bg-gray-900">
      <Sidebar />
      <div className="flex-1 p-6">
        <Navbar />
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">Ayuda</h2>
        <Table data={data} columns={columnas} onDelete={handleDelete} onUpdate={handleUpdate} searchPlaceholder="Buscar ayuda..." />
      </div>
    </div>
  );
}
