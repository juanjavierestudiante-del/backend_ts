import { Link } from 'react-router-dom';
import type { Producto } from '../../types/catalogo.types';

interface Props {
  producto: Producto;
  featured?: boolean;
}

export default function ProductoCard({ producto, featured = false }: Props) {
  const imagen = producto.imagenes.find((i) => i.principal);
  const variantesActivas = producto.variantes.filter((v) => v.estado === 'Activo');
  const precioMinimo = variantesActivas.length > 0
    ? Math.min(...variantesActivas.map((v) => Number(v.precioOferta ?? v.precioVenta)))
    : null;

  return (
    <Link
      to={`/productos/${producto.slug}`}
      className={`block overflow-hidden bg-white border border-gray-200 shadow-sm group rounded-card transition-all duration-200 hover:-translate-y-1 hover:shadow-lg ${featured ? 'relative' : ''}`}
    >
      {featured && (
        <div className="absolute top-0 left-0 z-10 w-20 h-full bg-gradient-to-b from-primary to-secondary clip-bolt-subtle opacity-90" />
      )}

      {imagen && (
        <div className="overflow-hidden">
          <img
            src={imagen.url}
            alt={producto.nombre}
            className="object-cover w-full h-64 transition duration-200 group-hover:scale-105"
          />
        </div>
      )}

      <div className="p-5">
        <h3 className="text-lg font-bold text-gray-900 font-display">{producto.nombre}</h3>
        <p className="mt-3 text-sm leading-6 text-gray-600">{producto.descripcionCorta}</p>
        {precioMinimo && (
          <p className="mt-5 text-base font-semibold text-primary">
            Desde Bs. {precioMinimo.toFixed(2)}
          </p>
        )}
      </div>
    </Link>
  );
}
