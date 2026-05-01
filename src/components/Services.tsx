"use client";

import { motion } from "framer-motion";
import { Waves, Flame, Sun, Wine, MapPin, Building2 } from "lucide-react";
import { createWhatsappUrl } from "@/lib/whatsapp";
import { IMAGES } from "@/assets/images";
import { SECTION_VERTICAL } from "@/lib/sectionSpacing";

const services = [
  {
    icon: <Waves size={32} />,
    title: "Piscina y río",
    desc: "Piscina para adultos por $15.000 y para niños por $10.000, además de acceso al entorno natural del río.",
  },
  {
    icon: <Building2 size={32} />,
    title: "Hospedaje y glamping",
    desc: "Opciones de habitaciones, glamping y apartamento para estadías en pareja, familia o grupo.",
  },
  {
    icon: <Sun size={32} />,
    title: "Campamento y espacios verdes",
    desc: "Zona de campamento y amplias áreas verdes para descansar y disfrutar al aire libre.",
  },
  {
    icon: <Flame size={32} />,
    title: "Barril para carnes y bolirana",
    desc: "Alternativas para compartir con amigos o familia durante la visita.",
  },
  {
    icon: <Wine size={32} />,
    title: "Fonda con bebidas y licores",
    desc: "Espacio con bebidas y licores para complementar la experiencia en el hotel.",
  },
  {
    icon: <MapPin size={32} />,
    title: "Salón de eventos y reuniones",
    desc: "Salón de eventos y espacios para reuniones pequeñas en un entorno natural y acogedor.",
  },
];

export default function Services() {
  return (
    <section
      id="services"
      className={`${SECTION_VERTICAL} relative bg-primary-900 text-white`}
    >
      <div
        className="pointer-events-none absolute right-0 top-0 h-full w-1/2 bg-cover bg-center opacity-5"
        style={{
          backgroundImage: `url(${IMAGES.servicioPiscina})`,
        }}
      />
      <div className="absolute bottom-0 left-0 z-0 h-1/2 w-full bg-gradient-to-t from-primary-900 to-transparent" />

      <div className="container relative z-10 mx-auto px-6 md:px-12">
        <div className="mb-16 flex flex-col justify-between gap-8 border-b border-white/10 pb-12 md:mb-24 md:flex-row md:items-end">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="max-w-2xl"
          >
            <span className="mb-4 block text-sm uppercase tracking-[0.2em] text-accent-gold">
              Experiencia Completa
            </span>
            <h2 className="mb-6 font-serif text-4xl md:text-6xl">
              Instalaciones &<br /> Servicios
            </h2>
            <p className="text-lg font-light text-white/70">
              Servicios reales para disfrutar el hotel con comodidad:
              hospedaje, glamping, piscina, río, campamento, salón de eventos
              y espacios pensados para compartir.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <a
              href={createWhatsappUrl(
                "Hola, deseo recibir información sobre servicios, horarios y disponibilidad en Hotel Manantial."
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="border border-accent-gold px-6 py-3 text-xs font-medium uppercase tracking-widest text-accent-gold transition-all duration-300 hover:bg-accent-gold hover:text-white"
            >
              Consultar Servicios
            </a>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 gap-x-12 gap-y-16 md:grid-cols-2 lg:grid-cols-3">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="group"
            >
              <div className="mb-6 block transform text-accent-gold transition-all duration-500 group-hover:-translate-y-2 group-hover:scale-110">
                {service.icon}
              </div>
              <h3 className="mb-4 font-serif text-2xl text-white transition-colors duration-300 group-hover:text-accent-gold">
                {service.title}
              </h3>
              <p className="font-light leading-relaxed text-white/60">
                {service.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
