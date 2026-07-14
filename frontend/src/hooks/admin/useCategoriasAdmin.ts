// Hook para traer categorías en el admin (para el select del formulario de producto).

import { useQuery } from '@tanstack/react-query';
import adminApi from '../../services/axios.admin';
import type { Categoria } from '../../types/catalogo.types';

const getCategoriasAdmin = async (): Promise<Categoria[]> => {
  const { data } = await adminApi.get('/admin/categorias');
  return data;
};

export const useCategoriasAdmin = () =>
  useQuery({ queryKey: ['admin', 'categorias'], queryFn: getCategoriasAdmin });

