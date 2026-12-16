# Implementation Plan: HV Consultancy Landing Page (UI/UX flow and motion)

`D:\project` is empty, so there's no existing code to match. This plan sets the project's conventions from scratch.

---

## 1. Requirements restated

- A **single-page marketing site** for HV Consultancy (Hyderabad), covering HR, payroll, PF/ESI, registrations, licences and documentation.
- **Three jobs:** explain the services, build trust, and turn visitors into enquiries via WhatsApp, phone or the form.
- **Sections:** Header → Hero → About → Services → Why Choose Us → How It Works → Contact → Footer, plus a floating WhatsApp button.
- **Stack:** React + TypeScript, Vite, Tailwind, shadcn/ui, Motion (the current name for Framer Motion; you import it from `motion/react`). Supabase only if you want enquiries stored.
- **Out of scope:** logins, dashboards, document portals, any app-like features.
- **Content rule:** show only services HV actually offers. **No made-up stats, testimonials or client logos.** A compliance business loses trust fast if it's caught inventing numbers.

---

## 2. Design direction

| Token | Choice | Why |
|---|---|---|
| Primary | Deep navy `#0F2A4A` | Feels trustworthy and official, which suits compliance work |
| Accent | Warm amber/saffron `#F59E0B` | Gives a local feel and makes CTAs stand out |
| Support | Teal `#0EA5A4` for success and verified ticks | Signals that things are done and approved |
| Surface | Off-white `#F8FAFC`, white cards, slate text | Clean and document-like |
| Type | **Plus Jakarta Sans** (headings) + **Inter** (body) | Modern and professional, and easy to read for Indian SMB owners |
| Radius / shadow | `rounded-2xl` cards, soft layered shadows | Friendly without feeling playful |
| Icons | `lucide-react` | Comes with shadcn |

**Motion style:** calm and exact. Elements ease in with no bounce (ease `[0.22, 1, 0.36, 1]`), durations of 0.4–0.7s, and staggers of 60–100ms. Motion should feel like paperwork falling neatly into place.

---

## 3. User flow

```
Land (Hero) ─┬─► "Explore Services" ─► Services ─► card "Enquire" ─► Contact form (service pre-selected)
             │                                   └► card WhatsApp icon ─► wa.me with prefilled text
             ├─► "Contact Us" ─► Contact section
             ├─► Floating WhatsApp button (always visible after hero)
             └─► Header "Call Now" (mobile: tel: link)
Scroll path: About (trust) → Why Us (reassurance) → How It Works (lowers friction) → Contact (convert)
```

Every service card has its own CTA, so a visitor never needs more than two taps to reach an enquiry.

---

## 4. Section-by-section layout and animations

### 00 · Global motion system
- `src/lib/motion.ts` holds the shared variants: `fadeUp`, `fadeIn`, `staggerContainer`, `scaleIn`, `slideInLeft/Right`, and one shared ease.
- `<Reveal>` wrapper: `whileInView` with `viewport={{ once: true, amount: 0.2 }}`.
- **`MotionConfig reducedMotion="user"`** at the root, so the OS "reduce motion" setting turns off movement but keeps fades.
- Scroll progress bar: a thin amber line at the top of the page, driven by `useScroll` + `useSpring` on `scaleX`.
- Animate only `transform` and `opacity`. Use `LazyMotion` + `domAnimation` to keep the bundle small.

### Header (sticky)
- **Layout:** logo on the left. Nav links: Services, About, Process, Contact. On the right: a "Call" ghost button and a "WhatsApp Us" filled amber button.
- **Animations:**
  - On page load, the header slides down from `y:-100%` over 0.5s.
  - Past 40px of scroll, it shrinks from 80px to 64px tall. It also gains `backdrop-blur` and a white/80 background, and its shadow fades in.
  - It hides when you scroll down and comes back when you scroll up (`useMotionValueEvent`).
  - The active nav link gets an amber underline. The underline is one shared element (`layoutId="nav-underline"`) that slides between links, with the active link tracked by IntersectionObserver.
  - Each link's underline grows from left to right on hover.
- **Mobile:** the hamburger icon morphs into an X (two rotating lines). The menu is a full-screen sheet that drops down with a clip-path reveal. Its links stagger in at 60ms each.

### 01 · Hero
- **Layout:** two columns. On the left: an eyebrow chip ("Hyderabad · HR & Compliance"), the H1 "Your Business. **Our Compliance Support.**", the subtext, two CTAs, and a short trust row of ticks (e.g. "GST · PF/ESI · FSSAI · MSME"). On the right: an illustrated composition of floating document cards (GST certificate, payslip, licence) with verified badges.
- **Animations:**
  1. The H1 reveals word by word, each word rising out of an overflow mask (`y:100%→0`, 80ms stagger).
  2. "Our Compliance Support." gets an amber highlighter stroke that draws in behind it (`scaleX 0→1`, origin left, after a 0.3s delay).
  3. The subtext and CTAs fade up after the headline.
  4. The document cards drift in from slightly different angles. After that they **float** on an infinite gentle y-oscillation (±8px, 4–6s, offset per card). On desktop they also tilt slightly with the mouse (parallax via `useMotionValue` + `useTransform`).
  5. Verified badges "stamp" onto the cards: scale 1.4→1, rotate −12°→0, opacity 0→1, after the cards land.
  6. The background is a soft radial gradient blob that slowly drifts, plus a faint grid pattern that fades out at the edges.
  7. A scroll cue chevron bounces at the bottom and fades out once you scroll.
- **CTA micro-interaction:** buttons lift 2px on hover, and the arrow icon slides 4px to the right. Pressing a button shrinks it to `scale 0.97`.

### 02 · About
- **Layout:** a split layout. On the left: a visual (an office or team photo if HV supplies one, otherwise an abstract illustration of document stacks). On the right: a heading, 2–3 short paragraphs, and 3–4 value bullets with check icons.
- **Animations:**
  - The visual is revealed by a mask wiping from left to right (`clip-path: inset(0 100% 0 0) → inset(0 0 0 0)`).
  - The text column fades up, and the bullets stagger in. Each check icon draws its stroke with `pathLength 0→1`.
  - Optional: the image parallaxes slightly within its frame (`useScroll` on the section, y −20px to 20px).
- **Note:** don't add a count-up stats row unless HV gives real figures (years in business, clients served).

### 03 · Services (the main section)
- **Layout:** a section heading, then **filter tabs**: All, HR & Payroll, PF & ESI, Registrations, Licences, Documentation. Below that, a responsive card grid (1, 2 or 3 columns).
- **Each card:** icon tile, title, 1–2 line description, sub-service chips (e.g. GST · MSME/Udyam), and a footer with "Enquire →" plus a WhatsApp icon button.
- **Animations:**
  - Cards stagger in from below (80ms each, `once: true`).
  - Switching tabs: the active tab's pill background slides between tabs (`layoutId="tab-pill"`). The grid uses `AnimatePresence mode="popLayout"` with the `layout` prop, so cards that are filtered out scale/fade away and the rest smoothly re-flow.
  - **Card hover:** the card lifts `y:-6`, its shadow deepens, and the border turns amber. The icon tile's background fills from the bottom up and the icon turns white and rotates slightly. A soft spotlight gradient follows the cursor via CSS variables. The "Enquire" arrow slides right.
  - **Clicking "Enquire"** scrolls smoothly to Contact, pre-selects that service in the form, and briefly pulses the form card's ring.
- **Accessibility:** tabs use shadcn `Tabs`/`ToggleGroup` so they work with the keyboard. Cards are `article` elements with real buttons and links.

### 04 · Why Choose Us
- **Layout:** a dark navy band for visual rhythm. Four feature tiles (Professional assistance, Simplified documentation, Reliable support, Business-focused solutions), each with an icon, a title and one line of text.
- **Animations:**
  - The section background changes from light to navy as it scrolls into view (`useScroll` + `useTransform` on background color). This creates a "chapter change" feel.
  - The tiles stagger in with `scaleIn` (0.95→1 + fade).
  - Each icon sits in a ring that draws itself (SVG circle `pathLength`).
  - Hover: the tile gets a subtle 3D tilt (±6°) and a glare sheen sweeps across.

### 05 · How It Works
- **Layout:** four steps in a horizontal row on desktop and a vertical timeline on mobile. Each step has a numbered circle, an icon, a title and a short line of text.
- **Animations (scroll-linked):**
  - The connecting line between steps **fills as you scroll** (`scaleX` or `scaleY` tied to `scrollYProgress` of the section).
  - When the fill reaches a step, its circle turns from an outlined grey ring into a filled amber circle, its number counts up, and a check badge pops in.
  - The step text fades up as each step activates.
  - At the end there's a CTA: "Start with Step 1 → Choose a service", linking to Services.

### 06 · Contact
- **Layout:** two columns.
  - **Left:** info cards for Phone (`tel:`), WhatsApp (`wa.me` link with prefilled message), Email (`mailto:`) and Office (address plus an embedded Google Map, lazy-loaded, with a static placeholder until it scrolls into view). Add business hours if available.
  - **Right:** the enquiry form (shadcn `Form` + react-hook-form + zod). Fields: Name, Phone (10-digit Indian validation), Email (optional), Service (Select), Message. Add a honeypot field to catch spam bots.
- **Animations:**
  - Info cards slide in from the left one after another. The form card slides in from the right.
  - Each card's icon "rings" on hover: the phone icon wiggles, and the WhatsApp icon gets a pulse ring.
  - Inputs: labels float up on focus, and an amber underline sweeps in. Error messages expand open with a gentle shake of the field (x: 0, −6, 6, −3, 0).
  - Submit button states: idle → **loading** (spinner, width animates) → **success** (button morphs into a teal check circle, the form fades out, and a "Thank you — we'll call you within 1 business day" panel scales in with an "Also message us on WhatsApp" button). Errors show a toast (shadcn `Sonner`).

### 07 · Footer
- **Layout:** a top CTA strip ("Need help with compliance? Talk to us today" + WhatsApp and Call buttons), then four columns: brand and short blurb, Services links, Quick links, and Contact with social icons. Finally a bottom bar with © 2026 HV Consultancy, Hyderabad, and Privacy (a simple static note).
- **Animations:**
  - The CTA strip has a slowly moving gradient (`background-position` loop, 12s).
  - The columns stagger in on view.
  - Link hover: the text shifts 4px right and an arrow fades in. Social icons lift and fill with brand color on hover.
  - "Back to top" button: a circular button with a progress ring that tracks scroll. Clicking it smooth-scrolls to the top.

### Floating WhatsApp button (global)
- Bottom-right, shown after you scroll past the hero (scale/fade in).
- An idle "ping" ring pulses every 4s. On desktop, a tooltip "Chat with us" slides out on hover.
- Respects reduced motion: no pulse.

---

## 5. File structure

```
src/
  main.tsx, App.tsx, index.css            # Tailwind v4 + theme tokens
  lib/motion.ts                           # shared variants/eases
  lib/site.ts                             # phone, WhatsApp, email, address, socials (single source)
  data/services.ts                        # typed service catalogue (only real services)
  components/ui/                          # shadcn: button, card, tabs, form, input, select, textarea, sonner, sheet
  components/common/Reveal.tsx, SectionHeading.tsx, ScrollProgress.tsx, WhatsAppFab.tsx, BackToTop.tsx
  components/sections/Header.tsx, Hero.tsx, About.tsx, Services.tsx, WhyUs.tsx, Process.tsx, Contact.tsx, Footer.tsx
  hooks/useActiveSection.ts, useScrollDirection.ts
  lib/enquiry.ts                          # submit handler (Supabase or form service)
```

---

## 6. Phases

| Phase | Work | Size |
|---|---|---|
| **1. Scaffold** | Vite React-TS, Tailwind v4, shadcn init, Motion, lucide, react-hook-form + zod, fonts, theme tokens, `site.ts` / `services.ts` | S |
| **2. Static layout** | Build all 8 sections without motion, mobile-first. Semantic HTML and anchor IDs | M |
| **3. Motion system** | `motion.ts`, `<Reveal>`, MotionConfig, scroll progress, header behaviors | S |
| **4. Section animations** | Hero choreography, Services filter + hover, Process scroll-fill, Why-Us colour shift, Contact form states, footer | M–L |
| **5. Conversion wiring** | WhatsApp prefill links, tel/mailto, Enquire → form preselect, form submission + toasts | S–M |
| **6. SEO & polish** | Meta/OG tags, `LocalBusiness` JSON-LD (Hyderabad), favicon, sitemap/robots, lazy map, image optimisation | S |
| **7. QA** | Lighthouse (target ≥90 on all four), reduced-motion check, keyboard nav, 360px → 1440px screens, deploy (Vercel) | S |

**Total complexity: MEDIUM**, about 2–3 focused days of build time.

---

## 7. Risks

| Risk | Level | Mitigation |
|---|---|---|
| Too much animation feels gimmicky for a compliance brand | **Medium** | Keep motion calm and play each reveal once. The only looping effects are the hero float and the WhatsApp pulse. |
| Real business details aren't available yet | **High** | Keep everything in `site.ts` with obvious placeholders, and don't launch until they're filled in |
| Inventing stats or testimonials | **High** | Leave them out until HV supplies real ones |
| Form spam / no storage | Medium | Honeypot field + zod validation, plus Supabase row-level security that allows inserts only, or a form service |
| Mobile performance (map, animations) | Medium | Lazy-load the map, use `LazyMotion`, only animate transform/opacity, turn off parallax and tilt on touch screens |
| Accessibility of animated content | Low | `reducedMotion="user"`, visible focus rings, AA contrast (amber on navy passes; avoid amber text on white) |

---

## 8. Decisions needed

1. **Enquiry backend:**
   - (a) **Supabase** `enquiries` table (you can read submissions in the Supabase dashboard).
   - (b) An email form service such as Web3Forms/Formspree (each submission goes straight to email, no database).
   - (c) The form just opens WhatsApp with the details prefilled.

   Recommendation: **(b) plus the WhatsApp button**. It's the simplest, needs no database, and enquiries land in the inbox right away.
2. **Business details:** phone, WhatsApp number, email, office address, hours, social links. Placeholders are fine for now.
3. **Logo and brand colours:** supplied, or use the navy/amber palette above?
4. **Photos:** real office or team photos, or illustrations only?

---

**Status:** waiting for confirmation before implementation.
