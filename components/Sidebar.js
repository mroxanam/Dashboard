import { motion } from "framer-motion";
import Link from "next/link";
import { useState } from "react";
import { 
  DollarSign, Users, Home, ShoppingBag, Package, Settings, MessageCircle, Bell, HelpCircle, Menu 
} from "lucide-react";

export default function Sidebar() {
  const [isOpen, setIsOpen] = useState(false); // inicia cerrado, solo icono menu

  const cards = [
    { titulo: "Inicio", icon: Home, ruta: "/" },
    { titulo: "Productos", icon: ShoppingBag, ruta: "/productos" },
    { titulo: "Clientes", icon: Users, ruta: "/clientes" },
    { titulo: "Ventas", icon: DollarSign, ruta: "/ventas" },
    { titulo: "Órdenes", icon: Package, ruta: "/ordenes" },
    { titulo: "Configuración", icon: Settings, ruta: "/configuracion" },
    { titulo: "Mensajes", icon: MessageCircle, ruta: "/mensajes" },
    { titulo: "Notificaciones", icon: Bell, ruta: "/notificaciones" },
    { titulo: "Ayuda", icon: HelpCircle, ruta: "/ayuda" },
  ];

  return (
    <aside
      className={`bg-gray-200 dark:bg-gray-900 min-h-screen p-2 flex flex-col
                  ${isOpen ? "w-48" : "w-16"} transition-all duration-300`}
    >
      {/* Icono de menu arriba */}
      <div
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center justify-start cursor-pointer mb-4 p-2 hover:bg-gray-300 dark:hover:bg-gray-800 rounded"
      >
        <Menu className="w-6 h-6 text-gray-700 dark:text-gray-200" />
        {isOpen && <span className="ml-2 font-bold text-gray-900 dark:text-white"></span>}
      </div>

      {/* Menú principal */}
      {cards.map((card, index) => (
        <motion.div
          key={card.titulo}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          whileHover={{ scale: 1.05 }}
          transition={{ duration: 0.2, delay: index * 0.05 }}
          className="my-1 w-full"
        >
          <Link
            href={card.ruta}
            className="flex items-center gap-3 p-3 rounded hover:bg-gray-300 dark:hover:bg-gray-800 transition"
          >
            <card.icon className="w-6 h-6 text-gray-700 dark:text-gray-200" />
            {isOpen && (
              <span className="text-gray-900 dark:text-white font-medium">
                {card.titulo}
              </span>
            )}
          </Link>
        </motion.div>
      ))}
    </aside>
  );
}
