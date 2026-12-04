/**
 * ============================================================
 *  SITE CONFIGURATION — edit these placeholder details
 * ============================================================
 * Every business detail shown on the website lives here.
 * Replace the placeholder values with your real information.
 */

export const siteConfig = {
  businessName: 'DROGON NUTS & BOLTS',
  shortName: 'DROGON',
  tagline: 'Engineered to hold. Built to last.',

  // Phone shown on the site (display format, any text is fine)
  phoneDisplay: '+00 000 000 0000',
  // Phone used for tel: links (digits and + only)
  phoneLink: '+000000000000',

  // WhatsApp number in international format WITHOUT "+", spaces or dashes.
  // Example for a UK number: '447700900123'.  Used by every WhatsApp button.
  whatsappNumber: '00000000000',
  whatsappDefaultMessage:
    'Hello DROGON NUTS & BOLTS, I would like to enquire about your fasteners.',

  email: 'sales@example.com',
  address: {
    line1: '123 Placeholder Industrial Estate',
    line2: 'Unit 00, Example Road',
    city: 'City, Region',
    postcode: 'AB1 2CD',
    country: 'Country',
  },
  openingHours: 'Mon – Fri: 08:00 – 18:00  ·  Sat: 09:00 – 13:00',

  /**
   * Optional: URL of a form backend (e.g. Formspree, your own API).
   * It receives a JSON POST of the enquiry. Leave empty to run the
   * form in demo mode (the enquiry is validated and confirmed on screen,
   * nothing is sent anywhere).
   */
  enquiryEndpoint: '',

  // Prices: indicative per-piece prices, shown as "From". Change the symbol here.
  currencySymbol: '$',
  priceNote: 'Indicative prices per piece, excl. tax. Bulk and custom pricing on request.',

  foundedYear: 2008,
  yearsExperience: '15+',
};

export const navLinks = [
  { label: 'Home', href: '#home' },
  { label: 'Categories', href: '#categories' },
  { label: 'Products', href: '#products' },
  { label: 'About', href: '#about' },
  { label: 'Why Us', href: '#why-us' },
  { label: 'Contact', href: '#contact' },
];
