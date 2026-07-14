// Dashboard básico para confirmar que el login y el layout funcionan.

import { Card } from 'flowbite-react';
import { HiShoppingBag, HiCube, HiExclamation } from 'react-icons/hi';
import { useAuthStore } from '../../store/auth.store';

export default function DashboardPage() {
  const usuario = useAuthStore((state) => state.usuario);

  return (
    <div>
      <h1 className="text-2xl font-bold text-gray-800 mb-1">Dashboard</h1>
      <p className="text-gray-500 mb-6">Bienvenido, {usuario?.nombre}</p>

      {/* Cards de resumen — por ahora con datos estáticos */}
      {/* Después los conectamos a los endpoints reales */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">

        <Card>
          <div className="flex items-center gap-4">
            <div className="p-3 bg-blue-100 rounded-lg">
              <HiShoppingBag className="text-blue-600 text-2xl" />
            </div>
            <div>
              <p className="text-sm text-gray-500">Productos activos</p>
              <p className="text-2xl font-bold">—</p>
            </div>
          </div>
        </Card>

        <Card>
          <div className="flex items-center gap-4">
            <div className="p-3 bg-green-100 rounded-lg">
              <HiCube className="text-green-600 text-2xl" />
            </div>
            <div>
              <p className="text-sm text-gray-500">Variantes en stock</p>
              <p className="text-2xl font-bold">—</p>
            </div>
          </div>
        </Card>

        <Card>
          <div className="flex items-center gap-4">
            <div className="p-3 bg-red-100 rounded-lg">
              <HiExclamation className="text-red-600 text-2xl" />
            </div>
            <div>
              <p className="text-sm text-gray-500">Bajo stock</p>
              <p className="text-2xl font-bold">—</p>
            </div>
          </div>
        </Card>

      </div>
    </div>
  );
}


