// Controlador de imágenes. Recibe el archivo (vía multer), lo sube a
// Cloudinary y guarda la referencia (public_id, url) en la tabla correspondiente.

import type { Request, Response } from 'express';
import prisma from '../config/prisma.js';
import * as cloudinaryService from '../services/cloudinary.service.js';
import { asyncHandler } from '../utils/helpers.js';

export const subirImagenProducto = asyncHandler(async (req: Request, res: Response) => {
  if (!req.file) {
    res.status(400).json({ error: 'No se envió ningún archivo' });
    return;
  }

  const { idProducto } = req.params;
  const { principal = false, ordenImagen = 1 } = req.body;

  const { publicId, url } = await cloudinaryService.subirImagen(req.file.buffer, 'productos');

  const imagen = await prisma.imagenProducto.create({
    data: {
      idProducto: Number(idProducto),
      publicId,
      url,
      principal: Boolean(principal),
      ordenImagen: Number(ordenImagen),
    },
  });

  res.status(201).json(imagen);
});

export const subirImagenVariante = asyncHandler(async (req: Request, res: Response) => {
  if (!req.file) {
    res.status(400).json({ error: 'No se envió ningún archivo' });
    return;
  }

  const { idVariante } = req.params;
  const { principal = false, ordenImagen = 1 } = req.body;

  const { publicId, url } = await cloudinaryService.subirImagen(req.file.buffer, 'variantes');

  const imagen = await prisma.imagenVariante.create({
    data: {
      idVariante: Number(idVariante),
      publicId,
      url,
      principal: Boolean(principal),
      ordenImagen: Number(ordenImagen),
    },
  });

  res.status(201).json(imagen);
});

export const eliminarImagenProducto = asyncHandler(async (req: Request, res: Response) => {
  const imagen = await prisma.imagenProducto.findUnique({ where: { idImagen: Number(req.params.id) } });
  if (!imagen) {
    res.status(404).json({ error: 'Imagen no encontrada' });
    return;
  }

  await cloudinaryService.borrarImagen(imagen.publicId);
  await prisma.imagenProducto.delete({ where: { idImagen: imagen.idImagen } });

  res.status(204).send();
});

export const eliminarImagenVariante = asyncHandler(async (req: Request, res: Response) => {
  const imagen = await prisma.imagenVariante.findUnique({ where: { idImagen: Number(req.params.id) } });
  if (!imagen) {
    res.status(404).json({ error: 'Imagen no encontrada' });
    return;
  }

  await cloudinaryService.borrarImagen(imagen.publicId);
  await prisma.imagenVariante.delete({ where: { idImagen: imagen.idImagen } });

  res.status(204).send();
});
