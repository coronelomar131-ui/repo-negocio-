/** Cinta de giros que corre sola debajo de la portada. Con movimiento reducido se queda quieta. */
const GIROS = ["Refaccionarias", "Cafeterías", "Fondas y restaurantes", "Barberías", "Talleres", "Abarrotes", "Distribuidoras", "Estéticas", "Tiendas de ropa"];

export function Giros() {
  const fila = (oculta: boolean) => (
    <ul className="cinta-fila flex shrink-0 items-center gap-10 pr-10" aria-hidden={oculta || undefined}>
      {GIROS.map((g) => (
        <li key={g} className="font-titulo-angosta inline-flex items-center gap-10 whitespace-nowrap text-2xl font-bold uppercase tracking-wide sm:text-3xl">
          {g}<span className="inline-block size-2.5 rotate-45 bg-naranja" aria-hidden="true" />
        </li>
      ))}
    </ul>
  );
  return (
    <section aria-label="Giros con los que trabajo" className="overflow-hidden border-y border-tinta bg-tinta py-5 text-hoja">
      <div className="cinta flex w-max">{fila(false)}{fila(true)}</div>
    </section>
  );
}
