"use client";
import { useState } from "react";
import { MessageCircle, Check, Sparkles } from "lucide-react";
import { ligaWhatsApp } from "@/lib/sitio";
import { Revelar } from "./Revelar";

/**
 * "Arma tu sistema": la persona escoge su giro, ve solo las piezas que le sirven a ese giro,
 * agrega lo que tenga en mente y sale el mensaje de WhatsApp ya escrito.
 */
type Grupo = { nombre: string; piezas: string[] };

const CATALOGO: Record<string, Grupo[]> = {
  Refaccionaria: [
    { nombre: "Vender", piezas: ["Punto de venta de mostrador", "Ventas y notas con folio", "Cotizaciones", "Clientes y crédito"] },
    { nombre: "Operar", piezas: ["Inventario", "Búsqueda por número de parte", "Compras y proveedores", "Envíos y guías"] },
    { nombre: "Cobrar", piezas: ["Cobranza", "Caja y corte del día", "Pagos en línea", "Seguimiento de facturas"] },
    { nombre: "Conectar", piezas: ["Mercado Libre", "WhatsApp con asistente", "Reportes por WhatsApp", "Página web", "Tienda en línea"] },
    { nombre: "Equipo", piezas: ["Roles y permisos", "Comisiones de vendedores"] },
  ],
  Cafetería: [
    { nombre: "Vender", piezas: ["Punto de venta de mostrador", "Menú digital con QR", "Programa de lealtad"] },
    { nombre: "Operar", piezas: ["Pedidos y comandas", "Pedidos para llevar y a domicilio", "Inventario de insumos", "Compras y proveedores"] },
    { nombre: "Cobrar", piezas: ["Caja y corte del día", "Pagos en línea"] },
    { nombre: "Conectar", piezas: ["Página web", "Pedidos por WhatsApp", "Reportes por WhatsApp"] },
    { nombre: "Equipo", piezas: ["Acceso con PIN", "Funciona sin internet", "Roles y permisos"] },
  ],
  "Restaurante o fonda": [
    { nombre: "Vender", piezas: ["Menú digital con QR", "Reservaciones", "Pedidos para llevar y a domicilio"] },
    { nombre: "Operar", piezas: ["Pedidos y comandas", "Pantalla de cocina", "Inventario de insumos", "Compras y proveedores"] },
    { nombre: "Cobrar", piezas: ["Caja y corte del día", "División de cuenta y propinas", "Pagos en línea", "Seguimiento de facturas"] },
    { nombre: "Conectar", piezas: ["Página web", "Pedidos por WhatsApp", "Reportes por WhatsApp"] },
    { nombre: "Equipo", piezas: ["Acceso con PIN", "Funciona sin internet", "Roles y permisos"] },
  ],
  "Barbería o estética": [
    { nombre: "Vender", piezas: ["Agenda y citas en línea", "Venta de productos", "Programa de lealtad"] },
    { nombre: "Operar", piezas: ["Recordatorios de cita por WhatsApp", "Historial de cada cliente", "Inventario de productos"] },
    { nombre: "Cobrar", piezas: ["Caja y corte del día", "Anticipos de cita", "Pagos en línea"] },
    { nombre: "Conectar", piezas: ["Página web", "WhatsApp con asistente", "Reportes por WhatsApp"] },
    { nombre: "Equipo", piezas: ["Comisiones por barbero o estilista", "Roles y permisos"] },
  ],
  "Tienda o abarrotes": [
    { nombre: "Vender", piezas: ["Punto de venta con código de barras", "Clientes con crédito (fiado)"] },
    { nombre: "Operar", piezas: ["Inventario", "Aviso de productos por agotarse", "Compras y proveedores"] },
    { nombre: "Cobrar", piezas: ["Caja y corte del día", "Cobranza", "Pagos en línea"] },
    { nombre: "Conectar", piezas: ["Tienda en línea", "Página web", "Pedidos por WhatsApp", "Reportes por WhatsApp"] },
    { nombre: "Equipo", piezas: ["Roles y permisos", "Funciona sin internet"] },
  ],
  "Taller o servicio": [
    { nombre: "Vender", piezas: ["Órdenes de servicio", "Cotizaciones", "Clientes y crédito"] },
    { nombre: "Operar", piezas: ["Seguimiento de cada reparación", "Agenda y citas", "Inventario de refacciones", "Compras y proveedores"] },
    { nombre: "Cobrar", piezas: ["Cobranza", "Caja y corte del día", "Pagos en línea", "Seguimiento de facturas"] },
    { nombre: "Conectar", piezas: ["Avisos al cliente por WhatsApp", "Página web", "Reportes por WhatsApp"] },
    { nombre: "Equipo", piezas: ["Roles y permisos", "Comisiones de técnicos"] },
  ],
  Distribuidora: [
    { nombre: "Vender", piezas: ["Pedidos de clientes", "Cotizaciones", "Listas de precios por cliente", "Clientes y crédito"] },
    { nombre: "Operar", piezas: ["Inventario", "Compras y proveedores", "Rutas y entregas", "Envíos y guías"] },
    { nombre: "Cobrar", piezas: ["Cobranza", "Pagos en línea", "Seguimiento de facturas"] },
    { nombre: "Conectar", piezas: ["Mercado Libre", "Tienda en línea", "WhatsApp con asistente", "Reportes por WhatsApp"] },
    { nombre: "Equipo", piezas: ["Roles y permisos", "Comisiones de vendedores"] },
  ],
  Otro: [
    { nombre: "Vender", piezas: ["Punto de venta de mostrador", "Ventas y notas con folio", "Cotizaciones", "Clientes y crédito"] },
    { nombre: "Operar", piezas: ["Inventario", "Compras y proveedores", "Pedidos", "Agenda y citas", "Envíos y guías"] },
    { nombre: "Cobrar", piezas: ["Cobranza", "Caja y corte del día", "Pagos en línea", "Seguimiento de facturas"] },
    { nombre: "Conectar", piezas: ["Página web", "Tienda en línea", "Mercado Libre", "WhatsApp con asistente", "Reportes por WhatsApp"] },
    { nombre: "Equipo", piezas: ["Roles y permisos", "Acceso con PIN", "Funciona sin internet"] },
  ],
};
const GIROS = Object.keys(CATALOGO);
const MAX_IDEA = 300;

export function ArmaTuSistema() {
  const [giro, setGiro] = useState<string | null>(null);
  const [marcadas, setMarcadas] = useState<string[]>([]);
  const [idea, setIdea] = useState("");
  const grupos = giro ? CATALOGO[giro] : [];

  function escogerGiro(g: string) {
    const nuevo = giro === g ? null : g;
    setGiro(nuevo);
    // Se quedan solo las piezas que también existen en el giro nuevo
    const validas = new Set(nuevo ? CATALOGO[nuevo].flatMap((x) => x.piezas) : []);
    setMarcadas((m) => m.filter((p) => validas.has(p)));
  }
  const alternar = (p: string) => setMarcadas((m) => (m.includes(p) ? m.filter((x) => x !== p) : [...m, p]));

  const ideaLimpia = idea.trim();
  const mensaje = [
    "Hola Omar, vi tu página de Taller Digital y me gustaría una cotización.",
    giro ? `\nGiro: ${giro}` : "",
    marcadas.length ? `\nMe interesa:\n${marcadas.map((m) => `• ${m}`).join("\n")}` : "",
    ideaLimpia ? `\nAdicionalmente me gustaría incluir: ${ideaLimpia}` : "",
    "\n¿Podemos platicarlo?",
  ].join("\n");
  const cuenta = marcadas.length + (ideaLimpia ? 1 : 0);
  const textoCuenta = cuenta ? `${cuenta} ${cuenta === 1 ? "pieza" : "piezas"}` : "Aún sin piezas";

  return (
    <section id="arma" data-puntero="Márcalo" aria-labelledby="arma-t" className="border-y border-linea bg-papel-2/60">
      <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:py-28">
        <Revelar className="max-w-3xl">
          <p className="etiqueta text-naranja">Arma tu sistema</p>
          <h2 id="arma-t" className="font-titulo mt-3 text-fluid-xl font-bold leading-[1.02] text-balance">Escoge tu giro y las piezas. Lo demás lo platicamos.</h2>
          <p className="mt-5 text-fluid-base leading-relaxed text-tinta-2">Cada giro tiene sus propias piezas. Marca las que necesitas y te preparo una cotización por escrito, sin costo y sin compromiso.</p>
        </Revelar>

        <div className="mt-12 grid gap-8 lg:grid-cols-[1fr_340px] lg:items-start">
          <div className="space-y-8">
            <fieldset>
              <legend className="etiqueta text-tinta-2">1 · Tu giro</legend>
              <div className="mt-3 flex flex-wrap gap-2">
                {GIROS.map((g) => (
                  <button key={g} type="button" aria-pressed={giro === g} onClick={() => escogerGiro(g)}
                    className={`boton min-h-11 rounded-full border-[1.5px] px-4 text-sm font-semibold ${giro === g ? "border-tinta bg-tinta text-hoja" : "border-trazo bg-hoja/60 hover:border-tinta"}`}>{g}</button>
                ))}
              </div>
            </fieldset>

            {!giro && (
              <p className="rounded-2xl border-[1.5px] border-dashed border-trazo px-5 py-6 text-fluid-base text-tinta-2">
                Escoge tu giro para ver las piezas que le podemos hacer a tu negocio.
              </p>
            )}

            {giro && (
              <div key={giro} className="aparece-catalogo space-y-8">
                <p className="etiqueta text-tinta-2">2 · Piezas para {giro.toLowerCase()}</p>
                {grupos.map((gr) => (
                  <fieldset key={gr.nombre}>
                    <legend className="etiqueta text-tinta-3">{gr.nombre}</legend>
                    <div className="mt-3 flex flex-wrap gap-2">
                      {gr.piezas.map((p) => {
                        const si = marcadas.includes(p);
                        return (
                          <button key={p} type="button" aria-pressed={si} onClick={() => alternar(p)}
                            className={`boton inline-flex min-h-11 items-center gap-2 rounded-xl border-[1.5px] px-3.5 text-sm font-medium ${si ? "border-naranja bg-naranja-suave text-tinta" : "border-trazo bg-hoja/60 hover:border-tinta"}`}>
                            <span className={`grid size-4.5 place-items-center rounded-[5px] border-[1.5px] transition-colors duration-150 ${si ? "border-naranja bg-naranja text-hoja" : "border-trazo"}`} aria-hidden="true">
                              {si && <Check className="size-3" strokeWidth={3.5} />}
                            </span>
                            {p}
                          </button>
                        );
                      })}
                    </div>
                  </fieldset>
                ))}

                <div className="rounded-2xl border-[1.5px] border-trazo bg-hoja/70 p-5">
                  <label htmlFor="idea" className="flex items-center gap-2 font-titulo text-lg font-bold">
                    <Sparkles className="size-4.5 text-naranja" aria-hidden="true" /> 3 · ¿Tienes algo más en mente?
                  </label>
                  <p id="idea-ayuda" className="mt-1 text-sm leading-relaxed text-tinta-2">
                    Si tu negocio tiene un proceso propio o necesitas una función que no está en la lista, descríbela aquí. La revisamos y, si es viable, la incluimos en tu cotización.
                  </p>
                  <textarea id="idea" value={idea} onChange={(e) => setIdea(e.target.value.slice(0, MAX_IDEA))} rows={3} aria-describedby="idea-ayuda idea-cuenta"
                    placeholder="Ej. control de apartados, entregas por zona, reporte semanal para mi socio…"
                    className="entrada mt-3 min-h-24 resize-y py-3 leading-relaxed" />
                  <p id="idea-cuenta" className="mt-1 text-right text-xs text-tinta-3 numeros">{idea.length}/{MAX_IDEA}</p>
                </div>
              </div>
            )}

            {/* En celular el resumen queda hasta abajo: esta barra acompaña mientras se escogen piezas */}
            <div className="sticky bottom-4 z-10 lg:hidden">
              <div className="flex items-center justify-between gap-3 rounded-full bg-tinta py-2 pl-5 pr-2 text-hoja shadow-[0_16px_30px_-12px_oklch(0.225_0.008_70/0.6)]">
                <span className="text-sm font-semibold" aria-live="polite">{cuenta ? textoCuenta : giro ? "Escoge piezas" : "Escoge tu giro"}</span>
                <a href={ligaWhatsApp(mensaje)} target="_blank" rel="noopener" className="boton inline-flex h-11 items-center gap-2 rounded-full bg-naranja px-4 text-sm font-semibold">
                  <MessageCircle className="size-4" aria-hidden="true" /> Cotizar
                </a>
              </div>
            </div>
          </div>

          {/* Resumen pegado mientras se baja */}
          <aside className="lg:sticky lg:top-24" aria-label="Tu sistema">
            <div className="dentado bg-hoja px-5 pb-9 pt-5 shadow-[0_24px_50px_-30px_oklch(0.225_0.008_70/0.45)]">
              <p className="etiqueta text-tinta-3">Tu sistema</p>
              <p className="font-titulo mt-1 text-2xl font-bold">{textoCuenta}</p>
              {giro && <p className="mt-1 text-sm text-tinta-2">Para: {giro}</p>}
              <ul className="mt-4 max-h-56 space-y-1.5 overflow-auto border-y-[1.5px] border-dashed border-trazo py-3 text-sm" aria-live="polite">
                {marcadas.map((m) => <li key={m} className="entra-suave flex gap-2"><span className="text-naranja" aria-hidden="true">—</span>{m}</li>)}
                {ideaLimpia && <li className="entra-suave flex gap-2"><span className="text-naranja" aria-hidden="true">+</span><span className="line-clamp-2">Adicional: {ideaLimpia}</span></li>}
                {!cuenta && <li className="text-tinta-3">{giro ? "Marca las piezas de la izquierda." : "Primero escoge tu giro."}</li>}
              </ul>
              <a href={ligaWhatsApp(mensaje)} target="_blank" rel="noopener"
                className="boton mt-5 flex h-12 items-center justify-center gap-2 rounded-full bg-naranja text-sm font-semibold text-hoja hover:bg-naranja-2">
                <MessageCircle className="size-4.5" aria-hidden="true" /> Pedir cotización por WhatsApp
              </a>
              <p className="mt-3 text-center text-xs text-tinta-3">Te llega el mensaje ya escrito.</p>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
