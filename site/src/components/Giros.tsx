/** Franja con el lema y los giros que atiendo. Se desliza sola; con movimiento reducido se queda quieta. */
const GIROS = ["Barbería", "Taller mecánico", "Fonda", "Tienda", "Gimnasio", "Refaccionaria", "Reparto", "Estética", "Consultorio", "Distribuidora"];

function Tira({ copia = false }: { copia?: boolean }) {
  return (
    <ul className="flex shrink-0 items-center" aria-hidden={copia || undefined} {...(copia ? { "data-copia": "" } : {})}>
      {GIROS.map((g) => (
        <li key={g} className="flex items-center whitespace-nowrap px-5 text-fluid-base font-semibold text-papel-2 sm:px-7">
          <span className="mr-5 inline-block size-1.5 rounded-full bg-naranja sm:mr-7" aria-hidden="true" />{g}
        </li>
      ))}
    </ul>
  );
}

export function Giros() {
  return (
    <section aria-label="Para el negocio que tengas" className="bg-tinta py-7 text-hoja">
      <p className="font-titulo px-4 text-center text-fluid-lg font-extrabold leading-tight">
        Tú lo imaginas. <span className="text-naranja">Yo lo programo.</span>
      </p>
      <div className="franja-caja mt-5 overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]">
        <div className="franja">
          <Tira />
          <Tira copia />
        </div>
      </div>
    </section>
  );
}
