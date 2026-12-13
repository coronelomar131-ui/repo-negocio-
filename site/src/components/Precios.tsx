import { MessageCircle } from "lucide-react";
import { Revelar } from "./Revelar";
import { ligaWhatsApp } from "@/lib/sitio";

/** Precios de referencia. El precio final siempre va por escrito en la cotización. */
const PLANES = [
  { nombre: "Sistema sencillo", desde: "$6,000", ej: "Agenda de citas, cobros con link o catálogo con pedidos por WhatsApp." },
  { nombre: "Negocio completo", desde: "$15,000", ej: "Ventas con nota y folio, inventario, clientes, cobranza y corte del día.", destacado: true },
  { nombre: "A la medida grande", desde: "Se cotiza", ej: "Varias sucursales, Mercado Libre, asistente por WhatsApp y reportes." },
];

export function Precios() {
  return (
    <section id="precios" data-puntero="Cotiza" aria-labelledby="precios-t" className="mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:py-28">
      <Revelar className="max-w-3xl">
        <p className="etiqueta text-naranja">Precios de referencia</p>
        <h2 id="precios-t" className="font-titulo mt-3 text-fluid-xl font-bold leading-[1.02] text-balance">Cuánto cuesta, sin rodeos.</h2>
        <p className="mt-5 max-w-[56ch] text-fluid-base leading-relaxed text-tinta-2">Tu precio final depende de lo que necesites. Te lo doy por escrito antes de empezar: qué incluye, qué no y en cuántos pagos.</p>
      </Revelar>

      <ul className="mt-12 grid gap-4 md:grid-cols-3 md:gap-6">
        {PLANES.map((p, i) => (
          <Revelar key={p.nombre} como="li" retraso={i * 90}
            className={`flex flex-col rounded-[22px] border p-6 sm:p-7 ${p.destacado ? "border-tinta bg-tinta text-hoja" : "border-trazo bg-hoja"}`}>
            <p className={`etiqueta ${p.destacado ? "text-naranja" : "text-tinta-3"}`}>{p.nombre}</p>
            <p className="mt-4"><span className={`text-sm ${p.destacado ? "text-papel-3" : "text-tinta-3"}`}>{p.desde.startsWith("$") ? "desde " : ""}</span>
              <span className="font-titulo-angosta numeros text-5xl font-bold leading-none">{p.desde}</span></p>
            <p className={`mt-4 text-sm leading-relaxed ${p.destacado ? "text-papel-2" : "text-tinta-2"}`}>{p.ej}</p>
          </Revelar>
        ))}
      </ul>

      <Revelar className="mt-6 grid gap-4 md:grid-cols-[1fr_1.4fr] md:gap-6">
        <div className="rounded-[22px] border border-trazo bg-hoja p-6 sm:p-7">
          <p className="etiqueta text-tinta-3">Soporte mensual</p>
          <p className="mt-3"><span className="text-sm text-tinta-3">desde </span><span className="font-titulo-angosta numeros text-4xl font-bold">$600</span><span className="text-sm text-tinta-3"> al mes</span></p>
          <p className="mt-3 text-sm leading-relaxed text-tinta-2">Ajustes, respaldos y dudas. Si el negocio cambia, el sistema también.</p>
        </div>
        <div className="relative overflow-hidden rounded-[22px] border-[1.5px] border-dashed border-naranja bg-[oklch(0.96_0.03_50)] p-6 sm:p-7">
          <p className="etiqueta text-naranja">Para arrancar</p>
          <p className="font-titulo mt-3 text-2xl font-bold leading-tight">30% menos para los primeros 3 negocios.</p>
          <p className="mt-3 text-sm leading-relaxed text-tinta-2">A cambio de una reseña y permiso de mostrar tu caso. Se paga 50% para empezar y 50% al entregar.</p>
          <a href={ligaWhatsApp("Hola Omar, vi los precios. Me interesa uno de los 3 lugares con descuento para mi negocio.")} target="_blank" rel="noopener"
            className="boton mt-5 inline-flex h-12 items-center gap-2 rounded-full bg-naranja px-5 text-sm font-semibold text-hoja hover:bg-naranja-2">
            <MessageCircle className="size-4" aria-hidden="true" /> Apartar mi lugar
          </a>
        </div>
      </Revelar>
    </section>
  );
}
