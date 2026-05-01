"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { IMAGES } from "@/assets/images";
import { SECTION_VERTICAL } from "@/lib/sectionSpacing";

export default function About() {
  return (
    <section
      id="about"
      className={`${SECTION_VERTICAL} bg-base-light relative overflow-hidden`}
    >
      <div className="container mx-auto px-6 md:px-12 relative z-10 w-full max-w-7xl">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          <div className="relative mx-auto w-full max-w-md pb-8 lg:max-w-none lg:pb-0">
            {/* Imagen Principal con Marco */}
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8 }}
              className="relative ml-auto aspect-[4/5] w-[90%] rounded-sm border border-primary-900/10 bg-white p-2 shadow-sm md:p-3 lg:w-4/5"
            >
              <div className="relative h-full w-full overflow-hidden rounded-sm bg-black/5">
                <Image
                  src={IMAGES.hotel2}
                  alt="Instalaciones Hotel Manantial"
                  fill
                  sizes="(max-width: 1024px) 80vw, 40vw"
                  className="object-cover object-center transition-transform duration-1000 hover:scale-105"
                />
              </div>
            </motion.div>

            {/* Imagen Frontal Superpuesta */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="absolute -bottom-4 left-0 z-20 aspect-square w-[65%] overflow-hidden rounded-sm border-4 border-white bg-white shadow-2xl lg:-left-4 lg:bottom-10 lg:w-3/5 lg:border-8"
            >
              <div className="relative h-full w-full overflow-hidden rounded-sm bg-black/5">
                <Image
                  src={IMAGES.hotel1}
                  alt="Detalle natural del hotel"
                  fill
                  sizes="(max-width: 1024px) 60vw, 24vw"
                  className="object-cover transition-transform duration-1000 hover:scale-105"
                />
              </div>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <div className="flex items-center gap-4 mb-6">
              <span className="w-12 h-[1px] bg-accent-gold"></span>
              <span className="text-accent-gold tracking-[0.2em] text-sm uppercase">
                Nuestra Esencia
              </span>
            </div>

            <h2 className="text-4xl md:text-5xl font-serif text-primary-900 mb-8 leading-[1.1]">
              Naturaleza, descanso <br /> y encuentros
            </h2>

            <div className="space-y-6 text-text-muted font-light leading-relaxed">
              <p className="text-lg">
                Hotel Manantial está ubicado en Vía Cachipay Km 6, Peña Negra,
                en Cachipay, Cundinamarca, y ofrece un entorno natural ideal
                para descansar con calma.
              </p>
              <p>
                Aquí encuentras habitaciones, glamping, apartamento, piscina,
                río, zona de campamento, salón de eventos y espacios para
                reuniones pequeñas, siempre en un ambiente acogedor y natural.
              </p>
            </div>

            <div className="mt-12 grid grid-cols-2 gap-8">
              <div>
                <span className="block text-4xl font-serif text-primary-900 mb-1">
                  3
                </span>
                <span className="text-sm uppercase tracking-wider text-text-muted">
                  Opciones de hospedaje
                </span>
              </div>
              <div>
                <span className="block text-4xl font-serif text-primary-900 mb-1">
                  12
                </span>
                <span className="text-sm uppercase tracking-wider text-text-muted">
                  Habitaciones disponibles
                </span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      <div className="absolute top-1/2 right-0 w-[800px] h-[800px] bg-primary-900/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/3 z-0 pointer-events-none"></div>
    </section>
  );
}
