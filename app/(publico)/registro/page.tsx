import type { Metadata } from "next";
import Link from "next/link";
import { FormularioRegistro } from "./FormularioRegistro";

export const metadata: Metadata = { title: "Crear cuenta" };

export default function PaginaRegistro() {
  return (
    <>
      <h1 className="text-xl font-semibold tracking-tight">Crea tu cuenta</h1>
      <p className="mt-1 text-sm text-slate-500">
        Empiezas como miembro. Un administrador puede asignarte otro rol.
      </p>

      <FormularioRegistro />

      <p className="mt-6 text-center text-sm text-slate-500">
        ¿Ya tienes cuenta?{" "}
        <Link href="/login" className="font-medium text-indigo-600 hover:text-indigo-700">
          Inicia sesión
        </Link>
      </p>
    </>
  );
}
