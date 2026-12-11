import { describe, it, expect } from "vitest";
import { aRegistro, rsvpSchema } from "./rsvp";

const base = { nombre: "Ana López", asiste: "si" as const, busHotel: false, busIda: true, busVuelta: false, alergias: "Gluten", mensaje: "" };

describe("RSVP", () => {
  it("guarda los dos trayectos de autobús por separado", () => {
    const r = aRegistro({ ...base, busIda: false, busVuelta: true });
    expect(r.bus_iglesia_recepcion).toBe(false);
    expect(r.bus_recepcion_herreruela).toBe(true);
  });
  it("guarda el trayecto del hotel a la iglesia por separado", () => {
    const r = aRegistro({ ...base, busHotel: true, busIda: false });
    expect(r).toMatchObject({ bus_hotel_iglesia: true, bus_iglesia_recepcion: false, bus_recepcion_herreruela: false });
  });
  it("si no asiste, no guarda autobús ni alergias", () => {
    const r = aRegistro({ ...base, asiste: "no", busHotel: true, busVuelta: true });
    expect(r).toMatchObject({ asiste: false, bus_hotel_iglesia: false, bus_iglesia_recepcion: false, bus_recepcion_herreruela: false, alergias: null });
  });
  it("el nombre es obligatorio", () => {
    expect(rsvpSchema.safeParse({ ...base, nombre: " " }).success).toBe(false);
  });
});
