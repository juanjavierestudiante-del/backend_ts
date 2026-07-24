// Tabla de productos con Flowbite React 0.12.x
// Imports separados: Table, TableBody, TableCell, TableHead, TableHeadCell, TableRow

import { useNavigate } from 'react-router-dom';
import {
  Table, TableBody, TableCell,
  TableHead, TableHeadCell, TableRow,
  Badge, Button, Spinner
} from 'flowbite-react';
import { HiPlus, HiPencil, HiTrash } from 'react-icons/hi';
import { useProductosAdmin, useEliminarProducto } from '../../hooks/admin/useProductosAdmin';

const colorEstado: Record<string, string> = {
  Activo: 'success',
  Inactivo: 'warning',
  Borrador: 'gray',
  Descontinuado: 'failure',
};

export default function ProductosPage() {
  const navigate = useNavigate();
  const { data: productos, isLoading, isError } = useProductosAdmin();
  const { mutate: eliminar } = useEliminarProducto();

  const handleEliminar = (id: number, nombre: string) => {
    if (confirm(`¿Eliminar "${nombre}"?`)) eliminar(id);
  };

  if (isLoading) return (
    <div className="flex items-center justify-center h-64">
      <Spinner size="xl" />
    </div>
  );

  if (isError) return <p className="text-red-500">Error al cargar productos</p>;

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold text-gray-800">Productos</h1>
        <Button onClick={() => navigate('/admin/productos/nuevo')}>
          <HiPlus className="w-4 h-4 mr-2" />
          Nuevo producto
        </Button>
      </div>

      <div className="overflow-x-auto">
        <Table hoverable>
          <TableHead>
            <TableRow>
              <TableHeadCell>Nombre</TableHeadCell>
              <TableHeadCell>Categoría</TableHeadCell>
              <TableHeadCell>Variantes</TableHeadCell>
              <TableHeadCell>Estado</TableHeadCell>
              <TableHeadCell>Acciones</TableHeadCell>
            </TableRow>
          </TableHead>

          <TableBody className="divide-y">
            {productos?.map((producto) => (
              <TableRow key={producto.idProducto} className="bg-white">

                <TableCell className="font-medium text-gray-900">
                  <div>{producto.nombre}</div>
                  <div className="text-xs text-gray-400">{producto.slug}</div>
                </TableCell>

                <TableCell>{producto.categoria.nombre}</TableCell>

                <TableCell>{producto.variantes.length} variantes</TableCell>

                <TableCell>
                  <Badge color={colorEstado[producto.estado] || 'gray'}>
                    {producto.estado}
                  </Badge>
                </TableCell>

                <TableCell>
                  <div className="flex gap-2">
                    <Button
                      size="xs"
                      color="light"
                      onClick={() => navigate(`/admin/productos/${producto.idProducto}/editar`)}
                    >
                      <HiPencil className="w-3 h-3 mr-1" />
                      Editar
                    </Button>
                    <Button
                      size="xs"
                      color="failure"
                      onClick={() => handleEliminar(producto.idProducto, producto.nombre)}
                    >
                      <HiTrash className="w-3 h-3 mr-1" />
                      Eliminar
                    </Button>
                  </div>
                </TableCell>

              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>

      {productos?.length === 0 && (
        <p className="py-12 text-center text-gray-400">No hay productos todavía.</p>
      )}
    </div>
  );
}


