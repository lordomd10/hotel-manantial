"use client";

import Image from "next/image";
import { useState } from "react";
import { motion, useScroll, useMotionValueEvent } from "framer-motion";
import { IMAGES } from "@/assets/images";
import { WHATSAPP_BOOKING_URL } from "@/lib/whatsapp";

type NavLink = {
  name: string;
  href: string;
  target?: string;
  rel?: string;
};

const NAV_LINKS: NavLink[] = [
  { name: "Inicio", href: "#" },
  { name: "Sobre Nosotros", href: "#about" },
  { name: "Alojamientos", href: "#accommodations" },
  { name: "Servicios", href: "#services" },
  { name: "Galería", href: "#gallery" },
  { name: "Eventos", href: "#events" },
];

const MOBILE_NAV_LINKS: NavLink[] = [
  ...NAV_LINKS,
  {
    name: "Reservar",
    href: WHATSAPP_BOOKING_URL,
    target: "_blank",
    rel: "noopener noreferrer",
  },
];

const LOGO_WIDTH = 1038;
const LOGO_HEIGHT = 405;
const LOGO_SIZES =
  "(max-width: 640px) 170px, (max-width: 1024px) 190px, 220px";
const LOGO_WRAPPER_CLASS =
  "relative block w-[170px] sm:w-[180px] md:w-[190px] lg:w-[200px] xl:w-[220px] transition-transform duration-500 ease-out hover:scale-[1.02] origin-left";
const LOGO_CLASSNAME = "h-auto w-full object-contain";

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const { scrollY } = useScroll();
  const hasLightNavbar = isScrolled;
  const useLightLogoText = !hasLightNavbar;

  useMotionValueEvent(scrollY, "change", (latest) => {
    setIsScrolled(latest > 50);
  });

  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      className={`fixed left-0 right-0 top-0 z-50 transition-all duration-300 ${
        isScrolled ? "glass-nav py-2 md:py-4" : "bg-transparent py-3 md:py-6"
      }`}
    >
      <div className="container mx-auto px-6 md:px-12">
        <div className="flex items-center justify-between">
          <a href="#" aria-label="Hotel Manantial" className="relative z-50 block">
            <span className={LOGO_WRAPPER_CLASS}>
              <Image
                src={IMAGES.logoHotel}
                alt="Hotel Manantial"
                width={LOGO_WIDTH}
                height={LOGO_HEIGHT}
                priority
                quality={100}
                unoptimized
                sizes={LOGO_SIZES}
                className={`${LOGO_CLASSNAME} transition-opacity duration-300 ${
                  useLightLogoText ? "opacity-100" : "opacity-0"
                }`}
                style={{
                  filter:
                    "brightness(0) invert(1) drop-shadow(0 1px 1px rgba(255,255,255,0.18)) drop-shadow(0 10px 22px rgba(0,0,0,0.48))",
                }}
              />
              <Image
                src={IMAGES.logoHotel}
                alt=""
                aria-hidden="true"
                width={LOGO_WIDTH}
                height={LOGO_HEIGHT}
                priority
                quality={100}
                unoptimized
                sizes={LOGO_SIZES}
                className={`absolute inset-0 ${LOGO_CLASSNAME} transition-opacity duration-300 ${
                  useLightLogoText ? "opacity-100" : "opacity-0"
                }`}
                style={{
                  clipPath: "inset(0 57% 29% 0)",
                  filter:
                    "drop-shadow(0 10px 22px rgba(0,0,0,0.32)) saturate(1.04)",
                }}
              />
              <Image
                src={IMAGES.logoHotel}
                alt=""
                aria-hidden="true"
                width={LOGO_WIDTH}
                height={LOGO_HEIGHT}
                priority
                quality={100}
                unoptimized
                sizes={LOGO_SIZES}
                className={`absolute inset-0 ${LOGO_CLASSNAME} transition-opacity duration-300 ${
                  useLightLogoText ? "opacity-0" : "opacity-100"
                }`}
                style={{
                  filter: "drop-shadow(0 8px 16px rgba(15,23,42,0.1))",
                }}
              />
            </span>
          </a>

          <nav className="hidden items-center gap-8 md:flex">
            {NAV_LINKS.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className={`text-sm font-medium tracking-wide transition-all duration-300 hover:text-accent-gold ${
                  hasLightNavbar
                    ? "text-text-dark"
                    : "text-base-white drop-shadow-sm"
                }`}
              >
                {link.name}
              </a>
            ))}

            <a
              href={WHATSAPP_BOOKING_URL}
              target="_blank"
              rel="noopener noreferrer"
              className={`rounded-full px-6 py-2.5 text-sm font-medium transition-all duration-300 hover:-translate-y-1 ${
                hasLightNavbar
                  ? "bg-primary-900 text-base-white shadow-md hover:bg-primary-800"
                  : "border border-base-white/30 bg-base-white/20 text-base-white backdrop-blur-md hover:bg-base-white hover:text-primary-900"
              }`}
            >
              Reservar
            </a>
          </nav>
        </div>

        <nav
          aria-label="Navegación principal"
          className="hide-scrollbar mt-2 overflow-x-auto scroll-smooth md:hidden"
        >
          <div
            className={`flex min-w-max items-center gap-5 whitespace-nowrap border-b pb-1 pr-6 ${
              hasLightNavbar ? "border-black/10" : "border-white/12"
            }`}
          >
            {MOBILE_NAV_LINKS.map((link) => (
              <a
                key={link.name}
                href={link.href}
                target={link.target}
                rel={link.rel}
                className={`shrink-0 text-[0.72rem] font-medium uppercase tracking-[0.22em] transition-colors duration-300 hover:text-accent-gold ${
                  hasLightNavbar
                    ? "text-text-dark/82"
                    : "text-base-white/88 drop-shadow-sm"
                }`}
              >
                {link.name}
              </a>
            ))}
          </div>
        </nav>
      </div>
    </motion.header>
  );
}
