"use client";

import { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight, Bath, BedDouble, Coffee, Users, Wine } from "lucide-react";
import { createWhatsappUrl } from "@/lib/whatsapp";
import { IMAGES } from "@/assets/images";
import { SECTION_VERTICAL } from "@/lib/sectionSpacing";

const features = {
  room: [
    {
      icon: <Users size={18} />,
      text: "Desde $90.000 por persona",
    },
    {
      icon: <BedDouble size={18} />,
      text: "Habitaciones sencillas, dobles y triples",
    },
    {
      icon: <Bath size={18} />,
      text: "Baño privado",
    },
    {
      icon: <Coffee size={18} />,
      text: "Desayuno incluido",
    },
  ],
  glamping: [
    { icon: <Users size={18} />, text: "$250.000 por noche" },
    { icon: <Bath size={18} />, text: "Baño privado y cama Queen" },
    { icon: <Coffee size={18} />, text: "Desayuno americano incluido" },
    {
      icon: <BedDouble size={18} />,
      text: "Malla suspensoria con silla giratoria",
    },
    { icon: <Wine size={18} />, text: "Botella de vino incluida" },
  ],
  apartment: [
    { icon: <Users size={18} />, text: "$90.000 por persona | hasta 8 personas" },
    { icon: <BedDouble size={18} />, text: "2 habitaciones" },
    { icon: <Coffee size={18} />, text: "Desayuno incluido" },
    { icon: <Bath size={18} />, text: "1 baño privado, sala y comedor" },
    { icon: <BedDouble size={18} />, text: "Cocina privada" },
  ],
};

const accommodations = [
  {
    id: "habitaciones",
    title: "Habitaciones",
    desc: "Habitaciones sencillas, dobles y triples para una estancia cómoda, con tarifas por persona y baño privado en cada opción.",
    image: IMAGES.habitacionHero,
    imagePosition: "center",
    features: features.room,
  },
  {
    id: "glamping",
    title: "Glamping",
    desc: "Una experiencia natural y acogedora con desayuno estilo americano incluido y botella de vino.",
    image: IMAGES.glamping,
    imagePosition: "72% center",
    features: features.glamping,
  },
  {
    id: "apartamento",
    title: "Apartamento",
    desc: "Ideal para grupos y familias que buscan comodidad, desayuno incluido y espacios privados para compartir.",
    image: IMAGES.apto1,
    imagePosition: "center",
    features: features.apartment,
  },
];

export default function Accommodations() {
  const [activeCard, setActiveCard] = useState<string | null>(null);

  const handleKeyDown = (e: React.KeyboardEvent, id: string) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      setActiveCard((prev) => (prev === id ? null : id));
    }
  };

  return (
    <section
      id="accommodations"
      className={`${SECTION_VERTICAL} bg-base-white text-text-dark`}
    >
      <div className="container mx-auto px-6 md:px-12">
        <div className="mx-auto mb-20 max-w-3xl text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span className="mb-4 block text-sm uppercase tracking-[0.2em] text-accent-gold">
              Descanso Absoluto
            </span>
            <h2 className="mb-6 font-serif text-4xl text-primary-900 md:text-5xl">
              Nuestros Alojamientos
            </h2>
            <p className="text-lg font-light text-text-muted">
              Glamping, habitaciones y apartamento con información clara de
              precios y espacios pensados para descansar en Cachipay.
            </p>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
          {accommodations.map((accommodation, index) => (
            <motion.div
              key={accommodation.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              onClick={() => setActiveCard(activeCard === accommodation.id ? null : accommodation.id)}
              onKeyDown={(e) => handleKeyDown(e, accommodation.id)}
              aria-expanded={activeCard === accommodation.id}
              role="button"
              tabIndex={0}
              className="group relative h-[600px] cursor-pointer overflow-hidden rounded-sm bg-surface-dark focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-gold"
            >
              <div className="absolute inset-0 z-0">
                <Image
                  src={accommodation.image}
                  alt={accommodation.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover transition-transform duration-1000 group-hover:scale-110"
                  style={{ objectPosition: accommodation.imagePosition }}
                />
                <div 
                  className={`absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent transition-opacity duration-500 md:opacity-80 md:group-hover:opacity-90 ${
                    activeCard === accommodation.id ? "opacity-90" : "opacity-80"
                  }`} 
                />
              </div>

              <div className="absolute bottom-0 z-10 flex h-full w-full flex-col justify-end p-8">
                <h3 className="mb-3 font-serif text-3xl tracking-wide text-white">
                  {accommodation.title}
                </h3>

                <div className="overflow-hidden">
                  <div 
                    className={`transform transition-all duration-500 ease-out md:translate-y-8 md:opacity-0 md:group-hover:translate-y-0 md:group-hover:opacity-100 ${
                      activeCard === accommodation.id ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
                    }`}
                  >
                    <p className="mb-6 text-sm font-light text-white/80 md:text-base">
                      {accommodation.desc}
                    </p>

                    <ul className="mb-8 space-y-2">
                      {accommodation.features.map((feature) => (
                        <li
                          key={feature.text}
                          className="flex items-center gap-3 text-sm text-white/90"
                        >
                          <span className="text-accent-gold">{feature.icon}</span>
                          {feature.text}
                        </li>
                      ))}
                    </ul>

                    <a
                      href={createWhatsappUrl(
                        `Hola, quisiera cotizar estancia en el alojamiento: ${accommodation.title}.`
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      className="inline-flex items-center gap-2 text-xs font-medium uppercase tracking-widest text-white transition-colors hover:text-accent-gold focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-accent-gold"
                    >
                      Reservar Este Espacio
                      <ArrowRight size={16} />
                    </a>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
