import petalo1 from "@/assets/petalo1.png";
import petalo2 from "@/assets/petalo2.png";
import petalo3 from "@/assets/petalo3.png";
import petalo4 from "@/assets/petalo4.png";
import petalo5 from "@/assets/petalo5.png";
import petalo6 from "@/assets/petalo6.png";
import marcoCeremonia from "@/assets/marco-ceremonia-relieve-acuarela.png";
import iglesia from "@/assets/iglesia-herreruela-acuarela.png";
import fiesta from "@/assets/celebracion-acuarela.png";
import { ChevronDown, MapPin } from "lucide-react";
import { useState } from "react";
import plaza from "@/assets/plaza-herreruela-sin-cielo.png";
import silueta from "@/assets/preboda-silueta-ajustada.png";
import fondoVerde from "@/assets/preboda-fondo-verde.jpg";
import { boda } from "@/config/boda";
import { BotonMapa, Revelar } from "./comunes";
import { DestellosBola, DestellosGuirnaldas } from "./DestellosBola";
export { Programa } from "./ProgramaDelDia";

export function Preboda() {
  const p = boda.preboda;
  return (
    <section id="preboda" aria-labelledby="preboda-t" className="relative scroll-mt-16 overflow-x-clip bg-background">
      {/* Crema que baja justo hasta el borde inferior de la guirnalda del cruce: el verde la delinea.
          Mismo ancho y centrado que la guirnalda (GuirnaldaCruce). */}
      <img src={silueta} alt="" aria-hidden width={1024} height={314}
        className="pointer-events-none absolute left-1/2 top-0 z-[5] h-auto w-(--gw) max-w-none -translate-x-1/2 -translate-y-px [--gw:108cqw] frame-sm:[--gw:1150px]" />
      {/* El recorte crema queda dentro de las flores: los huecos inferiores dejan ver el verde. */}
      <div className="relative flex min-h-[85svh] flex-col items-center justify-center overflow-hidden bg-verde-hoja px-16 pb-[66cqw] pt-12 text-crema frame-sm:pb-[600px]">
        <img src={fondoVerde} alt="" aria-hidden width={1024} height={1536}
          className="pointer-events-none absolute inset-0 h-full w-full object-fill" />
        <Revelar className="relative translate-y-4 w-full max-w-[15rem] text-center frame-sm:max-w-xs">
          <h2 id="preboda-t" className="font-cursiva whitespace-nowrap py-2 text-[4.4rem] leading-[1.1] text-crema frame-sm:text-[5.5rem]">Preboda</h2>
          <span aria-hidden className="mx-auto mt-6 block h-px w-16 bg-crema/50" />
          <p className="mt-8 font-titulo-historia text-[1.4rem] leading-tight [text-shadow:0_0_0.6px_currentColor]">{p.lugar}</p>
          <p className="mx-auto mt-6 font-serif text-[1.05rem] font-medium leading-snug text-crema/85">
            Empezamos a celebrarlo un día antes. ¡Nos encantaría verte!
          </p>
          {p.masInformacion && <p className="mt-3 text-sm">{p.masInformacion}</p>}
          <a href={p.mapa ?? undefined} target="_blank" rel="noopener noreferrer" aria-disabled={!p.mapa}
            className={`etiqueta mt-10 inline-flex items-center gap-2 border border-crema/50 px-5 py-2.5 text-crema transition-colors hover:bg-crema hover:text-verde-hoja ${p.mapa ? "" : "pointer-events-none opacity-70"}`}>
            <MapPin className="h-4 w-4" aria-hidden /> {p.mapa ? "Ver en el mapa" : "Mapa · próximamente"}
          </a>
        </Revelar>
      </div>
      {/* La plaza recortada (sin papel) se superpone al verde; su suelo baja sobre la sección siguiente. */}
      <img src={plaza} alt="Ilustración en acuarela de una plaza de pueblo con fuente, olivos, lavandas y guirnaldas de luces"
        width={1313} height={729} loading="lazy"
        className="relative left-1/2 z-[1] -mt-[56cqw] block h-auto w-[120cqw] max-w-none -translate-x-1/2 frame-sm:-mt-[530px] frame-sm:w-[1100px]" />
    </section>
  );
}

const PETALOS = [petalo1, petalo2, petalo3, petalo4, petalo5, petalo6];
const CAIDAS = [
  { left: "6%", delay: "0s", w: 22 }, { left: "16%", delay: "-4s", w: 16 }, { left: "26%", delay: "-8s", w: 18 },
  { left: "72%", delay: "-2s", w: 18 }, { left: "84%", delay: "-6s", w: 22 }, { left: "92%", delay: "-9.5s", w: 15 },
  { left: "35%", delay: "-5.5s", w: 16 }, { left: "58%", delay: "-1s", w: 19 }, { left: "66%", delay: "-7.5s", w: 15 },
];

/** Pétalos en acuarela que caen sobre la sección. */
function PetalosCeremonia() {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 z-20 [container-type:size]">
      {CAIDAS.map((c, i) => {
        const petalo = PETALOS[i % PETALOS.length];
        if (!petalo) return null;
        return <img key={i} src={petalo} alt="" width={c.w}
          className="animate-caer-petalo absolute top-0 h-auto opacity-0"
          style={{ left: c.left, animationDelay: c.delay }} />;
      })}
    </div>
  );
}

export function GranDia() {
  const nombreCeremonia = boda.ceremonia.nombre;
  const corteIldefonso = nombreCeremonia?.lastIndexOf(" Ildefonso") ?? -1;

  return (
    <section id="gran-dia" aria-labelledby="gran-dia-t" className="relative isolate scroll-mt-20 overflow-hidden bg-fondo-marco pt-12 frame-sm:pt-16">
      <PetalosCeremonia />
      <Revelar className="mx-auto max-w-5xl px-5">
        <header className="mb-8 text-center frame-sm:mb-10">
          <p className="etiqueta text-verde-hoja/80">Sábado, 26 de junio de 2027</p>
          <h2 id="gran-dia-t" className="mt-3 whitespace-nowrap py-2 font-cursiva text-[4.4rem] leading-[1.1] text-provenza frame-sm:text-[5.5rem]">Sí, quiero</h2>
        </header>
        <div className="relative isolate mx-auto flex aspect-[7/6] max-w-sm flex-col justify-center px-9 pb-16 pt-8 text-center frame-sm:px-12">
          <img src={marcoCeremonia} alt="" aria-hidden width={1152} height={1440} className="pointer-events-none absolute inset-0 -z-10 h-full w-full object-fill" />
          <div className="-translate-y-2">
            <p className="font-titulo-historia text-[1.7rem] leading-tight text-verde-hoja">
              {nombreCeremonia && corteIldefonso >= 0 ? (
                <>
                  <span>{nombreCeremonia.slice(0, corteIldefonso)}</span>
                  <br className="frame-sm:hidden" />
                  <span className="frame-sm:ml-1">{nombreCeremonia.slice(corteIldefonso + 1)}</span>
                </>
              ) : nombreCeremonia}
            </p>
            <span aria-hidden className="mx-auto mt-4 block h-px w-14 bg-verde-hoja/25" />
            <p className="mt-4 font-serif text-2xl text-provenza">{boda.ceremonia.hora}</p>
          </div>
          <div className="absolute inset-x-0 bottom-[14%] flex justify-start pl-[18%]">
            <BotonMapa href={boda.ceremonia.mapa} className="mt-0 gap-1.5 border-verde-hoja px-4 py-2 text-[0.6rem] text-verde-hoja hover:bg-verde-hoja hover:text-crema" />
          </div>
        </div>
      </Revelar>
      <img src={iglesia} alt="Acuarela de la iglesia de Herreruela con los novios, olivos y lavandas"
        width={1270} height={691} loading="lazy"
        className="relative left-1/2 mt-10 block h-auto w-[108cqw] max-w-none -translate-x-1/2 frame-sm:mt-14 frame-sm:w-[1100px]" />
    </section>
  );
}

export function Celebracion() {
  const r = boda.recepcion;
  return (
    <section id="celebracion" aria-labelledby="celebracion-t" className="relative scroll-mt-20 overflow-hidden bg-fondo-marco pt-6 text-center">
      <Revelar className="mx-auto max-w-md px-5">
        <h2 id="celebracion-t" className="whitespace-nowrap py-2 font-cursiva text-[4.4rem] leading-[1.1] text-provenza frame-sm:text-[5.5rem]">Celebración</h2>
        <span aria-hidden className="mx-auto mt-4 block h-px w-14 bg-verde-hoja/25" />
        <p className="mt-7 font-titulo-historia text-[1.7rem] leading-tight tracking-wide text-verde-hoja">
          {r.nombre ?? "Lugar pendiente de confirmar"}
        </p>
        <p className="mx-auto mt-6 max-w-[20rem] font-serif text-[1.05rem] font-medium leading-[1.75] text-provenza/85">
          {r.frase}
        </p>
        {r.hora && <p className="mt-6 font-serif text-xl text-provenza">{r.hora}</p>}
        <BotonMapa href={r.mapa} className="mt-9 gap-1.5 border-verde-hoja px-4 py-2 text-[0.6rem] text-verde-hoja hover:bg-verde-hoja hover:text-crema" />
      </Revelar>
      <div className="relative left-1/2 mt-10 w-[108cqw] max-w-none -translate-x-1/2 frame-sm:mt-14 frame-sm:w-[1100px]">
        <img src={fiesta} alt="Acuarela de una celebración al aire libre con música, baile y guirnaldas de luces"
          width={1672} height={941} loading="lazy" className="block h-auto w-full" />
        <DestellosGuirnaldas />
        <DestellosBola />
      </div>
    </section>
  );
}

export function ListaBoda() {
  const l = boda.listaBoda;
  const [visible, setVisible] = useState(false);
  return (
    <section aria-labelledby="lista-t" className="relative bg-fondo-marco px-5 pb-12 pt-0 text-center">
      <Revelar className="mx-auto max-w-5xl">
        <h2 id="lista-t" className="whitespace-nowrap py-2 font-cursiva text-[4.4rem] leading-[1.1] text-provenza frame-sm:text-[5.5rem]">Lista de boda</h2>
        <div className="relative isolate mx-auto mt-6 flex aspect-[7/6] max-w-sm flex-col items-center justify-center px-12 pb-12 pt-8">
          <img src={marcoCeremonia} alt="" aria-hidden width={1152} height={1440} className="pointer-events-none absolute inset-0 -z-10 h-full w-full object-fill" />
          {visible ? (
            <div role="status" className="aparecer font-serif text-provenza">
              {l.titular && (
                <>
                  <p className="etiqueta text-[0.6rem] text-verde-hoja">Titular</p>
                  <p className="mt-1 text-lg">{l.titular}</p>
                </>
              )}
              <p className={`etiqueta text-[0.6rem] text-verde-hoja ${l.titular ? "mt-4" : ""}`}>IBAN</p>
              <p className="mt-1 select-all text-[1.02rem] tracking-wide">{l.iban ?? "Pendiente de confirmar"}</p>
            </div>
          ) : (
            <>
              <p className="max-w-[15rem] font-serif text-[1.05rem] font-medium leading-[1.7] text-provenza/85">
                Vuestra presencia es nuestro mejor regalo. Si además queréis tener un detalle con nosotros, os lo agradeceremos de corazón.
              </p>
              <button type="button" onClick={() => setVisible(true)}
                className="etiqueta mt-5 border-b border-verde-hoja/40 pb-0.5 text-[0.6rem] text-verde-hoja transition-colors hover:border-verde-hoja">
                Desvelar datos
              </button>
            </>
          )}
        </div>
      </Revelar>
    </section>
  );
}

export function InfoUtil() {
  const i = boda.infoUtil;
  const bloques: [string, string][] = [
    ["Alojamiento", i.alojamiento], ["Transporte", i.transporte], ["Contacto para dudas", i.contacto],
  ];
  return (
    <section id="info" aria-labelledby="info-t" className="relative scroll-mt-20 bg-fondo-marco px-5 pb-8 pt-6 text-center">
      <Revelar className="mx-auto max-w-md">
        <h2 id="info-t" className="whitespace-nowrap py-2 font-cursiva text-[4.4rem] leading-[1.1] text-provenza frame-sm:text-[5.5rem]">Información útil</h2>
        <span aria-hidden className="mx-auto mt-4 block h-px w-14 bg-verde-hoja/25" />
        <div className="mx-auto mt-8 max-w-[19rem] space-y-3">
          {bloques.map(([t, v]) => (
            <details key={t} className="group border-b border-verde-hoja/25 text-left">
              <summary className="flex cursor-pointer list-none items-center justify-between py-3 font-titulo-historia text-[1.35rem] text-verde-hoja [&::-webkit-details-marker]:hidden">
                {t}
                <ChevronDown aria-hidden className="h-4 w-4 transition-transform group-open:rotate-180" />
              </summary>
              <p className="pb-4 font-serif text-[1rem] font-medium leading-[1.7] text-provenza/85">{v}</p>
            </details>
          ))}
        </div>
      </Revelar>
    </section>
  );
}
