"use client";
import { useEffect, useRef, useState } from "react";

/**
 * Puntero con contexto.
 * Compu (mouse): un aro sigue al cursor con un poco de retraso y, sobre algo que se puede usar,
 * crece y dice qué pasa ("Pruébalo", "WhatsApp", "Márcalo"…). El cursor normal no se esconde.
 * Celular: al tocar sale una onda naranja y, si tocaste algo con contexto, la palabra un momento.
 * Con movimiento reducido: sin seguimiento ni onda.
 */
const ETIQUETA_POR_DEFECTO = "";

function etiquetaDe(el: Element | null): { texto: string; activo: boolean } {
  if (!el) return { texto: "", activo: false };
  const ctx = el.closest<HTMLElement>("[data-puntero]");
  const accion = el.closest("a, button, label, input, textarea, [role='tab']");
  if (accion) {
    const href = accion.getAttribute("href") ?? "";
    if (href.includes("wa.me")) return { texto: "WhatsApp", activo: true };
    if (href.startsWith("mailto:")) return { texto: "Correo", activo: true };
  }
  if (ctx) return { texto: ctx.dataset.puntero ?? ETIQUETA_POR_DEFECTO, activo: true };
  return { texto: "", activo: !!accion };
}

export function Puntero() {
  const aro = useRef<HTMLDivElement>(null);
  const [modo, setModo] = useState<"mouse" | "dedo" | null>(null);
  const [toques, setToques] = useState<{ id: number; x: number; y: number; texto: string }[]>([]);

  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (matchMedia("(hover: hover) and (pointer: fine)").matches) setModo("mouse");
    else setModo("dedo");
  }, []);

  // Compu: el aro sigue al mouse con retraso suave
  useEffect(() => {
    if (modo !== "mouse") return;
    const el = aro.current!;
    let x = innerWidth / 2, y = innerHeight / 2, ax = x, ay = y, raf = 0, visible = false;
    const mover = (e: PointerEvent) => {
      x = e.clientX; y = e.clientY;
      if (!visible) { ax = x; ay = y; visible = true; el.dataset.visible = ""; }
      const { texto, activo } = etiquetaDe(e.target as Element);
      if (activo) el.dataset.activo = ""; else delete el.dataset.activo;
      el.querySelector("span")!.textContent = texto;
      if (texto) el.dataset.texto = ""; else delete el.dataset.texto;
    };
    const salir = () => { visible = false; delete el.dataset.visible; };
    const bajar = () => { el.dataset.presion = ""; };
    const subir = () => { delete el.dataset.presion; };
    const paso = () => {
      ax += (x - ax) * 0.2; ay += (y - ay) * 0.2;
      el.style.transform = `translate3d(${ax}px, ${ay}px, 0)`;
      raf = requestAnimationFrame(paso);
    };
    raf = requestAnimationFrame(paso);
    addEventListener("pointermove", mover, { passive: true });
    document.addEventListener("pointerleave", salir);
    addEventListener("pointerdown", bajar);
    addEventListener("pointerup", subir);
    return () => {
      cancelAnimationFrame(raf);
      removeEventListener("pointermove", mover);
      document.removeEventListener("pointerleave", salir);
      removeEventListener("pointerdown", bajar);
      removeEventListener("pointerup", subir);
    };
  }, [modo]);

  // Celular: onda al tocar, con la palabra del contexto
  useEffect(() => {
    if (modo !== "dedo") return;
    let n = 0;
    const tocar = (e: PointerEvent) => {
      const { texto } = etiquetaDe(e.target as Element);
      const id = ++n;
      setToques((t) => [...t.slice(-3), { id, x: e.clientX, y: e.clientY, texto }]);
      window.setTimeout(() => setToques((t) => t.filter((q) => q.id !== id)), 900);
    };
    addEventListener("pointerdown", tocar, { passive: true });
    return () => removeEventListener("pointerdown", tocar);
  }, [modo]);

  if (modo === "mouse") {
    return (
      <div ref={aro} className="puntero" aria-hidden="true">
        <div className="puntero-aro"><span /></div>
      </div>
    );
  }
  if (modo === "dedo") {
    return (
      <div aria-hidden="true">
        {toques.map((t) => (
          <div key={t.id} className="toque" style={{ left: t.x, top: t.y }}>
            <i className="toque-onda" />
            {t.texto && <span className="toque-texto">{t.texto}</span>}
          </div>
        ))}
      </div>
    );
  }
  return null;
}
