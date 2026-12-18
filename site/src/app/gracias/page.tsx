import type { Metadata } from "next";
import Link from "next/link";
import { MessageCircle } from "lucide-react";
import { Marca } from "@/components/Marca";
import { SITIO, ligaWhatsApp } from "@/lib/sitio";

export const metadata: Metadata = {
  title: "Solicitud recibida · Taller Digital by Omar",
  description: "Gracias por tu interés. Te contesto por WhatsApp.",
  alternates: { canonical: "/gracias" },
  robots: { index: false, follow: false },
};

export default function Gracias() {
  return (
    <main className="min-h-dvh px-4 py-10 sm:py-16">
      <article className="mx-auto max-w-2xl">
        <Link href="/" aria-label="Volver al inicio"><Marca /></Link>
        <p className="etiqueta mt-12 text-naranja">Solicitud recibida</p>
        <h1 className="font-titulo mt-3 text-fluid-xl font-extrabold leading-[1.02]">Gracias. Ya tengo tu idea en la mesa.</h1>
        <p className="mt-5 max-w-[48ch] text-fluid-base leading-relaxed text-tinta-2">
          Te contesto por WhatsApp para platicar cómo trabaja tu negocio. Si todavía no me escribiste, hazlo aquí y lo vemos hoy.
        </p>
        <a href={ligaWhatsApp("Hola Omar, quiero cotizar un sistema para mi negocio.")} target="_blank" rel="noopener"
          className="boton mt-9 inline-flex h-14 items-center gap-2.5 rounded-full bg-naranja px-8 text-base font-semibold text-hoja hover:bg-naranja-2">
          <MessageCircle className="size-5" aria-hidden="true" /> Escríbeme al {SITIO.whatsappVisible}
        </a>
        <p className="mt-6 text-sm text-tinta-3">
          O por correo: <a href={`mailto:${SITIO.correo}`} className="underline underline-offset-2">{SITIO.correo}</a>
        </p>
        <Link href="/" className="mt-10 inline-block text-sm font-semibold text-tinta underline underline-offset-4">← Volver al inicio</Link>
      </article>
    </main>
  );
}
