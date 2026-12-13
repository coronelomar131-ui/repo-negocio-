import { Revelar } from "./Revelar";

const PASOS = [
  { t: "Platicamos", d: "Me cuentas cómo trabajas hoy. Si se puede, voy a verlo en persona. No cuesta." },
  { t: "Cotizo y arrancamos", d: "Te paso por escrito qué incluye y cuánto cuesta. Arranco con un anticipo." },
  { t: "Avances cada semana", d: "Lo pruebas con tu equipo. Lo que no te convence, se cambia." },
  { t: "Entrega y soporte", d: "Lo dejo funcionando, enseño a cada quien su parte y no te quedas solo." },
];

export function ComoTrabajo() {
  return (
    <section id="como-trabajo" aria-labelledby="como-t" className="mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:py-28">
      <Revelar className="max-w-3xl">
        <p className="etiqueta text-naranja">Cómo trabajo</p>
        <h2 id="como-t" className="font-titulo mt-3 text-fluid-xl font-bold leading-[1.02] text-balance">Primero entiendo tu negocio. Después escribo código.</h2>
      </Revelar>
      <ol className="mt-12 grid grid-cols-2 gap-x-5 gap-y-8 lg:grid-cols-4 lg:gap-x-8">
        {PASOS.map((p, i) => (
          <Revelar key={p.t} como="li" retraso={i * 60} className="relative border-t-[1.5px] border-tinta pt-5">
            <span className="font-titulo-angosta numeros text-4xl font-bold leading-none text-naranja sm:text-5xl">{String(i + 1).padStart(2, "0")}</span>
            <h3 className="font-titulo mt-3 text-lg font-bold leading-tight sm:text-xl">{p.t}</h3>
            <p className="mt-2 max-w-[38ch] text-sm leading-relaxed text-tinta-2 sm:text-base">{p.d}</p>
          </Revelar>
        ))}
      </ol>
    </section>
  );
}
