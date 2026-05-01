const WHATSAPP_NUMBER = "573117039801";
const HOTEL_NAME = "Hotel Manantial";

export function createWhatsappUrl(message: string) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export const WHATSAPP_BOOKING_URL = createWhatsappUrl(
  `Hola, quiero recibir información sobre disponibilidad, precios y reservas en ${HOTEL_NAME}.`
);
