// Editor de variantes de un producto.
// Lista las variantes existentes, permite crear, editar, eliminar
// y subir imágenes por variante.

import { useState } from 'react';
import { Button, Badge, Spinner } from 'flowbite-react';
import { HiPlus, HiPencil, HiTrash, HiUpload, HiPhotograph } from 'react-icons/hi';
import {
  useVariantesPorProducto,
  useCrearVariante,
  useActualizarVariante,
  useEliminarVariante,
} from '../../hooks/admin/useVariantes';
import {
  useSubirImagenVariante,
  useEliminarImagenVariante,
} from '../../hooks/admin/useImagenes';
import VarianteForm from './VarianteForm';
import { useRef } from 'react';

interface Props {
  idProducto: number;
}

export default function VarianteEditor({ idProducto }: Props) {
  const { data: variantes, isLoading } = useVariantesPorProducto(idProducto);
  const { mutate: crear, isPending: creando } = useCrearVariante();
  const { mutate: actualizar, isPending: actualizando } = useActualizarVariante(idProducto);
  const { mutate: eliminar } = useEliminarVariante(idProducto);
  const { mutate: subirImg } = useSubirImagenVariante(idProducto);
  const { mutate: eliminarImg } = useEliminarImagenVariante(idProducto);

  // Controla qué formulario está abierto:
  // 'nuevo' = formulario de creación, number = id de la variante en edición, null = ninguno
  const [formAbierto, setFormAbierto] = useState<'nuevo' | number | null>(null);

  // Referencia al input de archivo (uno por variante, reutilizamos con un ref + estado)
  const inputRef = useRef<HTMLInputElement>(null);
  const [varianteParaImagen, setVarianteParaImagen] = useState<number | null>(null);

  const handleSubirImagen = (e: React.ChangeEvent<HTMLInputElement>) => {
    const archivo = e.target.files?.[0];
    if (!archivo || !varianteParaImagen) return;
    subirImg({ idVariante: varianteParaImagen, archivo, principal: true });
    e.target.value = '';
  };

  const abrirSelectorImagen = (idVariante: number) => {
    setVarianteParaImagen(idVariante);
    inputRef.current?.click();
  };

  if (isLoading) return <Spinner />;

  return (
    <div>
      <div className="flex justify-between items-center mb-3">
        <p className="text-sm font-medium text-gray-700">
          Variantes ({variantes?.length || 0})
        </p>
        <Button
          size="xs"
          onClick={() => setFormAbierto(formAbierto === 'nuevo' ? null : 'nuevo')}
        >
          <HiPlus className="mr-1 h-3 w-3" />
          Nueva variante
        </Button>
      </div>

      {/* Formulario de nueva variante */}
      {formAbierto === 'nuevo' && (
        <div className="mb-4">
          <VarianteForm
            idProducto={idProducto}
            guardando={creando}
            onCancelar={() => setFormAbierto(null)}
            onGuardar={(data) => {
              crear(data, { onSuccess: () => setFormAbierto(null) });
            }}
          />
        </div>
      )}

      {/* Lista de variantes */}
      <div className="flex flex-col gap-3">
        {variantes?.map((variante: any) => (
          <div key={variante.idVariante} className="border rounded-lg p-3 bg-white">

            {/* Cabecera de la variante */}
            <div className="flex justify-between items-start mb-2">
              <div>
                <span className="font-mono text-sm font-medium">{variante.sku}</span>
                <div className="flex gap-2 mt-1 flex-wrap">

                  {/* Atributos de la variante (Color: Rojo, Tamaño: 11") */}
                  {variante.varianteAtributo?.map((va: any) => (
                    <Badge key={va.idValor} color="indigo" size="sm">
                      {va.valorAtributo.atributo.nombre}: {va.valorAtributo.valor}
                    </Badge>
                  ))}

                  {/* Precio */}
                  <Badge color="success" size="sm">
                    Bs. {Number(variante.precioVenta).toFixed(2)}
                    {variante.precioOferta && (
                      <span className="ml-1 line-through text-gray-400">
                        → Bs. {Number(variante.precioOferta).toFixed(2)}
                      </span>
                    )}
                  </Badge>

                  {/* Stock */}
                  <Badge
                    color={variante.inventario?.stockActual > variante.inventario?.stockMinimo
                      ? 'success' : 'failure'}
                    size="sm"
                  >
                    Stock: {variante.inventario?.stockActual ?? 0}
                  </Badge>

                  {/* Estado */}
                  <Badge color={variante.estado === 'Activo' ? 'success' : 'gray'} size="sm">
                    {variante.estado}
                  </Badge>

                </div>
              </div>

              {/* Acciones */}
              <div className="flex gap-1">
                <Button
                  size="xs"
                  color="light"
                  onClick={() => abrirSelectorImagen(variante.idVariante)}
                  title="Subir imagen"
                >
                  <HiUpload className="h-3 w-3" />
                </Button>

                <Button
                  size="xs"
                  color="light"
                  onClick={() =>
                    setFormAbierto(formAbierto === variante.idVariante ? null : variante.idVariante)
                  }
                  title="Editar"
                >
                  <HiPencil className="h-3 w-3" />
                </Button>

                <Button
                  size="xs"
                  color="failure"
                  onClick={() => {
                    if (confirm(`¿Eliminar variante ${variante.sku}?`))
                      eliminar(variante.idVariante);
                  }}
                  title="Eliminar"
                >
                  <HiTrash className="h-3 w-3" />
                </Button>
              </div>
            </div>

            {/* Imágenes de la variante */}
            {variante.imagenes?.length > 0 && (
              <div className="flex gap-2 mt-2">
                {variante.imagenes.map((img: any) => (
                  <div key={img.idImagen} className="relative group w-16 h-16">
                    <img
                      src={img.url}
                      alt="variante"
                      className="w-full h-full object-cover rounded border"
                    />
                    <button
                      onClick={() => eliminarImg(img.idImagen)}
                      className="absolute top-0.5 right-0.5 bg-red-500 text-white rounded-full p-0.5
                                 opacity-0 group-hover:opacity-100 transition-opacity"
                    >
                      <HiTrash className="h-2.5 w-2.5" />
                    </button>
                  </div>
                ))}
              </div>
            )}

            {/* Sin imágenes */}
            {variante.imagenes?.length === 0 && (
              <p className="text-xs text-gray-400 flex items-center gap-1 mt-1">
                <HiPhotograph className="h-3 w-3" />
                Sin imágenes
              </p>
            )}

            {/* Formulario de edición inline */}
            {formAbierto === variante.idVariante && (
              <div className="mt-3">
                <VarianteForm
                  idProducto={idProducto}
                  inicial={variante}
                  guardando={actualizando}
                  onCancelar={() => setFormAbierto(null)}
                  onGuardar={(data) => {
                    actualizar(
                      { id: variante.idVariante, body: data },
                      { onSuccess: () => setFormAbierto(null) }
                    );
                  }}
                />
              </div>
            )}

          </div>
        ))}
      </div>

      {/* Sin variantes */}
      {variantes?.length === 0 && (
        <p className="text-sm text-gray-400 text-center py-4">
          Sin variantes todavía
        </p>
      )}

      {/* Input de archivo oculto compartido para imágenes de variante */}
      <input
        ref={inputRef}
        type="file"
        accept="image/jpeg,image/png,image/webp"
        className="hidden"
        onChange={handleSubirImagen}
      />
    </div>
  );
}
