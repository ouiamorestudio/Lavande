import { z } from "zod";

export const rsvpSchema = z
  .object({
    nombre: z.string().trim().min(2, "Escribe tu nombre y apellidos.").max(150, "El nombre es demasiado largo."),
    asiste: z.enum(["si", "no"], { message: "Indica si nos acompañarás." }),
    busHotel: z.boolean(),
    busIda: z.boolean(),
    busVuelta: z.boolean(),
    alergias: z.string().trim().max(1000, "Máximo 1000 caracteres."),
    mensaje: z.string().trim().max(2000, "Máximo 2000 caracteres."),
  });

export type RsvpInput = z.infer<typeof rsvpSchema>;

/** Convierte el formulario en el registro que se guarda. Si no asiste, no guarda ningún trayecto de autobús ni alergias. */
export function aRegistro(d: RsvpInput) {
  const si = d.asiste === "si";
  return {
    nombre_completo: d.nombre,
    asiste: si,
    bus_hotel_iglesia: si && d.busHotel,
    bus_iglesia_recepcion: si && d.busIda,
    bus_recepcion_herreruela: si && d.busVuelta,
    alergias: si && d.alergias ? d.alergias : null,
    mensaje: d.mensaje || null,
  };
}
