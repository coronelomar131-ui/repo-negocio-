import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Marca } from "@/components/Marca";
import { Pagar } from "@/components/Pagar";
import { Pie } from "@/components/Pie";

export const metadata: Metadata = {
  title: "Pagar en línea · Taller Digital by Omar",
  description: "Paga tu anticipo, avance o mensualidad con Mercado Pago.",
  alternates: { canonical: "/pagar" },
  robots: { index: false, follow: true },
};

export default function PaginaPagar() {
  return (
    <>
      <header className="mx-auto flex h-18 max-w-6xl items-center justify-between px-4 sm:px-6">
        <Link href="/" aria-label="Taller Digital by Omar, inicio"><Marca /></Link>
        <Link href="/" className="boton inline-flex h-11 items-center gap-2 rounded-full border border-trazo px-4 text-sm font-semibold hover:border-tinta">
          <ArrowLeft className="size-4" aria-hidden="true" /> Volver
        </Link>
      </header>
      <main id="contenido"><Pagar /></main>
      <Pie />
    </>
  );
}
