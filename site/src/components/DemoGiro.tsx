"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { Check, Link2, MessageCircle, Send, Wrench } from "lucide-react";
import { Marca } from "@/components/Marca";
import { SITIO, ligaWhatsApp } from "@/lib/sitio";
import { GIROS, type Giro } from "@/lib/giros";


const pesos = (n: number) => `$${n.toLocaleString("es-MX")}`;

/* ---------- piezas comunes ---------- */

function useAviso() {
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

function Aviso({ texto }: { texto: string | null }) {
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

function Burbuja({ quien, children, propia = false }: { quien: string; children: React.ReactNode; propia?: boolean }) {
  return (
    <div className="demo-entra rounded-2xl border border-linea bg-[oklch(0.93_0.03_150)] p-3">
      <p className="etiqueta text-[0.6rem] text-tinta-3">WhatsApp · {quien}</p>
      <p className={`mt-2 max-w-[85%] rounded-xl px-3 py-2 text-sm leading-snug ${propia ? "ml-auto bg-verde-suave" : "bg-hoja"}`}>{children}</p>
    </div>
  );
}

function Pestanas<T extends string>({ valor, opciones, cambiar }: { valor: T; opciones: { id: T; texto: string }[]; cambiar: (v: T) => void }) {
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

function Tarjeta({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return <div className={`rounded-2xl border border-linea bg-hoja p-4 shadow-[0_1px_0_var(--linea),0_12px_30px_-18px_oklch(0.2_0.01_70/0.35)] ${className}`}>{children}</div>;
}

function Chip({ tono, children }: { tono: "verde" | "naranja" | "gris" | "ambar"; children: React.ReactNode }) {
  const c = {
    verde: "bg-verde-suave text-[oklch(0.35_0.08_150)]",
    naranja: "bg-naranja-suave text-naranja-2",
    gris: "bg-papel-2 text-tinta-3",
    ambar: "bg-[oklch(0.93_0.07_85)] text-[oklch(0.42_0.08_70)]",
  }[tono];
  return <span className={`shrink-0 rounded-full px-2.5 py-1 text-[0.7rem] font-semibold ${c}`}>{children}</span>;
}

/* ---------- barbería ---------- */

const SERVICIOS_BARBERIA = [
  { id: "corte", nombre: "Corte", precio: 180 },
  { id: "barba", nombre: "Barba", precio: 120 },
  { id: "combo", nombre: "Corte + barba", precio: 260 },
];

function Barberia({ negocio, avisar }: { negocio: string; avisar: (m: string) => void }) {
  const [vista, setVista] = useState<"cliente" | "agenda">("cliente");
  const [citas, setCitas] = useState<Record<string, { nombre: string; servicio: string; nueva?: boolean }>>({
    "10:00": { nombre: "Marco A.", servicio: "Corte" },
    "11:00": { nombre: "Diego P.", servicio: "Barba" },
    "13:00": { nombre: "Raúl M.", servicio: "Corte + barba" },
  });
  const horas = ["10:00", "11:00", "12:00", "13:00", "16:00", "17:00", "18:00"];
  const [servicio, setServicio] = useState("combo");
  const [hora, setHora] = useState<string | null>(null);
  const [nombre, setNombre] = useState("");
  const [hecha, setHecha] = useState<{ hora: string; nombre: string; servicio: string } | null>(null);

  const apartar = () => {
    if (!hora) return;
    const s = SERVICIOS_BARBERIA.find((x) => x.id === servicio)!;
    const quien = nombre.trim() || "Cliente";
    setCitas((c) => ({ ...c, [hora]: { nombre: quien, servicio: s.nombre, nueva: true } }));
    setHecha({ hora, nombre: quien, servicio: s.nombre });
    setHora(null);
    avisar(`Cita apartada a las ${hora}`);
  };

  return (
    <div className="space-y-4">
      <Pestanas valor={vista} cambiar={setVista} opciones={[{ id: "cliente", texto: "Lo que ve tu cliente" }, { id: "agenda", texto: "Tu agenda" }]} />
      {vista === "cliente" ? (
        <div className="space-y-4">
          <Tarjeta>
            <p className="etiqueta text-[0.62rem] text-tinta-3">1 · Servicio</p>
            <div className="mt-3 grid gap-2">
              {SERVICIOS_BARBERIA.map((s) => (
                <button key={s.id} onClick={() => setServicio(s.id)} aria-pressed={servicio === s.id}
                  className={`boton flex h-12 cursor-pointer items-center justify-between rounded-xl border px-4 text-sm ${servicio === s.id ? "border-tinta bg-papel font-semibold" : "border-linea"}`}>
                  {s.nombre} <span className="numeros">{pesos(s.precio)}</span>
                </button>
              ))}
            </div>
            <p className="etiqueta mt-5 text-[0.62rem] text-tinta-3">2 · Hora · hoy</p>
            <div className="mt-3 grid grid-cols-4 gap-2">
              {horas.map((h) => {
                const ocupada = !!citas[h];
                return (
                  <button key={h} disabled={ocupada} onClick={() => setHora(h)} aria-pressed={hora === h}
                    className={`boton numeros h-11 cursor-pointer rounded-xl border text-sm disabled:cursor-not-allowed disabled:border-transparent disabled:bg-papel-2 disabled:text-tinta-3 disabled:line-through ${hora === h ? "border-naranja bg-naranja text-hoja" : "border-linea"}`}>
                    {h}
                  </button>
                );
              })}
            </div>
            <label htmlFor="nombre-cita" className="etiqueta mt-5 block text-[0.62rem] text-tinta-3">3 · Tu nombre</label>
            <input id="nombre-cita" value={nombre} onChange={(e) => setNombre(e.target.value)} placeholder="Ej. Luis"
              className="mt-2 h-12 w-full rounded-xl border border-linea bg-papel px-4 text-base outline-none focus:border-tinta" />
            <button onClick={apartar} disabled={!hora}
              className="boton mt-4 h-12 w-full cursor-pointer rounded-full bg-tinta text-sm font-semibold text-hoja disabled:cursor-not-allowed disabled:opacity-40">
              {hora ? `Apartar a las ${hora}` : "Elige una hora"}
            </button>
          </Tarjeta>
          {hecha && (
            <Burbuja quien={negocio}>
              Hola {hecha.nombre}, quedó tu cita de {hecha.servicio.toLowerCase()} hoy a las {hecha.hora} en {negocio}. Te mando recordatorio una hora antes. Si no puedes venir, contesta CAMBIAR.
            </Burbuja>
          )}
        </div>
      ) : (
        <Tarjeta>
          <div className="flex items-baseline justify-between">
            <p className="font-titulo text-lg font-bold">Agenda de hoy</p>
            <p className="numeros text-sm text-tinta-3">{Object.keys(citas).length} de {horas.length} ocupadas</p>
          </div>
          <ul className="mt-3 divide-y divide-linea">
            {horas.map((h) => {
              const c = citas[h];
              return (
                <li key={h} className={`flex items-center gap-3 py-3 ${c?.nueva ? "demo-entra" : ""}`}>
                  <span className="numeros w-12 text-sm text-tinta-3">{h}</span>
                  <span className={`flex-1 text-sm ${c ? "" : "text-tinta-3"}`}>{c ? `${c.nombre} · ${c.servicio}` : "Libre"}</span>
                  {c && <Chip tono={c.nueva ? "naranja" : "verde"}>{c.nueva ? "Nueva" : "Confirmada"}</Chip>}
                </li>
              );
            })}
          </ul>
          <p className="mt-3 text-xs text-tinta-3">Aparta una cita en la otra pestaña y mira cómo llega aquí sola.</p>
        </Tarjeta>
      )}
    </div>
  );
}

/* ---------- uñas ---------- */

type CitaUnas = { id: number; hora: string; nombre: string; servicio: string; total: number; anticipo: number; estado: "pendiente" | "link" | "pagado" };

function Unas({ negocio, avisar }: { negocio: string; avisar: (m: string) => void }) {
  const [citas, setCitas] = useState<CitaUnas[]>([
    { id: 1, hora: "11:00", nombre: "Ana G.", servicio: "Acrílico + diseño", total: 650, anticipo: 200, estado: "pagado" },
    { id: 2, hora: "13:00", nombre: "Karla R.", servicio: "Gelish manos y pies", total: 480, anticipo: 150, estado: "pendiente" },
    { id: 3, hora: "16:30", nombre: "Fer M.", servicio: "Retiro + softgel", total: 520, anticipo: 150, estado: "pendiente" },
  ]);
  const [chat, setChat] = useState<CitaUnas | null>(null);

  const mandarLink = (c: CitaUnas) => {
    setCitas((cs) => cs.map((x) => (x.id === c.id ? { ...x, estado: "link" } : x)));
    setChat({ ...c, estado: "link" });
    avisar(`Link de ${pesos(c.anticipo)} enviado a ${c.nombre}`);
  };
  const pagar = (c: CitaUnas) => {
    setCitas((cs) => cs.map((x) => (x.id === c.id ? { ...x, estado: "pagado" } : x)));
    setChat({ ...c, estado: "pagado" });
    avisar(`${c.nombre} pagó su anticipo`);
  };
  const cobrado = citas.filter((c) => c.estado === "pagado").reduce((s, c) => s + c.anticipo, 0);
  const porCobrar = citas.filter((c) => c.estado !== "pagado").reduce((s, c) => s + c.anticipo, 0);

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-2 gap-3">
        <Tarjeta><p className="etiqueta text-[0.6rem] text-tinta-3">Anticipos cobrados</p><p className="numeros font-titulo mt-1 text-2xl font-bold text-verde">{pesos(cobrado)}</p></Tarjeta>
        <Tarjeta><p className="etiqueta text-[0.6rem] text-tinta-3">Por cobrar</p><p className="numeros font-titulo mt-1 text-2xl font-bold">{pesos(porCobrar)}</p></Tarjeta>
      </div>
      <Tarjeta>
        <p className="font-titulo text-lg font-bold">Citas de hoy</p>
        <ul className="mt-2 divide-y divide-linea">
          {citas.map((c) => (
            <li key={c.id} className="py-3">
              <div className="flex items-start gap-3">
                <span className="numeros w-12 pt-0.5 text-sm text-tinta-3">{c.hora}</span>
                <div className="flex-1">
                  <p className="text-sm font-semibold">{c.nombre}</p>
                  <p className="text-sm text-tinta-2">{c.servicio} · <span className="numeros">{pesos(c.total)}</span></p>
                </div>
                <Chip tono={c.estado === "pagado" ? "verde" : c.estado === "link" ? "ambar" : "gris"}>
                  {c.estado === "pagado" ? "Anticipo pagado" : c.estado === "link" ? "Link enviado" : "Sin anticipo"}
                </Chip>
              </div>
              {c.estado !== "pagado" && (
                <div className="mt-3 flex gap-2 pl-15">
                  {c.estado === "pendiente" ? (
                    <button onClick={() => mandarLink(c)} className="boton inline-flex h-10 cursor-pointer items-center gap-1.5 rounded-full bg-naranja px-4 text-sm font-semibold text-hoja">
                      <Link2 className="size-4" aria-hidden="true" /> Cobrar anticipo {pesos(c.anticipo)}
                    </button>
                  ) : (
                    <button onClick={() => pagar(c)} className="boton inline-flex h-10 cursor-pointer items-center gap-1.5 rounded-full border border-tinta px-4 text-sm font-semibold">
                      Simular que pagó
                    </button>
                  )}
                </div>
              )}
            </li>
          ))}
        </ul>
      </Tarjeta>
      {chat && (
        <Burbuja quien={chat.nombre} propia={chat.estado === "pagado"}>
          {chat.estado === "link"
            ? `Hola ${chat.nombre}, para apartar tu cita de las ${chat.hora} en ${negocio} el anticipo es de ${pesos(chat.anticipo)}. Págalo aquí con tarjeta: pago.link/${chat.id}0412`
            : "Listo, ya pagué"}
        </Burbuja>
      )}
    </div>
  );
}

/* ---------- gimnasio ---------- */

type Socio = { id: number; nombre: string; plan: string; dias: number; monto: number };

function Gym({ negocio, avisar }: { negocio: string; avisar: (m: string) => void }) {
  const [socios, setSocios] = useState<Socio[]>([
    { id: 1, nombre: "Jorge L.", plan: "Mensual", dias: -6, monto: 550 },
    { id: 2, nombre: "Paola S.", plan: "Mensual", dias: 2, monto: 550 },
    { id: 3, nombre: "Iván C.", plan: "Estudiante", dias: -1, monto: 450 },
    { id: 4, nombre: "Mariana T.", plan: "Trimestral", dias: 41, monto: 1500 },
    { id: 5, nombre: "Beto R.", plan: "Mensual", dias: 15, monto: 550 },
  ]);
  const [filtro, setFiltro] = useState<"todos" | "deben">("deben");
  const [ingresos, setIngresos] = useState(18450);
  const [chat, setChat] = useState<Socio | null>(null);

  const lista = socios.filter((s) => (filtro === "deben" ? s.dias <= 3 : true)).sort((a, b) => a.dias - b.dias);
  const deben = socios.filter((s) => s.dias < 0).length;

  const recordar = (s: Socio) => { setChat(s); avisar(`Recordatorio enviado a ${s.nombre}`); };
  const cobrar = (s: Socio) => {
    setSocios((ss) => ss.map((x) => (x.id === s.id ? { ...x, dias: x.plan === "Trimestral" ? 90 : 30 } : x)));
    setIngresos((i) => i + s.monto);
    setChat(null);
    avisar(`${s.nombre} pagó ${pesos(s.monto)}`);
  };

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-2 gap-3">
        <Tarjeta><p className="etiqueta text-[0.6rem] text-tinta-3">Cobrado este mes</p><p className="numeros font-titulo mt-1 text-2xl font-bold text-verde">{pesos(ingresos)}</p></Tarjeta>
        <Tarjeta><p className="etiqueta text-[0.6rem] text-tinta-3">Vencidos</p><p className={`numeros font-titulo mt-1 text-2xl font-bold ${deben ? "text-naranja" : ""}`}>{deben}</p></Tarjeta>
      </div>
      <Pestanas valor={filtro} cambiar={setFiltro} opciones={[{ id: "deben", texto: "Por vencer y vencidos" }, { id: "todos", texto: "Todos" }]} />
      <Tarjeta>
        <ul className="divide-y divide-linea">
          {lista.length === 0 && <li className="py-6 text-center text-sm text-tinta-3">Nadie debe. Así se ve un buen mes.</li>}
          {lista.map((s) => (
            <li key={s.id} className="py-3">
              <div className="flex items-center gap-3">
                <div className="flex-1">
                  <p className="text-sm font-semibold">{s.nombre}</p>
                  <p className="text-sm text-tinta-2">{s.plan} · <span className="numeros">{pesos(s.monto)}</span></p>
                </div>
                <Chip tono={s.dias < 0 ? "naranja" : s.dias <= 3 ? "ambar" : "verde"}>
                  {s.dias < 0 ? `Venció hace ${-s.dias} d` : s.dias <= 3 ? `Vence en ${s.dias} d` : "Al día"}
                </Chip>
              </div>
              {s.dias <= 3 && (
                <div className="mt-3 flex flex-wrap gap-2">
                  <button onClick={() => recordar(s)} className="boton inline-flex h-10 cursor-pointer items-center gap-1.5 rounded-full border border-tinta px-4 text-sm font-semibold">
                    <Send className="size-4" aria-hidden="true" /> Recordar
                  </button>
                  <button onClick={() => cobrar(s)} className="boton inline-flex h-10 cursor-pointer items-center gap-1.5 rounded-full bg-naranja px-4 text-sm font-semibold text-hoja">
                    Registrar pago
                  </button>
                </div>
              )}
            </li>
          ))}
        </ul>
      </Tarjeta>
      {chat && (
        <Burbuja quien={chat.nombre}>
          Hola {chat.nombre}, tu {chat.plan.toLowerCase()} en {negocio} {chat.dias < 0 ? "ya venció" : `vence en ${chat.dias} días`}. Puedes renovar aquí con tarjeta o en recepción: pago.link/gym{chat.id}. ¡Te esperamos!
        </Burbuja>
      )}
    </div>
  );
}

/* ---------- taller mecánico ---------- */

const ETAPAS = ["Recibido", "Diagnóstico", "En reparación", "Listo"] as const;
type Orden = { id: number; carro: string; placas: string; cliente: string; trabajo: string; total: number; etapa: number };

function Taller({ negocio, avisar }: { negocio: string; avisar: (m: string) => void }) {
  const [ordenes, setOrdenes] = useState<Orden[]>([
    { id: 214, carro: "Versa 2019", placas: "MXK-418-B", cliente: "Sr. Hernández", trabajo: "Frenos delanteros", total: 2350, etapa: 2 },
    { id: 215, carro: "Aveo 2016", placas: "PRT-920-A", cliente: "Laura V.", trabajo: "Afinación mayor", total: 3100, etapa: 1 },
    { id: 216, carro: "Hilux 2021", placas: "NTS-077-C", cliente: "Construcciones Ríos", trabajo: "Servicio 40 mil km", total: 4800, etapa: 0 },
  ]);
  const [chat, setChat] = useState<Orden | null>(null);

  const avanzar = (o: Orden) => {
    const etapa = Math.min(o.etapa + 1, ETAPAS.length - 1);
    const nueva = { ...o, etapa };
    setOrdenes((os) => os.map((x) => (x.id === o.id ? nueva : x)));
    setChat(nueva);
    avisar(`Orden ${o.id}: ${ETAPAS[etapa]}`);
  };

  const mensaje = (o: Orden) => {
    const e = ETAPAS[o.etapa];
    if (e === "Listo") return `Hola ${o.cliente}, su ${o.carro} ya está listo en ${negocio}. Trabajo: ${o.trabajo.toLowerCase()}. Total ${pesos(o.total)}. Puede pasar hoy hasta las 7 pm.`;
    if (e === "En reparación") return `Hola ${o.cliente}, ya estamos trabajando en su ${o.carro} (${o.trabajo.toLowerCase()}). Le aviso en cuanto quede.`;
    return `Hola ${o.cliente}, ya revisamos su ${o.carro}. La cotización de ${o.trabajo.toLowerCase()} es de ${pesos(o.total)}. ¿Le damos?`;
  };

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-3 gap-2">
        {[{ t: "En el taller", v: ordenes.filter((o) => o.etapa < 3).length }, { t: "Listos", v: ordenes.filter((o) => o.etapa === 3).length }, { t: "Por cobrar", v: pesos(ordenes.filter((o) => o.etapa === 3).reduce((s, o) => s + o.total, 0)) }].map((k) => (
          <Tarjeta key={k.t} className="p-3"><p className="etiqueta text-[0.55rem] text-tinta-3">{k.t}</p><p className="numeros font-titulo mt-1 text-xl font-bold">{k.v}</p></Tarjeta>
        ))}
      </div>
      {ordenes.map((o) => (
        <Tarjeta key={o.id}>
          <div className="flex items-start justify-between gap-3">
            <div>
              <p className="etiqueta text-[0.6rem] text-tinta-3">Orden {o.id} · {o.placas}</p>
              <p className="font-titulo mt-1 text-lg font-bold">{o.carro}</p>
              <p className="text-sm text-tinta-2">{o.cliente} · {o.trabajo}</p>
            </div>
            <p className="numeros text-sm font-semibold">{pesos(o.total)}</p>
          </div>
          <ol className="mt-4 grid grid-cols-4 gap-1" aria-label="Avance">
            {ETAPAS.map((e, i) => (
              <li key={e}>
                <span className={`block h-1.5 rounded-full transition-colors duration-300 ${i <= o.etapa ? (o.etapa === 3 ? "bg-verde" : "bg-naranja") : "bg-papel-2"}`} />
                <span className={`mt-1.5 block text-[0.68rem] leading-tight ${i === o.etapa ? "font-semibold text-tinta" : "text-tinta-3"}`}>{e}</span>
              </li>
            ))}
          </ol>
          {o.etapa < 3 ? (
            <button onClick={() => avanzar(o)} className="boton mt-4 inline-flex h-10 cursor-pointer items-center gap-1.5 rounded-full bg-tinta px-4 text-sm font-semibold text-hoja">
              <Wrench className="size-4" aria-hidden="true" /> Pasar a “{ETAPAS[o.etapa + 1]}”
            </button>
          ) : (
            <p className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-verde"><Check className="size-4" aria-hidden="true" /> Cliente avisado por WhatsApp</p>
          )}
        </Tarjeta>
      ))}
      {chat && <Burbuja quien={chat.cliente}>{mensaje(chat)}</Burbuja>}
    </div>
  );
}

/* ---------- página ---------- */

export function DemoGiro({ giro, negocio }: { giro: Giro; negocio: string | null }) {
  const info = GIROS[giro];
  const nombre = negocio ?? `Tu ${info.nombre.toLowerCase()}`;
  const { aviso, mostrar } = useAviso();
  const Demo = { barberia: Barberia, unas: Unas, gym: Gym, taller: Taller }[giro];
  const mensajeWa = negocio
    ? `Hola Omar, vi la demo que hiciste para ${negocio}. Me interesa platicarlo.`
    : `Hola Omar, vi la demo para ${info.plural}. Me interesa platicarlo.`;

  return (
    <main className="min-h-dvh px-4 pb-16 pt-6">
      <div className="mx-auto max-w-md">
        <header className="flex items-center justify-between">
          <Link href="/" aria-label="Taller Digital by Omar, ir al inicio"><Marca /></Link>
          <span className="etiqueta rounded-full border border-trazo px-3 py-1.5 text-[0.6rem] text-tinta-3">Demo</span>
        </header>

        <section className="demo-fases mt-8" aria-labelledby="titulo-demo">
          <p className="etiqueta text-naranja">Hecha para {nombre}</p>
          <h1 id="titulo-demo" className="font-titulo mt-2 text-fluid-xl font-extrabold leading-[1.02]">Así se vería el sistema de {nombre}.</h1>
          <p className="mt-3 text-fluid-base leading-relaxed text-tinta-2">{info.promesa} Pícale a los botones: todo funciona.</p>
        </section>

        <section className="demo-fases mt-7" style={{ ["--d" as string]: "120ms" }} aria-label="Demo interactiva">
          <Demo negocio={nombre} avisar={mostrar} />
          <p className="mt-3 text-center text-xs text-tinta-3">Datos de ejemplo. Los nombres de clientes y montos son inventados.</p>
        </section>

        <section className="demo-fases mt-10 rounded-3xl bg-tinta p-6 text-hoja" style={{ ["--d" as string]: "220ms" }}>
          <p className="font-titulo text-2xl font-bold leading-tight">Esto es una muestra.<br /><span className="text-naranja">El tuyo lo hago a la medida.</span></p>
          <p className="mt-3 text-sm leading-relaxed text-papel-3">
            Con tus servicios, tus precios y tu forma de trabajar. Lo usas desde el celular o la compu. La cotización no cuesta.
          </p>
          <a href={ligaWhatsApp(mensajeWa)} target="_blank" rel="noopener"
            className="boton mt-5 inline-flex h-12 w-full items-center justify-center gap-2 rounded-full bg-naranja text-sm font-semibold text-hoja hover:bg-naranja-2">
            <MessageCircle className="size-5" aria-hidden="true" /> Platicarlo con Omar
          </a>
          <p className="mt-4 text-center text-xs text-papel-3">
            {SITIO.whatsappVisible} · <Link href="/" className="underline underline-offset-2">tallerdigitalomar.com</Link>
          </p>
        </section>
      </div>
      <Aviso texto={aviso} />
    </main>
  );
}
