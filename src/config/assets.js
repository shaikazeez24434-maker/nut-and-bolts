/**
 * ============================================================
 *  IMAGE PATHS — all site images are referenced from here
 * ============================================================
 * All files live in  /public/assets/...
 * To replace an image, either:
 *   1. drop your new file into the same folder with the same name, OR
 *   2. change the path below to point at your new file.
 * Paths starting with "/" are served from the public folder.
 */

export const assets = {
  logo: '/assets/logo/drogon-logo.svg',
  heroBackground: '/assets/hero/hero-industrial.svg',
  aboutImage: '/assets/about/about-workshop.svg',

  // Product photos, keyed by category id (see src/data/products.js)
  categoryImages: {
    nuts: '/assets/products/nuts.svg',
    bolts: '/assets/products/bolts.svg',
    screws: '/assets/products/screws.svg',
    washers: '/assets/products/washers.svg',
    'threaded-rods': '/assets/products/threaded-rods.svg',
    accessories: '/assets/products/accessories.svg',
    'fasteners-accessories': '/assets/products/accessories.svg',
  },
};
