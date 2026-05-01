"use client";

import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { useState, useCallback, useEffect, useRef } from "react";
import { X, ChevronLeft, ChevronRight, ZoomIn } from "lucide-react";
import { IMAGES } from "@/assets/images";
import { SECTION_VERTICAL } from "@/lib/sectionSpacing";

// ─── Catálogo de imágenes ─────────────────────────────────────────────────────
type ImgType = "wide" | "landscape" | "portrait" | "square";

const DIMENSIONS: Record<ImgType, { width: number; height: number }> = {
  wide:      { width: 1600, height: 900 },
  landscape: { width: 1200, height: 900 },
  portrait:  { width: 900,  height: 1200 },
  square:    { width: 1000, height: 1000 },
};

const items: { src: string; alt: string; type: ImgType }[] = [
  { src: IMAGES.heroHotel,          alt: "Hotel Manantial – vista principal",  type: "wide" },
  { src: IMAGES.hotel2,             alt: "Hotel Manantial",                    type: "wide" },
  { src: IMAGES.hotel1,             alt: "Exteriores del hotel",               type: "landscape" },
  { src: IMAGES.hotel3,             alt: "Hotel Manantial",                    type: "wide" },
  { src: IMAGES.hotel4,             alt: "Instalaciones",                      type: "landscape" },
  { src: IMAGES.mayaGlamping,       alt: "Cabaña glamping maya",               type: "portrait" },
  { src: IMAGES.glamping,           alt: "Glamping exterior",                  type: "landscape" },
  { src: IMAGES.glamping1,          alt: "Zona Glamping",                      type: "landscape" },
  { src: IMAGES.glamping2,          alt: "Experiencia Glamping",               type: "landscape" },
  { src: IMAGES.glamping3,          alt: "Detalle Glamping",                   type: "landscape" },
  { src: IMAGES.habitacionGlamping, alt: "Interior glamping",                  type: "landscape" },
  { src: IMAGES.habitacionHero,     alt: "Habitaciones",                       type: "landscape" },
  { src: IMAGES.habitacion1,        alt: "Habitación individual",              type: "landscape" },
  { src: IMAGES.habitacionDoble,    alt: "Habitación doble",                   type: "landscape" },
  { src: IMAGES.apto1,              alt: "Apartamento familiar",               type: "landscape" },
  { src: IMAGES.apartamento,        alt: "Apartamento",                        type: "landscape" },
  { src: IMAGES.rio,                alt: "Río natural",                        type: "wide" },
  { src: IMAGES.servicioPiscina,    alt: "Recepción",                          type: "landscape" },
  { src: IMAGES.zonaDescanso,       alt: "Zona de descanso",                   type: "landscape" },
  { src: IMAGES.detalleInterior,    alt: "Detalle interior",                   type: "square" },
  { src: IMAGES.salonEventos,       alt: "Salón de eventos",                   type: "landscape" },
];

// ─── Lightbox ─────────────────────────────────────────────────────────────────
function Lightbox({
  index,
  onClose,
  onPrev,
  onNext,
}: {
  index: number;
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
}) {
  const item = items[index];
  const touchStartX = useRef<number | null>(null);

  // Teclado: ESC cierra, ← → navegan
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowLeft")  onPrev();
      if (e.key === "ArrowRight") onNext();
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [onClose, onPrev, onNext]);

  // Bloquea scroll del body mientras el lightbox está abierto
  useEffect(() => {
    document.body.style.overflow = "hidden";
    return () => { document.body.style.overflow = ""; };
  }, []);

  // Swipe en mobile
  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
  };
  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null) return;
    const delta = e.changedTouches[0].clientX - touchStartX.current;
    if (delta > 50)  onPrev();
    if (delta < -50) onNext();
    touchStartX.current = null;
  };

  return (
    <motion.div
      className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/92 backdrop-blur-sm"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.25 }}
      onClick={onClose}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      role="dialog"
      aria-modal="true"
      aria-label="Visor de imágenes"
    >
        {/* Botón cerrar */}
        <button
          aria-label="Cerrar"
          onClick={onClose}
          className="absolute right-4 top-4 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-white backdrop-blur-sm transition hover:bg-white/25 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
        >
          <X size={20} />
        </button>

        {/* Flecha izquierda */}
        <button
          aria-label="Imagen anterior"
          onClick={(e) => { e.stopPropagation(); onPrev(); }}
          className="absolute left-3 z-10 flex h-12 w-12 items-center justify-center rounded-full bg-white/10 text-white backdrop-blur-sm transition hover:bg-white/25 md:left-6 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
        >
          <ChevronLeft size={28} />
        </button>

        {/* Imagen con animación */}
        <motion.div
          key={index}
          className="relative flex max-h-[88vh] max-w-[90vw] items-center justify-center"
          initial={{ opacity: 0, scale: 0.93 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.93 }}
          transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
          onClick={(e) => e.stopPropagation()}
        >
          <Image
            src={item.src}
            alt={item.alt}
            width={DIMENSIONS[item.type].width}
            height={DIMENSIONS[item.type].height}
            sizes="90vw"
            className="block h-auto w-auto max-h-[88vh] max-w-[90vw] rounded-sm object-contain"
          />
        </motion.div>

        {/* Flecha derecha */}
        <button
          aria-label="Imagen siguiente"
          onClick={(e) => { e.stopPropagation(); onNext(); }}
          className="absolute right-3 z-10 flex h-12 w-12 items-center justify-center rounded-full bg-white/10 text-white backdrop-blur-sm transition hover:bg-white/25 md:right-6 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
        >
          <ChevronRight size={28} />
        </button>

        {/* Contador y título */}
        <div className="absolute bottom-5 left-1/2 -translate-x-1/2 text-center">
          <p className="text-xs font-light uppercase tracking-widest text-white/70">
            {item.alt}
          </p>
          <p className="mt-1 text-xs text-white/40">
            {index + 1} / {items.length}
          </p>
        </div>
    </motion.div>
  );
}

// ─── Galería principal ────────────────────────────────────────────────────────
export default function Gallery() {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const lastFocusedElement = useRef<HTMLElement | null>(null);

  const open  = useCallback((i: number) => {
    lastFocusedElement.current = document.activeElement as HTMLElement;
    setLightboxIndex(i);
  }, []);

  const close = useCallback(() => {
    setLightboxIndex(null);
    if (lastFocusedElement.current) {
      setTimeout(() => lastFocusedElement.current?.focus(), 10);
    }
  }, []);

  const prev = useCallback(() =>
    setLightboxIndex((i) => (i === null ? null : (i - 1 + items.length) % items.length)),
  []);

  const next = useCallback(() =>
    setLightboxIndex((i) => (i === null ? null : (i + 1) % items.length)),
  []);

  return (
    <section
      id="gallery"
      className={`${SECTION_VERTICAL} overflow-hidden bg-base-light`}
    >
      {/* Encabezado */}
      <div className="container mx-auto mb-16 px-6 text-center md:px-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="mb-3 block text-sm uppercase tracking-[0.2em] text-accent-gold">
            Galería del Hotel
          </span>
          <h2 className="font-serif text-4xl text-primary-900 md:text-5xl">
            Nuestros Espacios
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-base font-light text-text-muted">
            Habitaciones, glamping, río, apartamento y salón de eventos — todo
            en un mismo entorno natural.
          </p>
        </motion.div>
      </div>

      {/* Grid adaptativo (Masonry) */}
      <div className="container mx-auto px-4 md:px-12">
        <div className="columns-1 gap-4 sm:columns-2 md:columns-3 lg:columns-4">
          {items.map((item, i) => (
            <motion.button
              key={item.alt + i}
              type="button"
              aria-label={`Ver imagen: ${item.alt}`}
              onClick={() => open(i)}
              initial={{ opacity: 0, scale: 0.97 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.5, delay: i * 0.04 }}
              className="group relative mb-4 inline-block w-full cursor-pointer break-inside-avoid overflow-hidden rounded-sm text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-gold"
            >
              {/* Hover overlay */}
              <div className="absolute inset-0 z-10 flex items-center justify-center bg-primary-900/0 transition-colors duration-300 group-hover:bg-primary-900/40">
                <ZoomIn
                  size={26}
                  className="text-white opacity-0 drop-shadow-lg transition-opacity duration-300 group-hover:opacity-100"
                />
              </div>

              {/* Label inferior */}
              <div className="absolute inset-0 z-10 flex items-end bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                <span className="translate-y-2 transform p-4 text-xs font-medium uppercase tracking-widest text-white transition-transform duration-300 group-hover:translate-y-0">
                  {item.alt}
                </span>
              </div>

              <Image
                src={item.src}
                alt={item.alt}
                width={DIMENSIONS[item.type].width}
                height={DIMENSIONS[item.type].height}
                sizes="(max-width: 640px) 100vw, (max-width: 768px) 50vw, (max-width: 1024px) 33vw, 25vw"
                className="h-auto w-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
            </motion.button>
          ))}
        </div>
      </div>

      {/* Lightbox — AnimatePresence aquí para que exit animation funcione */}
      <AnimatePresence>
        {lightboxIndex !== null && (
          <Lightbox
            key="lightbox"
            index={lightboxIndex}
            onClose={close}
            onPrev={prev}
            onNext={next}
          />
        )}
      </AnimatePresence>
    </section>
  );
}
