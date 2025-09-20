// components/Card.js
import { motion } from "framer-motion";

export default function Card({ titulo, valor, Icon }) {
  return (
    <motion.div
      whileHover={{ scale: 1.05 }}
      transition={{ duration: 0.2 }}
      className="bg-white dark:bg-gray-800 p-4 rounded-lg shadow flex items-center gap-4 h-full cursor-pointer"
    >
      {Icon && (
        <div className="p-3 rounded-full bg-blue-100 dark:bg-blue-900 text-blue-600 dark:text-blue-300 flex-shrink-0 flex items-center justify-center">
          <Icon className="w-8 h-8" />
        </div>
      )}
      <div className="flex-1">
        <h3 className="text-gray-700 dark:text-gray-300 font-semibold text-sm">
          {titulo}
        </h3>
        <p className="text-xl font-bold text-gray-900 dark:text-white">
          {valor}
        </p>
      </div>
    </motion.div>
  );
}

