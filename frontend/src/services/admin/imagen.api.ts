// Peticiones de subida y borrado de imágenes.
// Usa FormData porque son archivos, no JSON.

import adminApi from '../axios.admin';

// Sube imagen de un producto
export const subirImagenProducto = async (
  idProducto: number,
  archivo: File,
  principal = false
) => {
  const form = new FormData();
  form.append('imagen', archivo);
  form.append('principal', String(principal));

  const { data } = await adminApi.post(
    `/admin/imagenes/producto/${idProducto}`,
    form,
    { headers: { 'Content-Type': 'multipart/form-data' } }
  );
  return data;
};

// Sube imagen de una variante
export const subirImagenVariante = async (
  idVariante: number,
  archivo: File,
  principal = false
) => {
  const form = new FormData();
  form.append('imagen', archivo);
  form.append('principal', String(principal));

  const { data } = await adminApi.post(
    `/admin/imagenes/variante/${idVariante}`,
    form,
    { headers: { 'Content-Type': 'multipart/form-data' } }
  );
  return data;
};

// Borra imagen de producto por su id
export const eliminarImagenProducto = async (idImagen: number): Promise<void> => {
  await adminApi.delete(`/admin/imagenes/producto/${idImagen}`);
};

// Borra imagen de variante por su id
export const eliminarImagenVariante = async (idImagen: number): Promise<void> => {
  await adminApi.delete(`/admin/imagenes/variante/${idImagen}`);
};

