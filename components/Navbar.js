import { useState } from "react";
import { motion } from "framer-motion";
import ThemeToggle from "./ThemeToggle";
import Image from "next/image";
import { Bell } from "lucide-react";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [hasNewNotifications, setHasNewNotifications] = useState(true);

  const notifications = [
    { id: 1, text: "Nuevo usuario registrado" },
    { id: 2, text: "Producto agregado" },
    { id: 3, text: "Orden completada" },
  ];

  const handleBellClick = () => {
    setOpen(!open);
    setHasNewNotifications(false);
  };

  return (
    <nav className="flex justify-between items-center p-4 bg-gray-100 dark:bg-gray-800 shadow relative">
      {/* Título */}
      <motion.h1
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="text-lg font-bold text-gray-900 dark:text-gray-100"
      >
        Panel
      </motion.h1>

      {/* Sección derecha */}
      <motion.div
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.4, delay: 0.2 }}
        className="flex items-center gap-4 relative"
      >
        {/* Bandera UK */}
        <Image
          src="/images/uk.png"
          alt="Idioma"
          width={28}
          height={20}
          className="rounded"
        />

        {/* Icono de campana */}
        <div className="relative">
          <button
            onClick={handleBellClick}
            className="relative text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white"
          >
            <Bell className="w-6 h-6" />
            {hasNewNotifications && (
              <span className="absolute top-0 right-0 w-2 h-2 bg-red-500 rounded-full"></span>
            )}
          </button>

          {open && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
              className="absolute right-0 mt-2 w-64 bg-white dark:bg-gray-700 shadow-lg rounded-lg p-4 z-50"
            >
              <h3 className="font-semibold text-gray-800 dark:text-gray-200 mb-2">
                Notificaciones
              </h3>
              {notifications.length === 0 ? (
                <p className="text-sm text-gray-500 dark:text-gray-300">
                  No tienes notificaciones
                </p>
              ) : (
                <ul>
                  {notifications.map((n) => (
                    <li
                      key={n.id}
                      className="text-sm text-gray-700 dark:text-gray-200 py-1 border-b last:border-b-0"
                    >
                      {n.text}
                    </li>
                  ))}
                </ul>
              )}
            </motion.div>
          )}
        </div>

        {/* Admin */}
        <div className="flex items-center gap-2">
          <Image
            src="/images/admin.jpg"
            alt="Admin"
            width={36}
            height={36}
            className="rounded-full object-cover"
          />
          <span className="text-gray-700 dark:text-gray-200 font-medium">
            Francisco Rodriguez
          </span>
        </div>

        {/* Botón de tema */}
        <ThemeToggle />
      </motion.div>
    </nav>
  );
}
