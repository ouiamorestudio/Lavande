import { describe, expect, it } from "vitest";
import { boda } from "./boda";

describe("programa del día", () => {
  it("incluye los seis momentos solicitados, con la tarta antes de la fiesta", () => {
    expect(boda.programa.map((momento) => momento.titulo)).toEqual([
      "Ceremonia", "Traslado", "Cóctel", "Banquete", "Tarta", "Fiesta",
    ]);
  });
});

describe("mapa de la ceremonia", () => {
  it("abre Google Maps en la parroquia y dirección confirmadas", () => {
    const destino = new URL(boda.ceremonia.mapa);
    expect(destino.origin).toBe("https://www.google.com");
    expect(destino.pathname).toBe("/maps/search/");
    expect(destino.searchParams.get("api")).toBe("1");
    expect(destino.searchParams.get("query")).toBe(
      "Parroquia de San Ildefonso, Calle Iglesia, s/n, 45588 Herreruela de Oropesa, Toledo, España",
    );
  });
});

describe("lista de boda", () => {
  it("muestra el titular y el IBAN facilitados al desvelar los datos", () => {
    expect(boda.listaBoda.titular).toBe("Isabel Amor");
    expect(boda.listaBoda.iban).toBe("ES98 4569 4569 4569 4569");
  });
});

describe("mapa de la celebración", () => {
  it("abre Google Maps en Vincci Valdecañas Golf", () => {
    expect(boda.recepcion.nombre).toBe("Vincci Valdecañas Golf");
    const destino = new URL(boda.recepcion.mapa ?? "");
    expect(destino.origin).toBe("https://www.google.com");
    expect(destino.pathname).toBe("/maps/search/");
    expect(destino.searchParams.get("api")).toBe("1");
    expect(destino.searchParams.get("query")).toBe(
      "Vincci Valdecañas Golf, Ctra. El Gordo-Berrocalejo, km 5, 10392 El Gordo, Cáceres, España",
    );
  });
});