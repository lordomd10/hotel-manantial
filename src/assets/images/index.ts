import heroHotel from "./hotel/hero.jpg";
import hotel1 from "./hotel/hotel1.webp";
import hotel2 from "./hotel/hotel2.webp";
import hotel3 from "./hotel/hotel3.webp";
import hotel4 from "./hotel/hotel4.jpg";
import glamping from "./hotel/glamping.jpeg";
import glamping1 from "./hotel/glamping1.jpeg";
import glamping2 from "./hotel/glmaping2.jpeg";
import glamping3 from "./hotel/glamping3.webp";
import mayaGlamping from "./hotel/maya-glamping.webp";
import habitacionGlamping from "./hotel/habitacionglamping.jpeg";
import habitacionHero from "./hotel/habitacionhero.jpeg";
import habitacion1 from "./hotel/habitacion1.jpeg";
import habitacionDoble from "./hotel/habitacion doble.jpeg";
import apto1 from "./hotel/apto1.jpeg";
import apartamento from "./hotel/apartamento.jpeg";
import salonEventos from "./hotel/evento1.webp";
import servicioPiscina from "./hotel/reception1.webp";
import zonaDescanso from "./hotel/evento2.webp";
import detalleInterior from "./hotel/apartamento4.jpeg";
import rio from "./hotel/rio.jpeg";
import logoHotel from "./hotel/logo-hotel.svg";

export const IMAGES = {
  heroHotel: heroHotel.src,
  hotel1: hotel1.src,
  hotel2: hotel2.src,
  hotel3: hotel3.src,
  hotel4: hotel4.src,
  glamping: glamping.src,
  glamping1: (glamping1 as { src: string }).src,
  glamping2: (glamping2 as { src: string }).src,
  glamping3: (glamping3 as { src: string }).src,
  mayaGlamping: mayaGlamping.src,
  habitacionGlamping: habitacionGlamping.src,
  habitacionHero: habitacionHero.src,
  habitacion1: habitacion1.src,
  habitacionDoble: (habitacionDoble as { src: string }).src,
  apto1: apto1.src,
  apartamento: apartamento.src,
  salonEventos: salonEventos.src,
  servicioPiscina: servicioPiscina.src,
  zonaDescanso: zonaDescanso.src,
  detalleInterior: detalleInterior.src,
  rio: rio.src,
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  logoHotel: (logoHotel as any)?.src ?? (logoHotel as string),
} as const;
