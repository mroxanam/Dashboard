// components/ChartWrapper.js
import { motion } from "framer-motion";

export default function ChartWrapper({ children, delay = 0 }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ scale: 1.02 }}
      transition={{ duration: 0.4, delay }}
      className="bg-white dark:bg-gray-800 p-4 rounded-lg shadow"
    >
      {children}
    </motion.div>
  );
}
