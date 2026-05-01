import { AtSign, MapPin, Phone } from "lucide-react";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-surface-dark text-white/70 pt-20 pb-10 border-t border-white/5">
      <div className="container mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          <div className="lg:col-span-1">
            <a href="#" className="flex flex-col mb-6">
              <span className="font-serif text-3xl font-bold tracking-wider text-white">
                MANANTIAL
              </span>
              <span className="text-[0.65rem] tracking-[0.3em] uppercase block text-accent-gold">
                Cachipay, Cundinamarca
              </span>
            </a>
            <p className="font-light text-sm leading-relaxed mb-6">
              Hotel Manantial en Vía Cachipay Km 6, Peña Negra, con glamping,
              habitaciones, apartamento, piscina, río y salón de eventos.
            </p>
            <div className="flex gap-4">
              <a
                href="https://www.instagram.com/hotelmanantial?igsh=MTZoOTlyaWo4Z29uZw=="
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram de Hotel Manantial"
                className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center hover:bg-accent-gold hover:border-accent-gold hover:text-white transition-all"
              >
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
                  <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
                </svg>
              </a>
              <a
                href="https://www.facebook.com/share/1GChKTQuAt/?mibextid=wwXIfr"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook de Hotel Manantial"
                className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center hover:bg-accent-gold hover:border-accent-gold hover:text-white transition-all"
              >
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path>
                </svg>
              </a>
            </div>
          </div>

          <div className="lg:col-span-1">
            <h4 className="text-white font-serif text-xl mb-6 tracking-wide">
              Explorar
            </h4>
            <ul className="space-y-4 text-sm font-light">
              <li>
                <a
                  href="#about"
                  className="hover:text-accent-gold transition-colors"
                >
                  Nuestra Esencia
                </a>
              </li>
              <li>
                <a
                  href="#accommodations"
                  className="hover:text-accent-gold transition-colors"
                >
                  Alojamientos
                </a>
              </li>
              <li>
                <a
                  href="#services"
                  className="hover:text-accent-gold transition-colors"
                >
                  Servicios e Instalaciones
                </a>
              </li>
              <li>
                <a
                  href="#gallery"
                  className="hover:text-accent-gold transition-colors"
                >
                  Galería Visual
                </a>
              </li>
              <li>
                <a
                  href="#events"
                  className="hover:text-accent-gold transition-colors"
                >
                  Salón de Eventos
                </a>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-1">
            <h4 className="text-white font-serif text-xl mb-6 tracking-wide">
              Alojamientos
            </h4>
            <ul className="space-y-4 text-sm font-light">
              <li>
                <a
                  href="#accommodations"
                  className="hover:text-accent-gold transition-colors"
                >
                  Habitaciones
                </a>
              </li>
              <li>
                <a
                  href="#accommodations"
                  className="hover:text-accent-gold transition-colors"
                >
                  Glamping
                </a>
              </li>
              <li>
                <a
                  href="#accommodations"
                  className="hover:text-accent-gold transition-colors"
                >
                  Apartamento
                </a>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-1">
            <h4 className="text-white font-serif text-xl mb-6 tracking-wide">
              Contacto
            </h4>
            <ul className="space-y-4 text-sm font-light">
              <li className="flex items-start gap-3">
                <MapPin size={18} className="text-accent-gold mt-1 flex-shrink-0" />
                <span>Vía Cachipay Km 6, Peña Negra, Cachipay, Cundinamarca</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone size={18} className="text-accent-gold flex-shrink-0" />
                <a
                  href="tel:+573117039801"
                  className="hover:text-white transition-colors"
                >
                  3117039801
                </a>
              </li>
              <li className="flex items-center gap-3">
                <AtSign size={18} className="text-accent-gold flex-shrink-0" />
                <a
                  href="https://www.instagram.com/hotelmanantial?igsh=MTZoOTlyaWo4Z29uZw=="
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white transition-colors"
                >
                  @hotelmanantial
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4 text-xs font-light">
          <p>&copy; {currentYear} Hotel Manantial. Todos los derechos reservados.</p>
          <div className="flex gap-6">
            <a
              href="https://www.instagram.com/hotelmanantial?igsh=MTZoOTlyaWo4Z29uZw=="
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white transition-colors"
            >
              Instagram
            </a>
            <a
              href="https://www.facebook.com/share/1GChKTQuAt/?mibextid=wwXIfr"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white transition-colors"
            >
              Facebook
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
