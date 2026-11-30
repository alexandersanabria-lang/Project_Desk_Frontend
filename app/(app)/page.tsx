import { redirect } from "next/navigation";

// La página de inicio es el panel
export default function Inicio() {
  redirect("/panel");
}
