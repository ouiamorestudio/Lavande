import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";

const enlaces = [
  ["#historia", "Nuestra historia"], ["#preboda", "Preboda"], ["#gran-dia", "Sí, quiero"], ["#celebracion", "Celebración"], ["#programa", "Programa"],
  ["#rsvp", "Confirmación"], ["#info", "Información"],
] as const;

export function Navegacion() {
  const [abierto, setAbierto] = useState(false);
  const [visible, setVisible] = useState(false);
  // La cabecera solo aparece al bajar; arriba del todo (marco de lavandas) se oculta
  useEffect(() => {
    const alScroll = () => setVisible(window.scrollY > 40);
    alScroll();
    window.addEventListener("scroll", alScroll, { passive: true });
    return () => window.removeEventListener("scroll", alScroll);
  }, []);

  return (
    <nav aria-label="Principal" className={`fixed right-4 top-3 z-40 transition-transform duration-500 ${visible ? "translate-y-0" : "-translate-y-[calc(100%+1rem)]"}`}>
      <div className="flex justify-end">
        <Button variant="ghost" size="icon" className="h-11 w-11 text-provenza [&_svg]:size-6" onClick={() => setAbierto((v) => !v)} aria-expanded={abierto} aria-controls="menu-principal" aria-label={abierto ? "Cerrar menú" : "Abrir menú"}>
          {abierto ? <X /> : <Menu />}
        </Button>
      </div>
      {abierto && (
        <ul id="menu-principal" className="mt-2 max-h-[80svh] w-64 max-w-[calc(100vw-2rem)] overflow-y-auto border border-border/60 bg-background px-5 py-4 shadow-sm">
          {enlaces.map(([h, l]) => (
            <li key={h}><a href={h} onClick={() => setAbierto(false)} className="block py-3 etiqueta text-provenza">{l}</a></li>
          ))}
        </ul>
      )}
    </nav>
  );
}
