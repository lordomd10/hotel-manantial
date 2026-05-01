"use client";

import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { ArrowRight } from "lucide-react";
import { IMAGES } from "@/assets/images";
import { WHATSAPP_BOOKING_URL } from "@/lib/whatsapp";

export default function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);
  const opacity = useTransform(scrollYProgress, [0, 1], [1, 0]);

  return (
    <section
      ref={containerRef}
      style={{ position: "relative" }}
      className="relative flex min-h-[100svh] w-full flex-col overflow-hidden bg-surface-black pb-[clamp(1.5rem,3vh,3rem)] pt-[140px] sm:pt-[clamp(6rem,12vh,9rem)]"
    >
      <motion.div
        className="absolute inset-0 z-0 origin-center"
        style={{ y, opacity }}
        initial={{ scale: 1.05 }}
        animate={{ scale: 1 }}
        transition={{ duration: 1.5, ease: "easeOut" }}
      >
        <div className="absolute inset-0 z-10 bg-gradient-to-b from-surface-black/60 via-transparent to-surface-black/80" />
        <div className="relative h-full w-full">
          <Image
            src={IMAGES.heroHotel}
            alt="Hotel Manantial"
            fill
            priority
            sizes="100vw"
            className="object-cover object-[center_55%] sm:object-[center_60%] md:object-[center_65%] 2xl:object-[center_70%]"
          />
        </div>
      </motion.div>

      <div className="relative z-20 flex h-full w-full flex-1 flex-col items-center justify-center px-4 text-center md:px-8 xl:px-12">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="my-auto flex w-full max-w-[clamp(800px,65vw,1100px)] flex-col items-center"
        >
          <h2 className="mb-[clamp(1rem,2.5vh,2rem)] flex items-center justify-center gap-[clamp(0.75rem,2vw,1.5rem)] text-[clamp(0.65rem,1.2vw,0.85rem)] font-medium uppercase tracking-[0.3em] text-accent-gold drop-shadow-md">
            <span className="h-px w-[clamp(2rem,4vw,3.5rem)] bg-accent-gold" />
            Bienvenido a Hotel Manantial
            <span className="h-px w-[clamp(2rem,4vw,3.5rem)] bg-accent-gold" />
          </h2>

          <h1 className="mb-[clamp(1.5rem,3.5vh,2.5rem)] px-2 text-[clamp(3rem,8vw,7.5rem)] leading-[0.98] text-white drop-shadow-lg">
            Donde el lujo <br className="hidden sm:block" /> Se encuentra con {" "}
            <span className="text-base-light/95">La naturaleza</span>
          </h1>

          <div className="flex w-full flex-col items-center justify-center gap-[clamp(1rem,2.5vw,2.5rem)] sm:w-auto sm:flex-row">
            <a
              href={WHATSAPP_BOOKING_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="group relative flex w-[85%] items-center justify-center gap-2 overflow-hidden rounded-full border border-accent-gold/30 bg-primary-900/40 px-[clamp(1.5rem,3vw,2.5rem)] py-[clamp(0.8rem,1.5vh,1.2rem)] text-white backdrop-blur-md transition-all hover:border-accent-gold/60 hover:bg-primary-800/60 hover:shadow-[0_10px_30px_rgba(49,107,129,0.38)] sm:w-auto"
            >
              <div className="absolute inset-0 h-full w-full translate-x-[-100%] transform bg-primary-800/20 transition-transform duration-500 ease-out group-hover:translate-x-0" />
              <span className="relative z-10 whitespace-nowrap text-[clamp(0.65rem,1vw,0.85rem)] font-medium uppercase tracking-widest">
                Reservar por WhatsApp
              </span>
            </a>

            <a
              href="#accommodations"
              className="group mt-3 flex w-full items-center justify-center gap-[clamp(0.5rem,1vw,0.75rem)] rounded-full border border-white/12 bg-black/18 px-5 py-3 text-white/88 shadow-[0_12px_32px_rgba(0,0,0,0.18)] backdrop-blur-md transition-all duration-300 hover:border-white/25 hover:bg-black/28 hover:text-white sm:mt-0 sm:w-auto"
            >
              <span className="border-b border-transparent pb-1 text-[clamp(0.6rem,1vw,0.75rem)] font-light uppercase tracking-[0.2em] transition-all group-hover:border-accent-gold sm:tracking-[0.25em]">
                Ver Alojamientos
              </span>
              <ArrowRight className="h-[clamp(14px,1.5vw,20px)] w-[clamp(14px,1.5vw,20px)] transform transition-transform group-hover:translate-x-1" />
            </a>
          </div>
        </motion.div>
      </div>

      <motion.div
        className="relative z-20 mt-auto flex flex-col items-center gap-[clamp(0.5rem,1vh,1rem)] pt-[clamp(1rem,2vh,2rem)]"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
      >
        <span className="text-[clamp(0.55rem,0.8vw,0.7rem)] font-light uppercase tracking-[0.35em] text-white/60">
          Descubrir
        </span>
        <motion.div className="relative h-[clamp(2.5rem,5vh,4rem)] w-px overflow-hidden bg-white/20">
          <motion.div
            className="absolute left-0 top-0 h-full w-full bg-accent-gold"
            animate={{ y: ["-100%", "100%"] }}
            transition={{ repeat: Infinity, duration: 1.5, ease: "linear" }}
          />
        </motion.div>
      </motion.div>
    </section>
  );
}
