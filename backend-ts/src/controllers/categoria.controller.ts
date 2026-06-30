// Controlador de Categoría.

import type { Request, Response } from 'express';
import * as categoriaService from '../services/categoria.service.js';
import { asyncHandler } from '../utils/helpers.js';

export const listar = asyncHandler(async (req: Request, res: Response) => {
  const categorias = await categoriaService.listar();
  res.json(categorias);
});

export const listarRaiz = asyncHandler(async (req: Request, res: Response) => {
  const categorias = await categoriaService.listarRaiz();
  res.json(categorias);
});

export const obtenerPorId = asyncHandler(async (req: Request, res: Response) => {
  const categoria = await categoriaService.obtenerPorId(req.params.id);
  res.json(categoria);
});

export const crear = asyncHandler(async (req: Request, res: Response) => {
  const categoria = await categoriaService.crear(req.body);
  res.status(201).json(categoria);
});

export const actualizar = asyncHandler(async (req: Request, res: Response) => {
  const categoria = await categoriaService.actualizar(req.params.id, req.body);
  res.json(categoria);
});

export const eliminar = asyncHandler(async (req: Request, res: Response) => {
  await categoriaService.eliminar(req.params.id);
  res.status(204).send();
});
