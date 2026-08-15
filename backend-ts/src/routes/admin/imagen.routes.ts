import { Router } from 'express';
import * as imagenController from '../../controllers/imagen.controller.js';
import { upload } from '../../config/multer.js';

const router = Router();

router.post(
  '/producto/:idProducto',
  upload.single('imagen'),
  imagenController.subirImagenProducto
);

router.post(
  '/variante/:idVariante',
  upload.single('imagen'),
  imagenController.subirImagenVariante
);

router.delete('/producto/:id', imagenController.eliminarImagenProducto);
router.delete('/variante/:id', imagenController.eliminarImagenVariante);

router.post(
  '/categoria/:idCategoria',
  upload.single('imagen'),
  imagenController.subirImagenCategoria
);
router.delete('/categoria/:id', imagenController.eliminarImagenCategoria);

export default router;
