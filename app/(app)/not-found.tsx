import Link from "next/link";
import { SearchX } from "lucide-react";
import { clasesBoton } from "@/components/ui/estilosBoton";

// Se muestra cuando algo no existe o el usuario no tiene acceso a él
export default function NoEncontrado() {
  return (
    <div className="flex flex-col items-center py-20 text-center">
      <span className="mb-4 flex size-12 items-center justify-center rounded-full bg-slate-100 text-slate-500">
        <SearchX className="size-6" aria-hidden />
      </span>
      <h1 className="text-lg font-semibold">No encontramos esta página</h1>
      <p className="mt-1 max-w-sm text-sm text-slate-500">
        Puede que no exista, que se haya eliminado o que no tengas permiso para verla.
      </p>
      <Link href="/panel" className={`${clasesBoton("primario")} mt-6`}>
        Volver al panel
      </Link>
    </div>
  );
}
