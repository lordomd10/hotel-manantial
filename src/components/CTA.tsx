"use client";

import { motion } from "framer-motion";
import { WHATSAPP_BOOKING_URL } from "@/lib/whatsapp";
import { IMAGES } from "@/assets/images";
import { SECTION_VERTICAL_HERO_CTA } from "@/lib/sectionSpacing";

export default function CTA() {
  return (
    <section
      className={`${SECTION_VERTICAL_HERO_CTA} relative flex items-center justify-center overflow-hidden bg-surface-black`}
    >
      <div
        className="absolute inset-0 z-0 opacity-40 bg-center bg-cover bg-no-repeat"
        style={{ backgroundImage: `url(${IMAGES.hotel3})` }}
      ></div>
      <div className="absolute inset-0 bg-primary-900/80 backdrop-blur-sm z-0"></div>

      <div className="container mx-auto px-6 relative z-10 text-center max-w-4xl">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <span className="text-accent-gold text-sm tracking-[0.3em] uppercase mb-6 block font-medium">
            Planes disponibles
          </span>
          <h2 className="text-5xl md:text-6xl lg:text-7xl font-serif text-white mb-8 drop-shadow-md">
            Reserva tu estadía
          </h2>
          <p className="text-white/80 font-light text-xl mb-12 max-w-2xl mx-auto">
            Alojamiento en pareja desde $170.000 con desayuno incluido o
            glamping por $250.000 con desayuno incluido y botella de vino.
          </p>

          <a
            href={WHATSAPP_BOOKING_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="group relative inline-flex justify-center items-center px-12 py-5 bg-accent-gold text-white rounded-full overflow-hidden transition-all hover:scale-105 shadow-[0_10px_40px_rgba(203,162,88,0.3)] hover:shadow-[0_15px_50px_rgba(203,162,88,0.5)]"
          >
            <div className="absolute inset-0 w-full h-full bg-accent-hover transform translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-out" />
            <span className="relative z-10 text-sm md:text-base tracking-widest uppercase font-semibold flex items-center gap-3">
              <svg
                className="w-6 h-6"
                fill="currentColor"
                viewBox="0 0 24 24"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path d="M17.498 14.382c-.301-.15-1.767-.867-2.04-.966-.273-.101-.473-.15-.673.15-.197.295-.771.966-.944 1.162-.175.195-.349.21-.646.06-.301-.15-1.265-.462-2.406-1.485-.888-.795-1.484-1.77-1.66-2.07-.174-.3-.019-.465.13-.615.136-.135.301-.345.451-.523.146-.181.194-.301.297-.496.098-.21.046-.39-.034-.531-.075-.15-.672-1.62-.922-2.206-.24-.584-.487-.51-.672-.51-.172-.015-.371-.015-.571-.015-.2 0-.523.074-.797.359-.273.3-1.045 1.02-1.045 2.475s1.07 2.865 1.219 3.075c.149.21 2.095 3.2 5.077 4.485.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.348z" />
                <path d="M12.001 2.005a9.97 9.97 0 0 0-8.58 4.908L2.001 22l5.244-1.375a9.965 9.965 0 0 0 4.756 1.205h.004a9.974 9.974 0 0 0 9.992-9.967c0-2.668-1.037-5.176-2.92-7.063A9.925 9.925 0 0 0 12.001 2.005zm0 18.06c-1.547 0-3.057-.417-4.385-1.206l-.314-.187-3.262.856.868-3.18-.205-.327a8.272 8.272 0 0 1-1.267-4.444c0-4.576 3.722-8.3 8.3-8.3 2.217 0 4.298.864 5.86 2.426 1.564 1.562 2.427 3.645 2.427 5.86 0 4.576-3.722 8.3-8.3 8.3z" />
              </svg>
              Reservar por WhatsApp
            </span>
          </a>
        </motion.div>
      </div>
    </section>
  );
}
