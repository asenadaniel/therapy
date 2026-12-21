# The Healing Experience — Next.js recreation

A responsive multi-page Next.js App Router starter recreating the public structure and visual direction of The Healing Experience. All photos are intentionally represented by neutral placeholders for later replacement with client-approved assets.

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Pages included

- `/` Home
- `/about-us` About Us
- `/my-books` My Books
- `/services` Services
- `/services/business-coaching` The Balanced Workplace Experience
- `/services/dei-trainings` DEI Trainings
- `/services/online-courses` Online Courses
- `/contact-us` Contact Us
- `/schedule` Schedule
- `/blog` Blog
- `/blog/[slug]` Article pages
- `/disclaimer` Disclaimer

## Added on top of the base design

- **Blog editing (Sanity):** the client publishes posts herself at `/studio`. Until a Sanity project is connected the site shows the 3 sample posts in `lib/content.js`. Setup: create a project at sanity.io/manage, copy `.env.local.example` to `.env.local` and paste the Project ID, add `http://localhost:3000` and your live URL under API > CORS origins (credentials on), invite the client as Editor. Client how-to: `docs/CLIENT-GUIDE.md`. Posts show up within about a minute.
- **Booking:** one switch at the top of `lib/content.js` (`SCHEDULER = "acuity"` or `"calendly"`, then the matching URL). The Schedule page embeds it.
- **Hero video:** `public/videos/hero.mp4` (placeholder, replace with your own clip). Hidden for visitors who prefer reduced motion.
- **Animations:** `components/Reveal.js` (framer-motion scroll fade-in, respects reduced motion).
- Folder layout: `app/(site)` is the public site, `app/(studio)` is the editor. `next-sanity` is pinned to v10; if `npm install` complains, run `npm install sanity@latest styled-components`.

Untested against a live Sanity project or `next build`; do a real test post after setup.

## Before launch

1. Replace all image placeholders with client-provided or licensed assets.
2. Confirm and update booking, therapy, course, social, and Amazon URLs in `lib/content.js`.
3. Connect the contact form to a form provider or backend. The current form opens the visitor's email app.
4. Confirm page copy, credentials, service availability, legal text, and contact details with the client.
5. Run `npm run build` and test every route on mobile and desktop.

This is a front-end recreation, not a copy of the source site's private code or database. Third-party booking, course, and commerce services remain external integrations.
