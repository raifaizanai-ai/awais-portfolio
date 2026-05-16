# Frontend Design Skill

Design every page like a $10M premium SEO founder website.

## Design Philosophy

- Avoid generic AI-looking design.
- Use premium dark theme: black, deep navy, emerald, cyan, gold.
- Use large cinematic headings.
- Use 8px spacing system.
- Use strong visual hierarchy.
- Use premium fonts: Sora/Space Grotesk for headings, Inter/Manrope for body.
- Use glassmorphism cards, glow effects, animated borders, and soft shadows.
- Use Framer Motion for scroll reveal, stagger animation, hover effects, page transitions.
- Use Three.js only for hero 3D SEO network/globe effects.
- Make mobile responsive and premium.
- Add strong CTA buttons.
- Make UI feel like Awwwards, Apple, Stripe, Linear, Vercel, and Spline style.

## Stack
- Next.js 16 App Router · TypeScript · Tailwind CSS 4
- Framer Motion 12 · GSAP 3 · React Three Fiber v9 · Drei v10
- Lenis 1.x smooth scroll · lucide-react v1.x

## Brand colors
```
Emerald:    #10b981  (primary)
Cyan:       #06b6d4  (secondary)
Gold:       #f59e0b  (accent)
Purple:     #a78bfa  (accent 2)
Background: #050810
Surface:    #0d1117
Muted text: #6b7280
Body text:  #9ca3af
```

## Fonts
- Heading: `var(--font-space-grotesk)` via `style={{ fontFamily: 'var(--font-space-grotesk)' }}`
- Body: `var(--font-inter)` (default)
- Mono: `var(--font-jetbrains-mono)`

## CSS utility classes (globals.css)
| Class | Purpose |
|---|---|
| `.glass` | Standard glassmorphism |
| `.glass-premium` | Enhanced glass with saturate + inner glow |
| `.gradient-text` | Animated 4-color gradient text |
| `.gradient-text-static` | Static emerald→cyan gradient text |
| `.shimmer-text` | Holographic sweep animation |
| `.animated-border` | Glowing border on hover |
| `.border-pulse` | Pulsing border glow keyframe |
| `.card-shine` | Light sweep on hover |
| `.neon-emerald/cyan/gold` | text-shadow neon glow |
| `.grid-bg` | Subtle emerald grid lines |
| `.scanlines` | Repeating scanline overlay (::after) |
| `.section-padding` | `py-28` standard section spacing |
| `.stat-glow` | `drop-shadow` filter on stat numbers |

## Critical technical rules

### Tailwind CSS 4
- `@import 'tailwindcss'` in globals.css — no `tailwind.config.js`
- Custom tokens in `@theme inline {}` blocks

### lucide-react v1.x
- NO `Linkedin` icon — use `LinkedInIcon` from `@/components/ui/Icons.tsx`

### Three.js / R3F
- Always `dynamic()` import with `ssr: false` for Canvas components
- `<line>` JSX conflicts with SVGLineElement — cast refs: `el as unknown as THREE.Line`
- Use `dpr={[1, 1.5]}` on Canvas for performance
- Disable heavy 3D on mobile with `hidden sm:block`

## File structure
```
app/
  layout.tsx            Root layout — fonts, providers, CustomCursor
  globals.css           Tailwind 4 + all utility classes
  page.tsx              Home
  ecosystem/page.tsx    → EcosystemPage
  blog/page.tsx         → BlogPage
  contact/page.tsx      → ContactPage

components/
  3d/
    SEOGlobe.tsx        Hero globe — rings, halos, data pulses, particles
    EcosystemOrbit.tsx  Ecosystem 3D solar system
  layout/
    Navbar.tsx
    Footer.tsx
  loading/
    LoadingScreen.tsx
  pages/
    EcosystemPage.tsx
    BlogPage.tsx
    ContactPage.tsx
  providers/
    LenisProvider.tsx
  sections/
    Hero · About · Expertise · SEOSystem · OutreachProcess
    Monetization · GrowthRoar · Results · EcosystemPreview
    BlogPreview · ContactCTA
  ui/
    AnimatedText.tsx    AnimatedText + FadeIn
    Button.tsx          Magnetic button
    CustomCursor.tsx    Dot + ring + aura (desktop only)
    GlowCard.tsx        3D tilt card
    Icons.tsx           LinkedInIcon
    ScrollProgress.tsx
```
