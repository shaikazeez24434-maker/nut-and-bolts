import { assets } from '../config/assets.js';

/**
 * Product categories. The `id` is used for filtering and for image lookup.
 */
export const categories = [
  {
    id: 'nuts',
    name: 'Nuts',
    description: 'Hex, flange, lock and specialist nuts for every load.',
    icon: 'Hexagon',
  },
  {
    id: 'bolts',
    name: 'Bolts',
    description: 'High-tensile structural and general-purpose bolts.',
    icon: 'Wrench',
  },
  {
    id: 'screws',
    name: 'Screws',
    description: 'Socket, machine and self-tapping screws in many finishes.',
    icon: 'Cog',
  },
  {
    id: 'washers',
    name: 'Washers',
    description: 'Flat, spring and serrated washers for load distribution.',
    icon: 'Disc',
  },
  {
    id: 'threaded-rods',
    name: 'Threaded Rods',
    description: 'Full-length studding cut to any length on request.',
    icon: 'Ruler',
  },
  {
    id: 'fasteners-accessories',
    name: 'Fasteners & Accessories',
    description: 'Inserts, standoffs, anchors and fixing kits.',
    icon: 'Package',
  },
];

/**
 * Product catalogue. Each product:
 *  - id:        unique key
 *  - name:      product name
 *  - category:  one of the category ids above
 *  - image:     key into assets.categoryImages (swap for a per-product image later)
 *  - summary:   one-line description
 *  - specs:     [label, value] pairs shown on the card and in the details view
 *  - standards: standards list (placeholder)
 */
export const products = [
  {
    id: 'hex-nut-m8',
    price: 0.18,
    name: 'Hex Nut M8 Grade 8',
    category: 'nuts',
    summary: 'Precision-cut hex nut for high-tensile bolted joints.',
    specs: [
      ['Size range', 'M3 – M36'],
      ['Grade', '8 / 10 (zinc plated)'],
      ['Material', 'Medium carbon steel'],
      ['Finish', 'Zinc / Black oxide'],
    ],
    standards: 'DIN 934, ISO 4032',
  },
  {
    id: 'nylock-nut',
    price: 0.42,
    name: 'Nylon Insert Lock Nut',
    category: 'nuts',
    summary: 'Vibration-resistant nut with a nylon insert for secure assemblies.',
    specs: [
      ['Size range', 'M4 – M24'],
      ['Temperature', 'Up to 120 °C'],
      ['Material', 'Steel with nylon insert'],
      ['Finish', 'Zinc plated'],
    ],
    standards: 'DIN 985, ISO 10511',
  },
  {
    id: 'flange-nut',
    price: 0.26,
    name: 'Serrated Flange Nut',
    category: 'nuts',
    summary: 'Integrated flange spreads load and bites into the surface.',
    specs: [
      ['Size range', 'M5 – M16'],
      ['Material', 'Carbon steel'],
      ['Finish', 'Zinc flake'],
      ['Flange', 'Serrated underside'],
    ],
    standards: 'DIN 6923',
  },
  {
    id: 'heavy-hex-nut',
    price: 1.85,
    name: 'Heavy Hex Structural Nut',
    category: 'nuts',
    summary: 'Heavy-duty nut for structural steel connections.',
    specs: [
      ['Size range', 'M16 – M42'],
      ['Grade', '2H'],
      ['Material', 'Carbon steel'],
      ['Finish', 'Hot-dip galvanised'],
    ],
    standards: 'ASTM A563, ISO 4033',
  },
  {
    id: 'hex-bolt-88',
    price: 0.55,
    name: 'Hex Head Bolt Grade 8.8',
    category: 'bolts',
    summary: 'Full or partial thread hex bolt for general structural use.',
    specs: [
      ['Size range', 'M6 – M30'],
      ['Grade', '8.8'],
      ['Length', '20 mm – 300 mm'],
      ['Finish', 'Zinc plated'],
    ],
    standards: 'DIN 933 / DIN 931, ISO 4014',
  },
  {
    id: 'carriage-bolt',
    price: 0.48,
    name: 'Carriage Bolt',
    category: 'bolts',
    summary: 'Domed head with square neck for timber and panel fixing.',
    specs: [
      ['Size range', 'M6 – M20'],
      ['Material', 'Carbon steel'],
      ['Head', 'Round, square neck'],
      ['Finish', 'Zinc plated'],
    ],
    standards: 'DIN 603',
  },
  {
    id: 'anchor-bolt',
    price: 4.20,
    name: 'Foundation Anchor Bolt',
    category: 'bolts',
    summary: 'Hooked or straight anchor bolts for concrete foundations.',
    specs: [
      ['Size range', 'M12 – M48'],
      ['Type', 'Hooked / straight / L-type'],
      ['Material', 'Carbon steel'],
      ['Finish', 'Hot-dip galvanised'],
    ],
    standards: 'ASTM F1554, DIN 529',
  },
  {
    id: 'socket-cap-screw',
    name: 'Socket Cap Screw',
    category: 'screws',
    summary: 'Hex socket head cap screw for compact, high-strength assemblies.',
    specs: [
      ['Size range', 'M3 – M20'],
      ['Grade', '12.9'],
      ['Drive', 'Hex socket'],
      ['Finish', 'Black oxide'],
    ],
    standards: 'DIN 912, ISO 4762',
  },
  {
    id: 'self-tapping-screw',
    name: 'Self-Tapping Screw',
    category: 'screws',
    summary: 'Forms its own thread in sheet metal and plastics.',
    specs: [
      ['Size range', '#6 – #14'],
      ['Point', 'Type A / Type B'],
      ['Material', 'Hardened carbon steel'],
      ['Finish', 'Zinc / Passivated'],
    ],
    standards: 'DIN 7504, ISO 15480',
  },
  {
    id: 'countersunk-screw',
    name: 'Countersunk Flat Head Screw',
    category: 'screws',
    summary: 'Flush finish for panels and trim work.',
    specs: [
      ['Size range', 'M3 – M10'],
      ['Head', 'Countersunk (90°)'],
      ['Drive', 'Phillips / Pozidriv'],
      ['Finish', 'Zinc plated'],
    ],
    standards: 'DIN 965',
  },
  {
    id: 'flat-washer',
    name: 'Flat Washer DIN 125',
    category: 'washers',
    summary: 'Standard flat washer for even load distribution.',
    specs: [
      ['Size range', 'M3 – M24'],
      ['Thickness', '0.5 mm – 4 mm'],
      ['Material', 'Carbon steel'],
      ['Finish', 'Zinc plated'],
    ],
    standards: 'DIN 125, ISO 7089',
  },
  {
    id: 'spring-washer',
    name: 'Spring Lock Washer',
    category: 'washers',
    summary: 'Split spring washer that resists loosening under vibration.',
    specs: [
      ['Size range', 'M3 – M30'],
      ['Type', 'Split / Helical'],
      ['Material', 'Spring steel'],
      ['Finish', 'Zinc / Black'],
    ],
    standards: 'DIN 127, DIN 7980',
  },
  {
    id: 'serrated-washer',
    name: 'Serrated Lock Washer',
    category: 'washers',
    summary: 'Toothed face locks the joint without an extra nut.',
    specs: [
      ['Size range', 'M4 – M16'],
      ['Teeth', 'External / Internal'],
      ['Material', 'Hardened steel'],
      ['Finish', 'Zinc flake'],
    ],
    standards: 'DIN 6797',
  },
  {
    id: 'threaded-rod-din975',
    name: 'Threaded Rod DIN 975',
    category: 'threaded-rods',
    summary: 'Fully threaded studding in standard metric sizes.',
    specs: [
      ['Size range', 'M4 – M36'],
      ['Length', '1 m / 2 m / 3 m or cut to size'],
      ['Material', 'Carbon steel'],
      ['Finish', 'Zinc plated'],
    ],
    standards: 'DIN 975',
  },
  {
    id: 'stainless-rod',
    name: 'Stainless Threaded Rod A2-70',
    category: 'threaded-rods',
    summary: 'Corrosion-resistant stainless studding for wet environments.',
    specs: [
      ['Size range', 'M5 – M24'],
      ['Grade', 'A2-70 (304)'],
      ['Length', 'Cut to size'],
      ['Finish', 'Passivated'],
    ],
    standards: 'ISO 3506',
  },
  {
    id: 'hex-standoff',
    name: 'Hex Standoff Spacer',
    category: 'fasteners-accessories',
    summary: 'Hex body spacer for mounting boards and panels.',
    specs: [
      ['Size range', 'M3 – M6'],
      ['Length', '5 mm – 50 mm'],
      ['Material', 'Brass / Steel'],
      ['Finish', 'Nickel plated'],
    ],
    standards: 'Custom specification',
  },
  {
    id: 'rivet-nut',
    name: 'Blind Rivet Nut',
    category: 'fasteners-accessories',
    summary: 'Installs from one side into thin sheet for a strong threaded point.',
    specs: [
      ['Size range', 'M4 – M12'],
      ['Material', 'Steel / Stainless'],
      ['Grip range', '0.5 mm – 6 mm'],
      ['Finish', 'Zinc plated'],
    ],
    standards: 'DIN 7337',
  },
];

export const getProductsByCategory = (categoryId) =>
  products.filter((p) => p.category === categoryId);

export const getProductImage = (product) =>
  product.image ?? assets.categoryImages[product.category];
