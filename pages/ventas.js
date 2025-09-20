// pages/VentasPage.js
import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";
import ChartWrapper from "../components/ChartWrapper";
import ChartVentas from "../components/ChartVentas";
import ChartCategorias from "../components/ChartCategorias";

export default function VentasPage() {
  return (
    <div className="flex min-h-screen bg-gray-100 dark:bg-gray-900">
      {/* Sidebar fijo */}
      <Sidebar />

      {/* Contenido principal */}
      <div className="flex-1 flex flex-col">
        {/* Navbar fijo */}
        <Navbar />

        {/* Área de scroll */}
        <main className="p-6 overflow-auto flex-1">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Gráfico de Ventas */}
            <ChartWrapper delay={0}>
              <h2 className="text-lg font-semibold mb-4 text-gray-900 dark:text-white">
                Descripción General de Ventas
              </h2>
              <ChartVentas />
            </ChartWrapper>

            {/* Gráfico de Categorías */}
            <ChartWrapper delay={0.1}>
              <h2 className="text-lg font-semibold mb-4 text-gray-900 dark:text-white">
                Distribución de Categorías
              </h2>
              <ChartCategorias />
            </ChartWrapper>
          </div>
        </main>
      </div>
    </div>
  );
}
