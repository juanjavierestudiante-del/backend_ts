// Formulario para crear o editar una variante.
// Se usa dentro de VarianteEditor como un panel expandible.

import { useState, useEffect } from 'react';
import { Button, Label, TextInput, Select } from 'flowbite-react';
import { useMarcas, useUnidades } from '../../hooks/admin/useAuxiliares';
import type { VarianteBody } from '../../services/admin/variante.api';

interface Props {
  idProducto: number;
  // Si viene "inicial" es modo edición, si no es creación
  inicial?: Partial<VarianteBody> & { idVariante?: number };
  onGuardar: (data: VarianteBody) => void;
  onCancelar: () => void;
  guardando: boolean;
}

const formVacio = (idProducto: number): VarianteBody => ({
  idProducto,
  sku: '',
  precioVenta: 0,
  cantidadContenido: 1,
  estado: 'Activo',
});

export default function VarianteForm({
  idProducto, inicial, onGuardar, onCancelar, guardando
}: Props) {
  const { data: marcas } = useMarcas();
  const { data: unidades } = useUnidades();

  const [form, setForm] = useState<VarianteBody>(
    inicial ? { ...formVacio(idProducto), ...inicial } : formVacio(idProducto)
  );

  useEffect(() => {
    if (inicial) setForm({ ...formVacio(idProducto), ...inicial });
  }, [inicial]);

  const set = (campo: keyof VarianteBody, valor: any) =>
    setForm((prev) => ({ ...prev, [campo]: valor }));

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onGuardar(form);
  };

  return (
    <form onSubmit={handleSubmit} className="grid grid-cols-2 gap-3 p-4 border rounded-lg bg-gray-50">
      
      {/* SKU */}
      <div>
        <Label  className="block mb-1 text-base !text-purple-500" >SKU</Label>
        <TextInput
          sizing="sm"
          value={form.sku}
          onChange={(e) => set('sku', e.target.value)}
          placeholder="GLB-LAT-ROJ-50"
          required
        />
      </div>

      {/* Código de barras */}
      <div>
        <Label className="block mb-1 text-base !text-purple-500" >Código de barras </Label> 
        <TextInput
          sizing="sm"
          value={form.codigoBarras || ''}
          onChange={(e) => set('codigoBarras', e.target.value)}
          placeholder="Opcional"
        />
      </div>

      {/* Precio de venta */}
      <div>
        <Label  className="block mb-1 text-base !text-purple-500" >Precio de venta</Label>
        <TextInput
          sizing="sm"
          type="number"
          step="0.01"
          value={form.precioVenta}
          onChange={(e) => set('precioVenta', Number(e.target.value))}
          required
        />
      </div>

      {/* Precio oferta */}
      <div>
        <Label className="block mb-1 text-base !text-purple-500" >Precio oferta</Label>
        <TextInput
          sizing="sm"
          type="number"
          step="0.01"
          value={form.precioOferta || ''}
          onChange={(e) => set('precioOferta', e.target.value ? Number(e.target.value) : undefined)}
          placeholder="Opcional"
        />
      </div>

      {/* Marca */}
      <div>
        <Label  className="block mb-1 text-base !text-purple-500" >Marca</Label>
        <Select
          sizing="sm"
          value={form.idMarca || ''}
          onChange={(e) => set('idMarca', e.target.value ? Number(e.target.value) : undefined)}
        >
          <option value="">Sin marca</option>
          {marcas?.map((m) => (
            <option key={m.idMarca} value={m.idMarca}>{m.nombre}</option>
          ))}
        </Select>
      </div>

      {/* Unidad */}
      <div>
        <Label  className="block mb-1 text-base !text-purple-500" >Unidad</Label>
        <Select
          sizing="sm"
          value={form.idUnidad || ''}
          onChange={(e) => set('idUnidad', e.target.value ? Number(e.target.value) : undefined)}
        >
          <option value="">Sin unidad</option>
          {unidades?.map((u) => (
            <option key={u.idUnidad} value={u.idUnidad}>
              {u.nombre} ({u.abreviatura})
            </option>
          ))}
        </Select>
      </div>

      {/* Cantidad contenido */}
      <div>
        <Label  className="block mb-1 text-base !text-purple-500" >Cantidad contenido</Label>
        <TextInput
          sizing="sm"
          type="number"
          value={form.cantidadContenido}
          onChange={(e) => set('cantidadContenido', Number(e.target.value))}
          placeholder="ej: 50"
        />
      </div>

      {/* Estado */}
      <div>
        <Label  className="block mb-1 text-base !text-purple-500" >Estado</Label>
        <Select
          sizing="sm"
          value={form.estado}
          onChange={(e) => set('estado', e.target.value as 'Activo' | 'Inactivo')}
        >
          <option value="Activo">Activo</option>
          <option value="Inactivo">Inactivo</option>
        </Select>
      </div>

      {/* Botones */}
      <div className="flex justify-end col-span-2 gap-2">
        <Button size="sm" color="light" type="button" onClick={onCancelar}>
          Cancelar
        </Button>
        <Button size="sm" type="submit" disabled={guardando}>
  {guardando ? 'Guardando...' : 'Guardar variante'}
</Button>
      </div>

    </form>
  );
}
