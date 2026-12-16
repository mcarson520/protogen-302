# Matchita Data Story

A modern data visualization and storytelling project built with Vue 3, Vite, TypeScript, and Chart.js.

## Features

- ⚡ **Vite** - Next generation frontend tooling
- 🖖 **Vue 3** - The Progressive JavaScript Framework
- 📘 **TypeScript** - Type-safe development
- 📊 **Chart.js & Vue-ChartJS** - Beautiful data visualizations
- 🎨 **Design System** - Reusable components with CSS variables
- 🎯 **Custom CSS** - No UI library bloat, full customization control

## Project Structure

```
src/
├── components/
│   └── ui/           # Reusable base components
├── data/             # Mock data and data utilities
├── styles/
│   ├── global.css    # Global styles and resets
│   └── tokens.css    # Design tokens (colors, spacing, typography)
├── App.vue           # Root component
└── main.ts           # Entry point
```

## Getting Started

### Prerequisites

- Node.js 16+ and npm

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

The app will be available at `http://localhost:5173`

### Build

```bash
npm run build
```

Builds the project for production to the `dist` directory.

### Preview

```bash
npm run preview
```

Locally preview the production build.

## Design System

The project includes a comprehensive design system built entirely with CSS variables:

- **Tokens**: Colors, typography scales, spacing, border radius, shadows
- **Components**: AppButton, AppCard, StatTile, Chip, ToggleGroup, RangeSlider

All components use tokens and can be customized by modifying `src/styles/tokens.css`.

## License

MIT License - see the LICENSE file for details.
