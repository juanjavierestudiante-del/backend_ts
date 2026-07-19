// Editor de imágenes de un producto.
// Permite subir nuevas imágenes y borrar las existentes.

import { useRef } from "react";
import { Button, Spinner } from "flowbite-react";
import { HiUpload, HiTrash } from "react-icons/hi";
import {
  useSubirImagenProducto,
  useEliminarImagenProducto,
} from "../../hooks/admin/useImagenes";

interface ImagenProducto {
  idImagen: number;
  url: string;
  principal: boolean;
}

interface Props {
  idProducto: number;
  imagenes: ImagenProducto[];
}

export default function ImagenEditor({ idProducto, imagenes }: Props) {
  // Referencia al input de archivo oculto
  const inputRef = useRef<HTMLInputElement>(null);

  const { mutate: subir, isPending: subiendo } =
    useSubirImagenProducto(idProducto);
  const { mutate: eliminar } = useEliminarImagenProducto(idProducto);

  const handleArchivo = (e: React.ChangeEvent<HTMLInputElement>) => {
    const archivo = e.target.files?.[0];
    if (!archivo) return;
    // La primera imagen que se sube se marca como principal automáticamente
    subir({ archivo, principal: imagenes.length === 0 });
    // Limpia el input para poder subir el mismo archivo de nuevo si hace falta
    e.target.value = "";
  };

  return (
    <div>
      <p className="mb-2 text-sm font-medium text-gray-700">
        Imágenes del producto
      </p>

      {/* Grid de imágenes existentes */}
      <div className="flex flex-wrap gap-3 mb-3">
        {imagenes.map((img) => (
          <div key={img.idImagen} className="relative w-24 h-24 group">
            <img
              src={img.url}
              alt="imagen producto"
              className="object-cover w-full h-full border rounded-lg"
            />

            {/* Badge de principal */}
            {img.principal && (
              <span className="absolute px-1 text-xs text-white bg-blue-600 rounded top-1 left-1">
                Principal
              </span>
            )}

            {/* Botón eliminar — aparece al hacer hover */}
            <button
              onClick={() => eliminar(img.idImagen)}
              className="absolute top-1 right-1 bg-red-500 text-white rounded-full p-0.5
                         opacity-0 group-hover:opacity-100 transition-opacity"
            >
              <HiTrash className="w-3 h-3" />
            </button>
          </div>
        ))}

        {/* Placeholder si no hay imágenes */}
        {imagenes.length === 0 && (
          <p className="py-2 text-sm text-gray-400">Sin imágenes todavía</p>
        )}
      </div>

      {/* Input de archivo oculto + botón visible */}
      <input
        ref={inputRef}
        type="file"
        accept="image/jpeg,image/png,image/webp"
        className="hidden"
        onChange={handleArchivo}
      />

      <Button
        size="sm"
        color="light"
        onClick={() => inputRef.current?.click()}
        disabled={subiendo}
      >
        {subiendo ? (
          <>
            <Spinner size="sm" className="mr-2" />
            <span>Subiendo...</span>
          </>
        ) : (
          <>
            <HiUpload className="w-4 h-4 mr-2" />
            <span>Subir imagen</span>
          </>
        )}
      </Button>
    </div>
  );
}
