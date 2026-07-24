import { Link } from 'react-router-dom';
import type { Producto } from '../../types/catalogo.types';

interface Props {
  producto: Producto;
}

export default function ProductoCard({ producto }: Props) {
  const imagen = producto.imagenes.find((i) => i.principal);
  const variantesActivas = producto.variantes.filter((v) => v.estado === 'Activo');
  const precioMinimo = variantesActivas.length > 0
    ? Math.min(...variantesActivas.map((v) => Number(v.precioOferta ?? v.precioVenta)))
    : null;

  return (
    
    <Link
      to={`/productos/${producto.slug}`}
      className="block overflow-hidden transition duration-300 bg-white border border-gray-200 shadow-sm group rounded-3xl hover:-translate-y-1 hover:shadow-lg"
    >
      {imagen && (
        <img
          src={imagen.url}
          alt={producto.nombre}
          className="object-cover w-full h-64 transition duration-300 group-hover:scale-105"
        />
      )}
  
      <div className="p-5">
        <h3 className="text-lg font-bold text-gray-900">{producto.nombre}</h3>
        <p className="mt-3 text-sm leading-6 text-gray-600">{producto.descripcionCorta}</p>
        {precioMinimo && (
          <p className="mt-5 text-base font-semibold text-purple-600">
            Desde Bs. {precioMinimo.toFixed(2)}
          </p>
        )}
      </div>
    </Link>
  );
}
