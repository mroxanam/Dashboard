import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';
import ventas from '../data/ventas.json';

export default function ChartVentas() {
  const data = ventas.map(v => ({ mes: v.mes, ventas: v.ventas }));

  return (
    <ResponsiveContainer width="100%" height={300}>
      <LineChart data={data}>
        <XAxis dataKey="mes" />
        <YAxis />
        <Tooltip formatter={(value) => `$${value}`} />
        <Line type="monotone" dataKey="ventas" stroke="#4F46E5" strokeWidth={2} />
      </LineChart>
    </ResponsiveContainer>
  );
}
