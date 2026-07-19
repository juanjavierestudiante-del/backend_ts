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

  // Estado del formulario
  const [form, setForm] = useState({
    nombre: "",
    idCategoria: 0,
    descripcionCorta: "",
    descripcion: "",
    destacado: false,
    estado: "Borrador",
  });

  // En modo edición, carga los datos del producto cuando lleguen
  useEffect(() => {
    if (esEdicion && productoExistente) {
      setForm({
        nombre: productoExistente.nombre,
        idCategoria: productoExistente.categoria.idCategoria,
        descripcionCorta: productoExistente.descripcionCorta || "",
        descripcion: productoExistente.descripcion || "",
        destacado: productoExistente.destacado,
        estado: productoExistente.estado,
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

  if (esEdicion && loadingProducto) return <Spinner size="xl" />;
  if (loadingCategorias) return <Spinner size="xl" />;

  return (
    <div className="max-w-2xl">
      <h1 className="mb-6 text-2xl font-bold text-gray-800">
        {esEdicion ? "Editar producto" : "Nuevo producto"}
      </h1>

      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        {/* Nombre */}
        <div>
          <Label htmlFor="nombre" className="block mb-1">
            Nombre
          </Label>{" "}
          <TextInput
            id="nombre"
            value={form.nombre}
            onChange={(e) => setForm({ ...form, nombre: e.target.value })}
            required
          />
        </div>

        {/* Categoría */}
        <div>
          <Label htmlFor="categoria" className="block mb-1">
            Categoría
          </Label>
          <Select
            id="categoria"
            value={form.idCategoria}
            onChange={(e) =>
              setForm({ ...form, idCategoria: Number(e.target.value) })
            }
            required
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
          <Label htmlFor="descCorta" className="block mb-1">
            Descripción corta
          </Label>
          <TextInput
            id="descCorta"
            value={form.descripcionCorta}
            onChange={(e) =>
              setForm({ ...form, descripcionCorta: e.target.value })
            }
            placeholder="Texto breve para listados"
          />
        </div>

        {/* Descripción larga */}
        <div>
          <Label htmlFor="desc" className="block mb-1">
            {" "}
            Descripción{" "}
          </Label>
          <Textarea
            id="desc"
            rows={4}
            value={form.descripcion}
            onChange={(e) => setForm({ ...form, descripcion: e.target.value })}
            placeholder="Descripción completa del producto"
          />
        </div>

        {/* Estado */}
        <div>
          <Label htmlFor="estado" className="block mb-1">
            {" "}
            Estado{" "}
          </Label>
          <Select
            id="estado"
            value={form.estado}
            onChange={(e) => setForm({ ...form, estado: e.target.value })}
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
            color="light"
            type="button"
            onClick={() => navigate("/admin/productos")}
          >
            Cancelar
          </Button>
        </div>
      </form>
    </div>
  );
}
