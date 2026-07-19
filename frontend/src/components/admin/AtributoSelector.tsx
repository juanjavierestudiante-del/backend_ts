// Selector de atributos para una variante.
// Permite:
// 1. Ver qué atributos tiene la variante actualmente
// 2. Asignar un valor existente (ej: Color → Rojo)
// 3. Crear un valor nuevo dentro de un atributo (ej: Color → "Turquesa")
// 4. Crear un atributo completamente nuevo (ej: "Acabado")
// 5. Quitar un atributo de la variante

import { useState } from 'react';
import { Badge, Button, Select, TextInput, Label } from 'flowbite-react';
import { HiPlus, HiX, HiChevronDown } from 'react-icons/hi';
import {
  useAtributos,
  useCrearAtributo,
  useCrearValorAtributo,
  useAsignarAtributo,
  useQuitarAtributo,
} from '../../hooks/admin/useAtributos';

interface AtributoAsignado {
  idValor: number;
  valorAtributo: {
    valor: string;
    atributo: { nombre: string };
  };
}

interface Props {
  idVariante: number;
  idProducto: number;
  atributosAsignados: AtributoAsignado[];
}

export default function AtributoSelector({ idVariante, idProducto, atributosAsignados }: Props) {
  const { data: atributos } = useAtributos();
  const { mutate: asignar } = useAsignarAtributo(idProducto);
  const { mutate: quitar } = useQuitarAtributo(idProducto);
  const { mutate: crearAtributo, isPending: creandoAtributo } = useCrearAtributo();
  const { mutate: crearValor, isPending: creandoValor } = useCrearValorAtributo();

  // Para el select de atributo/valor existente
  const [idAtributoSeleccionado, setIdAtributoSeleccionado] = useState<number | ''>('');
  const [idValorSeleccionado, setIdValorSeleccionado] = useState<number | ''>('');

  // Para crear valor nuevo en atributo existente
  const [nuevoValor, setNuevoValor] = useState('');
  const [mostrarNuevoValor, setMostrarNuevoValor] = useState(false);

  // Para crear atributo completamente nuevo
  const [nuevoAtributo, setNuevoAtributo] = useState('');
  const [mostrarNuevoAtributo, setMostrarNuevoAtributo] = useState(false);

  // IDs de atributos ya asignados a esta variante (para no duplicar)
  const idsAsignados = atributosAsignados.map((a) => a.idValor);

  // Atributo seleccionado actualmente (para mostrar sus valores)
  const atributoActual = atributos?.find(
    (a) => a.idAtributo === Number(idAtributoSeleccionado)
  );

  // Valores del atributo seleccionado que NO están asignados todavía
  const valoresDisponibles = atributoActual?.valores.filter(
    (v) => !idsAsignados.includes(v.idValor)
  );

  const handleAsignar = () => {
    if (!idValorSeleccionado) return;
    asignar({ idVariante, idValor: Number(idValorSeleccionado) });
    // Limpia los selects después de asignar
    setIdValorSeleccionado('');
    setIdAtributoSeleccionado('');
  };

  const handleCrearValor = () => {
    if (!nuevoValor.trim() || !idAtributoSeleccionado) return;
    crearValor(
      { idAtributo: Number(idAtributoSeleccionado), valor: nuevoValor.trim() },
      {
        onSuccess: (valorCreado) => {
          // Asigna automáticamente el valor recién creado a la variante
          asignar({ idVariante, idValor: valorCreado.idValor });
          setNuevoValor('');
          setMostrarNuevoValor(false);
        },
      }
    );
  };

  const handleCrearAtributo = () => {
    if (!nuevoAtributo.trim()) return;
    crearAtributo(nuevoAtributo.trim(), {
      onSuccess: () => {
        setNuevoAtributo('');
        setMostrarNuevoAtributo(false);
      },
    });
  };

  return (
    <div className="mt-2">

      {/* Atributos ya asignados a la variante */}
      <div className="flex flex-wrap gap-1 mb-3">
        {atributosAsignados.length === 0 && (
          <p className="text-xs text-gray-400">Sin atributos asignados</p>
        )}
        {atributosAsignados.map((a) => (
          <Badge key={a.idValor} color="indigo" className="flex items-center gap-1 pr-1">
            <span>{a.valorAtributo.atributo.nombre}: {a.valorAtributo.valor}</span>
            {/* Botón para quitar el atributo */}
            <button
              onClick={() => quitar({ idVariante, idValor: a.idValor })}
              className="ml-1 hover:text-red-400"
            >
              <HiX className="h-3 w-3" />
            </button>
          </Badge>
        ))}
      </div>

      {/* Selector: atributo existente → valor existente */}
      <div className="flex gap-2 items-end flex-wrap">

        {/* Select de atributo */}
        <div className="flex-1 min-w-32">
          <Label className="text-xs mb-1 block">Atributo</Label>
          <Select
            sizing="sm"
            value={idAtributoSeleccionado}
            onChange={(e) => {
              setIdAtributoSeleccionado(Number(e.target.value) || '');
              setIdValorSeleccionado('');
              setMostrarNuevoValor(false);
            }}
          >
            <option value="">Seleccionar...</option>
            {atributos?.map((a) => (
              <option key={a.idAtributo} value={a.idAtributo}>{a.nombre}</option>
            ))}
          </Select>
        </div>

        {/* Select de valor — solo si hay atributo seleccionado */}
        {idAtributoSeleccionado && !mostrarNuevoValor && (
          <div className="flex-1 min-w-32">
            <Label className="text-xs mb-1 block">Valor</Label>
            <Select
              sizing="sm"
              value={idValorSeleccionado}
              onChange={(e) => setIdValorSeleccionado(Number(e.target.value) || '')}
            >
              <option value="">Seleccionar...</option>
              {valoresDisponibles?.map((v) => (
                <option key={v.idValor} value={v.idValor}>{v.valor}</option>
              ))}
            </Select>
          </div>
        )}

        {/* Botón asignar */}
        {idValorSeleccionado && (
          <Button size="xs" onClick={handleAsignar}>
            <HiPlus className="mr-1 h-3 w-3" />
            Asignar
          </Button>
        )}

      </div>

      {/* Opciones secundarias si hay atributo seleccionado */}
      {idAtributoSeleccionado && (
        <div className="mt-2 flex gap-2 flex-wrap">

          {/* Crear valor nuevo en el atributo seleccionado */}
          {!mostrarNuevoValor ? (
            <button
              onClick={() => setMostrarNuevoValor(true)}
              className="text-xs text-blue-600 hover:underline flex items-center gap-1"
            >
              <HiPlus className="h-3 w-3" />
              Nuevo valor en "{atributoActual?.nombre}"
            </button>
          ) : (
            <div className="flex gap-2 items-center">
              <TextInput
                sizing="sm"
                placeholder={`Nuevo valor (ej: Turquesa)`}
                value={nuevoValor}
                onChange={(e) => setNuevoValor(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleCrearValor()}
              />
              <Button size="xs" onClick={handleCrearValor} disabled={creandoValor}>
                {creandoValor ? '...' : 'Crear y asignar'}
              </Button>
              <button
                onClick={() => { setMostrarNuevoValor(false); setNuevoValor(''); }}
                className="text-xs text-gray-400 hover:text-gray-600"
              >
                Cancelar
              </button>
            </div>
          )}

        </div>
      )}

      {/* Crear atributo completamente nuevo */}
      <div className="mt-3 border-t pt-3">
        {!mostrarNuevoAtributo ? (
          <button
            onClick={() => setMostrarNuevoAtributo(true)}
            className="text-xs text-gray-500 hover:text-blue-600 flex items-center gap-1"
          >
            <HiPlus className="h-3 w-3" />
            Crear atributo nuevo (ej: "Acabado", "Fragancia")
          </button>
        ) : (
          <div className="flex gap-2 items-center">
            <TextInput
              sizing="sm"
              placeholder="Nombre del atributo (ej: Acabado)"
              value={nuevoAtributo}
              onChange={(e) => setNuevoAtributo(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleCrearAtributo()}
            />
            <Button size="xs" onClick={handleCrearAtributo} disabled={creandoAtributo}>
              {creandoAtributo ? '...' : 'Crear atributo'}
            </Button>
            <button
              onClick={() => { setMostrarNuevoAtributo(false); setNuevoAtributo(''); }}
              className="text-xs text-gray-400 hover:text-gray-600"
            >
              Cancelar
            </button>
          </div>
        )}
      </div>

    </div>
  );
}


