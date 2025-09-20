import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import rendimientoProducto from '../data/rendimientoProducto.json';

const colores = ['#4F46E5', '#10B981', '#F59E0B']; // retencion, ingresos, beneficio

export default function ChartPerformance() {
  const data = rendimientoProducto.map(p => ({
    nombre: p.nombre,
    retencion: p.retencion,
    ingresos: p.ingresos,
    beneficio: p.beneficio,
  }));

  return (
    <ResponsiveContainer width="100%" height={300}>
      <BarChart data={data} margin={{ top: 20, right: 30, left: 0, bottom: 5 }}>
        <XAxis dataKey="nombre" />
        <YAxis />
        <Tooltip formatter={(value) => `$${value}`} />
        <Legend />
        <Bar dataKey="retencion" fill={colores[0]} name="Retención" />
        <Bar dataKey="ingresos" fill={colores[1]} name="Ingresos" />
        <Bar dataKey="beneficio" fill={colores[2]} name="Beneficio" />
      </BarChart>
    </ResponsiveContainer>
  );
}
