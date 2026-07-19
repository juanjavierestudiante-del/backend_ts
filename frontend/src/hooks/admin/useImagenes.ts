import { useMutation, useQueryClient } from '@tanstack/react-query';
import {
  subirImagenProducto,
  subirImagenVariante,
  eliminarImagenProducto,
  eliminarImagenVariante,
} from '../../services/admin/imagen.api';

// Imágenes de producto
export const useSubirImagenProducto = (idProducto: number) => {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({ archivo, principal }: { archivo: File; principal?: boolean }) =>
      subirImagenProducto(idProducto, archivo, principal),
    onSuccess: () => qc.invalidateQueries({ queryKey: ['admin', 'producto', idProducto] }),
  });
};

export const useEliminarImagenProducto = (idProducto: number) => {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: eliminarImagenProducto,
    onSuccess: () => qc.invalidateQueries({ queryKey: ['admin', 'producto', idProducto] }),
  });
};

// Imágenes de variante
export const useSubirImagenVariante = (idProducto: number) => {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({ idVariante, archivo, principal }: {
      idVariante: number; archivo: File; principal?: boolean;
    }) => subirImagenVariante(idVariante, archivo, principal),
    onSuccess: () => qc.invalidateQueries({ queryKey: ['admin', 'variantes', idProducto] }),
  });
};

export const useEliminarImagenVariante = (idProducto: number) => {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: eliminarImagenVariante,
    onSuccess: () => qc.invalidateQueries({ queryKey: ['admin', 'variantes', idProducto] }),
  });
};

