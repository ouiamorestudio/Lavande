import { useEffect, useState } from "react";
import marco from "@/assets/marco-lavanda.jpg";
import sello from "@/assets/sello-lacre.png";
import papel from "@/assets/papel-relieve.jpg";
import { boda } from "@/config/boda";
import { Mariposas } from "./Mariposas";

/** Papel de algodón crema con lavandas gofradas (fotográfico). */
function Papel() {
  return <div aria-hidden className="absolute inset-0" style={{ backgroundImage: `url(${papel})`, backgroundSize: "70% auto" }} />;
}

/* --- Tiempos de la apertura (ms) ---
   La solapa se levanta muy despacio (≈5,6 s). El fundido empieza antes,
   cuando está abierta al 45 %: con esta curva, eso ocurre al 36,8 % de la duración. */
const ESPERA = 250;
const DURACION = 5600;
const FUNDIDO = 1400;
const AL_45 = Math.round(ESPERA + DURACION * 0.3679);
const FUERA = AL_45 + FUNDIDO;

/** Pantalla inicial: sobre crema a pantalla completa (en móvil se recorta por los lados) con sello de lacre real.
 *  Al tocar el sello, la solapa se levanta muy despacio (≈5,6 s) junto con el sello;
 *  al abrirse al 75 % todo se funde con la portada de lavandas. */
export function Sobre({ onAbrir }: { onAbrir?: () => void }) {
  const [estado, setEstado] = useState<"cerrado" | "abriendo" | "fuera">("cerrado");
  const [listo, setListo] = useState(false);
  useEffect(() => {
    // Al terminar el sobre debe verse la portada, no una sección guardada en la URL
    if (window.location.hash) history.replaceState(null, "", window.location.pathname + window.location.search);
    window.scrollTo(0, 0);
    setListo(true);
  }, []);
  useEffect(() => {
    if (estado === "fuera") {
      window.scrollTo(0, 0);
      return;
    }

    const root = document.documentElement;
    const body = document.body;
    const previousStyles = {
      rootOverflow: root.style.overflow,
      rootOverscrollBehavior: root.style.overscrollBehavior,
      rootScrollBehavior: root.style.scrollBehavior,
      bodyOverflow: body.style.overflow,
      bodyOverscrollBehavior: body.style.overscrollBehavior,
    };

    root.style.overflow = "hidden";
    root.style.overscrollBehavior = "none";
    root.style.scrollBehavior = "auto";
    body.style.overflow = "hidden";
    body.style.overscrollBehavior = "none";
    window.scrollTo(0, 0);

    return () => {
      root.style.overflow = previousStyles.rootOverflow;
      root.style.overscrollBehavior = previousStyles.rootOverscrollBehavior;
      root.style.scrollBehavior = previousStyles.rootScrollBehavior;
      body.style.overflow = previousStyles.bodyOverflow;
      body.style.overscrollBehavior = previousStyles.bodyOverscrollBehavior;
    };
  }, [estado]);
  const abrir = () => {
    if (estado !== "cerrado" || !listo) return;
    const reducir = window.matchMedia("(prefers-reduced-motion: reduce)").matches || document.documentElement.classList.contains("sin-animaciones");
    setEstado("abriendo");
    onAbrir?.();
    setTimeout(() => setEstado("fuera"), reducir ? 300 : FUERA);
  };
  if (estado === "fuera") return null;
  const ab = estado === "abriendo";
  return (
    <div className="sobre-viewport fixed inset-0 z-50 flex items-center justify-center overflow-hidden"
      style={{ opacity: ab ? 0 : 1, touchAction: "none", transition: `opacity ${FUNDIDO}ms ease-in-out ${AL_45}ms` }}>
      <div className="sobre-3d relative aspect-[7/5] h-[100dvh] shrink-0 sm:h-auto sm:max-h-[600px] sm:w-[min(82vw,550px)] sm:shadow-[0_25px_45px_-18px_oklch(0.3_0.03_80/0.55)]">
        {/* Mesa alrededor del sobre: una sombra enorme pinta el fondo sin tapar el interior */}
        <div aria-hidden className="pointer-events-none absolute inset-0" style={{ boxShadow: "0 0 0 200vmax var(--sobre-mesa, oklch(0.3 0.03 75 / 0.1))" }} />
        {/* Interior: al abrirse es una ventana a la portada, como si la invitación estuviera dentro */}
        <div className={`absolute inset-0 ${ab ? "" : "bg-crema-oscura"}`} style={{ boxShadow: "inset 0 10px 30px oklch(0.35 0.03 75 / 0.35)" }} />
        {/* Solapas laterales e inferior */}
        <div className="absolute inset-0" style={{ filter: "drop-shadow(0 1px 1.5px oklch(0.45 0.04 75 / 0.35))" }}>
          <div className="absolute inset-0 overflow-hidden bg-crema" style={{ clipPath: "polygon(0 0, 53% 50%, 0 100%)" }}>
            <Papel />
            <div className="absolute inset-0" style={{ background: "linear-gradient(90deg, oklch(1 0 0 / 0.2), oklch(0.6 0.04 75 / 0.18))" }} />
          </div>
          <div className="absolute inset-0 overflow-hidden bg-crema" style={{ clipPath: "polygon(100% 0, 47% 50%, 100% 100%)" }}>
            <Papel />
            <div className="absolute inset-0" style={{ background: "linear-gradient(270deg, oklch(1 0 0 / 0.1), oklch(0.6 0.04 75 / 0.22))" }} />
          </div>
        </div>
        <div className="absolute inset-0" style={{ filter: "drop-shadow(0 -1.5px 2px oklch(0.45 0.04 75 / 0.35))" }}>
          <div className="absolute inset-0 overflow-hidden bg-crema" style={{ clipPath: "polygon(0 100%, 50% 42%, 100% 100%)" }}>
            <Papel />
            <div className="absolute inset-0" style={{ background: "linear-gradient(0deg, oklch(1 0 0 / 0.15), oklch(0.65 0.04 75 / 0.2))" }} />
          </div>
        </div>
        {/* Solapa superior con el sello: se levanta despacio */}
        <div className={`absolute inset-x-0 top-0 h-1/2 origin-top ${ab ? "z-0" : "z-10"}`}
          style={{ transform: ab ? "rotateX(178deg)" : "rotateX(0deg)", transition: `transform ${DURACION}ms cubic-bezier(0.45,0,0.25,1) ${ESPERA}ms, z-index 0s linear ${ESPERA + DURACION * 0.5}ms`, transformStyle: "preserve-3d" }}>
          <div className="absolute inset-0" style={{ filter: "drop-shadow(0 3px 3px oklch(0.4 0.04 75 / 0.4))" }}>
            <div className="absolute inset-0 overflow-hidden bg-crema" style={{ clipPath: "polygon(0 0, 100% 0, 51.5% 98%, 50% 100%, 48.5% 98%)" }}>
              <Papel />
              <div className="absolute inset-0" style={{ background: "linear-gradient(180deg, oklch(1 0 0 / 0.25), oklch(0.7 0.04 80 / 0.15))" }} />
            </div>
          </div>
          <button type="button" onClick={abrir} disabled={!listo} aria-label="Abrir el sobre"
            className="absolute left-1/2 top-full aspect-square h-[44%] -translate-x-1/2 -translate-y-1/2 cursor-pointer rounded-full transition-transform duration-300 hover:scale-105 focus-visible:outline-offset-4">
            <img src={sello} alt="Sello de lacre verde oliva con las iniciales I & Á" width={1024} height={1024}
              className="h-full w-full object-contain drop-shadow-[0_4px_6px_oklch(0.25_0.03_118/0.5)]" />
          </button>
        </div>
      </div>
      <span
        className={`etiqueta pointer-events-none absolute text-center text-provenza transition-opacity ${ab ? "opacity-0" : ""}`}
        style={{
          bottom: "calc(12dvh + env(safe-area-inset-bottom))",
          left: "max(env(safe-area-inset-left), 1rem)",
          right: "max(env(safe-area-inset-right), 1rem)",
        }}
      >
        {listo ? "Toca el sello para abrirlo" : "Cargando…"}
      </span>
    </div>
  );
}

/** Portada: marco de lavandas en acuarela que se mueve solo, con mariposas.
 *  `abierto` hace que el marco asome despacio justo cuando el sobre se funde. */
export function Portada({ abierto }: { abierto?: boolean }) {
  return (
    <section id="inicio" className="flex min-h-[100svh] flex-col items-center justify-center overflow-hidden bg-fondo-marco frame-sm:px-2 frame-sm:pb-10 frame-sm:pt-20">
      <div className={`relative h-[100svh] w-full frame-sm:aspect-[768/1344] frame-sm:h-[min(88svh,170vw)] frame-sm:w-auto ${abierto ? "asomarse" : ""}`}>
        <img src={marco} alt="Marco de lavandas y flores en acuarela" width={768} height={1344}
          className="h-full w-full object-fill mix-blend-multiply frame-sm:object-contain [animation:respirar_7s_ease-in-out_infinite]" />
        <div className="absolute inset-x-[30%] top-[16%] bottom-[16%] flex flex-col items-center justify-center text-center">
          <p className="etiqueta text-[0.7rem] text-lavanda-oscura">Nos casamos</p>
          <h1 className="mt-10 text-[2.125rem] leading-[1.05] text-provenza frame-sm:text-5xl">
            <span className="block">{boda.novios.ella}</span>
            <span className="block w-full italic text-lavanda">&amp;</span>
            <span className="block">{boda.novios.el}</span>
          </h1>
          <p className="mt-10 font-serif text-sm text-provenza frame-sm:text-lg">{boda.fechaTexto}</p>
          <p className="etiqueta mt-2 text-[0.5rem] text-muted-foreground frame-sm:text-[0.6rem]">{boda.lugarCorto}</p>
        </div>
        <Mariposas />
      </div>
    </section>
  );
}
