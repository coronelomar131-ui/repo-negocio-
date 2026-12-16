"use client";

import { useState } from "react";
import { Minus, Plus, Send, ShoppingBag } from "lucide-react";
import { Burbuja, Chip, Pestanas, Tarjeta, pesos } from "@/components/DemoPiezas";

type Props = { negocio: string; avisar: (m: string) => void };
type Producto = { id: string; nombre: string; detalle: string; precio: number; stock: number; minimo: number };
type Apartado = { id: number; cliente: string; pieza: string; total: number; abonado: number };
type Config = { productos: Producto[]; apartados: Apartado[]; abono: number; ventasHoy: number; proveedor: string };

/* ---------- tienda genérica: vender, inventario y apartados ---------- */

function Tienda({ negocio, avisar, config }: Props & { config: Config }) {
  const [vista, setVista] = useState<"vender" | "inventario" | "apartados">("vender");
  const [productos, setProductos] = useState(config.productos);
  const [ticket, setTicket] = useState<Record<string, number>>({});
  const [ventas, setVentas] = useState(config.ventasHoy);
  const [alerta, setAlerta] = useState<Producto | null>(null);
  const [apartados, setApartados] = useState(config.apartados);
  const [chat, setChat] = useState<{ quien: string; texto: string } | null>(null);

  const mover = (id: string, d: number) => {
    const p = productos.find((x) => x.id === id)!;
    setTicket((t) => {
      const n = Math.max(0, Math.min(p.stock, (t[id] ?? 0) + d));
      const { [id]: _, ...resto } = t;
      return n ? { ...resto, [id]: n } : resto;
    });
  };
  const total = Object.entries(ticket).reduce((s, [id, n]) => s + productos.find((p) => p.id === id)!.precio * n, 0);
  const piezas = Object.values(ticket).reduce((s, n) => s + n, 0);

  const cobrar = () => {
    let bajo: Producto | null = null;
    const nuevos = productos.map((p) => {
      const n = ticket[p.id] ?? 0;
      if (!n) return p;
      const q = { ...p, stock: p.stock - n };
      if (q.stock <= q.minimo) bajo = q;
      return q;
    });
    setProductos(nuevos);
    setVentas((v) => v + total);
    setTicket({});
    setAlerta(bajo);
    avisar(`Venta cobrada: ${pesos(total)}`);
  };

  const abonar = (a: Apartado) => {
    const abonado = Math.min(a.total, a.abonado + config.abono);
    setApartados((as) => as.map((x) => (x.id === a.id ? { ...x, abonado } : x)));
    const resta = a.total - abonado;
    setChat({
      quien: a.cliente,
      texto: resta > 0
        ? `Hola ${a.cliente}, recibimos tu abono de ${pesos(abonado - a.abonado)} para tu ${a.pieza.toLowerCase()} en ${negocio}. Te quedan ${pesos(resta)}.`
        : `Hola ${a.cliente}, ¡tu ${a.pieza.toLowerCase()} ya está liquidado! Pasa por él a ${negocio} cuando gustes.`,
    });
    avisar(resta > 0 ? `Abono registrado · resta ${pesos(resta)}` : `${a.cliente} liquidó su apartado`);
  };
  const recordar = (a: Apartado) => {
    setChat({ quien: a.cliente, texto: `Hola ${a.cliente}, te recordamos tu apartado de ${a.pieza.toLowerCase()} en ${negocio}. Llevas ${pesos(a.abonado)} de ${pesos(a.total)}. Puedes abonar en tienda o por transferencia.` });
    avisar(`Recordatorio enviado a ${a.cliente}`);
  };

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-2 gap-3">
        <Tarjeta><p className="etiqueta text-[0.6rem] text-tinta-3">Vendido hoy</p><p className="numeros font-titulo mt-1 text-2xl font-bold text-verde">{pesos(ventas)}</p></Tarjeta>
        <Tarjeta><p className="etiqueta text-[0.6rem] text-tinta-3">Por surtir</p><p className={`numeros font-titulo mt-1 text-2xl font-bold ${productos.some((p) => p.stock <= p.minimo) ? "text-naranja" : ""}`}>{productos.filter((p) => p.stock <= p.minimo).length}</p></Tarjeta>
      </div>
      <Pestanas valor={vista} cambiar={setVista} opciones={[{ id: "vender", texto: "Vender" }, { id: "inventario", texto: "Inventario" }, { id: "apartados", texto: "Apartados" }]} />

      {vista === "vender" && (
        <>
          <Tarjeta>
            <ul className="divide-y divide-linea">
              {productos.map((p) => {
                const n = ticket[p.id] ?? 0;
                return (
                  <li key={p.id} className="flex items-center gap-3 py-3">
                    <div className="flex-1">
                      <p className="text-sm font-semibold">{p.nombre}</p>
                      <p className="text-xs text-tinta-3">{p.detalle} · quedan <span className="numeros">{p.stock}</span></p>
                    </div>
                    <span className="numeros text-sm">{pesos(p.precio)}</span>
                    <div className="flex items-center gap-1">
                      <button aria-label={`Quitar ${p.nombre}`} onClick={() => mover(p.id, -1)} disabled={!n} className="boton grid size-9 cursor-pointer place-items-center rounded-full border border-linea disabled:opacity-30"><Minus className="size-4" aria-hidden="true" /></button>
                      <span className="numeros w-5 text-center text-sm font-semibold">{n}</span>
                      <button aria-label={`Agregar ${p.nombre}`} onClick={() => mover(p.id, 1)} disabled={n >= p.stock} className="boton grid size-9 cursor-pointer place-items-center rounded-full bg-tinta text-hoja disabled:opacity-30"><Plus className="size-4" aria-hidden="true" /></button>
                    </div>
                  </li>
                );
              })}
            </ul>
            <button onClick={cobrar} disabled={!piezas} className="boton mt-3 inline-flex h-12 w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-naranja text-sm font-semibold text-hoja disabled:cursor-not-allowed disabled:opacity-40">
              <ShoppingBag className="size-4" aria-hidden="true" /> {piezas ? `Cobrar ${pesos(total)} · ${piezas} pz` : "Agrega productos con +"}
            </button>
          </Tarjeta>
          {alerta && (
            <Tarjeta className="demo-entra border-naranja">
              <p className="text-sm font-semibold"><span className="text-naranja">●</span> Se está acabando: {alerta.nombre}</p>
              <p className="mt-1 text-sm text-tinta-2">Quedan {alerta.stock}. Tu mínimo es {alerta.minimo}.</p>
              <button onClick={() => { setChat({ quien: config.proveedor, texto: `Hola, de ${negocio}. Necesito resurtir ${alerta.nombre} (${alerta.detalle}). ¿Me confirma existencia y precio?` }); avisar("Pedido enviado al proveedor"); }}
                className="boton mt-3 inline-flex h-10 cursor-pointer items-center gap-1.5 rounded-full bg-tinta px-4 text-sm font-semibold text-hoja">
                <Send className="size-4" aria-hidden="true" /> Pedir al proveedor
              </button>
            </Tarjeta>
          )}
        </>
      )}

      {vista === "inventario" && (
        <Tarjeta>
          <ul className="divide-y divide-linea">
            {productos.map((p) => (
              <li key={p.id} className="flex items-center gap-3 py-3">
                <div className="flex-1"><p className="text-sm font-semibold">{p.nombre}</p><p className="text-xs text-tinta-3">{p.detalle}</p></div>
                <span className="numeros w-8 text-right text-sm font-semibold">{p.stock}</span>
                <Chip tono={p.stock === 0 ? "naranja" : p.stock <= p.minimo ? "ambar" : "verde"}>{p.stock === 0 ? "Agotado" : p.stock <= p.minimo ? "Poco" : "Bien"}</Chip>
              </li>
            ))}
          </ul>
          <p className="mt-3 text-xs text-tinta-3">Vende en la pestaña "Vender" y mira cómo bajan las existencias solas.</p>
        </Tarjeta>
      )}

      {vista === "apartados" && (
        <Tarjeta>
          <ul className="divide-y divide-linea">
            {apartados.map((a) => {
              const pct = Math.round((a.abonado / a.total) * 100);
              const listo = a.abonado >= a.total;
              return (
                <li key={a.id} className="py-3">
                  <div className="flex items-start justify-between gap-3">
                    <div><p className="text-sm font-semibold">{a.cliente}</p><p className="text-sm text-tinta-2">{a.pieza}</p></div>
                    <Chip tono={listo ? "verde" : "ambar"}>{listo ? "Liquidado" : `Resta ${pesos(a.total - a.abonado)}`}</Chip>
                  </div>
                  <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-papel-2"><div className={`h-full rounded-full transition-[width] duration-500 ${listo ? "bg-verde" : "bg-naranja"}`} style={{ width: `${pct}%` }} /></div>
                  <p className="numeros mt-1 text-xs text-tinta-3">{pesos(a.abonado)} de {pesos(a.total)}</p>
                  {!listo && (
                    <div className="mt-2 flex flex-wrap gap-2">
                      <button onClick={() => abonar(a)} className="boton inline-flex h-10 cursor-pointer items-center rounded-full bg-naranja px-4 text-sm font-semibold text-hoja">Registrar abono {pesos(config.abono)}</button>
                      <button onClick={() => recordar(a)} className="boton inline-flex h-10 cursor-pointer items-center gap-1.5 rounded-full border border-tinta px-4 text-sm font-semibold"><Send className="size-4" aria-hidden="true" /> Recordar</button>
                    </div>
                  )}
                </li>
              );
            })}
          </ul>
        </Tarjeta>
      )}

      {chat && <Burbuja quien={chat.quien}>{chat.texto}</Burbuja>}
    </div>
  );
}

const ROPA: Config = {
  ventasHoy: 3480, abono: 200, proveedor: "Proveedor",
  productos: [
    { id: "a", nombre: "Blusa de lino", detalle: "Talla M · beige", precio: 389, stock: 6, minimo: 2 },
    { id: "b", nombre: "Pantalón wide leg", detalle: "Talla 28 · negro", precio: 549, stock: 3, minimo: 2 },
    { id: "c", nombre: "Vestido midi", detalle: "Talla CH · floral", precio: 699, stock: 4, minimo: 1 },
    { id: "d", nombre: "Chamarra de mezclilla", detalle: "Talla G", precio: 799, stock: 2, minimo: 1 },
  ],
  apartados: [
    { id: 1, cliente: "Mariana L.", pieza: "Vestido de fiesta", total: 1290, abonado: 600 },
    { id: 2, cliente: "Sofía R.", pieza: "Conjunto sastre", total: 980, abonado: 200 },
  ],
};

const PERFUMERIA: Config = {
  ventasHoy: 5240, abono: 300, proveedor: "Distribuidor",
  productos: [
    { id: "a", nombre: "Eau de parfum floral", detalle: "Dama · 100 ml", precio: 1450, stock: 5, minimo: 2 },
    { id: "b", nombre: "Eau de toilette amaderado", detalle: "Caballero · 100 ml", precio: 1280, stock: 3, minimo: 2 },
    { id: "c", nombre: "Body mist frutal", detalle: "250 ml", precio: 320, stock: 9, minimo: 3 },
    { id: "d", nombre: "Estuche regalo", detalle: "Perfume + crema", precio: 1690, stock: 2, minimo: 1 },
  ],
  apartados: [
    { id: 1, cliente: "Laura M.", pieza: "Estuche regalo", total: 1690, abonado: 900 },
    { id: 2, cliente: "Jorge P.", pieza: "Perfume amaderado", total: 1280, abonado: 300 },
  ],
};

const JOYERIA: Config = {
  ventasHoy: 8650, abono: 500, proveedor: "Taller de joyería",
  productos: [
    { id: "a", nombre: "Anillo de compromiso", detalle: "Oro 14k · circonia", precio: 6800, stock: 3, minimo: 1 },
    { id: "b", nombre: "Cadena tejido cubano", detalle: "Plata .925 · 50 cm", precio: 1250, stock: 5, minimo: 2 },
    { id: "c", nombre: "Aretes de perla", detalle: "Oro 10k", precio: 1890, stock: 4, minimo: 1 },
    { id: "d", nombre: "Reloj de caballero", detalle: "Acero · correa piel", precio: 3400, stock: 2, minimo: 1 },
  ],
  apartados: [
    { id: 1, cliente: "Ricardo S.", pieza: "Anillo de compromiso", total: 6800, abonado: 4500 },
    { id: 2, cliente: "Ana T.", pieza: "Aretes de perla", total: 1890, abonado: 500 },
    { id: 3, cliente: "Daniel G.", pieza: "Reloj de caballero", total: 3400, abonado: 1000 },
  ],
};

const MEXICANA: Config = {
  ventasHoy: 4120, abono: 200, proveedor: "Artesano",
  productos: [
    { id: "a", nombre: "Plato de talavera", detalle: "30 cm · pintado a mano", precio: 480, stock: 6, minimo: 2 },
    { id: "b", nombre: "Rebozo artesanal", detalle: "Algodón · varios colores", precio: 650, stock: 4, minimo: 2 },
    { id: "c", nombre: "Alebrije mediano", detalle: "Madera de copal", precio: 890, stock: 3, minimo: 1 },
    { id: "d", nombre: "Juego de jarritos", detalle: "Barro · 6 piezas", precio: 340, stock: 8, minimo: 3 },
  ],
  apartados: [
    { id: 1, cliente: "Claudia V.", pieza: "Juego de talavera", total: 2400, abonado: 1200 },
    { id: 2, cliente: "Tienda en Querétaro", pieza: "Pedido de mayoreo", total: 5600, abonado: 2800 },
  ],
};

export const Ropa = (p: Props) => <Tienda {...p} config={ROPA} />;
export const Perfumeria = (p: Props) => <Tienda {...p} config={PERFUMERIA} />;
export const Joyeria = (p: Props) => <Tienda {...p} config={JOYERIA} />;
export const TiendaMexicana = (p: Props) => <Tienda {...p} config={MEXICANA} />;

/* ---------- óptica ---------- */

const ETAPAS_LENTES = ["Pedido", "En laboratorio", "Listos", "Entregados"] as const;
type Pedido = { id: number; cliente: string; armazon: string; mica: string; total: number; anticipo: number; etapa: number };
type Examen = { id: number; cliente: string; ultimo: string; enviado?: boolean };

export function Optica({ negocio, avisar }: Props) {
  const [vista, setVista] = useState<"pedidos" | "examenes">("pedidos");
  const [pedidos, setPedidos] = useState<Pedido[]>([
    { id: 381, cliente: "Patricia H.", armazon: "Armazón metálico dorado", mica: "Antirreflejante · progresivo", total: 3200, anticipo: 1600, etapa: 1 },
    { id: 382, cliente: "Luis E.", armazon: "Armazón acetato negro", mica: "Filtro luz azul", total: 1850, anticipo: 900, etapa: 0 },
    { id: 383, cliente: "Valeria C.", armazon: "Armazón al aire", mica: "Fotocromático", total: 2600, anticipo: 2600, etapa: 2 },
  ]);
  const [examenes, setExamenes] = useState<Examen[]>([
    { id: 1, cliente: "Roberto A.", ultimo: "hace 13 meses" },
    { id: 2, cliente: "Mónica F.", ultimo: "hace 12 meses" },
    { id: 3, cliente: "Ernesto D.", ultimo: "hace 18 meses" },
  ]);
  const [chat, setChat] = useState<{ quien: string; texto: string } | null>(null);

  const avanzar = (p: Pedido) => {
    const etapa = Math.min(p.etapa + 1, ETAPAS_LENTES.length - 1);
    setPedidos((ps) => ps.map((x) => (x.id === p.id ? { ...x, etapa } : x)));
    const saldo = p.total - p.anticipo;
    if (ETAPAS_LENTES[etapa] === "Listos") {
      setChat({ quien: p.cliente, texto: `Hola ${p.cliente}, ¡tus lentes ya están listos en ${negocio}! ${saldo > 0 ? `Tu saldo pendiente es de ${pesos(saldo)}.` : "Ya están liquidados."} Te esperamos de 10 a 7.` });
    } else if (ETAPAS_LENTES[etapa] === "En laboratorio") {
      setChat({ quien: p.cliente, texto: `Hola ${p.cliente}, tus lentes ya están en el laboratorio. Te avisamos en cuanto lleguen a ${negocio}.` });
    } else setChat(null);
    avisar(`Pedido ${p.id}: ${ETAPAS_LENTES[etapa]}`);
  };
  const recordar = (e: Examen) => {
    setExamenes((es) => es.map((x) => (x.id === e.id ? { ...x, enviado: true } : x)));
    setChat({ quien: e.cliente, texto: `Hola ${e.cliente}, ya pasó un año de tu último examen de la vista en ${negocio}. ¿Te agendamos una revisión? Es rápida y sin costo.` });
    avisar(`Recordatorio enviado a ${e.cliente}`);
  };

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-2 gap-3">
        <Tarjeta><p className="etiqueta text-[0.6rem] text-tinta-3">Lentes por entregar</p><p className="numeros font-titulo mt-1 text-2xl font-bold">{pedidos.filter((p) => p.etapa < 3).length}</p></Tarjeta>
        <Tarjeta><p className="etiqueta text-[0.6rem] text-tinta-3">Saldo por cobrar</p><p className="numeros font-titulo mt-1 text-2xl font-bold text-naranja">{pesos(pedidos.filter((p) => p.etapa < 3).reduce((s, p) => s + p.total - p.anticipo, 0))}</p></Tarjeta>
      </div>
      <Pestanas valor={vista} cambiar={setVista} opciones={[{ id: "pedidos", texto: "Pedidos de lentes" }, { id: "examenes", texto: "Exámenes vencidos" }]} />

      {vista === "pedidos" ? pedidos.map((p) => (
        <Tarjeta key={p.id}>
          <div className="flex items-start justify-between gap-3">
            <div>
              <p className="etiqueta text-[0.6rem] text-tinta-3">Pedido {p.id}</p>
              <p className="font-titulo mt-1 text-lg font-bold">{p.cliente}</p>
              <p className="text-sm text-tinta-2">{p.armazon} · {p.mica}</p>
            </div>
            <div className="text-right"><p className="numeros text-sm font-semibold">{pesos(p.total)}</p><p className="numeros text-xs text-tinta-3">{p.total - p.anticipo > 0 ? `debe ${pesos(p.total - p.anticipo)}` : "pagado"}</p></div>
          </div>
          <ol className="mt-4 grid grid-cols-4 gap-1" aria-label="Avance">
            {ETAPAS_LENTES.map((e, i) => (
              <li key={e}>
                <span className={`block h-1.5 rounded-full transition-colors duration-300 ${i <= p.etapa ? (p.etapa === 3 ? "bg-verde" : "bg-naranja") : "bg-papel-2"}`} />
                <span className={`mt-1.5 block text-[0.68rem] leading-tight ${i === p.etapa ? "font-semibold text-tinta" : "text-tinta-3"}`}>{e}</span>
              </li>
            ))}
          </ol>
          {p.etapa < 3 && (
            <button onClick={() => avanzar(p)} className="boton mt-4 inline-flex h-10 cursor-pointer items-center rounded-full bg-tinta px-4 text-sm font-semibold text-hoja">Pasar a “{ETAPAS_LENTES[p.etapa + 1]}”</button>
          )}
        </Tarjeta>
      )) : (
        <Tarjeta>
          <p className="text-sm text-tinta-2">Clientes que ya les toca revisión. Un mensaje y regresan.</p>
          <ul className="mt-2 divide-y divide-linea">
            {examenes.map((e) => (
              <li key={e.id} className="flex items-center gap-3 py-3">
                <div className="flex-1"><p className="text-sm font-semibold">{e.cliente}</p><p className="text-xs text-tinta-3">Último examen {e.ultimo}</p></div>
                {e.enviado ? <Chip tono="verde">Avisado</Chip> : (
                  <button onClick={() => recordar(e)} className="boton inline-flex h-10 cursor-pointer items-center gap-1.5 rounded-full bg-naranja px-4 text-sm font-semibold text-hoja"><Send className="size-4" aria-hidden="true" /> Recordar</button>
                )}
              </li>
            ))}
          </ul>
        </Tarjeta>
      )}

      {chat && <Burbuja quien={chat.quien}>{chat.texto}</Burbuja>}
    </div>
  );
}

/* ---------- cerrajería: servicios a domicilio + mostrador ---------- */

const ETAPAS_SERVICIO = ["Recibido", "En camino", "Terminado"] as const;
type Servicio = { id: number; cliente: string; trabajo: string; colonia: string; total: number; urgente?: boolean; etapa: number; tecnico?: string };
const TECNICOS = ["Juan", "Pedro"];

const MOSTRADOR: Config = {
  ventasHoy: 2860, abono: 200, proveedor: "Proveedor de chapas",
  productos: [
    { id: "a", nombre: "Duplicado de llave sencilla", detalle: "Llave de puerta", precio: 35, stock: 40, minimo: 10 },
    { id: "b", nombre: "Duplicado de llave de auto", detalle: "Sin chip", precio: 120, stock: 12, minimo: 4 },
    { id: "c", nombre: "Chapa de sobreponer", detalle: "Con 3 llaves", precio: 480, stock: 3, minimo: 2 },
    { id: "d", nombre: "Candado de alta seguridad", detalle: "60 mm", precio: 390, stock: 5, minimo: 2 },
  ],
  apartados: [
    { id: 1, cliente: "Edificio Álamos 12", pieza: "Cambio de 8 chapas", total: 4800, abonado: 2400 },
    { id: 2, cliente: "Sra. Gómez", pieza: "Chapa de seguridad multipunto", total: 2900, abonado: 1000 },
  ],
};

function Domicilio({ negocio, avisar }: Props) {
  const [servicios, setServicios] = useState<Servicio[]>([
    { id: 1, cliente: "Andrea M.", trabajo: "Apertura de puerta (se quedó afuera)", colonia: "Narvarte", total: 450, urgente: true, etapa: 0 },
    { id: 2, cliente: "Carlos R.", trabajo: "Cambio de chapa principal", colonia: "Del Valle", total: 850, etapa: 1, tecnico: "Juan" },
    { id: 3, cliente: "Oficinas Insurgentes", trabajo: "Apertura de caja fuerte", colonia: "Nápoles", total: 1800, etapa: 0 },
  ]);
  const [chat, setChat] = useState<{ quien: string; texto: string } | null>(null);
  const cobrado = servicios.filter((s) => s.etapa === 2).reduce((t, s) => t + s.total, 0);

  const avanzar = (s: Servicio) => {
    const etapa = Math.min(s.etapa + 1, 2);
    const tecnico = s.tecnico ?? TECNICOS[s.id % TECNICOS.length];
    setServicios((ss) => ss.map((x) => (x.id === s.id ? { ...x, etapa, tecnico } : x)));
    setChat({
      quien: s.cliente,
      texto: etapa === 1
        ? `Hola ${s.cliente}, de ${negocio}. ${tecnico} ya va en camino a ${s.colonia}, llega en unos 20 minutos. El servicio queda en ${pesos(s.total)}.`
        : `Gracias ${s.cliente}. Quedó listo tu servicio de ${negocio}: ${s.trabajo.toLowerCase()}, ${pesos(s.total)}. Cualquier cosa con tus chapas, aquí estamos.`,
    });
    avisar(etapa === 1 ? `${tecnico} va en camino con ${s.cliente}` : `Servicio terminado · ${pesos(s.total)}`);
  };

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-2 gap-3">
        <Tarjeta><p className="etiqueta text-[0.6rem] text-tinta-3">Servicios pendientes</p><p className="numeros font-titulo mt-1 text-2xl font-bold">{servicios.filter((s) => s.etapa < 2).length}</p></Tarjeta>
        <Tarjeta><p className="etiqueta text-[0.6rem] text-tinta-3">Cobrado a domicilio</p><p className="numeros font-titulo mt-1 text-2xl font-bold text-verde">{pesos(cobrado)}</p></Tarjeta>
      </div>
      {servicios.map((s) => (
        <Tarjeta key={s.id}>
          <div className="flex items-start justify-between gap-3">
            <div>
              <p className="etiqueta text-[0.6rem] text-tinta-3">{s.colonia}{s.tecnico ? ` · ${s.tecnico}` : ""}</p>
              <p className="font-titulo mt-1 text-lg font-bold">{s.cliente}</p>
              <p className="text-sm text-tinta-2">{s.trabajo}</p>
            </div>
            <div className="flex flex-col items-end gap-1"><span className="numeros text-sm font-semibold">{pesos(s.total)}</span>{s.urgente && s.etapa < 2 && <Chip tono="naranja">Urgente</Chip>}</div>
          </div>
          <ol className="mt-4 grid grid-cols-3 gap-1" aria-label="Avance">
            {ETAPAS_SERVICIO.map((e, i) => (
              <li key={e}>
                <span className={`block h-1.5 rounded-full transition-colors duration-300 ${i <= s.etapa ? (s.etapa === 2 ? "bg-verde" : "bg-naranja") : "bg-papel-2"}`} />
                <span className={`mt-1.5 block text-[0.68rem] leading-tight ${i === s.etapa ? "font-semibold text-tinta" : "text-tinta-3"}`}>{e}</span>
              </li>
            ))}
          </ol>
          {s.etapa < 2 && (
            <button onClick={() => avanzar(s)} className="boton mt-4 inline-flex h-10 cursor-pointer items-center gap-1.5 rounded-full bg-tinta px-4 text-sm font-semibold text-hoja">
              <Send className="size-4" aria-hidden="true" /> {s.etapa === 0 ? "Mandar técnico y avisar" : "Marcar terminado"}
            </button>
          )}
        </Tarjeta>
      ))}
      {chat && <Burbuja quien={chat.quien}>{chat.texto}</Burbuja>}
    </div>
  );
}

export function Cerrajeria(p: Props) {
  const [vista, setVista] = useState<"domicilio" | "mostrador">("domicilio");
  return (
    <div className="space-y-4">
      <Pestanas valor={vista} cambiar={setVista} opciones={[{ id: "domicilio", texto: "Servicios a domicilio" }, { id: "mostrador", texto: "Mostrador" }]} />
      {vista === "domicilio" ? <Domicilio {...p} /> : <Tienda {...p} config={MOSTRADOR} />}
    </div>
  );
}
