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
    <div className="flex justify-center items-center h-64">
      <Spinner size="xl" />
    </div>
  );

  if (isError) return <p className="text-red-500">Error al cargar productos</p>;

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold text-gray-800">Productos</h1>
        <Button onClick={() => navigate('/admin/productos/nuevo')}>
          <HiPlus className="mr-2 h-4 w-4" />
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
                      <HiPencil className="mr-1 h-3 w-3" />
                      Editar
                    </Button>
                    <Button
                      size="xs"
                      color="failure"
                      onClick={() => handleEliminar(producto.idProducto, producto.nombre)}
                    >
                      <HiTrash className="mr-1 h-3 w-3" />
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
        <p className="text-center text-gray-400 py-12">No hay productos todavía.</p>
      )}
    </div>
  );
}


