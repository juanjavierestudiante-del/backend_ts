// Capa de acceso a datos para Categoría.

import { Prisma } from '@prisma/client';
import prisma from '../config/prisma.js';

export const findAll = () => {
  return prisma.categoria.findMany({
    include: { subcategorias: true },
    orderBy: { orden: 'asc' },
  });
};

export const findRaiz = () => {
  return prisma.categoria.findMany({
    where: { idCategoriaPadre: null },
    include: { subcategorias: true },
    orderBy: { orden: 'asc' },
  });
};

export const findById = (idCategoria: number | string) => {
  return prisma.categoria.findUnique({ where: { idCategoria: Number(idCategoria) } });
};

export const findBySlug = (slug: string) => {
  return prisma.categoria.findUnique({ where: { slug }, include: { subcategorias: true } });
};

export const create = (data: Prisma.CategoriaCreateInput) => prisma.categoria.create({ data });

export const update = (idCategoria: number | string, data: Prisma.CategoriaUpdateInput) =>
  prisma.categoria.update({ where: { idCategoria: Number(idCategoria) }, data });

export const remove = (idCategoria: number | string) =>
  prisma.categoria.delete({ where: { idCategoria: Number(idCategoria) } });
