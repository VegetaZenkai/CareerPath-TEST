# Career Path Portfolio

A modern, interactive portfolio presentation showcasing career trajectory, SWOT analysis, and brand audit work.

## Features

- **Career Page**: Target roles, studios, skills, and action plan
- **SWOT Analysis**: Strategic framework visualization
- **Nemesis Brand Audit**: In-depth case study and rebrand proposal
- Custom cursor effects
- Glass morphism UI design
- Smooth scroll navigation
- Print/PDF export support

## Tech Stack

- React 18
- TypeScript
- Vite
- Tailwind CSS
- React Router
- Lucide React (icons)

## Getting Started

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

### Build

```bash
npm run build
```

### Preview Production Build

```bash
npm run preview
```

## Project Structure

```
src/
├── components/
│   ├── career/          # Career page components
│   ├── swot/            # SWOT analysis components
│   ├── nemesis/         # Nemesis brand audit components
│   └── shared/          # Shared components (Layout, Pagination, etc.)
├── pages/               # Page components
├── schemas/             # JSON schemas (CareerGoal.json)
├── utils/               # Utility functions
├── App.tsx              # Main app component with routing
├── main.tsx             # Entry point
└── index.css            # Global styles
```

## Schema

The project includes a `CareerGoal` JSON schema located at `src/schemas/CareerGoal.json` for defining career goals with categories, priorities, and descriptions.

