import { Link } from 'react-router-dom';
import { useCategorias } from '../../hooks/useCatalogo';

export default function MenuCategorias() {
  const { data: categorias, isLoading } = useCategorias();

  if (isLoading) return <p className="p-4 text-sm text-gray-500">Cargando menú...</p>;

  return (
    <nav className="space-y-4 rounded-3xl border border-gray-200 bg-white p-4 shadow-sm">
      {categorias?.map((categoria) => (
        <div key={categoria.idCategoria} className="space-y-2">
          <Link
            to={`/categoria/${categoria.slug}`}
            className="block rounded-2xl px-3 py-2 text-sm font-semibold text-gray-800 transition hover:bg-purple-50 hover:text-purple-700"
          >
            {categoria.nombre}
          </Link>

          {categoria.subcategorias.length > 0 && (
            <div className="space-y-2 pl-4">
              {categoria.subcategorias.map((sub) => (
                <Link
                  key={sub.idCategoria}
                  to={`/categoria/${sub.slug}`}
                  className="block rounded-2xl px-3 py-2 text-sm text-gray-600 transition hover:bg-gray-50 hover:text-gray-900"
                >
                  — {sub.nombre}
                </Link>
              ))}
            </div>
          )}
        </div>
      ))}
    </nav>
  );
}
