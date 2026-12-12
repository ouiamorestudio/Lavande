import { GuirnaldaCruce } from "./GuirnaldaCruce";
import { Revelar } from "./comunes";

const parrafos = [
  "Algunas de las mejores historias de amor empiezan de forma inesperada, y la nuestra no fue diferente.",
  "En algún momento del camino encontramos nuestro lugar favorito: el uno al lado del otro.",
  "Y ahora estamos listos para nuestra mayor aventura: toda una vida juntos.",
];

/** Deja aire para ver ambos cruces en la misma pantalla; las guirnaldas se unen a su mitad. */
export function Historia() {
  return (
    <section id="historia" aria-labelledby="historia-t"
      className="relative flex min-h-(--historia-alto) scroll-mt-16 flex-col justify-center bg-fondo-marco px-12 py-8 frame-sm:px-10">
      <Revelar className="relative z-20 mx-auto flex max-w-md flex-col items-center gap-5 text-center font-historia text-oliva-oscura frame-sm:gap-6">
        <h2 id="historia-t" className="font-cursiva whitespace-nowrap text-[4rem] leading-none frame-sm:text-[5rem]">Nuestra historia</h2>
        <div className="mx-auto max-w-[16.5rem] space-y-3 font-serif text-[0.94rem] font-medium leading-[1.55] text-oliva-oscura frame-sm:max-w-sm frame-sm:text-base">
          {parrafos.map((p) => <p key={p}>{p}</p>)}
        </div>
        <p className="font-manuscrita text-[1.6rem] leading-none not-italic [word-spacing:0.12em] frame-sm:text-[1.8rem]">Isabel <span className="text-[0.8em]">&amp;</span> Álvaro</p>
      </Revelar>
      <GuirnaldaCruce desde="" sentido="sube" />
    </section>
  );
}
