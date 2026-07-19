import { Router } from 'express';
import productoRoutes from './producto.routes.js';
import categoriaRoutes from './categoria.routes.js';
import inventarioRoutes from './inventario.routes.js';
import productoVarianteRoutes from './productoVariante.routes.js';
import imagenRoutes from './imagen.routes.js';

const router = Router();

router.use('/productos', productoRoutes);
router.use('/categorias', categoriaRoutes);
router.use('/inventario', inventarioRoutes);
router.use('/variantes', productoVarianteRoutes);
router.use('/imagenes', imagenRoutes);

export default router;

import prisma from '../../config/prisma.js';
import { asyncHandler } from '../../utils/helpers.js';

// Dentro del router admin, agrega:
router.get('/marcas', asyncHandler(async (req, res) => {
  const marcas = await prisma.marca.findMany({ orderBy: { nombre: 'asc' } });
  res.json(marcas);
}));

router.get('/unidades', asyncHandler(async (req, res) => {
  const unidades = await prisma.unidadMedida.findMany({ orderBy: { nombre: 'asc' } });
  res.json(unidades);
}));