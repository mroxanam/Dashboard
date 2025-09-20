import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";
import Table from "../components/Table";
import productos from "../data/productos.json";
import Card from "../components/Card"; // Para mostrar totales
import { Package as PackageIcon, BarChart2 as BarChartIcon, DollarSign as DollarIcon, Layers as LayersIcon } from "lucide-react";

export default function Productos() {
  // Totales dinámicos
  const totalProductos = productos.length;
  const totalStock = productos.reduce((sum, p) => sum + p.stock, 0);
  const totalVentas = productos.reduce((sum, p) => sum + p.ventas, 0);
  const totalCategorias = [...new Set(productos.map(p => p.categoria))].length;


  return (
    <div className="flex min-h-screen bg-gray-100 dark:bg-gray-900">
      <Sidebar />
      <div className="flex-1 p-6">
        <Navbar />
        {/* Cards con totales */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 mb-6">
          <Card titulo="Total Productos" valor={totalProductos} Icon={PackageIcon} />
          <Card titulo="Total Stock" valor={totalStock} Icon={BarChartIcon} />
          <Card titulo="Total Ventas" valor={`$${totalVentas}`} Icon={DollarIcon} />
          <Card titulo="Categorías" valor={totalCategorias} Icon={LayersIcon} />
        </div>

        <Table
          columns={["Nombre", "Categoria", "Precio", "Stock"]}
          data={productos.map((p) => ({
            nombre: p.nombre,
            categoria: p.categoria,
            precio: `$${p.precio}`,
            stock: p.stock,
            imagen: p.imagen, // imagen junto al nombre
          }))}
            tipo="productos"
            searchPlaceholder="Buscar productos..."
        />
      </div>
    </div>
  );
}
