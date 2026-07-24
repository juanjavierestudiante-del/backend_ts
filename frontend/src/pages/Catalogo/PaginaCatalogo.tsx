import { useState } from "react";
import { useParams } from "react-router-dom";
import { useProductos } from "../../hooks/useCatalogo";
//antigua vercion 
// import ProductoCard from "../../components/Producto/ProductoCard";
import ProductoCard from "../../components/tienda/ProductCardVidrio"; 
import MenuCategorias from "../../components/Categoria/MenuCategorias";
import BuscadorProductos from "../../components/Producto/BuscadorProductos";

export default function Catalogo() {
  const { slug } = useParams<{ slug: string }>();
  const [busqueda, setBusqueda] = useState("");

  const {
    data: productos,
    isLoading,
    isError,
  } = useProductos({
    categoria: slug,
    q: busqueda || undefined,
  });

  return (
    <main className="min-h-screen px-4 py-10">
      <div className="mx-auto max-w-7xl">
        <header className="mb-10 space-y-3">
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-purple-600">
            Catálogo
          </p>
          <h1 className="text-4xl font-black text-gray-900">
            Explora todos nuestros productos
          </h1>
          <p className="max-w-2xl text-gray-600">
            Descubre las últimas variantes, precios y presentaciones
            disponibles.
          </p>

          <div className="max-w-md">
            <BuscadorProductos onBuscar={setBusqueda} />
          </div>
        </header>

        <div className="flex flex-col gap-8 lg:flex-row">
          {/* El menú SIEMPRE se queda montado, sin importar el estado de carga */}
          <aside className="w-full lg:w-64 lg:shrink-0">
            <div className="lg:sticky lg:top-6">
              <MenuCategorias />
            </div>
          </aside>

          {/* Solo esta sección cambia según el estado de carga/error */}
          <section className="flex-1">
            {isLoading && (
              <div className="p-10 text-center text-gray-600 bg-white border border-gray-200 shadow-sm rounded-3xl">
                Cargando productos...
              </div>
            )}

            {isError && (
              <div className="p-10 text-center text-red-700 border border-red-200 shadow-sm rounded-3xl bg-red-50">
                Error al cargar el catálogo.
              </div>
            )}

            {!isLoading && !isError && productos && productos.length === 0 && (
              <div className="p-10 text-center bg-white border border-gray-200 shadow-sm rounded-3xl">
                <p className="text-lg font-semibold text-gray-800">
                  No se encontraron productos
                </p>
                <p className="mt-1 text-sm text-gray-500">
                  Intenta con otra categoría o cambia los términos de búsqueda.
                </p>
              </div>
            )}

            {!isLoading && !isError && productos && productos.length > 0 && (
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-3">
                {productos.map((producto) => (
                  <ProductoCard key={producto.idProducto} producto={producto} />
                ))}
              </div>
            )}
          </section>
        </div>
      </div>
    </main>
  );
}
