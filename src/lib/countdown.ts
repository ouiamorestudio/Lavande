export type Restante = { dias: number; horas: number; minutos: number; segundos: number; terminado: boolean };

export function calcularRestante(objetivoISO: string, ahora: number = Date.now()): Restante {
  const diff = new Date(objetivoISO).getTime() - ahora;
  if (diff <= 0) return { dias: 0, horas: 0, minutos: 0, segundos: 0, terminado: true };
  const s = Math.floor(diff / 1000);
  return {
    dias: Math.floor(s / 86400),
    horas: Math.floor((s % 86400) / 3600),
    minutos: Math.floor((s % 3600) / 60),
    segundos: s % 60,
    terminado: false,
  };
}
