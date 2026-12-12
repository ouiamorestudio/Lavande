import guirnalda from "@/assets/guirnalda-viento.png";

/**
 * Guirnalda de lado a lado pintada en el estilo del marco de la portada.
 * Dos capas recortadas (mitad de arriba y de abajo) se mecen con ritmos distintos, como con brisa.
 */
export function SeparadorLavanda({ className = "mt-10" }: { className?: string }) {
  const capa = "absolute inset-0 h-full w-full object-fill";
  return (
    <div aria-hidden className={`pointer-events-none relative left-1/2 ${className} aspect-[1904/273] w-[100cqw] -translate-x-1/2 frame-sm:w-[1300px] frame-sm:max-w-[100cqw]`}>
      <img src={guirnalda} alt="" width={1904} height={273} loading="lazy"
        className={`${capa} guirnalda-brisa [clip-path:inset(0_0_48%_0)]`} />
      <img src={guirnalda} alt="" width={1904} height={273} loading="lazy"
        className={`${capa} guirnalda-brisa-2 [clip-path:inset(50%_0_0_0)]`} />
    </div>
  );
}
