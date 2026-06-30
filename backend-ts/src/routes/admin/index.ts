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
