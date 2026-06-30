import { useParams } from 'react-router-dom';
import { useProductos } from '../../hooks/useCatalogo';
import ProductoCard from '../../components/Producto/ProductoCard';

export default function PaginaCategoria() {
  const { slug } = useParams<{ slug: string }>();
  const { data: productos, isLoading, isError } = useProductos({ categoria: slug });

  if (isLoading) {
    return (
      <div className="min-h-screen bg-slate-50 px-4 py-16">
        <div className="mx-auto max-w-3xl rounded-3xl border border-gray-200 bg-white p-10 text-center text-gray-600 shadow-sm">
          Cargando categoría...
        </div>
      </div>
    );
  }

  if (isError) {
    return (
      <div className="min-h-screen bg-slate-50 px-4 py-16">
        <div className="mx-auto max-w-3xl rounded-3xl border border-red-200 bg-red-50 p-10 text-center text-red-700 shadow-sm">
          Error al cargar esta categoría.
        </div>
      </div>
    );
  }

  return (
    <main className="min-h-screen bg-slate-50 px-4 py-10">
      <div className="mx-auto max-w-7xl">
        <header className="mb-8 space-y-3">
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-purple-600">Categoría</p>
          <h1 className="text-4xl font-black text-gray-900">Resultados para “{slug ?? 'categoría'}”</h1>
        </header>

        {productos?.length === 0 ? (
          <div className="rounded-3xl border border-dashed border-gray-300 bg-white p-10 text-center text-gray-600 shadow-sm">
            No hay productos en esta categoría.
          </div>
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {productos?.map((p) => (
              <ProductoCard key={p.idProducto} producto={p} />
            ))}
          </div>
        )}
      </div>
    </main>
  );
}
