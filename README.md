# DROGON NUTS & BOLTS — Website

A premium, responsive demonstration website for an industrial fastener brand.
Built with **React + Vite**, styled with **Tailwind CSS v4**, icons from **Lucide**.

> This is a demonstration site. It contains **no payment integration, shopping cart or checkout**.
> Customers browse products and submit enquiries only.

---

## 1. Requirements

- **Node.js 20 or newer** (LTS recommended) — <https://nodejs.org>
- npm (installed with Node)

## 2. Setup and run

Open a terminal in the project folder, then:

```powershell
npm install
npm run dev
```

Open the URL shown in the terminal (usually <http://localhost:5173>).

### Other commands

```powershell
npm run build     # production build into /dist
npm run preview   # serve the production build locally
```

## 3. Editing business details

All placeholder business details live in **`src/config/site.js`**:

| Setting | Purpose |
| --- | --- |
| `businessName`, `tagline` | Brand name and slogan |
| `phoneDisplay`, `phoneLink` | Phone number shown and used for `tel:` links |
| `whatsappNumber` | WhatsApp number in international format, **digits only** (e.g. `447700900123`). Used by every WhatsApp button |
| `whatsappDefaultMessage` | Text pre-filled in WhatsApp chats |
| `email` | Email address |
| `address` | Business address lines |
| `openingHours` | Opening hours text |
| `enquiryEndpoint` | Optional URL that receives enquiry form submissions (see §6) |

Navigation labels are in `navLinks` in the same file.

## 4. Products

Products and categories are in **`src/data/products.js`**.

Each product has `id`, `name`, `category`, `summary`, `specs` (label/value pairs) and `standards`.
Add a product by copying an existing entry and changing the values. Category ids must match one of the
`categories` entries (`nuts`, `bolts`, `screws`, `washers`, `threaded-rods`, `fasteners-accessories`).

## 5. Images — replacing placeholders

All images live in **`public/assets/`**:

```
public/assets/
  logo/drogon-logo.svg          Brand mark (also used as the browser icon)
  hero/hero-industrial.svg      Home page background
  about/about-workshop.svg      About section image
  products/nuts.svg             Product photo for the Nuts category
  products/bolts.svg            … Bolts
  products/screws.svg           … Screws
  products/washers.svg          … Washers
  products/threaded-rods.svg    … Threaded Rods
  products/accessories.svg      … Fasteners & Accessories
```

**To replace an image**, either:

1. Copy your file over the placeholder with the **same file name** (easiest), or
2. Point the matching path in **`src/config/assets.js`** at your new file, e.g.
   `heroBackground: '/assets/hero/my-factory.jpg'`.

Any format works (`.jpg`, `.png`, `.webp`, `.svg`). Keep product photos around 4:3 for the best fit.
For a photo of an individual product rather than a category, add an `image: '/assets/products/my-photo.jpg'`
field to that product in `src/data/products.js`.

## 6. Enquiry form

- Validation runs in the browser (`src/utils/validation.js`): required name, email and message,
  plus format checks on email and phone.
- A hidden honeypot field silently blocks most spam bots.
- **Demo mode (default):** when `enquiryEndpoint` is empty, a valid enquiry shows a confirmation and nothing is sent.
- **Live mode:** set `enquiryEndpoint` in `src/config/site.js` to a URL that accepts a JSON `POST`
  (for example a Formspree form, a serverless function or your own API). The form sends:
  `name, email, phone, company, product, quantity, message, source`.
- After submitting, customers can continue the same enquiry on WhatsApp in one click.

## 7. Project structure

```
index.html                    Page shell, fonts, page title
public/assets/                All images and logo (see §5)
src/
  main.jsx                    App entry point
  App.jsx                     Page layout and shared state (category filter, enquiry, product details)
  index.css                   Tailwind theme (brand colours, fonts) and shared visual helpers
  config/
    site.js                   Business details — EDIT THIS
    assets.js                 Image paths — EDIT THIS when replacing images
  data/
    products.js               Categories and product catalogue — EDIT THIS
  utils/
    whatsapp.js               Builds wa.me links from the configured number
    validation.js             Enquiry form validation rules
    scroll.js                 Smooth scroll helper
  components/
    layout/                   Navbar, Footer, floating WhatsApp button
    common/                   Reusable Logo, Button, SectionHeading, Reveal (scroll animation)
    sections/                 Hero, Categories, ProductCatalogue, About, WhyChooseUs, Contact
    products/                 ProductCard, ProductModal
    contact/                  EnquiryForm
```

## 8. Brand colours and fonts

Colours are defined in the `@theme` block of `src/index.css`:

| Token | Colour | Use |
| --- | --- | --- |
| `ink` | `#0B0B0C` | Deep black backgrounds |
| `charcoal` | `#1C1E21` | Cards and alternate sections |
| `steel` | `#2A2D32` | Gradients and borders |
| `silver` | `#C9CED6` | Metallic silver text and accents |
| `fire` | `#FF6A13` | Fiery orange highlights and calls to action |

Headings use **Barlow Condensed** and body text uses **Inter** (both loaded from Google Fonts in `index.html`).
The site works offline too; fonts fall back to system fonts.

## 9. Deploying

`npm run build` produces a static site in `dist/`. Upload that folder to any static host
(Netlify, Vercel, GitHub Pages, cPanel, an S3 bucket, etc.).

## 10. Notes

- The logo is a clean, scalable SVG. Replace `public/assets/logo/drogon-logo.svg` with your final artwork.
- Contact details, the address, company history and years of experience are **placeholders**; update them in `src/config/site.js`
  and `src/components/sections/About.jsx`.
- Animations respect the visitor's "reduce motion" setting.
