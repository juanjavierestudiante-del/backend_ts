import { useState } from 'react';
import { Search, X } from 'lucide-react';

interface BuscadorProductosProps {
  onBuscar: (query: string) => void;
  placeholder?: string;
}

export default function BuscadorProductos({ onBuscar, placeholder = 'Buscar productos...' }: BuscadorProductosProps) {
  const [texto, setTexto] = useState('');

  const buscarAhora = () => {
    onBuscar(texto.trim());
  };

  const limpiar = () => {
    setTexto('');
    onBuscar('');
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      buscarAhora();
    }
  };

  return (
    <div className="flex items-center w-full gap-2">
      <div className="relative flex-1">
        <Search size={18} className="absolute text-gray-400 -translate-y-1/2 left-3 top-1/2" />
        <input
          type="text"
          value={texto}
          onChange={(e) => setTexto(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder={placeholder}
          className="w-full py-2 pl-10 pr-10 text-sm text-gray-800 placeholder-gray-400 transition bg-white border border-gray-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-purple-400"
        />
        {texto && (
          <button
            onClick={limpiar}
            className="absolute text-gray-400 -translate-y-1/2 right-3 top-1/2 hover:text-gray-700"
            aria-label="Limpiar búsqueda"
          >
            <X size={16} />
          </button>
        )}
      </div>

      <button
        onClick={buscarAhora}
        className="px-5 py-2 text-sm font-semibold text-white transition bg-purple-600 rounded-2xl hover:bg-purple-700"
      >
        Buscar
      </button>
    </div>
  );
}