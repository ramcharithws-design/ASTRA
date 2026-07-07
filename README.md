# ASTRA Creative — Website

A premium, cinematic portfolio website for **ASTRA Creative**, an AI-powered
creative agency. Built with React, Vite, Tailwind CSS and Framer Motion.

The entire site is **data-driven** — nearly everything you'd want to change
(text, buttons, videos, pricing, testimonials, FAQs...) lives in plain
JavaScript files inside `src/data/`. You should almost never need to touch a
component file just to update copy.

---

## 1. Quick Start

```bash
npm install
npm run dev
```

Then open the local URL Vite prints in your terminal (usually
`http://localhost:5173`).

To build for production:

```bash
npm run build
npm run preview   # preview the production build locally
```

---

## 2. How to Edit Content (the important part)

Everything lives in `src/data/`. Open the file for the section you want to
change, edit the values, save — the site updates automatically.

| File | Controls |
|---|---|
| `src/data/siteConfig.js` | Nav links, hero heading/buttons/video, video showcase, contact info, map, footer tagline |
| `src/data/agency.js` | About section copy: mission, vision, "who we are", timeline, values, differentiators |
| `src/data/services.js` | The 9 service cards (title, description, icon) |
| `src/data/projects.js` | Portfolio/case study cards + filter categories |
| `src/data/testimonials.js` | Testimonial cards (currently placeholders) |
| `src/data/stats.js` | Animated statistic counters |
| `src/data/pricing.js` | Pricing plans/tiers |
| `src/data/faq.js` | FAQ accordion questions/answers |
| `src/data/team.js` | Founder/team info |
| `src/data/socials.js` | Social media links (Instagram, LinkedIn, etc.) |
| `src/data/process.js` | The 8-step production process |
| `src/data/industries.js` | Industries served grid |

### Changing images

Drop image files into `public/images/...` and reference them with a path
starting with `/images/...` (e.g. `/images/projects/lumiere.jpg`) in the
relevant data file's `image` field. Until you add real images, sections show
a tasteful gradient placeholder automatically — nothing breaks.

### Changing videos

Same idea: put video files in `public/videos/` and point `videoUrl` fields in
`siteConfig.js` at `/videos/your-file.mp4`. You can also use a fully remote
URL (e.g. a Cloudinary or S3 link) — both work.

### Changing icons

Icons are referenced by name (a string) in the data files, e.g. `"icon":
"Camera"`. The full list of icons available is defined in
`src/utils/icons.js`. To use a new icon:
1. Find its name at https://lucide.dev/icons
2. Import it at the top of `src/utils/icons.js` and add it to `iconMap`
3. Reference that name as a string in your data file

### Changing colors / fonts

Open `tailwind.config.js` — the `colors` and `fontFamily` sections at the top
are the single source of truth for the whole site's palette and typography.

---

## 3. Project Structure

```
astra-creative/
├── public/
│   ├── videos/            # drop hero/showreel video files here
│   └── images/projects/   # drop project photography here
├── src/
│   ├── assets/             # any static assets bundled by Vite
│   ├── components/
│   │   ├── common/         # Button, Container, SectionTitle, GlassCard, Counter, Input, FAQAccordion
│   │   ├── layout/          # Navbar, Footer
│   │   └── sections/        # Hero, About, Services, Projects, Contact, etc.
│   ├── data/                 # <-- EDIT CONTENT HERE
│   ├── hooks/                # useLenis (smooth scroll), useMousePosition, useCounter
│   ├── utils/                 # cn() classnames helper, icons.js lookup map
│   ├── styles/index.css        # Tailwind base + global utility classes
│   ├── App.jsx                  # composes all sections in order
│   └── main.jsx                  # React entry point
├── index.html
├── tailwind.config.js       # colors, fonts, animation tokens
├── vite.config.js
└── package.json
```

## 4. Why this structure?

- **`src/data/`** exists so anyone — including someone with zero React
  experience — can update the site's content by editing plain JS objects and
  arrays. No JSX, no component logic required.
- **`src/components/common/`** holds small, reusable pieces (buttons, cards,
  titles) used across many sections, so a style change in one place updates
  the whole site consistently.
- **`src/components/sections/`** holds one file per page section, matching
  the site's actual structure top-to-bottom. Each file is short, focused, and
  only responsible for laying out its own section using data + common
  components.
- **`src/hooks/`** isolates reusable browser behavior (smooth scrolling,
  mouse tracking, count-up animation) away from UI code.
- **`public/`** is where real media assets (video, images) belong once you
  have them — everything currently falls back to elegant placeholders.

## 5. Tech Stack

- React 18 + Vite
- Tailwind CSS (custom design tokens: gold/black luxury palette)
- Framer Motion (scroll reveals, hover states, page-load animations)
- Lenis (smooth scrolling)
- Lucide React (icons)

## 6. Notes

- The contact form currently shows a local "Message Sent" confirmation on
  submit. To actually receive messages, connect `handleSubmit` in
  `src/components/sections/Contact.jsx` to an email/form service (Formspree,
  a serverless function, your own API, etc.) — the integration point is
  clearly commented in that file.
- Reduced-motion is respected sitewide: users with
  `prefers-reduced-motion: reduce` get instant transitions and no smooth
  scroll or particle animation.
