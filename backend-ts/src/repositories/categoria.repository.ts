// Capa de acceso a datos para Categoría.

import { Prisma } from '@prisma/client';
import prisma from '../config/prisma.js';
// obtiene todos lo id de categorias de (padres ,hijos y nietos)
export const getIdsDescendientes = async (slug: string): Promise<number[]> => {
  const result = await prisma.$queryRaw<{ id_categoria: number }[]>`
    WITH RECURSIVE categorias AS (
      -- Caso base: la categoría inicial
      SELECT id_categoria
      FROM categoria
      WHERE slug = ${slug}

      UNION ALL

      -- Caso recursivo: busca hijos de cada categoría encontrada
      SELECT c.id_categoria
      FROM categoria c
      INNER JOIN categorias ct
        ON c.id_categoria_padre = ct.id_categoria
    )
    SELECT id_categoria FROM categorias;
  `;

  // Convertimos resultado a array simple
  return result.map(r => r.id_categoria);
};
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
