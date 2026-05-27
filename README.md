# Code Complexity Analyzer

A premium, single-page **Code Complexity Analyzer** built with React, Vite, Tailwind CSS, Framer Motion, Recharts, and Monaco Editor. Inspired by developer tools like Cursor, Vercel, Linear, and GitHub Copilot.

![Dark futuristic UI with split editor and analytics dashboard](https://img.shields.io/badge/React-19-61DAFB?style=flat-square&logo=react)
![Vite](https://img.shields.io/badge/Vite-8-646CFF?style=flat-square&logo=vite)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-4-38B2AC?style=flat-square&logo=tailwind-css)

## Features

- **Split-screen layout** — Resizable 60/40 editor + dashboard panels
- **Monaco Editor** — Syntax highlighting, minimap, auto-closing brackets, 5 languages
- **Frontend analysis engine** — Time/space complexity, cyclomatic complexity, nesting depth, LOC, readability & maintainability scores
- **Interactive dashboard** — Glassmorphism metric cards, Recharts bar/radar/pie/line charts
- **AI-style insights** — Contextual recommendations from analysis results
- **Premium UX** — Animated background, particles, keyboard shortcuts, drag-and-drop upload, PDF export

## Quick Start

```bash
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

### Build for production

```bash
npm run build
npm run preview
```

## Keyboard Shortcuts

| Shortcut | Action |
|----------|--------|
| `Ctrl + Enter` | Analyze code |
| `Ctrl + L` | Clear editor |

## Supported Languages

- JavaScript
- TypeScript
- Python
- Java
- C++

## Project Structure

```
src/
├── animations/       # Framer Motion variants
├── charts/           # Recharts visualizations
├── components/
│   ├── background/   # Animated grid & particles
│   ├── common/         # Shared UI (Button, Logo, etc.)
│   ├── dashboard/      # Metrics, insights, skeletons
│   └── editor/         # Monaco editor & toolbar
├── data/             # Sample code & language config
├── hooks/            # Analysis, shortcuts, typing stats
├── layouts/          # Resizable split layout
├── services/         # Analysis orchestration
└── utils/            # Analyzer engine, PDF export, file helpers
```

## Tech Stack

- [React](https://react.dev/) + [Vite](https://vitejs.dev/)
- [Tailwind CSS v4](https://tailwindcss.com/)
- [Framer Motion](https://www.framer.com/motion/)
- [Recharts](https://recharts.org/)
- [@monaco-editor/react](https://github.com/suren-atoyan/monaco-react)
- [react-hot-toast](https://react-hot-toast.com/)
- [react-resizable-panels](https://github.com/bvaughn/react-resizable-panels)
- [jspdf](https://github.com/parallax/jsPDF) + [html2canvas](https://html2canvas.hertzen.com/) for PDF export

## Analysis Notes

Complexity estimation runs entirely in the browser using regex and lightweight heuristics — no backend required. Results are approximations suitable for learning and quick code review, not formal static analysis.

## License

MIT
