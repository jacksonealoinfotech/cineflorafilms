# Cineflora Film's: studio website

A cinematic one-page portfolio for **Cineflora Film's**, a Tamil wedding, functions and
model-editorial photography studio. Built with Next.js 16 (App Router), Tailwind CSS v4,
Motion, and Lenis smooth scrolling.

## Quick start

```bash
npm install
cp .env.example .env.local   # optional: Instagram token, booking webhook
npm run dev                  # http://localhost:3000
```

| Command                              | Purpose                  |
| ------------------------------------ | ------------------------ |
| `npm run dev`                        | Development server       |
| `npm run build` / `npm start`        | Production build / serve |
| `npm run lint` / `npm run typecheck` | Code quality             |

## Page sections and effects

| Section    | Experience                                                                                                                                     |
| ---------- | ---------------------------------------------------------------------------------------------------------------------------------------------- |
| Preloader  | "Cf" monogram draws itself, frame counter, gold seam, then a curtain split                                                                     |
| Hero       | Ken Burns slideshow of Tamil wedding moments with clip-path wipes, masked word reveals, scroll parallax, magnetic buttons, slide progress bars |
| Marquee    | Two-row scroll-**velocity** marquee (English + Tamil outline text) that skews and reverses with the scroll                                     |
| Philosophy | Words light up as you scroll, parallax photo collage, animated counters                                                                        |
| Portfolio  | Animated filter pill, layout-animated bento grid, clip-path reveals, 3D tilt + glare, lightbox with keyboard / swipe navigation                |
| Traditions | **Pinned horizontal scroll** through Tamil wedding rituals (Nichayathartham → Kovil Kalyanam)                                                  |
| Services   | Cursor-following gold spotlight borders, animated process timeline                                                                             |
| Instagram  | Live Instagram feed (hidden without a token), reel modal with inline video                                                                     |
| Stories    | Auto-advancing testimonials with blur transitions, pause on hover                                                                              |
| Booking    | Validated form with floating labels, animated success tick, WhatsApp fallback                                                                  |
| Global     | Lens cursor with View / Play / Drag labels, scroll progress bar, film grain, hide-on-scroll header, full-screen mobile menu                    |

All motion respects `prefers-reduced-motion`.

## Where to edit things

| What                                                  | File                                                      |
| ----------------------------------------------------- | --------------------------------------------------------- |
| Studio name, phone, WhatsApp, email, Instagram handle | `src/config/site.ts` (search `TODO`)                      |
| Portfolio, rituals, services, testimonials, stats     | `src/content/index.ts`                                    |
| Photos                                                | Instagram only: `src/content/instagram-media.ts`          |
| Default Instagram posts                               | `src/lib/instagram.ts`                                    |
| Colours & fonts                                       | `src/app/globals.css` (`@theme`) and `src/app/layout.tsx` |

## Integrations

- **Instagram live feed**: see [INSTAGRAM_SETUP.md](./INSTAGRAM_SETUP.md).
- **Booking form**: set `BOOKING_WEBHOOK_URL` to any JSON endpoint (Formspree, Make, Zapier,
  n8n, Google Apps Script → Sheets). Without it, the form says so and offers a pre-filled
  WhatsApp message, so no enquiry is lost.

## Project structure

```text
src/
  app/            layout, page, API routes (booking, instagram/revalidate), SEO files
  content/instagram-media.ts  which Instagram post shows in each image spot
  components/
    providers/    Experience (Lenis + Motion config), Preloader, LensCursor
    layout/       Header, Footer
    sections/     Hero, VelocityMarquee, Manifesto, Portfolio, Traditions,
                  Services, InstagramFeed, Testimonials, Booking
    ui/           motion primitives (SplitWords, Reveal, Magnetic, CountUp), icons
  config/         site config
  content/        all copy & data
  lib/            instagram loader, validation, utils
```

# cineflorafilms

# cineflorafilms
