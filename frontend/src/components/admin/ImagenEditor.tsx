import { useRef } from "react"
import { HiUpload, HiTrash } from "react-icons/hi"
import {
  useSubirImagenProducto,
  useEliminarImagenProducto,
} from "../../hooks/admin/useImagenes"
import Button from "../ui/Button/Button"
import Loader from "../ui/Loader/Loader"

interface ImagenProducto {
  idImagen: number
  url: string
  principal: boolean
}

interface Props {
  idProducto: number
  imagenes: ImagenProducto[]
}

export default function ImagenEditor({ idProducto, imagenes }: Props) {
  const inputRef = useRef<HTMLInputElement>(null)

  const { mutate: subir, isPending: subiendo } =
    useSubirImagenProducto(idProducto)
  const { mutate: eliminar } = useEliminarImagenProducto(idProducto)

  const handleArchivo = (e: React.ChangeEvent<HTMLInputElement>) => {
    const archivo = e.target.files?.[0]
    if (!archivo) return
    subir({ archivo, principal: imagenes.length === 0 })
    e.target.value = ""
  }

  return (
    <div>
      <p className="mb-2 text-sm font-medium text-gray-300">
        Imágenes del producto
      </p>

      <div className="flex flex-wrap gap-3 mb-3">
        {imagenes.map((img) => (
          <div key={img.idImagen} className="relative w-24 h-24 group">
            <img
              src={img.url}
              alt="imagen producto"
              className="object-cover w-full h-full border border-gray-600 rounded-lg"
            />

            {img.principal && (
              <span className="absolute px-1 text-xs text-white bg-purple-600 rounded top-1 left-1">
                Principal
              </span>
            )}

            <button
              onClick={() => eliminar(img.idImagen)}
              className="absolute top-1 right-1 bg-red-500 text-white rounded-full p-0.5
                         opacity-0 group-hover:opacity-100 transition-opacity"
            >
              <HiTrash className="w-3 h-3" />
            </button>
          </div>
        ))}

        {imagenes.length === 0 && (
          <p className="py-2 text-sm text-gray-500">Sin imágenes todavía</p>
        )}
      </div>

      <input
        ref={inputRef}
        type="file"
        accept="image/jpeg,image/png,image/webp"
        className="hidden"
        onChange={handleArchivo}
      />

      <Button
        size="sm"
        variant="light"
        onClick={() => inputRef.current?.click()}
        disabled={subiendo}
      >
        {subiendo ? (
          <>
            <Loader size="xs" showText={false} className="mr-2" />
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
  )
}
