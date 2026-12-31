# Matchita Data Story - Project Guidelines

## Project Structure
- **Story Page**: `src/pages/Story.vue` (main narrative page)
- **Components**: Vue 3 with Composition API, TypeScript
- **Build**: Vite with TypeScript
- **Charts**: Chart.js and vue-chartjs
- **Routing**: Vue Router for client-side navigation
- **Styling**: CSS custom properties (CSS variables) in `src/styles/tokens.css`
- **Fonts**: Fraunces (serif for headlines), DM Sans (sans-serif for body)

## Design Foundation (Landing Page Redesign - Dec 29)

### Color Palette
All colors are defined as CSS custom properties in `src/styles/tokens.css`:
- **Primary**: `--forest` (#2F4A2A), `--deep` (#22371F), `--leaf` (#517545)
- **Background**: `--cream` (#FAF6EC), `--pale` (#E4EDD3), `--sand` (#E6DDCF)
- **Accents**: `--matcha` (#B9CF9A), `--guava` (#F5B5A8), `--mango` (#F8C765)
- **Alert**: `--brick` (#B23A2A), `--brick-dark` (#8F2A1C)
- **Utility**: `--body` (#4A5A45), `--line` (#75806B), `--white` (#FFFFFF)
- **Shop Gradient** (5 shops, bottom to top): `--shop-1` through `--shop-5`

### Typography

**Section Headlines** (h2):
- Font: Fraunces, 700 weight
- Size: `clamp(36px, 4.6vw, 64px)`
- Line-height: 1.06
- Letter-spacing: -0.015em
- Max-width: 17 characters (text-wrap: balance)

**Big Numbers**:
- Font: Fraunces, 700 weight
- Size: `clamp(96px, 14vw, 208px)`
- Line-height: 0.9
- Letter-spacing: -0.04em

**Body Text** (p, all text):
- Font: DM Sans
- Size: 18px
- Line-height: 1.6
- Max-width: 52 characters
- Color: `--body`

**Chart Text**: Minimum 13px (never smaller)

### Text Color Pairs (WCAG AA Compliant)
- **On cream, white, or pale**: forest or body. Brick also allowed on cream.
- **On matcha, guava, mango, or sand**: deep. Brick-dark also allowed on matcha and mango.
- **On forest**: white or matcha
- **On deep**: white or guava
- **Never**: white on matcha/guava/mango; matcha on white/cream; brick on guava
- **Graph shapes**: Minimum 3:1 contrast against background. Pale shapes get 1.5-2px deep outline.

### Keyboard Focus (Everywhere)
- Outline: 3px solid `--deep`
- Outline-offset: 2px
- Box-shadow: `0 0 0 7px white` (shows on any color)

## Stack (Preserved)
- Vue 3 (Composition API)
- TypeScript
- Vite
- Chart.js for data visualization
- Vue Router
- Vercel middleware for password protection
- SPA routing via vercel.json

## Development
- CSS tokens import globally from `src/styles/tokens.css`
- Use CSS custom properties throughout components
- Typography uses clamp() for fluid sizing
- All interactive elements must have visible focus states
- Minimum text size in charts is 13px

## Ways of Working: Design Implementation

### How to brief me on a design task
1. **Show, don't describe** — Share screenshots, links, or Figma files. Visual reference beats prose.
2. **Define "done"** — Is this a pixel-perfect match to a mockup, or following the design system? Should I test in-browser?
3. **Rank competing goals** — If accessibility, aesthetics, and performance could conflict, what matters most?
4. **Specify interactions** — Hover/focus/active states, animations, loading states, edge cases. Static mockups miss these.
5. **Call out uncertainties** — If you're unsure about a detail, say so. That saves rework later.

### What I commit to doing
- **Ask clarifying questions upfront** — I'll describe what I'm about to do so you can catch assumptions before I code.
- **Test in-browser** — For visual/interactive work, I'll run the app and verify it looks and works right, not just assume.
- **Link to the design system** — I'll reference tokens and patterns from this document explicitly in my implementation.
- **Describe the issue, not the fix** — When you spot a problem, describe what's visually wrong ("too much space here", "this text is blurry") and I'll know what to investigate.

### Verification checklist (before I say a design task is done)
- [ ] Does it match the design system tokens (colors, typography, spacing)?
- [ ] Does it work on mobile, tablet, and desktop?
- [ ] Do all interactive states have proper focus outlines?
- [ ] Have I tested it in-browser in the actual app (not just in code)?
- [ ] Does it pass the WCAG AA color contrast rules?
- [ ] Is the minimum text size correct (13px for charts, 18px for body)?
