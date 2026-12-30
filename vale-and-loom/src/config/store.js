/**
 * Single configuration file for store identity, location, currency, and WhatsApp ordering.
 * Update placeholder values here to customize the entire site in one place.
 */

export const STORE_CONFIG = {
  // Placeholder shop name — replace when the owner confirms the real brand name
  name: 'Vale & Loom',
  tagline: 'Curated Multi-Brand Fashion',
  city: 'Srinagar, India',
  region: 'Jammu & Kashmir',
  currencyCode: 'INR',
  currencySymbol: '₹',

  // Placeholder Indian WhatsApp number in international format (digits only, no + or spaces)
  whatsappNumber: '919800000000',
  displayPhone: '+91 98000 00000',

  // Placeholder store details (used later in About & Footer steps)
  address: 'Residency Road, Srinagar, Jammu & Kashmir 190001',
  hours: 'Mon – Sun · 11:00 AM – 8:30 PM',
  mapUrl: 'https://maps.google.com/?q=Residency+Road+Srinagar+Jammu+and+Kashmir',
  socials: {
    instagram: 'https://instagram.com/',
    facebook: 'https://facebook.com/',
  },

  // Demo watermark overlay — set enabled to false before final client handoff
  watermark: {
    enabled: true,
    text: 'CodeDevPro',
  },

  // Demo inspection deterrents (right-click & DevTools shortcuts) — set false before handoff
  demoProtection: {
    enabled: true,
  },
};

/**
 * Format a numeric price into Indian Rupees (e.g., 4990 -> "₹4,990").
 */
export function formatPrice(amount) {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: STORE_CONFIG.currencyCode,
    maximumFractionDigits: 0,
  }).format(amount);
}

/**
 * Build a standard wa.me deep link with a properly URL-encoded pre-filled order message.
 */
export function buildWhatsAppOrderUrl(product) {
  const formattedPrice = formatPrice(product.price);
  const message = `Hello ${STORE_CONFIG.name}, I would like to order: ${product.name} (${product.brand}) priced at ${formattedPrice}. Is it available?`;
  return `https://wa.me/${STORE_CONFIG.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

/**
 * Build a general WhatsApp inquiry link.
 */
export function buildWhatsAppInquiryUrl(
  customMessage = `Hello ${STORE_CONFIG.name}, I have a question about your latest collection.`
) {
  return `https://wa.me/${STORE_CONFIG.whatsappNumber}?text=${encodeURIComponent(customMessage)}`;
}
