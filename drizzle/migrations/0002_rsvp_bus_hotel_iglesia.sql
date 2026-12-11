ALTER TABLE public.rsvps ADD COLUMN bus_hotel_iglesia boolean NOT NULL DEFAULT false;
DROP POLICY "Cualquiera puede enviar una confirmación válida" ON public.rsvps;
CREATE POLICY "Cualquiera puede enviar una confirmación válida" ON public.rsvps FOR INSERT TO anon, authenticated
WITH CHECK (char_length(btrim(nombre_completo)) BETWEEN 2 AND 150
 AND (alergias IS NULL OR char_length(alergias) <= 1000)
 AND (mensaje IS NULL OR char_length(mensaje) <= 2000)
 AND (asiste OR (NOT bus_hotel_iglesia AND NOT bus_iglesia_recepcion AND NOT bus_recepcion_herreruela AND alergias IS NULL))
 AND created_at BETWEEN now() - interval '5 minutes' AND now() + interval '5 minutes');