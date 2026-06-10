# Mwanyi Terimba Premium Website Starter

A premium enterprise coffee platform starter built with Next.js, Tailwind CSS, Framer Motion, and GSAP-ready structure.

## What is included

- Premium cinematic landing page
- Responsive mobile-first layout
- Animated hero with lightweight CSS 3D-style coffee bean
- Coffee journey section
- Farmer impact statistics
- Product showcase
- Ecommerce-ready section
- Traceability/certifications section
- Sustainability storytelling section
- Global markets section
- Team and partners sections
- SEO metadata

## Recommended stack

- Frontend: Next.js + Tailwind CSS
- Motion: Framer Motion + GSAP
- 3D: Spline embeds or selective Three.js later
- Ecommerce: Shopify Storefront API or Medusa.js
- Payments: Flutterwave for card, MTN Mobile Money, Airtel Money
- Hosting: Vercel
- Domain/DNS/email: keep Namecheap

## How to run locally

```bash
npm install
npm run dev
```

Open:

```bash
http://localhost:3000
```

## How to deploy on Vercel

1. Push this folder to GitHub.
2. Create a new Vercel project.
3. Import the GitHub repository.
4. Deploy.
5. In Namecheap DNS, point `mwanyiterimba.co.ug` to Vercel.

## Where to edit content

Main content is in:

```bash
data/site.ts
```

Sections are in:

```bash
components/Sections.tsx
components/Hero.tsx
components/Nav.tsx
```

## Notes for production

Replace placeholders with:

- Official logo
- Official product pack images
- Coffee farm photography
- Team portraits
- Partner logos
- Certification documents or images
- Shopify/Medusa product IDs
- Flutterwave live keys

## Performance guidance

Keep 3D selective. Use it only for the hero, product showcase, journey transitions, or global export map. Avoid full-site heavy 3D because it can reduce speed, SEO, mobile usability, and conversions.
# mwanyiterimbalimited
