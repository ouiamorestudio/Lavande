import { useEffect, useState } from "react";
import { boda } from "@/config/boda";
import { calcularRestante, type Restante } from "@/lib/countdown";
import { Revelar } from "./comunes";
import { Mariposas } from "./Mariposas";
import { GuirnaldaCruce } from "./GuirnaldaCruce";

export function CuentaAtras() {
  const [r, setR] = useState<Restante | null>(null);
  useEffect(() => {
    const tick = () => {
      const n = calcularRestante(boda.cuentaAtrasObjetivo);
      setR(n);
      return n.terminado;
    };
    if (tick()) return;
    const id = setInterval(() => tick() && clearInterval(id), 1000);
    return () => clearInterval(id);
  }, []);

  const items: [string, number | undefined][] = [
    ["Días", r?.dias], ["Horas", r?.horas], ["Minutos", r?.minutos], ["Segundos", r?.segundos],
  ];

  return (
    <section id="cuenta-atras" aria-labelledby="ca-t" className="relative scroll-mt-20 overflow-x-clip bg-fondo-marco px-4 pb-40 pt-12 frame-sm:pb-96">
      {/* Por encima de todo: vuelan desde el marco de lavandas sin cortarse */}
      <div className="pointer-events-none absolute inset-0 z-20">
        <Mariposas posiciones={[["10%", "-6%", "0s"], ["82%", "-3%", "2.2s"], ["6%", "40%", "3.8s"], ["90%", "28%", "1.4s"], ["40%", "92%", "5s"]]} />
      </div>
      <Revelar className="relative mx-auto max-w-4xl text-center">
        <p className="etiqueta text-salvia-oscura">26 · 06 · 2027</p>
        <h2 id="ca-t" className="mt-4 font-cursiva py-2 text-[3.5rem] leading-[1.1] text-lavanda-oscura frame-sm:text-[5.5rem]">Cada vez queda menos</h2>
        {r?.terminado ? (
          <p className="mt-7 font-serif text-4xl italic text-lavanda-oscura frame-sm:text-5xl">¡Hoy es el gran día!</p>
        ) : (
          <div className="mx-auto mt-7 grid max-w-2xl grid-cols-4 frame-sm:mt-9" role="timer" aria-live="off">
            {items.map(([l, v]) => (
              <div key={l} className="flex min-w-0 flex-col items-center justify-center border-r border-rosa-marco/40 px-1 py-2 last:border-r-0 frame-sm:px-4">
                <div className="min-h-12 font-sans text-4xl font-light tabular-nums leading-none text-lavanda-oscura frame-sm:min-h-20 frame-sm:text-7xl">
                  {v === undefined ? "··" : String(v).padStart(2, "0")}
                </div>
                <div className="mt-2 font-sans text-xs font-normal text-salvia-oscura frame-sm:mt-3 frame-sm:text-sm">{l}</div>
              </div>
            ))}
          </div>
        )}
      </Revelar>
      <GuirnaldaCruce desde="from-fondo-marco via-fondo-marco/70" />
    </section>
  );
}
