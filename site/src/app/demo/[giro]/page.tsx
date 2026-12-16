import type { Metadata } from "next";
import { Suspense } from "react";
import { notFound } from "next/navigation";
import { DemoGiro } from "@/components/DemoGiro";
import { GIROS, type Giro } from "@/lib/giros";

type Params = Promise<{ giro: string }>;
type Busqueda = Promise<{ n?: string | string[] }>;

function limpiar(n?: string | string[]) {
  const t = (Array.isArray(n) ? n[0] : n ?? "").replace(/\s+/g, " ").trim().slice(0, 48);
  return t || null;
}

export function generateStaticParams() {
  return Object.keys(GIROS).map((giro) => ({ giro }));
}

export async function generateMetadata({ params, searchParams }: { params: Params; searchParams: Busqueda }): Promise<Metadata> {
  const { giro } = await params;
  const info = GIROS[giro as Giro];
  if (!info) return {};
  const negocio = limpiar((await searchParams).n);
  const titulo = negocio ? `Demo para ${negocio}` : `Demo para ${info.plural}`;
  const descripcion = `${info.promesa} Muestra hecha por Taller Digital by Omar.`;
  return {
    title: `${titulo} · Taller Digital by Omar`,
    description: descripcion,
    robots: { index: false, follow: false },
    openGraph: { title: titulo, description: descripcion, siteName: "Taller Digital by Omar", locale: "es_MX", type: "website" },
  };
}

export default async function PaginaDemo({ params, searchParams }: { params: Params; searchParams: Busqueda }) {
  const { giro } = await params;
  if (!(giro in GIROS)) notFound();
  return (
    <Suspense fallback={<Cargando />}>
      <ConNombre giro={giro as Giro} searchParams={searchParams} />
    </Suspense>
  );
}

async function ConNombre({ giro, searchParams }: { giro: Giro; searchParams: Busqueda }) {
  const negocio = limpiar((await searchParams).n);
  return <DemoGiro giro={giro} negocio={negocio} />;
}

function Cargando() {
  return (
    <main className="grid min-h-dvh place-items-center px-4" aria-busy="true">
      <p className="etiqueta text-tinta-3">Cargando demo…</p>
    </main>
  );
}
