# RAW — Rishi Architectural Workshop Website Design

Date: 2026-08-26
Status: Approved

## 1. Overview

A modern marketing website for RAW (Rishi Architectural Workshop), a pan-India
architectural practice founded in 2026 by Rishi Shrivastava. Tagline:
"Creating and Building the Change". The site tells the studio's story through
scroll-driven motion, luxury-minimal dark aesthetics, and a red accent.

## 2. Brand System

- **Brand colors:** Black (`#0A0A0A`), charcoal greys, white, with a red hint
  (`#E11D2A`-ish) as the single accent. User dislikes green/yellow/purple/pink
  — never use them.
- **Fonts:** Editorial display serif for headlines (e.g. Cormorant Garamond /
  Playfair Display) paired with a clean sans (e.g. Inter / Manrope) for body.
- **Interior styles reflected:** Timeless, Mid-century, Minimalist,
  Contemporary.
- **Tone:** Confident, minimal, meaningful, future-focused.

## 3. Information Architecture (Hybrid)

### Pages

1. **Home (one-page scroll)**
   - Sticky nav with scroll progress + preloader
   - Hero — tagline "Creating and Building the Change"
   - Philosophy / About RAW
   - Core Values (6)
   - Services (6): Residential, Commercial, Interior, Exterior, Renovation,
     Consultation
   - Featured Portfolio (teaser)
   - Process / Approach
   - Careers teaser (links to Careers page)
   - Contact / Lead form
2. **Portfolio** — gallery of projects with filtering, project spotlight rows
3. **Careers** — open roles, culture, join form

### Navigation

- Nav: Work, Services, About, Careers, Contact, plus "Start a Project" CTA.
- Footer: brand, services, links, contact, socials, copyright.

## 4. Tech Stack

- React 18 + Vite
- Tailwind CSS (v3) for styling
- GSAP + ScrollTrigger for scroll-driven animations
- Framer Motion for micro-interactions and page transitions
- react-router-dom for routing (HashRouter or BrowserRouter per hosting)
- Vite `server.allowedHosts` includes `.monkeycode-ai.live`

## 5. Motion Design

- **Preloader:** brand monogram animation.
- **Scroll progress bar** fixed at top.
- **Hero:** staggered text reveal + parallax image.
- **Sections:** fade/slide reveals via ScrollTrigger, text line reveals,
  horizontal marquee of values/services, parallax images.
- **Micro-interactions:** Framer Motion for nav hover, magnetic buttons, card
  hovers, page transitions.

## 6. Components

- `Navbar` (fixed, transparent → solid on scroll)
- `Footer`
- `Preloader`
- `ScrollProgress`
- `Hero`
- `Marquee`
- `SectionHeading` (reveal animation)
- `ValuesGrid`
- `ServicesList`
- `ProjectCard`
- `ProcessSection`
- `CareersTeaser`
- `ContactForm` (lead form)
- Page components: `Home`, `Portfolio`, `Careers`

## 7. Content Notes

- All company copy taken from the brief (mission, vision, values, services,
  story).
- Images: premium architectural stock placeholders (dark, minimal, luxury),
  swappable later with real project photos.
- Features requested: Leads (contact form), Portfolio, Careers, Contact Form,
  Project Gallery. Excluded: Blog, Booking, WhatsApp, Maps, Testimonials.

## 8. Success Criteria

- Responsive across mobile/tablet/desktop.
- Smooth GSAP scroll animations with no layout shift.
- All links/pages functional; contact form validates input.
- Preview accessible via `*.monkeycode-ai.live`.
