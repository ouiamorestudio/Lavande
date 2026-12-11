CREATE TABLE public.rsvps (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  nombre_completo text NOT NULL CHECK (char_length(btrim(nombre_completo)) BETWEEN 2 AND 150),
  asiste boolean NOT NULL,
  bus_iglesia_recepcion boolean NOT NULL DEFAULT false,
  bus_recepcion_herreruela boolean NOT NULL DEFAULT false,
  alergias text CHECK (alergias IS NULL OR char_length(alergias) <= 1000),
  mensaje text CHECK (mensaje IS NULL OR char_length(mensaje) <= 2000),
  created_at timestamptz NOT NULL DEFAULT now(),
  CHECK (asiste OR (NOT bus_iglesia_recepcion AND NOT bus_recepcion_herreruela))
);
GRANT INSERT ON public.rsvps TO anon, authenticated;
GRANT ALL ON public.rsvps TO service_role;
ALTER TABLE public.rsvps ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Cualquiera puede enviar su confirmación" ON public.rsvps
  FOR INSERT TO anon, authenticated WITH CHECK (true);