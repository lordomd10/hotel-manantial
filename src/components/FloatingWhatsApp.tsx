"use client";

import { motion } from "framer-motion";
import { WHATSAPP_BOOKING_URL } from "@/lib/whatsapp";

export default function FloatingWhatsApp() {
  return (
    <motion.a
      href={WHATSAPP_BOOKING_URL}
      target="_blank"
      rel="noopener noreferrer"
      initial={{ scale: 0.9, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ delay: 1.2, type: "spring", stiffness: 220, damping: 18 }}
      whileHover={{ scale: 1.08 }}
      whileTap={{ scale: 0.96 }}
      className="group fixed bottom-5 right-4 z-50 flex h-12 w-12 items-center justify-center rounded-full bg-[#25D366] text-white shadow-[0_10px_28px_rgba(37,211,102,0.35)] transition-shadow duration-300 hover:shadow-[0_14px_40px_rgba(37,211,102,0.5)] md:bottom-5 md:right-5 md:h-14 md:w-14"
      aria-label="Contactar por WhatsApp"
    >
      <span className="absolute inset-0 rounded-full border border-[#25D366] opacity-70 animate-ping" />

      <svg
        className="relative z-10 h-7 w-7"
        fill="currentColor"
        viewBox="0 0 24 24"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path d="M17.498 14.382c-.301-.15-1.767-.867-2.04-.966-.273-.101-.473-.15-.673.15-.197.295-.771.966-.944 1.162-.175.195-.349.21-.646.06-.301-.15-1.265-.462-2.406-1.485-.888-.795-1.484-1.77-1.66-2.07-.174-.3-.019-.465.13-.615.136-.135.301-.345.451-.523.146-.181.194-.301.297-.496.098-.21.046-.39-.034-.531-.075-.15-.672-1.62-.922-2.206-.24-.584-.487-.51-.672-.51-.172-.015-.371-.015-.571-.015-.2 0-.523.074-.797.359-.273.3-1.045 1.02-1.045 2.475s1.07 2.865 1.219 3.075c.149.21 2.095 3.2 5.077 4.485.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.348z" />
        <path d="M12.001 2.005a9.97 9.97 0 0 0-8.58 4.908L2.001 22l5.244-1.375a9.965 9.965 0 0 0 4.756 1.205h.004a9.974 9.974 0 0 0 9.992-9.967c0-2.668-1.037-5.176-2.92-7.063A9.925 9.925 0 0 0 12.001 2.005zm0 18.06c-1.547 0-3.057-.417-4.385-1.206l-.314-.187-3.262.856.868-3.18-.205-.327a8.272 8.272 0 0 1-1.267-4.444c0-4.576 3.722-8.3 8.3-8.3 2.217 0 4.298.864 5.86 2.426 1.564 1.562 2.427 3.645 2.427 5.86 0 4.576-3.722 8.3-8.3 8.3z" />
      </svg>

      <span className="pointer-events-none absolute right-full mr-3 hidden whitespace-nowrap rounded-full bg-white px-4 py-2 text-xs font-medium text-text-dark opacity-0 shadow-md transition-opacity duration-300 group-hover:opacity-100 xl:block">
        Reserva por WhatsApp
      </span>
    </motion.a>
  );
}
