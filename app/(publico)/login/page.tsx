import type { Metadata } from "next";
import Link from "next/link";
import { FormularioLogin } from "./FormularioLogin";

export const metadata: Metadata = { title: "Iniciar sesión" };

export default async function PaginaLogin({ searchParams }: PageProps<"/login">) {
  const { motivo } = await searchParams;

  return (
    <>
      <h1 className="text-xl font-semibold tracking-tight">Inicia sesión</h1>
      <p className="mt-1 text-sm text-slate-500">Ingresa con tu correo y contraseña.</p>

      {motivo === "sesion" && (
        <p className="mt-4 rounded-lg bg-amber-50 px-3 py-2 text-sm text-amber-800 ring-1 ring-inset ring-amber-200">
          Tu sesión terminó. Vuelve a iniciar sesión para continuar.
        </p>
      )}

      <FormularioLogin />

      <p className="mt-6 text-center text-sm text-slate-500">
        ¿No tienes cuenta?{" "}
        <Link href="/registro" className="font-medium text-indigo-600 hover:text-indigo-700">
          Regístrate
        </Link>
      </p>
    </>
  );
}
