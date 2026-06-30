import { useState } from 'react';
import { useParams } from 'react-router-dom';
import { useProducto } from '../../hooks/useCatalogo';
import SelectorVariante from '../../components/Variante/SelectorVariante';
import type { Variante } from '../../types/catalogo.types';

export default function PaginaProducto() {
  const { slug } = useParams<{ slug: string }>();
  const { data: producto, isLoading, isError } = useProducto(slug!);
  const [varianteSeleccionada, setVarianteSeleccionada] = useState<Variante | null>(null);

  if (isLoading) {
    return (
      <div className="min-h-screen bg-slate-50 px-4 py-16">
        <div className="mx-auto max-w-3xl rounded-3xl border border-gray-200 bg-white p-10 text-center text-gray-600 shadow-sm">
          Cargando producto...
        </div>
      </div>
    );
  }

  if (isError || !producto) {
    return (
      <div className="min-h-screen bg-slate-50 px-4 py-16">
        <div className="mx-auto max-w-3xl rounded-3xl border border-red-200 bg-red-50 p-10 text-center text-red-700 shadow-sm">
          Producto no encontrado.
        </div>
      </div>
    );
  }

  const varianteActual = varianteSeleccionada
    ?? producto.variantes.find((v) => v.estado === 'Activo')
    ?? null;

  const imagen =
    varianteActual?.imagenes.find((i) => i.principal)?.url
    ?? producto.imagenes.find((i) => i.principal)?.url;

  const stock = varianteActual?.inventario?.stockActual ?? 0;

  return (
    <main className="min-h-screen bg-slate-50 px-4 py-10">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-10 lg:grid-cols-[1.4fr_0.9fr]">
          <div className="rounded-3xl bg-white p-6 shadow-sm">
            <div className="space-y-6">
              <div className="space-y-4">
                <p className="text-sm font-semibold uppercase tracking-[0.3em] text-purple-600">Producto</p>
                <h1 className="text-4xl font-black text-gray-900">{producto.nombre}</h1>
                <p className="text-base text-gray-600">{producto.descripcionCorta}</p>
              </div>

              {imagen && (
                <img
                  src={imagen}
                  alt={producto.nombre}
                  className="w-full rounded-[2rem] object-cover shadow-lg"
                />
              )}

              <div className="space-y-4 rounded-3xl border border-gray-200 bg-slate-50 p-6">
                {varianteActual ? (
                  <>
                    <div className="flex flex-wrap items-center gap-4">
                      {varianteActual.precioOferta ? (
                        <>
                          <span className="text-sm text-gray-500 line-through">Bs. {Number(varianteActual.precioVenta).toFixed(2)}</span>
                          <span className="text-3xl font-black text-purple-600">Bs. {Number(varianteActual.precioOferta).toFixed(2)}</span>
                        </>
                      ) : (
                        <span className="text-3xl font-black text-purple-600">Bs. {Number(varianteActual.precioVenta).toFixed(2)}</span>
                      )}
                    </div>
                    <p className="text-sm text-gray-700">
                      Presentación: {varianteActual.cantidadContenido} {varianteActual.unidad?.abreviatura}
                    </p>
                    <p className="text-sm text-gray-700">
                      Stock disponible: <span className="font-semibold">{stock}</span> unidades
                    </p>
                  </>
                ) : (
                  <p className="text-gray-600">No hay variantes disponibles para este producto.</p>
                )}
              </div>

              <div className="rounded-3xl bg-white p-6 shadow-sm">
                <h2 className="mb-4 text-xl font-bold text-gray-900">Elegir variante</h2>
                <SelectorVariante
                  variantes={producto.variantes}
                  seleccionada={varianteActual}
                  onSeleccionar={setVarianteSeleccionada}
                />
              </div>

              <div className="rounded-3xl bg-white p-6 shadow-sm">
                <h2 className="mb-3 text-lg font-bold text-gray-900">Descripción completa</h2>
                <p className="text-gray-600 leading-relaxed">{producto.descripcion}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
