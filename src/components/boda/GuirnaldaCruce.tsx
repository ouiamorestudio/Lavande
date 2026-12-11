import guirnaldas from "@/assets/guirnaldas-cruce-plano.png.asset.json";

/*
 * Dos guirnaldas que se cruzan sobre el límite inferior de una sección.
 * La imagen mide 1 × 1,5 de su ancho (--gw) y el cruce está al 20,5 % de su altura,
 * es decir a 0,3075·gw desde arriba. Las máscaras se escriben en coordenadas de la
 * imagen sin voltear (el volteo también voltea la máscara).
 * - "baja": brazos largos hacia abajo; terminan a mitad de «Nuestra historia».
 * - "sube": imagen volteada; brazos largos suben hasta esa misma mitad, donde se unen
 *   con los de arriba, y los cortos bajan solo un poco en la sección siguiente.
 */
const CRUCE = "calc(var(--gw) * 0.3075)";
const MITAD = `calc(${CRUCE} + var(--historia-alto) / 2)`;

const MASCARAS = {
  baja: `linear-gradient(to bottom, black 0, black calc(${MITAD} + 5px), transparent calc(${MITAD} + 45px))`,
  sube: `linear-gradient(to bottom, transparent 0, transparent calc(var(--gw) * 0.06), black calc(var(--gw) * 0.13), black calc(${MITAD} + 5px), transparent calc(${MITAD} + 45px))`,
} as const;

/** `desde` vacío: sin degradado de transición (la sección siguiente dibuja su propio borde). */
export function GuirnaldaCruce({ desde, sentido = "baja" }: { desde: string; sentido?: keyof typeof MASCARAS }) {
  const mascara = MASCARAS[sentido];
  const sube = sentido === "sube";

  return (
    <>
      {desde && <div aria-hidden className={`pointer-events-none absolute inset-x-0 top-full z-[5] h-48 -translate-y-px bg-linear-to-b ${desde} to-transparent sm:h-72`} />}
      <div aria-hidden className="pointer-events-none absolute inset-x-0 top-full z-10 flex justify-center">
        <img src={guirnaldas.url} alt="" loading="lazy" width={1024} height={1536}
          style={{ maskImage: mascara, WebkitMaskImage: mascara }}
          className={`h-auto w-(--gw) max-w-none shrink-0 [--gw:108vw] sm:[--gw:1150px] ${sube ? "-translate-y-[79.5%] -scale-y-100" : "-translate-y-[20.5%]"}`} />
      </div>
    </>
  );
}
