"use client";
import { useEffect, useRef } from "react";
import { Revelar } from "./Revelar";

/** Tres ideas en video corto (sin audio): lo que un sistema puede hacer por giro. Datos de ejemplo. */
const VIDEOS = [
  { src: "/videos/ejemplo-citas", giro: "Barbería", titulo: "Citas que se agendan solas", texto: "El cliente pide por WhatsApp, se aparta en la agenda y le llega su recordatorio." },
  { src: "/videos/ejemplo-inventario", giro: "Tienda", titulo: "Te avisa qué se acaba", texto: "Cada venta descuenta del inventario y, cuando algo se acaba, pides al proveedor de un toque." },
  { src: "/videos/ejemplo-cobro-link", giro: "Estética", titulo: "Cobra con un link", texto: "Generas el link, lo mandas por WhatsApp y el pago cae directo en tu corte del día." },
];

function Video({ src, titulo }: { src: string; titulo: string }) {
  const ref = useRef<HTMLVideoElement>(null);
  // Solo se reproduce cuando está a la vista; con movimiento reducido se queda en la imagen fija
  useEffect(() => {
    const v = ref.current;
    if (!v || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) v.play().catch(() => {}); else v.pause(); }, { threshold: 0.4 });
    io.observe(v);
    return () => io.disconnect();
  }, []);
  return (
    <video ref={ref} muted loop playsInline preload="none" poster={`${src}.jpg`} aria-label={`Ejemplo en video: ${titulo}`}
      className="aspect-[4/5] w-full rounded-[20px] border border-trazo bg-papel-2 object-cover shadow-[0_24px_50px_-32px_oklch(0.225_0.008_70/0.55)]">
      <source src={`${src}.mp4`} type="video/mp4" />
    </video>
  );
}

export function Ejemplos() {
  return (
    <section id="ejemplos" data-puntero="Míralo" aria-labelledby="ejemplos-t" className="mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:py-28">
      <Revelar className="max-w-3xl">
        <p className="etiqueta text-naranja">Ideas que se pueden programar</p>
        <h2 id="ejemplos-t" className="font-titulo mt-3 text-fluid-xl font-bold leading-[1.02] text-balance">Así se ve cuando el negocio trabaja solo.</h2>
        <p className="mt-5 max-w-[56ch] text-fluid-base leading-relaxed text-tinta-2">Tres ejemplos de lo que hago para distintos giros. Los datos son inventados; la forma de trabajar, no.</p>
      </Revelar>
      <ul className="-mx-4 mt-12 flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-4 [scrollbar-width:none] sm:mx-0 sm:grid sm:grid-cols-3 sm:gap-6 sm:overflow-visible sm:px-0 sm:pb-0">
        {VIDEOS.map((v, i) => (
          <Revelar key={v.src} como="li" retraso={i * 90} className="w-[78%] shrink-0 snap-center sm:w-auto">
            <Video src={v.src} titulo={v.titulo} />
            <div className="mt-4">
              <p className="etiqueta text-tinta-3">{v.giro}</p>
              <h3 className="font-titulo mt-1.5 text-xl font-bold">{v.titulo}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-tinta-2">{v.texto}</p>
            </div>
          </Revelar>
        ))}
      </ul>
    </section>
  );
}
