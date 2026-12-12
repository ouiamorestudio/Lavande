/** Destellos sobre la bola de discoteca de la acuarela de la celebración.
 *  El contenedor se coloca en porcentaje sobre la imagen, así que sigue a la bola
 *  en cualquier ancho de pantalla. */

type Destello = { x: number; y: number; s: number; d: string; dur: string; pico?: number };

/** Posiciones en % dentro de la caja de la bola; algunas caen justo fuera, como luz rebotada. */
const DESTELLOS: Destello[] = [
  { x: 30, y: 26, s: 46, d: "0s", dur: "2.6s" },
  { x: 63, y: 20, s: 36, d: "0.7s", dur: "3.1s" },
  { x: 78, y: 47, s: 40, d: "1.4s", dur: "2.4s" },
  { x: 46, y: 58, s: 52, d: "0.35s", dur: "3.4s" },
  { x: 22, y: 58, s: 33, d: "1.9s", dur: "2.8s" },
  { x: 58, y: 76, s: 38, d: "1.1s", dur: "3s" },
  { x: 86, y: 30, s: 28, d: "2.3s", dur: "2.2s" },
  { x: 38, y: 86, s: 30, d: "2.7s", dur: "3.2s" },
  { x: 112, y: 38, s: 24, d: "0.9s", dur: "2.5s", pico: 0.5 },
  { x: -10, y: 62, s: 22, d: "1.6s", dur: "2.9s", pico: 0.5 },
];

/** Bombillas de las cadenas superiores, en porcentajes de la acuarela completa. */
const LUCES = [
  { x: 12, y: 15.4 }, { x: 21.6, y: 19.8 }, { x: 38, y: 21 },
  { x: 43.8, y: 19.1 }, { x: 59, y: 18.2 }, { x: 65, y: 21 },
  { x: 71.5, y: 22.4 }, { x: 85.5, y: 19 }, { x: 95, y: 20.2 },
  { x: 24, y: 26.2 }, { x: 46, y: 24 }, { x: 62.4, y: 29 },
];

export function DestellosGuirnaldas() {
  return (
    <div aria-hidden data-testid="destellos-guirnaldas" className="pointer-events-none absolute inset-0 z-10">
      {LUCES.map((luz, i) => (
        <span key={i} className="destello destello-guirnalda" style={{
          left: `${luz.x}%`, top: `${luz.y}%`, width: "1.4%",
          ["--d" as string]: `${i * 0.47}s`,
          ["--dur" as string]: `${2.8 + (i % 4) * 0.4}s`,
        }} />
      ))}
    </div>
  );
}

export function DestellosBola() {
  return (
    <div
      aria-hidden
      data-testid="destellos-bola"
      className="pointer-events-none absolute left-[52.2%] top-[20.4%] z-10 aspect-square w-[6.9%] -translate-x-1/2 -translate-y-1/2"
    >
      <span className="bola-halo absolute inset-[-18%] rounded-full" />
      <span className="bola-luz bola-giro absolute inset-[-4%] rounded-full" />
      <span className="bola-luz bola-giro-2 bola-luz-2 absolute inset-[-4%] rounded-full" />
      <span className="bola-facetas bola-giro absolute inset-[6%] rounded-full" />
      {DESTELLOS.map((d, i) => (
        <span
          key={i}
          className="destello"
          style={{
            left: `${d.x}%`,
            top: `${d.y}%`,
            width: `${d.s}%`,
            ["--d" as string]: d.d,
            ["--dur" as string]: d.dur,
            ["--pico" as string]: String(d.pico ?? 1),
          }}
        />
      ))}
    </div>
  );
}
