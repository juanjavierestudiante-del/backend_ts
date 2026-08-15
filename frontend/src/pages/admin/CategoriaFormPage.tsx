// Formulario de crear/editar categoría con subida de imagen.

import { useEffect, useRef, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { HiPhotograph, HiX } from 'react-icons/hi';

import {
  useCategoriaAdmin,
  useCrearCategoria,
  useActualizarCategoria,
  useCategoriasAdmin,
} from '../../hooks/admin/useCategoriasAdmin';

import Button from '../../components/ui/Button/Button';
import Input from '../../components/ui/Input/Input';
import Textarea from '../../components/ui/Textarea/Textarea';
import Label from '../../components/ui/Label/Label';
import Loader from '../../components/ui/Loader/Loader';
import SelectCategoriaJerarquico from '../../components/admin/SelectCategoriaJerarquico';

export default function CategoriaFormPage() {
  const navigate = useNavigate();
  const { id } = useParams<{ id: string }>();

  const esEdicion = !!id;

  const fileInputRef = useRef<HTMLInputElement>(null);

  // ==============================
  // QUERIES
  // ==============================

  const {
    data: categoriaExistente,
    isLoading: loadingCategoria,
  } = useCategoriaAdmin(Number(id));

  const {
    data: categorias,
    isLoading: loadingCategorias,
  } = useCategoriasAdmin();

  // ==============================
  // MUTATIONS
  // ==============================

  const {
    mutate: crear,
    isPending: creando,
  } = useCrearCategoria();

  const {
    mutate: actualizar,
    isPending: actualizando,
  } = useActualizarCategoria();

  // ==============================
  // FORM
  // ==============================

  const [form, setForm] = useState({
    nombre: '',
    idCategoriaPadre: null as number | null,
    descripcion: '',
    orden: 0,
    estado: 'Activo',
  });

  // ==============================
  // IMAGEN
  // ==============================

  const [imagenPreview, setImagenPreview] = useState<string | null>(null);

  const [imagenFile, setImagenFile] = useState<File | null>(null);

  const [eliminarImagenPendiente, setEliminarImagenPendiente] =
    useState(false);

  const [error, setError] = useState('');

  // ==============================
  // CARGAR CATEGORÍA EN EDICIÓN
  // ==============================

  useEffect(() => {
    if (esEdicion && categoriaExistente) {
      setForm({
        nombre: categoriaExistente.nombre,

        idCategoriaPadre:
          (categoriaExistente as any).idCategoriaPadre ?? null,

        descripcion:
          (categoriaExistente as any).descripcion || '',

        orden:
          (categoriaExistente as any).orden || 0,

        estado:
          (categoriaExistente as any).estado || 'Activo',
      });

      // Mostrar imagen existente
      if (categoriaExistente.imagenUrl) {
        setImagenPreview(categoriaExistente.imagenUrl);
      }
    }
  }, [categoriaExistente, esEdicion]);

  // ==============================
  // SELECCIONAR IMAGEN
  // ==============================

  const handleFileChange = (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    const file = e.target.files?.[0];

    if (!file) return;

    // Validar tipo
    const tiposPermitidos = [
      'image/jpeg',
      'image/png',
      'image/webp',
    ];

    if (!tiposPermitidos.includes(file.type)) {
      setError('Solo se permiten imágenes JPG, PNG o WEBP.');
      return;
    }

    // Validar tamaño: 5 MB
    const maxSize = 5 * 1024 * 1024;

    if (file.size > maxSize) {
      setError('La imagen no puede superar los 5MB.');
      return;
    }

    setError('');

    setImagenFile(file);

    setEliminarImagenPendiente(false);

    // Preview local
    setImagenPreview(URL.createObjectURL(file));
  };

  // ==============================
  // ELIMINAR IMAGEN
  // ==============================

  const handleRemoveImage = () => {
    setImagenFile(null);

    setEliminarImagenPendiente(true);

    setImagenPreview(null);

    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  // ==============================
  // SUBMIT
  // ==============================

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    setError('');

    // Validar nombre
    if (!form.nombre.trim()) {
      setError('El nombre es obligatorio');
      return;
    }

    // ==============================
    // BODY
    // ==============================

    const body: any = {
      nombre: form.nombre.trim(),
      descripcion: form.descripcion || null,
      orden: form.orden,
      estado: form.estado,
    };

    // Categoría padre
    if (form.idCategoriaPadre !== null) {
      body.idCategoriaPadre = form.idCategoriaPadre;
    }

    // Imagen nueva
    if (imagenFile) {
      body.imagen = imagenFile;
    }

    // Eliminar imagen existente
    if (eliminarImagenPendiente) {
      body.eliminarImagen = true;
    }

    // ==============================
    // EDITAR
    // ==============================

    if (esEdicion) {
      actualizar(
        {
          id: Number(id),
          body,
        },
        {
          onSuccess: () => {
            navigate('/admin/categorias');
          },

          onError: (error: any) => {
            console.error('Error actualizando categoría:', error);

            setError(
              error?.response?.data?.message ||
                'Error al actualizar la categoría'
            );
          },
        }
      );

      return;
    }

    // ==============================
    // CREAR
    // ==============================

    crear(body, {
      onSuccess: () => {
        navigate('/admin/categorias');
      },

      onError: (error: any) => {
        console.error('Error creando categoría:', error);

        setError(
          error?.response?.data?.message ||
            'Error al crear la categoría'
        );
      },
    });
  };

  // ==============================
  // LOADING
  // ==============================

  if (esEdicion && loadingCategoria) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <Loader size="xl" showText={false} />
      </div>
    );
  }

  if (loadingCategorias) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <Loader size="xl" showText={false} />
      </div>
    );
  }

  // ==============================
  // ESTADO
  // ==============================

  const isPending = creando || actualizando;

  // ==============================
  // UI
  // ==============================

  return (
    <div className="min-h-screen p-6">
      <div className="max-w-2xl p-6 mx-auto bg-gray-800 rounded-lg shadow-lg">

        {/* TÍTULO */}

        <h1 className="mb-6 text-2xl font-bold text-white">
          {esEdicion
            ? 'Editar categoría'
            : 'Nueva categoría'}
        </h1>

        {/* ERROR */}

        {error && (
          <div className="p-3 mb-4 text-sm text-red-300 border border-red-700 rounded bg-red-900/50">
            {error}
          </div>
        )}

        {/* FORMULARIO */}

        <form
          onSubmit={handleSubmit}
          className="flex flex-col gap-4"
        >

          {/* NOMBRE */}

          <div>
            <Label
              htmlFor="nombre"
              dark
              required
            >
              Nombre
            </Label>

            <Input
              id="nombre"
              value={form.nombre}
              onChange={(
                e: React.ChangeEvent<HTMLInputElement>
              ) =>
                setForm({
                  ...form,
                  nombre: e.target.value,
                })
              }
              required
              dark
            />
          </div>

          {/* CATEGORÍA PADRE */}

          <div>
            <Label dark>
              Categoría padre
            </Label>

            <SelectCategoriaJerarquico
              categorias={categorias || []}
              value={form.idCategoriaPadre}
              onChange={(val) =>
                setForm({
                  ...form,
                  idCategoriaPadre: val,
                })
              }
              excludeId={
                esEdicion
                  ? Number(id)
                  : undefined
              }
              dark
            />
          </div>

          {/* DESCRIPCIÓN */}

          <div>
            <Label
              htmlFor="descripcion"
              dark
            >
              Descripción
            </Label>

            <Textarea
              id="descripcion"
              rows={3}
              value={form.descripcion}
              onChange={(
                e: React.ChangeEvent<HTMLTextAreaElement>
              ) =>
                setForm({
                  ...form,
                  descripcion: e.target.value,
                })
              }
              placeholder="Descripción opcional de la categoría"
              dark
            />
          </div>

          {/* ORDEN */}

          <div>
            <Label
              htmlFor="orden"
              dark
            >
              Orden
            </Label>

            <Input
              id="orden"
              type="number"
              value={form.orden}
              onChange={(
                e: React.ChangeEvent<HTMLInputElement>
              ) =>
                setForm({
                  ...form,
                  orden: Number(e.target.value),
                })
              }
              dark
            />
          </div>

          {/* ESTADO */}

          <div>
            <Label
              htmlFor="estado"
              dark
            >
              Estado
            </Label>

            <select
              id="estado"
              value={form.estado}
              onChange={(e) =>
                setForm({
                  ...form,
                  estado: e.target.value,
                })
              }
              className="block w-full px-3 py-2 text-sm text-white bg-gray-700 border border-gray-600 rounded-md focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
            >
              <option value="Activo">
                Activo
              </option>

              <option value="Inactivo">
                Inactivo
              </option>
            </select>
          </div>

          {/* IMAGEN */}

          <div>
            <Label dark>
              Imagen de la categoría
            </Label>

            {imagenPreview ? (
              <div className="relative inline-block">

                <img
                  src={imagenPreview}
                  alt="Preview"
                  className="object-cover w-32 h-32 border border-gray-600 rounded-lg"
                />

                <button
                  type="button"
                  onClick={handleRemoveImage}
                  disabled={isPending}
                  className="absolute flex items-center justify-center w-6 h-6 text-white bg-red-600 rounded-full -top-2 -right-2 hover:bg-red-700 disabled:opacity-50"
                >
                  <HiX className="w-4 h-4" />
                </button>

              </div>
            ) : (
              <div>

                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/jpeg,image/png,image/webp"
                  onChange={handleFileChange}
                  className="hidden"
                  id="imagen-input"
                />

                <Button
                  type="button"
                  variant="gray"
                  size="sm"
                  onClick={() =>
                    fileInputRef.current?.click()
                  }
                  disabled={isPending}
                >
                  <HiPhotograph className="w-4 h-4 mr-2" />

                  Seleccionar imagen
                </Button>

                <p className="mt-1 text-xs text-gray-500">
                  JPG, PNG o WEBP. Máximo 5MB.
                </p>

              </div>
            )}
          </div>

          {/* BOTONES */}

          <div className="flex gap-3 mt-2">

            <Button
              type="submit"
              disabled={isPending}
            >
              {isPending
                ? 'Guardando...'
                : esEdicion
                  ? 'Guardar cambios'
                  : 'Crear categoría'}
            </Button>

            <Button
              variant="gray"
              type="button"
              onClick={() =>
                navigate('/admin/categorias')
              }
              disabled={isPending}
            >
              Cancelar
            </Button>

          </div>

        </form>
      </div>
    </div>
  );
}