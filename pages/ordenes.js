import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";
import Table from "../components/Table";
import Card from "../components/Card";
import { Package, ShoppingBag } from "lucide-react";
import ordenes from "../data/ordenes.json";

export default function Ordenes() {
  // Totales dinámicos
  const totalOrdenes = ordenes.length;
  const completas = ordenes.filter(o => o.estado === "Entregado").length;
  const pendientes = ordenes.filter(o => o.estado === "Pendiente").length;
  const canceladas = ordenes.filter(o => o.estado === "Cancelado").length;

  return (
    <div className="flex min-h-screen bg-gray-100 dark:bg-gray-900">
      <Sidebar />
      <div className="flex-1 p-6">
        <Navbar />

        

        {/* Cards Totales Órdenes */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 mb-6">
          <Card titulo="Total órdenes" valor={totalOrdenes} Icon={Package} />
          <Card titulo="Órdenes completas" valor={completas} Icon={ShoppingBag} />
          <Card titulo="Órdenes pendientes" valor={pendientes} Icon={ShoppingBag} />
          <Card titulo="Órdenes canceladas" valor={canceladas} Icon={ShoppingBag} />
        </div>

        {/* Tabla de órdenes */}
        <Table
          columns={["ID", "Cliente", "Correo", "Total", "Estado", "Fecha", "Pais"]}
          data={ordenes}
          tipo="ordenes"
          searchPlaceholder="Buscar órdenes..."
          onDelete={(row) => console.log("Eliminar orden", row)}
          onSave={(row) => console.log("Guardar orden editada", row)}
        />
      </div>
    </div>
  );
}


