import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';
import estadoOrdenes from '../data/estadoOrdenes.json';

export default function ChartEstadoOrdenes() {
  const data = estadoOrdenes.map(e => ({ estado: e.nombre, cantidad: e.valor }));

  return (
    <ResponsiveContainer width="100%" height={300}>
      <BarChart data={data}>
        <XAxis dataKey="estado" />
        <YAxis />
        <Tooltip />
        <Bar dataKey="cantidad" fill="#4F46E5" />
      </BarChart>
    </ResponsiveContainer>
  );
}
