import { useRef, useState, type FormEvent } from "react";
import { Check } from "lucide-react";
import papelAcuarela from "@/assets/rsvp-papel.png";
import { rsvpSchema, type RsvpInput } from "@/lib/rsvp";
import papel from "@/assets/papel-relieve.jpg";
import sello from "@/assets/sello-lacre.png";
import { Revelar } from "./comunes";
import { SeparadorLavanda } from "./SeparadorLavanda";

type Estado = "editando" | "enviando" | "volando" | "ok-si" | "ok-no";
const NOMBRE_FORMULARIO = "confirmacion-boda";

/** Duración total del sobre que se cierra y sale volando (ms). */
const VUELO = 3000;

/* Campos finos, solo con línea inferior, como si se escribiera sobre la tarjeta. */
const campo =
  "min-h-9 w-full min-w-0 border-0 border-b border-lavanda/60 bg-transparent px-1 py-0 font-serif text-[clamp(1.0625rem,4.35cqw,1.3125rem)] leading-6 text-provenza placeholder:text-provenza/35 transition-colors focus:border-lavanda-oscura focus:outline-hidden";
const etiqueta =
  "etiqueta block max-w-full text-[clamp(0.76rem,3.5cqw,0.84rem)] leading-relaxed tracking-[0.12em] text-lavanda-oscura";

const trayectos = [
  ["busHotel", "Sí, del hotel a la iglesia"],
  ["busIda", "Sí, de la iglesia a la recepción"],
  ["busVuelta", "Sí, de la recepción a Herreruela"],
] as const;

export function Rsvp() {
  const [estado, setEstado] = useState<Estado>("editando");
  const [asiste, setAsiste] = useState<"si" | "no" | "">("");
  const [errores, setErrores] = useState<
    Partial<Record<"nombre" | "asiste" | "mensaje", string>>
  >({});
  const [errorGeneral, setErrorGeneral] = useState("");
  const bloqueo = useRef(false);

  async function enviar(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (bloqueo.current) return;
    const f = new FormData(e.currentTarget);
    const res = rsvpSchema.safeParse({
      nombre: String(f.get("nombre") ?? ""),
      asiste: asiste || undefined,
      busHotel: f.get("busHotel") === "on",
      busIda: f.get("busIda") === "on",
      busVuelta: f.get("busVuelta") === "on",
      mensaje: String(f.get("mensaje") ?? ""),
    });
    setErrorGeneral("");
    if (!res.success) {
      const errs: Record<string, string> = {};
      for (const i of res.error.issues) errs[String(i.path[0])] ??= i.message;
      setErrores(errs as typeof errores);
      return;
    }
    setErrores({});
    const hostname = window.location.hostname;
    if (
      !import.meta.env.PROD ||
      import.meta.env["VITE_NETLIFY_FORMS_ENABLED"] !== "true" ||
      hostname === "localhost" ||
      hostname === "127.0.0.1"
    ) {
      setErrorGeneral(
        "El formulario estará disponible cuando la invitación esté publicada en Netlify.",
      );
      return;
    }
    bloqueo.current = true;
    setEstado("enviando");
    try {
      await enviarAvisoNetlify(res.data);
    } catch (error) {
      console.error(
        "[Netlify Forms] No se pudo enviar la confirmación.",
        error,
      );
      bloqueo.current = false;
      setEstado("editando");
      setErrorGeneral(
        "No hemos podido enviar tu confirmación. Por favor, inténtalo de nuevo más tarde.",
      );
      return;
    }
    const final = res.data.asiste === "si" ? "ok-si" : "ok-no";
    const reducir =
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
      document.documentElement.classList.contains("sin-animaciones");
    if (reducir) {
      setEstado(final);
      return;
    }
    setEstado("volando");
    // El formulario se encoge al convertirse en sobre: centramos la tarjeta para ver el vuelo.
    requestAnimationFrame(() =>
      document
        .getElementById("rsvp-tarjeta")
        ?.scrollIntoView({ block: "center" }),
    );
    setTimeout(() => setEstado(final), VUELO);
  }

  return (
    <>
      <div className="bg-fondo-marco pt-6">
        <SeparadorLavanda className="mt-0" />
      </div>
      <section
        id="rsvp"
        aria-labelledby="rsvp-t"
        className="relative scroll-mt-16 bg-fondo-marco px-[clamp(0.75rem,4cqw,1.5rem)] pb-[clamp(0.5rem,2cqw,1rem)] pt-[clamp(0.75rem,4cqw,2rem)]"
      >
        <Revelar className="mx-auto w-full max-w-xl">
          <div
            id="rsvp-tarjeta"
            className="rsvp-tarjeta relative mx-auto flex min-w-0 flex-col px-[clamp(1rem,8cqw,3.5rem)] pb-7 pt-[clamp(1.75rem,5cqw,2.25rem)]"
            style={{
              borderImage: `url(${papelAcuarela}) 40% 44% fill / 6.5rem / 0 round`,
            }}
          >
            <h2
              id="rsvp-t"
              className={`${estado === "editando" || estado === "enviando" ? "" : "sr-only"} mx-auto mt-2 w-full max-w-full text-center font-cursiva text-[clamp(2.125rem,9.3cqw,4.2rem)] leading-[1.05] text-provenza`}
            >
              ¿Nos acompañas?
            </h2>
            {estado === "volando" ? (
              <SobreVolando />
            ) : estado === "ok-si" || estado === "ok-no" ? (
              <div
                role="status"
                className="aparecer flex flex-1 flex-col justify-center py-6 text-center"
              >
                <p className="font-cursiva text-[2.6rem] leading-tight text-provenza">
                  ¡Gracias!
                </p>
                <p className="mx-auto mt-4 max-w-sm font-serif text-xl leading-snug text-provenza">
                  {estado === "ok-si"
                    ? "Hemos recibido tu confirmación. Nos hace mucha ilusión compartir este día contigo."
                    : "Sentiremos mucho que no puedas acompañarnos, pero agradecemos que nos lo hayas confirmado."}
                </p>
              </div>
            ) : (
              <>
                <p className="mx-auto mt-2 max-w-sm text-center font-serif text-[clamp(1rem,4.2cqw,1.125rem)] leading-snug text-provenza/85">
                  Nos hace mucha ilusión compartir este día contigo.
                </p>
                <p className="mx-auto mt-1 max-w-sm text-center font-serif text-[clamp(0.8rem,3.6cqw,0.9rem)] italic leading-snug text-verde-hoja">
                  Cada invitado debe confirmar su asistencia de manera
                  individual. Si asistís en pareja, cada persona deberá rellenar
                  y enviar su propia confirmación.
                </p>

                <form
                  name={NOMBRE_FORMULARIO}
                  data-netlify="true"
                  onSubmit={enviar}
                  noValidate
                  className="mt-[clamp(0.5rem,2.5cqw,1rem)] min-w-0 space-y-[clamp(0.375rem,1.6cqw,0.75rem)]"
                >
                  <input
                    type="hidden"
                    name="form-name"
                    value={NOMBRE_FORMULARIO}
                  />
                  <input
                    type="hidden"
                    name="subject"
                    value="Nueva confirmación de boda"
                  />
                  <div>
                    <label htmlFor="nombre" className={etiqueta}>
                      Nombre y apellidos
                    </label>
                    <input
                      id="nombre"
                      name="nombre"
                      autoComplete="name"
                      maxLength={150}
                      className={`${campo} mt-0`}
                      aria-required="true"
                      aria-invalid={!!errores.nombre}
                      aria-describedby={errores.nombre ? "e-nombre" : undefined}
                    />
                    {errores.nombre && (
                      <p
                        id="e-nombre"
                        className="mt-2 text-sm text-destructive"
                      >
                        {errores.nombre}
                      </p>
                    )}
                  </div>

                  <fieldset
                    className="min-w-0"
                    aria-describedby={errores.asiste ? "e-asiste" : undefined}
                    aria-required="true"
                  >
                    <legend className={etiqueta}>
                      ¿Nos acompañarás el día de la boda?
                    </legend>
                    <div className="mt-2 grid grid-cols-1 gap-2 frame-360:grid-cols-2">
                      {(
                        [
                          ["si", "Sí, allí estaré"],
                          ["no", "No podré asistir"],
                        ] as const
                      ).map(([v, l]) => (
                        <label
                          key={v}
                          className={`flex min-h-11 min-w-0 cursor-pointer items-center justify-center rounded-full border px-3 py-2 text-center font-serif text-[clamp(0.875rem,3.8cqw,1rem)] leading-tight transition-all duration-300 has-focus-visible:ring-2 has-focus-visible:ring-lavanda ${asiste === v ? "border-salvia-oscura bg-salvia-oscura text-crema shadow-[0_8px_20px_-12px_var(--salvia-oscura)]" : "border-lavanda/60 text-provenza hover:border-lavanda-oscura"}`}
                        >
                          <input
                            type="radio"
                            name="asiste"
                            value={v}
                            checked={asiste === v}
                            onChange={() => setAsiste(v)}
                            className="sr-only"
                          />
                          <span>{l}</span>
                        </label>
                      ))}
                    </div>
                    {errores.asiste && (
                      <p
                        id="e-asiste"
                        className="mt-2 text-sm text-destructive"
                      >
                        {errores.asiste}
                      </p>
                    )}
                  </fieldset>

                  {asiste === "si" && (
                    <div className="aparecer space-y-[clamp(0.5rem,2cqw,0.875rem)] pt-3">
                      <fieldset className="min-w-0">
                        <legend className={etiqueta}>
                          ¿Necesitarás transporte?
                        </legend>
                        <div className="mt-0 space-y-0">
                          {trayectos.map(([n, l]) => (
                            <label
                              key={n}
                              className="group flex min-h-10 min-w-0 cursor-pointer items-center gap-3 py-0 font-serif text-[clamp(0.9625rem,4.15cqw,1.0625rem)] leading-snug text-provenza"
                            >
                              <input
                                type="checkbox"
                                name={n}
                                className="peer sr-only"
                              />
                              <span
                                aria-hidden
                                className="grid h-6 w-6 shrink-0 place-items-center rounded-full border border-lavanda-oscura/70 text-crema transition-colors peer-checked:border-verde-hoja peer-checked:bg-verde-hoja peer-focus-visible:ring-2 peer-focus-visible:ring-lavanda [&>svg]:opacity-0 peer-checked:[&>svg]:opacity-100"
                              >
                                <Check className="h-3 w-3" strokeWidth={3} />
                              </span>
                              <span>{l}</span>
                            </label>
                          ))}
                        </div>
                      </fieldset>
                    </div>
                  )}

                  <div>
                    <label htmlFor="mensaje" className={etiqueta}>
                      Mensaje para los novios
                    </label>
                    <textarea
                      id="mensaje"
                      name="mensaje"
                      rows={1}
                      maxLength={2000}
                      className={`${campo} mt-0 min-h-9 resize-y`}
                    />
                    {errores.mensaje && (
                      <p className="mt-2 text-sm text-destructive">
                        {errores.mensaje}
                      </p>
                    )}
                  </div>

                  {errorGeneral && (
                    <p
                      role="alert"
                      className="border border-destructive/40 px-4 py-3 text-sm text-destructive"
                    >
                      {errorGeneral}
                    </p>
                  )}

                  <div className="text-center">
                    <button
                      type="submit"
                      disabled={estado === "enviando"}
                      className="etiqueta inline-flex min-h-11 max-w-full items-center justify-center rounded-full border border-salvia-oscura bg-salvia-oscura px-[clamp(1.25rem,6cqw,1.75rem)] py-2 text-[clamp(0.8125rem,3.85cqw,0.9375rem)] leading-snug tracking-[0.12em] text-crema transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_12px_24px_-14px_var(--salvia-oscura)] disabled:opacity-60"
                    >
                      {estado === "enviando"
                        ? "Enviando…"
                        : "Enviar"}
                    </button>
                  </div>
                </form>
              </>
            )}
          </div>
        </Revelar>
        <SeparadorLavanda />
      </section>
    </>
  );
}

async function enviarAvisoNetlify(datos: RsvpInput) {
  const valores = new URLSearchParams({
    "form-name": NOMBRE_FORMULARIO,
    subject: "Nueva confirmación de boda",
    nombre: datos.nombre,
    asiste: datos.asiste === "si" ? "Sí" : "No",
    busHotel: datos.asiste === "si" && datos.busHotel ? "Sí" : "No",
    busIda: datos.asiste === "si" && datos.busIda ? "Sí" : "No",
    busVuelta: datos.asiste === "si" && datos.busVuelta ? "Sí" : "No",
    mensaje: datos.mensaje || "",
  });
  // La app se renderiza en servidor: un POST a "/" lo responde el SSR con un 200
  // y nunca llega a Netlify Forms. Hay que enviarlo al formulario estático.
  const response = await fetch("/netlify-forms.html", {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: valores.toString(),
  });
  if (!response.ok) {
    throw new Error(
      `El servicio de formularios respondió con HTTP ${response.status}.`,
    );
  }
}

/** La confirmación se dobla en un sobre de papel gofrado, se cierra con el lacre y sale volando. */
function SobreVolando() {
  const cara = {
    backgroundImage: `url(${papel})`,
    backgroundSize: "140% auto",
  };
  return (
    <div
      role="status"
      aria-label="Enviando tu confirmación"
      className="grid min-h-[26rem] place-items-center overflow-visible"
    >
      <div className="sobre-vuelo relative aspect-[7/5] w-[min(78cqw,340px)] [perspective:900px]">
        <div
          className="absolute inset-0 bg-crema-oscura shadow-[0_18px_30px_-18px_oklch(0.3_0.03_80/0.6)]"
          style={cara}
        />
        <div className="sobre-carta absolute inset-x-[6%] top-[4%] z-[3] h-[80%] rounded-[2px] bg-crema shadow-sm" />
        <div
          className="absolute inset-0 z-[4]"
          style={{
            ...cara,
            clipPath: "polygon(0 0, 50% 50%, 0 100%)",
            filter: "brightness(1.03)",
          }}
        />
        <div
          className="absolute inset-0 z-[4]"
          style={{
            ...cara,
            clipPath: "polygon(100% 0, 50% 50%, 100% 100%)",
            filter: "brightness(0.98)",
          }}
        />
        <div
          className="absolute inset-0 z-[4]"
          style={{
            ...cara,
            clipPath: "polygon(0 100%, 50% 50%, 100% 100%)",
            filter:
              "brightness(1.01) drop-shadow(0 -1px 1px oklch(0.4 0.03 75/0.3))",
          }}
        />
        <div className="sobre-solapa absolute inset-x-0 top-0 z-[2] h-1/2 origin-top [transform-style:preserve-3d]">
          <div
            className="absolute inset-0"
            style={{
              ...cara,
              clipPath: "polygon(0 0, 100% 0, 50% 100%)",
              filter: "drop-shadow(0 2px 2px oklch(0.4 0.03 75/0.35))",
            }}
          />
        </div>
        <img
          src={sello}
          alt=""
          aria-hidden
          width={1024}
          height={1024}
          className="sobre-sello absolute left-1/2 top-1/2 z-[6] h-[26%] w-auto -translate-x-1/2 -translate-y-1/2 drop-shadow-[0_3px_4px_oklch(0.25_0.03_118/0.5)]"
        />
      </div>
    </div>
  );
}
