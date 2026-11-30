import { colorAvatar, iniciales } from "@/lib/formato";

const TAMANOS = {
  pequeno: "size-6 text-[10px]",
  normal: "size-8 text-xs",
  grande: "size-10 text-sm",
};

export function Avatar({ nombre, tamano = "normal" }: { nombre: string; tamano?: keyof typeof TAMANOS }) {
  return (
    <span
      title={nombre}
      className={`inline-flex shrink-0 items-center justify-center rounded-full font-semibold ${TAMANOS[tamano]} ${colorAvatar(nombre)}`}
    >
      {iniciales(nombre)}
    </span>
  );
}
