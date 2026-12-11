import guirnalda from "@/assets/guirnalda-petalos-acuarela.png";
import alianzas from "@/assets/alianzas-acuarela.png";
import petalo1 from "@/assets/petalo1.png";
import petalo2 from "@/assets/petalo2.png";
import petalo3 from "@/assets/petalo3.png";
import petalo4 from "@/assets/petalo4.png";
import petalo5 from "@/assets/petalo5.png";
import petalo6 from "@/assets/petalo6.png";

const PETALOS = [petalo1, petalo2, petalo3, petalo4, petalo5, petalo6];
const CAIDAS = [
  { left: "4%", delay: "-2s", w: 17 }, { left: "13%", delay: "-7s", w: 21 },
  { left: "23%", delay: "-4s", w: 15 }, { left: "33%", delay: "-9s", w: 19 },
  { left: "44%", delay: "-1s", w: 16 }, { left: "54%", delay: "-6s", w: 22 },
  { left: "64%", delay: "-3s", w: 15 }, { left: "73%", delay: "-8s", w: 20 },
  { left: "82%", delay: "-5s", w: 16 }, { left: "91%", delay: "-10s", w: 19 },
];

/** Cierre con una franja de pétalos en acuarela y una caída continua sobre el mensaje. */
export function Cierre() {
  return (
    <footer className="relative isolate overflow-y-clip bg-fondo-marco pb-12 text-center sm:pb-16">
      <div aria-hidden className="pointer-events-none absolute inset-0 z-20 [container-type:size]">
        {CAIDAS.map((c, i) => {
          const petalo = PETALOS[i % PETALOS.length];
          if (!petalo) return null;
          return <img key={i} src={petalo} alt="" width={c.w}
            className="animate-caer-petalo absolute top-[3%] h-auto opacity-0"
            style={{ left: c.left, animationDelay: c.delay }} />;
        })}
      </div>
      <img src={guirnalda} alt="" aria-hidden width={1904} height={552} loading="lazy"
        className="relative z-20 block h-auto w-full" />
      <div className="relative z-10 mx-auto -mt-2 max-w-lg px-5">
        <p className="mx-auto max-w-md font-cursiva text-[1.9rem] leading-[1.2] text-provenza sm:max-w-lg sm:text-[2.4rem]">
          Tenemos muchas ganas de compartir este día contigo.
        </p>
        <p className="etiqueta mt-5 text-lavanda-oscura">Con cariño</p>
        <p className="mt-3 font-manuscrita text-[1.8rem] leading-none not-italic [word-spacing:0.12em] text-provenza sm:text-[2rem]">
          Isabel <span className="text-[0.8em]">&amp;</span> Álvaro
        </p>
        <img src={alianzas} alt="Dos alianzas de boda entrelazadas, pintadas en acuarela"
          width={832} height={483} loading="lazy" className="mx-auto mt-6 h-auto w-32 sm:w-36" />
      </div>
      <p className="mx-auto mt-10 max-w-2xl px-5 text-xs leading-relaxed text-lavanda-oscura/75">
        © {new Date().getFullYear()} Oui Amore Studio. Derechos reservados sobre
        el diseño, la selección, la edición y la composición originales, y el
        código propio. Las imágenes generadas con IA se usan conforme a las
        condiciones de cada proveedor; sus resultados pueden no ser exclusivos
        y pueden estar sujetos a derechos de terceros. Esta web se licencia
        para la celebración contratada; no se permite copiar, reutilizar,
        distribuir ni revender la plantilla sin autorización previa por
        escrito.
      </p>
    </footer>
  );
}
