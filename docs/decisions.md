# Design Decisions

## Landing Page Redesign (Dec 29, 2026)

### Overview
The Story page is being redesigned from a simple beat-driven narrative to an editorial landing page with full-width color blocks, photo integration, and interactive data visualizations.

### Design Foundation (Prompt 1 - Complete)
- **Color System**: 14-color palette designed for editorial layout and data visualization
  - Primary colors: forest, deep (darkest), leaf, matcha (medium green)
  - Backgrounds: cream (off-white), pale, sand
  - Accents: guava (peach), mango (yellow), brick (red)
  - 5-color shop gradient for consistent charting
  
- **Typography Approach**: Fraunces serif for headlines and large numbers, DM Sans for all other text
  - Responsive headline sizing using clamp() for all screen sizes
  - Consistent body text at 18px with 1.6 line-height
  - Chart text never below 13px for accessibility
  
- **Accessibility First**: 
  - All text color combinations pass WCAG AA (4.5:1 for normal, 3:1 for large)
  - Graph shapes minimum 3:1 contrast against backgrounds
  - Keyboard focus rings visible on all colors (3px deep outline + 7px white shadow)
  - Pale background shapes get 1.5-2px deep outline for shape definition

### Next Steps (Prompts 2-14)
1. Create reusable components (ColorBlock, StoryPhoto, BigStat)
2. Build top navigation, hero section, stat band
3. Restructure story sections with new layout
4. Add photo integration and responsive image handling
5. Implement interactive data visualizations
6. Add micro-interactions and animations
7. Full accessibility audit and optimization
8. Photo optimization and final cleanup

### Technology Stack (Unchanged)
- Vue 3 + TypeScript + Vite
- Chart.js for data visualization
- Vue Router for navigation
- Vercel deployment with middleware auth
