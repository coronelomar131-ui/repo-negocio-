/** Logotipo: el monograma TD (la T con regla y la D naranja), con el nombre y la firma. */
export function Marca({ claro = false }: { claro?: boolean }) {
  return (
    <span className="inline-flex items-center gap-2.5">
      <svg viewBox="0 0 40 40" className="size-9 shrink-0" aria-hidden="true">
        <rect x="1" y="1" width="38" height="38" rx="9" fill={claro ? "var(--hoja)" : "var(--tinta)"} />
        <svg x="8" y="9" width="24" height="22" viewBox="300 300 512 480">
          <rect x="300" y="300" width="420" height="96" fill={claro ? "var(--tinta)" : "var(--hoja)"} />
          <rect x="420" y="300" width="100" height="480" fill={claro ? "var(--tinta)" : "var(--hoja)"} />
          <path d="M560 396 h80 a192 192 0 0 1 0 384 h-80 v-96 h80 a96 96 0 0 0 0 -192 h-80 z" fill="var(--naranja)" />
        </svg>
      </svg>
      <span className="leading-none">
        <span className={`font-titulo block text-[1.15rem] font-bold ${claro ? "text-hoja" : "text-tinta"}`}>Taller Digital</span>
        <span className={`etiqueta mt-1 block text-[0.62rem] ${claro ? "text-papel-3" : "text-tinta-3"}`}>by Omar</span>
      </span>
    </span>
  );
}
