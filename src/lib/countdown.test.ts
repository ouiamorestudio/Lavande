import { describe, it, expect } from "vitest";
import { calcularRestante } from "./countdown";
import { boda } from "@/config/boda";

describe("cuenta atrás", () => {
  it("apunta a la medianoche del 26/06/2027 en Madrid (22:00 UTC del 25)", () => {
    expect(new Date(boda.cuentaAtrasObjetivo).toISOString()).toBe("2027-06-25T22:00:00.000Z");
  });
  it("calcula días, horas, minutos y segundos", () => {
    const ahora = Date.parse("2027-06-24T20:58:59Z");
    expect(calcularRestante(boda.cuentaAtrasObjetivo, ahora)).toEqual({
      dias: 1, horas: 1, minutos: 1, segundos: 1, terminado: false,
    });
  });
  it("se detiene al llegar la fecha", () => {
    expect(calcularRestante(boda.cuentaAtrasObjetivo, Date.parse("2027-06-26T10:00:00Z")).terminado).toBe(true);
  });
});
