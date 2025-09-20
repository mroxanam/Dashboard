import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";
import Card from "../components/Card";
import Table from "../components/Table";
import { Users as UsersIcon, UserPlus as UserPlusIcon, UserCheck as UserCheckIcon, RefreshCw as RefreshCwIcon } from 'lucide-react';
import clientes from "../data/clientes.json"; // tu JSON con {nombre, email, telefono, pais, imagen}

export default function Clientes() {
    // Total de clientes
    const totalClientes = clientes.length;
  
    // Ejemplo de lógica para "Nuevos clientes" (últimos 2 agregados)
    const nuevosClientes = clientes.slice(-2).length;
  
    // Ejemplo de lógica para "Usuarios activos" (simulado)
    const activos = clientes.filter(cliente => cliente.id % 2 === 0).length; // solo como ejemplo
  
    // Ejemplo de lógica para "Clientes que regresan" (simulado)
    const recurrentes = clientes.filter(cliente => cliente.id % 3 === 0).length; // solo como ejemplo
  
  return (
    <div className="flex min-h-screen bg-gray-100 dark:bg-gray-900">
      <Sidebar />
      <div className="flex-1 p-6">
        <Navbar />

        {/* Cards  */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
          <Card titulo="Total clientes" valor={clientes.length} Icon={UsersIcon} />
          <Card titulo="Nuevos clientes" valor={nuevosClientes} Icon={UserPlusIcon} />
          <Card titulo="Usuarios activos" valor={activos} Icon={UserCheckIcon} />
          <Card titulo="Clientes que regresan" valor={recurrentes} Icon={RefreshCwIcon} />
        </div>

        {/* Tabla */}
        <Table
          columns={["Nombre", "Correo", "Telefono", "Pais"]}
          data={clientes}
          tipo="clientes"
          searchPlaceholder="Buscar clientes..."
        />
      </div>
    </div>
  );
}

