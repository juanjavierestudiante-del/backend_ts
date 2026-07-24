// Formulario con TextInput, Textarea, Select, ToggleSwitch de Flowbite 0.12.x
// Modo creación si no hay :id en la URL, modo edición si hay :id

import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import {
  Button,
  Label,
  TextInput,
  Textarea,
  Select,
  ToggleSwitch,
  Spinner,
} from "flowbite-react";
import {
  useProductoAdmin,
  useCrearProducto,
  useActualizarProducto,
} from "../../hooks/admin/useProductosAdmin";
import { useCategoriasAdmin } from "../../hooks/admin/useCategoriasAdmin";

export default function ProductoFormPage() {
  const navigate = useNavigate();
  const { id } = useParams<{ id: string }>();
  const esEdicion = !!id;

  const { data: productoExistente, isLoading: loadingProducto } =
    useProductoAdmin(Number(id));
  const { data: categorias, isLoading: loadingCategorias } =
    useCategoriasAdmin();
  const { mutate: crear, isPending: creando } = useCrearProducto();
  const { mutate: actualizar, isPending: actualizando } =
    useActualizarProducto();

  const [form, setForm] = useState({
    nombre: "",
    idCategoria: 0,
    descripcionCorta: "",
    descripcion: "",
    destacado: false,
    estado: "Borrador",
    rating: 0,
  });

  useEffect(() => {
    console.log("productoExistente", productoExistente);
    if (esEdicion && productoExistente) {
      setForm({
        nombre: productoExistente.nombre,
        idCategoria: productoExistente.categoria.idCategoria,
        descripcionCorta: productoExistente.descripcionCorta || "",
        descripcion: productoExistente.descripcion || "",
        destacado: productoExistente.destacado,
        estado: productoExistente.estado,
        rating: productoExistente.rating,
      });
    }
  }, [productoExistente, esEdicion]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (esEdicion) {
      actualizar(
        { id: Number(id), body: form },
        { onSuccess: () => navigate("/admin/productos") },
      );
    } else {
      crear(form, { onSuccess: () => navigate("/admin/productos") });
    }
  };

  if (esEdicion && loadingProducto)
    return (
      <div className="flex items-center justify-center min-h-screen bg-gray-900">
        <Spinner size="xl" />
      </div>
    );
  if (loadingCategorias)
    return (
      <div className="flex items-center justify-center min-h-screen bg-gray-900">
        <Spinner size="xl" />
      </div>
    );

  return (
    <div className="min-h-screen p-6 bg-gray-900">
      <div className="max-w-2xl p-6 mx-auto bg-gray-800 rounded-lg shadow-lg">
        <h1 className="mb-6 text-2xl font-bold text-white">
          {esEdicion ? "Editar producto" : "Nuevo producto"}
        </h1>

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          {/* Nombre */}
          <div>
            <Label
              htmlFor="nombre"
              className="block mb-1 text-gray-200"
            >
              Nombre
            </Label>
            <TextInput
              id="nombre"
              value={form.nombre}
              onChange={(e) => setForm({ ...form, nombre: e.target.value })}
              required
              theme={{
                field: {
                  input: {
                    colors: {
                      gray:
                        "bg-gray-700 border-gray-600 text-white placeholder-gray-400 focus:border-cyan-500 focus:ring-cyan-500",
                    },
                  },
                },
              }}
            />
          </div>

          {/* Categoría */}
          <div>
            <Label
              htmlFor="categoria"
              className="block mb-1 text-gray-200"
            >
              Categoría
            </Label>
            <Select
              id="categoria"
              value={form.idCategoria}
              onChange={(e) =>
                setForm({ ...form, idCategoria: Number(e.target.value) })
              }
              required
              theme={{
                field: {
                  select: {
                    colors: {
                      gray:
                        "bg-gray-700 border-gray-600 text-white focus:border-cyan-500 focus:ring-cyan-500",
                    },
                  },
                },
              }}
            >
              <option value={0} disabled>
                Seleccioná una categoría
              </option>
              {categorias?.map((cat) => (
                <option key={cat.idCategoria} value={cat.idCategoria}>
                  {cat.nombre}
                </option>
              ))}
            </Select>
          </div>

          {/* Descripción corta */}
          <div>
            <Label
              htmlFor="descCorta"
              className="block mb-1 text-gray-200"
            >
              Descripción corta
            </Label>
            <TextInput
              id="descCorta"
              value={form.descripcionCorta}
              onChange={(e) =>
                setForm({ ...form, descripcionCorta: e.target.value })
              }
              placeholder="Texto breve para listados"
              theme={{
                field: {
                  input: {
                    colors: {
                      gray:
                        "bg-gray-700 border-gray-600 text-white placeholder-gray-400 focus:border-cyan-500 focus:ring-cyan-500",
                    },
                  },
                },
              }}
            />
          </div>

          {/* Descripción larga */}
          <div>
            <Label htmlFor="desc" className="block mb-1 text-gray-200">
              Descripción
            </Label>
            <Textarea
              id="desc"
              rows={4}
              value={form.descripcion}
              onChange={(e) =>
                setForm({ ...form, descripcion: e.target.value })
              }
              placeholder="Descripción completa del producto"
              className="text-white placeholder-gray-400 bg-gray-700 border-gray-600 focus:border-cyan-500 focus:ring-cyan-500"
            />
          </div>

          {/* Estado */}
          <div>
            <Label htmlFor="estado" className="block mb-1 text-gray-200">
              Estado
            </Label>
            <Select
              id="estado"
              value={form.estado}
              onChange={(e) => setForm({ ...form, estado: e.target.value })}
              theme={{
                field: {
                  select: {
                    colors: {
                      gray:
                        "bg-gray-700 border-gray-600 text-white focus:border-cyan-500 focus:ring-cyan-500",
                    },
                  },
                },
              }}
            >
              <option value="Borrador">Borrador</option>
              <option value="Activo">Activo</option>
              <option value="Inactivo">Inactivo</option>
              <option value="Descontinuado">Descontinuado</option>
            </Select>
          </div>

          {/* Destacado */}
          <ToggleSwitch
            label="Producto destacado (aparece en home)"
            checked={form.destacado}
            onChange={(val) => setForm({ ...form, destacado: val })}
          />

          {/* Rating */}
          <div>
            <Label htmlFor="rating" className="block mb-1 text-gray-200">
              Rating
            </Label>
            <select
              id="rating"
              value={form.rating}
              onChange={(e) =>
                setForm({ ...form, rating: Number(e.target.value) })
              }
              className="rounded-lg border border-gray-600 bg-gray-700 p-2.5 text-white focus:border-cyan-500 focus:ring-cyan-500"
            >
              <option value={0}>0</option>
              <option value={1}>1</option>
              <option value={2}>2</option>
              <option value={3}>3</option>
              <option value={4}>4</option>
              <option value={5}>5</option>
            </select>
          </div>

          {/* Botones */}
          <div className="flex gap-3 mt-2">
            <Button type="submit" disabled={creando || actualizando}>
              {creando || actualizando
                ? "Guardando..."
                : esEdicion
                  ? "Guardar cambios"
                  : "Crear producto"}
            </Button>
            <Button
              color="gray"
              type="button"
              onClick={() => navigate("/admin/productos")}
            >
              Cancelar
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}