"use client";
import { useEffect, useState } from "react";
import { MessageCircle } from "lucide-react";
import { ligaWhatsApp } from "@/lib/sitio";

/** Botón de WhatsApp que aparece al pasar la portada. Se esconde donde ya hay otro botón de cotizar. */
export function BotonFlotante() {
  const [paso, setPaso] = useState(false);
  const [estorba, setEstorba] = useState(false);
  useEffect(() => {
    const f = () => setPaso(window.scrollY > 640);
    f(); addEventListener("scroll", f, { passive: true });
    const vigilar = ["arma", "cierre"].map((id) => document.getElementById(id)).filter(Boolean) as HTMLElement[];
    const vistos = new Set<Element>();
    const io = new IntersectionObserver((es) => {
      es.forEach((e) => (e.isIntersecting ? vistos.add(e.target) : vistos.delete(e.target)));
      setEstorba(vistos.size > 0);
    });
    vigilar.forEach((el) => io.observe(el));
    return () => { removeEventListener("scroll", f); io.disconnect(); };
  }, []);
  const ver = paso && !estorba;
  return (
    <a href={ligaWhatsApp("Hola Omar, vi tu página y quiero una demo para mi negocio.")} target="_blank" rel="noopener"
      data-ver={ver || undefined} tabIndex={ver ? 0 : -1} aria-hidden={!ver || undefined}
      className="flotante boton fixed bottom-5 right-5 z-30 inline-flex h-14 items-center gap-2 rounded-full bg-naranja pl-4 pr-5 text-sm font-semibold text-hoja shadow-[0_14px_30px_-10px_var(--naranja)] hover:bg-naranja-2">
      <MessageCircle className="size-5" aria-hidden="true" /> Pide tu demo gratis
    </a>
  );
}
