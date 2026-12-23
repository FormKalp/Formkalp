# FORMKALP

Website and interactive lab workspace for **FORMKALP** (`v1.3.4`) — built with Next.js 14, React 18, TypeScript, and Tailwind CSS.

## Tech Stack

- **Framework:** Next.js 14 (`next ^14.2.15`)
- **UI:** React 18, Tailwind CSS 3, Lucide Icons, Framer Motion, AOS
- **Language:** TypeScript 5

## Getting Started

Install dependencies and run the development server:

```bash
npm install
npm run dev
```

The app runs locally at [http://localhost:10092](http://localhost:10092).

### Available Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start Next.js dev server on port `10092` |
| `npm run build` | Create an optimized production build |
| `npm start` | Serve the production build on port `10092` |

## Project Structure

```text
.
├── app/
│   ├── globals.css
│   ├── layout.tsx
│   ├── page.tsx                 # Main FORMKALP site
│   ├── lab/page.tsx             # Standalone /lab workspace (?tool=play|studio|contour|katha)
│   └── styles/
│       └── formkalp-unified.css
├── components/
│   ├── Footer.tsx
│   ├── FormLabSection.tsx
│   ├── Header.tsx
│   ├── HomeSection.tsx
│   ├── LazyRchitectSection.tsx
│   ├── LoaderAndControls.tsx
│   ├── ManifestoSection.tsx
│   ├── ManufacturingSection.tsx
│   ├── ScriptsLoader.tsx
│   └── StoreSection.tsx
├── public/
│   ├── contour-studio-source.json
│   ├── images/
│   ├── scripts/
│   └── videos/
├── next.config.mjs
├── package.json
├── tailwind.config.js
└── tsconfig.json
```

## Notes

- Standalone `/lab` supports four tools via the `?tool=` query parameter: `play`, `studio`, `contour`, and `katha`.
- `node_modules/`, `.next/`, `*.tsbuildinfo`, `next-env.d.ts`, and local environment files are excluded via `.gitignore`.
