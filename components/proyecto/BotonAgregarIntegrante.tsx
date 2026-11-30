"use client";

import { Check, LoaderCircle, Search, UserPlus } from "lucide-react";
import { useEffect, useState } from "react";
import { agregarMiembro, buscarPersonas } from "@/app/acciones/proyectos";
import { Boton, BotonEnviar } from "@/components/ui/Boton";
import { Modal, PieModal } from "@/components/ui/Modal";
import { MensajeError } from "@/components/ui/Campo";
import { Avatar } from "@/components/ui/Avatar";
import { useFormularioAccion } from "@/components/ui/useFormularioAccion";

type Persona = { id: number; nombre: string; correo: string };

// RF-17: buscar a una persona por nombre o correo y agregarla al equipo
export function BotonAgregarIntegrante({ proyectoId, idsActuales }: { proyectoId: number; idsActuales: number[] }) {
  const [abierto, setAbierto] = useState(false);

  return (
    <>
      <Boton variante="primario" onClick={() => setAbierto(true)}>
        <UserPlus className="size-4" aria-hidden /> Agregar integrante
      </Boton>
      <Modal abierto={abierto} alCerrar={() => setAbierto(false)} titulo="Agregar integrante" descripcion="Busca a la persona por su nombre o correo.">
        <FormularioIntegrante proyectoId={proyectoId} idsActuales={idsActuales} alTerminar={() => setAbierto(false)} />
      </Modal>
    </>
  );
}

function FormularioIntegrante({
  proyectoId,
  idsActuales,
  alTerminar,
}: {
  proyectoId: number;
  idsActuales: number[];
  alTerminar: () => void;
}) {
  const [busqueda, setBusqueda] = useState("");
  const [resultados, setResultados] = useState<Persona[]>([]);
  const [buscando, setBuscando] = useState(false);
  const [elegida, setElegida] = useState<Persona | null>(null);
  const [resultado, enviar] = useFormularioAccion(agregarMiembro.bind(null, proyectoId), alTerminar);

  // Busca cuando se deja de escribir (300 ms)
  useEffect(() => {
    if (busqueda.trim().length < 2) return;
    const espera = setTimeout(async () => {
      setBuscando(true);
      setResultados(await buscarPersonas(busqueda));
      setBuscando(false);
    }, 300);
    return () => clearTimeout(espera);
  }, [busqueda]);

  const busquedaValida = busqueda.trim().length >= 2;

  return (
    <form action={enviar}>
      <input type="hidden" name="usuarioId" value={elegida?.id ?? ""} />
      <div className="relative">
        <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-slate-400" aria-hidden />
        <input
          type="search"
          value={busqueda}
          onChange={(evento) => setBusqueda(evento.target.value)}
          placeholder="Escribe al menos 2 letras"
          aria-label="Buscar persona"
          className="control pl-9"
          autoFocus
        />
      </div>

      <ul className="mt-3 max-h-64 space-y-1 overflow-y-auto" aria-label="Resultados">
        {buscando && (
          <li className="flex items-center gap-2 px-3 py-3 text-sm text-slate-500">
            <LoaderCircle className="size-4 animate-spin" aria-hidden /> Buscando…
          </li>
        )}
        {!buscando && busquedaValida && resultados.length === 0 && (
          <li className="px-3 py-3 text-sm text-slate-500">No se encontró a nadie con ese nombre o correo.</li>
        )}
        {!buscando &&
          busquedaValida &&
          resultados.map((persona) => {
            const yaEsta = idsActuales.includes(persona.id);
            const seleccionada = elegida?.id === persona.id;
            return (
              <li key={persona.id}>
                <button
                  type="button"
                  disabled={yaEsta}
                  onClick={() => setElegida(persona)}
                  className={`flex w-full items-center gap-3 rounded-lg px-3 py-2 text-left transition ${
                    seleccionada ? "bg-indigo-50 ring-1 ring-indigo-300" : "hover:bg-slate-50"
                  } disabled:cursor-not-allowed disabled:opacity-50`}
                >
                  <Avatar nombre={persona.nombre} />
                  <span className="min-w-0 flex-1">
                    <span className="block truncate text-sm font-medium">{persona.nombre}</span>
                    <span className="block truncate text-xs text-slate-500">{persona.correo}</span>
                  </span>
                  {yaEsta && <span className="text-xs text-slate-500">Ya es integrante</span>}
                  {seleccionada && <Check className="size-4 text-indigo-600" aria-hidden />}
                </button>
              </li>
            );
          })}
      </ul>

      <div className="mt-3">
        <MensajeError mensaje={resultado?.error} />
      </div>

      <PieModal>
        <Boton onClick={alTerminar}>Cancelar</Boton>
        <BotonEnviar disabled={!elegida}>{elegida ? `Agregar a ${elegida.nombre.split(" ")[0]}` : "Agregar"}</BotonEnviar>
      </PieModal>
    </form>
  );
}
