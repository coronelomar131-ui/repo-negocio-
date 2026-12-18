"use client";

import { useEffect, useRef, useState } from "react";
import { Check } from "lucide-react";

export const pesos = (n: number) => `$${n.toLocaleString("es-MX")}`;

/* ---------- piezas comunes ---------- */

export function useAviso() {
  const [aviso, setAviso] = useState<string | null>(null);
  const t = useRef<ReturnType<typeof setTimeout> | null>(null);
  const mostrar = (m: string) => {
    setAviso(m);
    if (t.current) clearTimeout(t.current);
    t.current = setTimeout(() => setAviso(null), 2600);
  };
  useEffect(() => () => { if (t.current) clearTimeout(t.current); }, []);
  return { aviso, mostrar };
}

export function Aviso({ texto }: { texto: string | null }) {
  return (
    <div aria-live="polite" className="pointer-events-none fixed inset-x-0 bottom-6 z-50 flex justify-center px-4">
      <p
        className="demo-aviso flex items-center gap-2 rounded-full bg-tinta px-4 py-2.5 text-sm font-semibold text-hoja shadow-lg"
        data-visible={texto ? "" : undefined}
      >
        <Check className="size-4 text-verde-suave" aria-hidden="true" /> {texto ?? " "}
      </p>
    </div>
  );
}

export function Burbuja({ quien, children, propia = false }: { quien: string; children: React.ReactNode; propia?: boolean }) {
  return (
    <div className="demo-entra rounded-2xl border border-linea bg-[oklch(0.93_0.03_150)] p-3">
      <p className="etiqueta text-[0.6rem] text-tinta-3">WhatsApp · {quien}</p>
      <p className={`mt-2 max-w-[85%] rounded-xl px-3 py-2 text-sm leading-snug ${propia ? "ml-auto bg-verde-suave" : "bg-hoja"}`}>{children}</p>
    </div>
  );
}

export function Pestanas<T extends string>({ valor, opciones, cambiar }: { valor: T; opciones: { id: T; texto: string }[]; cambiar: (v: T) => void }) {
  return (
    <div role="tablist" className="grid grid-flow-col gap-1 rounded-full bg-papel-2 p-1">
      {opciones.map((o) => (
        <button
          key={o.id}
          role="tab"
          aria-selected={valor === o.id}
          onClick={() => cambiar(o.id)}
          className={`boton h-10 cursor-pointer rounded-full px-3 text-sm font-semibold ${valor === o.id ? "bg-tinta text-hoja" : "text-tinta-2"}`}
        >
          {o.texto}
        </button>
      ))}
    </div>
  );
}

export function Tarjeta({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return <div className={`rounded-2xl border border-linea bg-hoja p-4 shadow-[0_1px_0_var(--linea),0_12px_30px_-18px_oklch(0.2_0.01_70/0.35)] ${className}`}>{children}</div>;
}

export function Chip({ tono, children }: { tono: "verde" | "naranja" | "gris" | "ambar"; children: React.ReactNode }) {
  const c = {
    verde: "bg-verde-suave text-[oklch(0.35_0.08_150)]",
    naranja: "bg-naranja-suave text-naranja-2",
    gris: "bg-papel-2 text-tinta-3",
    ambar: "bg-[oklch(0.93_0.07_85)] text-[oklch(0.42_0.08_70)]",
  }[tono];
  return <span className={`shrink-0 rounded-full px-2.5 py-1 text-[0.7rem] font-semibold ${c}`}>{children}</span>;
}

