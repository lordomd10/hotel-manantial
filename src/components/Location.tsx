"use client";

import { motion } from "framer-motion";
import {
  Car,
  Leaf,
  MapPin,
  Mountain,
  Navigation,
} from "lucide-react";
import { SECTION_VERTICAL_COMPACT_TOP } from "@/lib/sectionSpacing";

const GOOGLE_MAPS_URL = "https://maps.app.goo.gl/5TaUczQYeHTLjQcRA";
const HOTEL_ADDRESS = "Vía Cachipay Km 6, Peña Negra, Cachipay, Cundinamarca";
const GOOGLE_MAPS_EMBED_KEY = process.env.NEXT_PUBLIC_GOOGLE_MAPS_EMBED_KEY;
const MAPS_PLACE_QUERY =
  "Hotel Manantial, Vía Cachipay Km 6, Peña Negra, Cachipay, Cundinamarca";
const GOOGLE_MAPS_EMBED_URL = GOOGLE_MAPS_EMBED_KEY
  ? `https://www.google.com/maps/embed/v1/place?key=${GOOGLE_MAPS_EMBED_KEY}&q=${encodeURIComponent(
      MAPS_PLACE_QUERY
    )}`
  : `https://www.google.com/maps?q=${encodeURIComponent(
      MAPS_PLACE_QUERY
    )}&output=embed`;

const LOCATION_FEATURES = [
  {
    icon: Car,
    text: "Fácil acceso por carretera",
  },
  {
    icon: Leaf,
    text: "Entorno natural y tranquilo",
  },
  {
    icon: Mountain,
    text: "A 10 min del centro de Cachipay",
  },
];

export default function Location() {
  return (
    <section
      id="location"
      className={`${SECTION_VERTICAL_COMPACT_TOP} bg-base-white`}
    >
      <div className="container mx-auto px-6 md:px-12">
        <div className="mx-auto mb-10 max-w-3xl text-center md:mb-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="mb-4 flex items-center justify-center gap-4 text-accent-gold">
              <span className="h-px w-9 bg-accent-gold/70" />
              <span className="flex flex-col items-center gap-2">
                <MapPin size={18} strokeWidth={1.6} />
                <span className="text-xs font-medium uppercase tracking-[0.3em]">
                  Ubicación
                </span>
              </span>
              <span className="h-px w-9 bg-accent-gold/70" />
            </div>

            <h2 className="mb-4 font-serif text-4xl leading-tight text-primary-900 md:text-5xl">
              Encuéntranos fácilmente en Cachipay
            </h2>
            <p className="mx-auto max-w-2xl text-sm leading-relaxed text-text-muted md:text-base">
              Disfruta de la naturaleza y la tranquilidad a pocos minutos del
              centro de Cachipay.
            </p>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mx-auto max-w-[1220px]"
        >
          <div className="grid overflow-hidden rounded-lg border border-primary-900/10 bg-white shadow-[0_24px_70px_-38px_rgba(17,41,54,0.68)] lg:grid-cols-[1.52fr_1fr]">
            <div className="bg-primary-900 p-4 sm:p-5 lg:p-6">
              <div className="group relative h-[320px] overflow-hidden rounded-sm border border-accent-gold/35 bg-white shadow-[0_22px_48px_rgba(0,0,0,0.34)] transition-all duration-500 hover:border-accent-gold/70 hover:shadow-[0_28px_62px_rgba(0,0,0,0.42)] lg:h-[500px]">
                <iframe
                  title="Mapa de Hotel Manantial en Cachipay"
                  src={GOOGLE_MAPS_EMBED_URL}
                  className="h-full w-full border-0"
                  loading="lazy"
                  allowFullScreen
                  referrerPolicy="no-referrer-when-downgrade"
                />
                <div className="pointer-events-none absolute inset-0 ring-1 ring-inset ring-white/20" />
                <div className="pointer-events-none absolute inset-0 shadow-[inset_0_0_42px_rgba(17,41,54,0.22)]" />
                <div className="pointer-events-none absolute left-0 right-0 top-0 h-16 bg-gradient-to-b from-white/22 to-transparent opacity-70 transition-opacity duration-500 group-hover:opacity-95" />
                <span className="pointer-events-none absolute left-4 top-4 h-10 w-10 border-l border-t border-accent-gold/80" />
                <span className="pointer-events-none absolute right-4 top-4 h-10 w-10 border-r border-t border-accent-gold/80" />
                <span className="pointer-events-none absolute bottom-4 left-4 h-10 w-10 border-b border-l border-accent-gold/80" />
                <span className="pointer-events-none absolute bottom-4 right-4 h-10 w-10 border-b border-r border-accent-gold/80" />
              </div>
            </div>

            <div className="flex bg-primary-900 text-white">
              <motion.div
                initial={{ opacity: 0, x: 24 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7, delay: 0.15 }}
                className="flex w-full flex-col justify-center p-8 sm:p-10 lg:p-12"
              >
                <span className="mb-6 flex h-12 w-12 items-center justify-center rounded-full border border-accent-gold/45 bg-accent-gold/10 text-accent-gold">
                  <MapPin size={23} strokeWidth={1.8} />
                </span>

                <h3 className="mb-5 font-serif text-3xl leading-tight md:text-4xl">
                  Hotel Manantial
                </h3>

                <address className="mb-7 flex max-w-md gap-3 text-sm font-light not-italic leading-relaxed text-white/78 md:text-base">
                  <MapPin
                    size={18}
                    strokeWidth={1.7}
                    className="mt-1 shrink-0 text-accent-gold"
                  />
                  <span>{HOTEL_ADDRESS}</span>
                </address>

                <div className="mb-7 h-px w-full bg-accent-gold/30" />

                <p className="mb-8 max-w-sm text-sm font-light leading-relaxed text-white/76 md:text-base">
                  Estamos ubicados en un entorno natural, ideal para descansar y
                  disfrutar en familia o en pareja.
                </p>

                <a
                  href={GOOGLE_MAPS_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Ver Hotel Manantial en Google Maps"
                  className="group inline-flex w-full items-center justify-center gap-3 bg-accent-gold px-7 py-4 text-center text-xs font-semibold uppercase tracking-widest text-primary-900 transition-all duration-300 hover:bg-white sm:w-max"
                >
                  <Navigation
                    size={18}
                    className="transition-transform duration-300 group-hover:translate-x-1"
                  />
                  Ver en Google Maps
                </a>

                <div className="my-8 h-px w-full bg-accent-gold/30" />

                <div className="grid grid-cols-1 gap-6 sm:grid-cols-3">
                  {LOCATION_FEATURES.map(({ icon: Icon, text }) => (
                    <div key={text} className="text-center sm:text-left">
                      <Icon
                        size={27}
                        strokeWidth={1.5}
                        className="mx-auto mb-3 text-accent-gold sm:mx-0"
                      />
                      <p className="text-xs leading-relaxed text-white/78">
                        {text}
                      </p>
                    </div>
                  ))}
                </div>
              </motion.div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
