import { useEffect, useRef, useState, type ReactNode } from "react";
import { MapPin } from "lucide-react";
import { PENDIENTE } from "@/config/boda";
import { cn } from "@/lib/utils";
import guirnalda from "@/assets/guirnalda.png";

export function Revelar({ children, className = "" }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [v, setV] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => e?.isIntersecting && (setV(true), io.disconnect()), { threshold: 0.12 });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return <div ref={ref} data-visible={v} className={`revelar ${className}`}>{children}</div>;
}

export function Ornamento({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 200 24" className={`mx-auto h-6 w-48 text-lavanda ${className}`} aria-hidden="true">
      <path d="M0 12h78M122 12h78" stroke="currentColor" strokeWidth="0.8" />
      <g className="text-salvia" stroke="currentColor" fill="none" strokeWidth="0.9">
        <path d="M100 20c0-6 0-10 0-16" />
        <path d="M100 14c-5-1-8-4-9-7M100 14c5-1 8-4 9-7" />
      </g>
      <g fill="currentColor">
        <ellipse cx="100" cy="4" rx="2" ry="3" />
        <ellipse cx="91" cy="7" rx="1.6" ry="2.4" />
        <ellipse cx="109" cy="7" rx="1.6" ry="2.4" />
      </g>
    </svg>
  );
}

export function TituloSeccion({ etiqueta, titulo, id, cursiva = false }: { etiqueta: string; titulo: string; id?: string; cursiva?: boolean }) {
  return (
    <header className="mb-12 text-center">
      <p className="etiqueta text-lavanda-oscura">{etiqueta}</p>
      {cursiva
        ? <h2 id={id} className="mt-4 font-cursiva whitespace-nowrap py-2 text-[4.4rem] leading-[1.1] text-provenza frame-sm:text-[5.5rem]">{titulo}</h2>
        : <h2 id={id} className="mt-4 text-4xl leading-tight text-provenza frame-sm:text-5xl frame-md:text-6xl">{titulo}</h2>}
      {!cursiva && <img src={guirnalda} alt="" loading="lazy" width={1536} height={512} className="mx-auto mt-4 h-16 w-auto frame-sm:h-20" />}
    </header>
  );
}

export function Dato({ etiqueta, valor }: { etiqueta: string; valor: string | null }) {
  return (
    <div className="border-t border-border/70 py-3">
      <dt className="etiqueta text-muted-foreground">{etiqueta}</dt>
      <dd className={`mt-1 font-serif text-xl ${valor ? "text-provenza" : "italic text-muted-foreground"}`}>
        {valor ?? PENDIENTE}
      </dd>
    </div>
  );
}

export function BotonMapa({ href, className = "" }: { href: string | null; className?: string }) {
  const clase =
    "mt-6 inline-flex items-center gap-2 border px-6 py-3 etiqueta transition-colors";
  if (!href)
    return (
      <span className={cn(`${clase} cursor-not-allowed border-border text-muted-foreground`, className)} aria-disabled="true">
        <MapPin className="h-4 w-4" aria-hidden /> Cómo llegar · próximamente
      </span>
    );
  return (
    <a href={href} target="_blank" rel="noopener noreferrer"
      className={cn(`${clase} border-provenza text-provenza hover:bg-provenza hover:text-primary-foreground`, className)}>
      <MapPin className="h-4 w-4" aria-hidden /> Cómo llegar
    </a>
  );
}

export function Seccion({ id, children, className = "" }: { id: string; children: ReactNode; className?: string }) {
  return (
    <section id={id} aria-labelledby={`${id}-t`} className={`scroll-mt-20 px-5 py-24 frame-sm:py-32 ${className}`}>
      <div className="mx-auto max-w-5xl">{children}</div>
    </section>
  );
}
