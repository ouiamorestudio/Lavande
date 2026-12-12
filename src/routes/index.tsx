import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Navegacion } from "@/components/boda/Navegacion";
import { Portada, Sobre } from "@/components/boda/Portada";
import { CuentaAtras } from "@/components/boda/CuentaAtras";
import { Celebracion, GranDia, InfoUtil, ListaBoda, Preboda, Programa } from "@/components/boda/Eventos";
import { Historia } from "@/components/boda/Historia";
import { Rsvp } from "@/components/boda/Rsvp";
import { Cierre } from "@/components/boda/Cierre";

const titulo = "Isabel & Álvaro · Nos casamos · 26 de junio de 2027";
const desc = "Invitación de boda de Isabel y Álvaro. Sábado, 26 de junio de 2027 en Herreruela de Oropesa, Toledo. Preboda el viernes 25 de junio.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: titulo },
      { name: "description", content: desc },
      { property: "og:title", content: titulo },
      { property: "og:description", content: desc },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  const [abierto, setAbierto] = useState(false);
  return (
    <>
      <Sobre onAbrir={() => setAbierto(true)} />
      <Navegacion />
      <div className="lectura-container">
        <main>
          <Portada abierto={abierto} />
          <CuentaAtras />
          <Historia />
          <Preboda />
          <GranDia />
          <Celebracion />
          <Programa />
          <Rsvp />
          <ListaBoda />
          <InfoUtil />
        </main>
        <Cierre />
      </div>
    </>
  );
}
