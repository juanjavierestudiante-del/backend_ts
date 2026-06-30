// Lógica de negocio para Categoría.

import { Prisma } from '@prisma/client';
import * as categoriaRepository from '../repositories/categoria.repository.js';
import { generarSlug, AppError } from '../utils/helpers.js';

export const listar = () => categoriaRepository.findAll();

export const listarRaiz = () => categoriaRepository.findRaiz();

export const obtenerPorId = async (idCategoria: number | string) => {
  const categoria = await categoriaRepository.findById(idCategoria);
  if (!categoria) {
    throw new AppError('Categoría no encontrada', 404);
  }
  return categoria;
};

export const crear = (datos: Prisma.CategoriaCreateInput & { nombre: string }) => {
  const slug = datos.slug || generarSlug(datos.nombre);
  return categoriaRepository.create({ ...datos, slug });
};

export const actualizar = async (idCategoria: number | string, datos: Prisma.CategoriaUpdateInput) => {
  await obtenerPorId(idCategoria);
  return categoriaRepository.update(idCategoria, datos);
};

export const eliminar = async (idCategoria: number | string) => {
  await obtenerPorId(idCategoria);
  return categoriaRepository.remove(idCategoria);
};
