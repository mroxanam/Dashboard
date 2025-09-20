import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";
import Card from "../components/Card";
import AnimatedCard from "../components/AnimatedCard";
import ChartWrapper from "../components/ChartWrapper";
import ChartVentas from "../components/ChartVentas";
import ChartCategorias from "../components/ChartCategorias";
import ChartEstadoOrdenes from "../components/ChartEstadoOrdenes";
import ChartPerformance from "../components/ChartPerformance";

import { DollarSign, Users, ShoppingBag, Package } from "lucide-react";

import clientes from "../data/clientes.json";
import productos from "../data/productos.json";
import ventas from "../data/ventas.json";

export default function Home() {
  const totalVentas = ventas.reduce((a, v) => a + v.ventas, 0);
  const totalClientes = clientes.length;
  const totalProductos = productos.length;
  const totalStock = productos.reduce((a, p) => a + p.stock, 0);

  const cards = [
    { titulo: "Ventas Totales", valor: `$${totalVentas}`, Icon: DollarSign },
    { titulo: "Clientes Totales", valor: totalClientes, Icon: Users },
    { titulo: "Productos Totales", valor: totalProductos, Icon: ShoppingBag },
    { titulo: "Stock Total", valor: totalStock, Icon: Package },
  ];

  return (
    <div className="flex min-h-screen bg-gray-100 dark:bg-gray-900 text-gray-900 dark:text-white">
      <Sidebar />

      <div className="flex-1 p-6">
        <Navbar />

        {/* Cards principales con animación */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-6 mt-4">
          {cards.map((card, index) => (
            <AnimatedCard key={card.titulo} delay={index * 0.1}>
              <Card {...card} />
            </AnimatedCard>
          ))}
        </div>

        {/* Gráficos con animación */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <ChartWrapper delay={0}>
            <h2 className="text-lg font-semibold mb-4 text-gray-900 dark:text-white">
              Descripción General de Ventas
            </h2>
            <ChartVentas />
          </ChartWrapper>

          <ChartWrapper delay={0.1}>
            <h2 className="text-lg font-semibold mb-4 text-gray-900 dark:text-white">
              Distribución de Categorías
            </h2>
            <ChartCategorias />
          </ChartWrapper>

          <ChartWrapper delay={0.2}>
            <h2 className="text-lg font-semibold mb-4 text-gray-900 dark:text-white">
              Distribución del Estado del Pedido
            </h2>
            <ChartEstadoOrdenes />
          </ChartWrapper>

          <ChartWrapper delay={0.3}>
            <h2 className="text-lg font-semibold mb-4 text-gray-900 dark:text-white">
              Rendimiento de Productos
            </h2>
            <ChartPerformance />
          </ChartWrapper>
        </div>
      </div>
    </div>
  );
}
