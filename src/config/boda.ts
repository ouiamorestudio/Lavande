/**
 * DATOS DE LA BODA — edita aquí todo lo pendiente de confirmar.
 * Deja un campo como `null` mientras no esté confirmado: la web mostrará
 * «Pendiente de confirmar» automáticamente.
 */

export const PENDIENTE = "Pendiente de confirmar";

const mapa = (q: string) =>
  `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(q)}`;

export const boda = {
  novios: { ella: "Isabel", el: "Álvaro" },
  residencia: "Cannes, Francia",
  fechaTexto: "Sábado, 26 de junio de 2027",
  lugarCorto: "Herreruela de Oropesa",

  /**
   * Fecha y hora objetivo de la cuenta atrás (hora peninsular española).
   * En junio España usa horario de verano (UTC+02:00).
   * Cuando se confirme la hora de la ceremonia, cambia "00:00:00" por ella,
   * por ejemplo "2027-06-26T12:30:00+02:00".
   */
  cuentaAtrasObjetivo: "2027-06-26T00:00:00+02:00",

  preboda: {
    fechaTexto: "Viernes, 25 de junio de 2027",
    lugar: "Plaza de Herreruela de Oropesa",
    localidad: "Herreruela de Oropesa, Toledo",
    hora: null as string | null,
    masInformacion: null as string | null,
    mapa: mapa("Plaza, Herreruela de Oropesa, Toledo, España"),
  },

  ceremonia: {
    nombre: "Parroquia de San Ildefonso" as string | null,
    direccion: null as string | null,
    hora: "19:00 horas" as string | null,
    mapa: mapa("Parroquia de San Ildefonso, Calle Iglesia, s/n, 45588 Herreruela de Oropesa, Toledo, España"),
  },

  recepcion: {
    nombre: "Vincci Valdecañas Golf" as string | null,
    direccion: null as string | null,
    hora: null as string | null,
    frase: "Ahora que ya somos marido y mujer, solo nos queda celebrarlo juntos: una buena mesa, una copa en la mano y muchas ganas de bailar contigo hasta que el cuerpo aguante.",
    mapa: mapa("Vincci Valdecañas Golf, Ctra. El Gordo-Berrocalejo, km 5, 10392 El Gordo, Cáceres, España"),
  },

  /** Programa del sábado. Rellena `hora` cuando esté confirmada. */
  programa: [
    { titulo: "Ceremonia" as const, hora: null as string | null },
    { titulo: "Traslado" as const, hora: null as string | null },
    { titulo: "Cóctel" as const, hora: null as string | null },
    { titulo: "Banquete" as const, hora: null as string | null },
    { titulo: "Tarta" as const, hora: null as string | null },
    { titulo: "Fiesta" as const, hora: null as string | null },
  ],

  comoLlegar: {
    iglesia: null as string | null,
    recepcion: null as string | null,
    autobus: null as string | null,
  },

  infoUtil: {
    alojamiento: "Existen varias opciones de alojamiento. En Herreruela de Oropesa está el Hostal La Sierra y, en el lugar de la celebración, el hotel Vincci Valdecañas Golf, donde se puede reservar habitación.",
    transporte: "El día de la boda habrá autobuses del hotel a la iglesia, de la iglesia a la recepción y, una vez acabada la fiesta, de la recepción a Herreruela de Oropesa.",
    contacto: "Podéis contactar directamente con Álvaro o con Isabel, o simplemente escribir vuestra duda en «Mensaje para los novios» al confirmar la asistencia.",
  },

  /** Lista de boda: rellena titular e IBAN para mostrarlos al pulsar «Desvelar datos». */
  listaBoda: {
    titular: "Isabel Amor" as string | null,
    iban: "ES98 4569 4569 4569 4569" as string | null,
  },
};
