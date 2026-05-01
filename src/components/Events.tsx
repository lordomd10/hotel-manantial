"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { createWhatsappUrl } from "@/lib/whatsapp";
import { IMAGES } from "@/assets/images";
import { SECTION_VERTICAL } from "@/lib/sectionSpacing";

export default function Events() {
  return (
    <section id="events" className={`${SECTION_VERTICAL} relative bg-base-white`}>
      <div className="container mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 gap-0 overflow-hidden rounded-sm shadow-2xl lg:grid-cols-2">
          <div className="relative order-2 h-[400px] outline outline-1 outline-offset-[-10px] outline-white/30 lg:order-1 lg:h-auto">
            <Image
              src={IMAGES.salonEventos}
              alt="Salón de eventos en Hotel Manantial"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover transition-transform duration-[2s] hover:scale-105"
            />
          </div>

          <div className="order-1 flex flex-col justify-center bg-gradient-to-br from-brand-blue-800 to-brand-blue-900 p-12 text-white lg:order-2 lg:p-20">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <span className="mb-8 inline-block rounded-full border border-accent-gold/50 px-4 py-1 text-xs uppercase tracking-[0.2em] text-accent-gold">
                Salón de eventos y reuniones
              </span>

              <h2 className="mb-8 font-serif text-4xl leading-tight md:text-5xl">
                Espacios para compartir <br />
                y reunirse con calma
              </h2>

              <p className="mb-8 max-w-md text-lg font-light leading-relaxed text-white/70">
                Hotel Manantial cuenta con salón de eventos y espacios para
                reuniones pequeñas, ideales para encuentros sociales o
                reuniones en un entorno natural.
              </p>

              <div className="mb-10 grid grid-cols-2 gap-6">
                <div>
                  <h4 className="mb-1 font-serif text-xl text-accent-gold">
                    Espacios
                  </h4>
                  <p className="text-sm font-light text-white/60">
                    Salón de eventos
                  </p>
                </div>
                <div>
                  <h4 className="mb-1 font-serif text-xl text-accent-gold">
                    Ideal para
                  </h4>
                  <p className="text-sm font-light text-white/60">
                    Reuniones pequeñas
                  </p>
                </div>
              </div>

              <a
                href={createWhatsappUrl(
                  "Hola, busco información sobre el salón de eventos y reuniones pequeñas."
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-4 bg-white px-8 py-4 text-xs font-semibold uppercase tracking-widest text-primary-900 transition-all duration-300 hover:bg-accent-gold hover:text-white"
              >
                Cotizar Evento
                <span className="h-px w-6 bg-primary-900 transition-colors group-hover:bg-white" />
              </a>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
