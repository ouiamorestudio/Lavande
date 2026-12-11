import ceremonia from "@/assets/programa-ceremonia.png.asset.json";
import traslado from "@/assets/programa-traslado.png.asset.json";
import coctel from "@/assets/programa-coctel.png.asset.json";
import banquete from "@/assets/programa-banquete.png.asset.json";
import tarta from "@/assets/programa-tarta.png.asset.json";
import fiesta from "@/assets/programa-fiesta.png.asset.json";
import tallo1 from "@/assets/programa-tallo-1.png.asset.json";
import tallo2 from "@/assets/programa-tallo-2.png.asset.json";
import tallo3 from "@/assets/programa-tallo-3.png.asset.json";
import { boda } from "@/config/boda";
import { Revelar } from "./comunes";

const ilustraciones = { Ceremonia: ceremonia, Traslado: traslado, Cóctel: coctel, Banquete: banquete, Tarta: tarta, Fiesta: fiesta };

/** Tramos pintados en acuarela entre cada par de fotos; los impares se reflejan para bajar de derecha a izquierda. */
const tallos = [tallo2, tallo3, tallo1, tallo2, tallo3];

export function Programa() {
  return (
    <section id="programa" aria-labelledby="programa-t" className="relative bg-fondo-marco px-5 pb-4 pt-8 scroll-mt-16 sm:pb-6 sm:pt-10">
      <Revelar>
        <header className="mb-4 text-center sm:mb-6">
          <h2 id="programa-t" className="whitespace-nowrap py-2 font-cursiva text-[3.8rem] leading-[1.1] text-provenza sm:text-[5.5rem]">Programa del día</h2>
        </header>
        <div className="programa-recorrido relative mx-auto max-w-[36rem]">
          {tallos.slice(0, boda.programa.length - 1).map((tallo, i) => (
            <img
              key={i}
              src={tallo.url}
              alt=""
              aria-hidden
              loading="lazy"
              className="programa-tallo"
              style={{ top: `calc(var(--parada-alto) * ${i} + var(--tallo-inicio))`, transform: i % 2 ? "scaleX(-1)" : undefined }}
            />
          ))}
          <ol className="relative">
            {boda.programa.map((p) => {
              const imagen = ilustraciones[p.titulo];
              return (
                <li key={p.titulo} className="programa-parada relative">
                  <figure className="programa-escena flex w-[47%] flex-col items-center text-center">
                    <div className="relative h-(--foto-alto) w-full">
                      {/* Silueta del color del fondo: el tallo pasa por detrás de cada acuarela. */}
                      <span aria-hidden className="programa-velo absolute inset-0" />
                      <span aria-hidden className="programa-silueta absolute inset-0">
                        <span className="absolute inset-0 bg-fondo-marco" style={{ maskImage: `url(${imagen.url})` }} />
                      </span>
                      <img src={imagen.url} alt={`Acuarela: ${p.titulo.toLowerCase()}`} width={1000} height={560} loading="lazy" className="relative h-full w-full object-contain" />
                    </div>
                    <figcaption className="programa-titulo etiqueta text-[0.6rem] text-lavanda-oscura">
                      <h3 className="font-sans">{p.titulo}</h3>
                      {p.hora && <p className="mt-0.5 font-sans text-[0.65rem] font-normal tracking-wide text-verde-hoja/75 sm:text-xs">{p.hora}</p>}
                    </figcaption>
                  </figure>
                </li>
              );
            })}
          </ol>
        </div>
      </Revelar>
    </section>
  );
}
