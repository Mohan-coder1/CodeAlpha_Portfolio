# Mohan A. — Interactive 3D Developer Portfolio (`CodeAlpha_Portfolio`)

A futuristic, responsive 3D developer portfolio built with **React**, **TypeScript**, **Vite**, **Three.js / React Three Fiber**, **Framer Motion**, **GSAP**, and **Tailwind CSS**.

---

## Profile Overview

- **Name:** Mohan A.
- **Education:** M.Tech – Computer Science and Engineering (Second Year)
- **College:** St. Joseph's College of Engineering, OMR, Chennai.
- **Career Interest:** Python Backend Development *(Currently learning Python Backend Development)*
- **Confirmed Skills:** `C`, `C++`, `Python`, `Object-Oriented Programming (OOP)`
- **Email:** [mohandmi0098@gmail.com](mailto:mohandmi0098@gmail.com)
- **GitHub:** [github.com/Mohan-coder1](https://github.com/Mohan-coder1)
- **LinkedIn:** [linkedin.com/in/mohan-a-215924381](https://www.linkedin.com/in/mohan-a-215924381)

---

## Key Features

- **Real Interactive 3D Hero Scene (Three.js + R3F):** Procedural Quantum Core with faceted geodesic core, tri-axial gyroscopic orbital rings, floating geometric polyhedra, particle constellation, pointer parallax, click pulse shockwave, and scroll-reactive camera rig.
- **WebGL Graceful Fallback:** Automatic WebGL availability & context-loss detection plus an interactive HUD toggle (`Hero3DFallback`).
- **Performance Optimizations:** Lazy-loaded 3D canvas (`React.lazy` + `Suspense`), `IntersectionObserver` frameloop pausing when off-screen, chunk splitting in `vite.config.ts`, and `prefers-reduced-motion` support.
- **Portfolio Sections:**
  1. **Home** — Full-screen interactive 3D hero with animated text and CTAs.
  2. **About Me** — Second-year M.Tech CSE overview, neutral profile photo placeholder, and core focus areas.
  3. **Skills** — Confirmed skills (`C`, `C++`, `Python`, `Object-Oriented Programming (OOP)`) plus current learning track in Python Backend Development.
  4. **Projects** — Showcases **RIPPLEOS – Consequence Simulation Platform**, **Simple Budget Planner**, and **Advanced Scientific Calculator**.
  5. **Education** — GSAP ScrollTrigger animated timeline for M.Tech CSE (Second Year) at St. Joseph's College of Engineering, OMR, Chennai.
  6. **Certifications** — Credential entries for Infosys Springboard – Java Fundamentals, Coursera (exact title pending), and NASSCOM / FutureSkills Prime – Python Development, with clean certificate placeholders.
  7. **Resume** — Profile snapshot with automatic build-time detection for `public/resume/Mohan_A_Resume.pdf`.
  8. **Contact** — Working Email, GitHub, and LinkedIn links plus a validated frontend-only contact form.

---

## Featured Projects

1. **RIPPLEOS – Consequence Simulation Platform**
   - Separate frontend (`React`, `TypeScript`) and backend (`Python`, `PostgreSQL`) architecture.
   - GitHub: [Mohan-coder1/RIPPLEOS-Consequence-Simulation-Platform](https://github.com/Mohan-coder1/RIPPLEOS-Consequence-Simulation-Platform)
2. **Simple Budget Planner**
   - Personal budget management application with `Accounts`, `Expenses`, `Income`, `Budgets`, `Goals`, and `Dashboard` modules (`React`, `Vite`, `Django REST Framework`, `PostgreSQL`).
3. **Advanced Scientific Calculator**
   - Responsive scientific calculator (`HTML`, `CSS`, `JavaScript`) with scientific/arithmetic operations, keyboard support, `DEG`/`RAD` modes, calculation history, and multiple themes.
   - GitHub: [Mohan-coder1/CodeAlpha_Calculator](https://github.com/Mohan-coder1/CodeAlpha_Calculator)
   - Live Demo: [mohan-coder1.github.io/CodeAlpha_Calculator](https://mohan-coder1.github.io/CodeAlpha_Calculator/)

---

## Installation & Local Development

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Type check
npm run lint

# Build production bundle
npm run build

# Preview production build
npm run preview
```

---

## Adding Your Photo, Certificates, and Resume PDF

- **Resume PDF:** Place your PDF at `public/resume/Mohan_A_Resume.pdf` and rebuild.
- **Profile Photo & Certificate Images:** Add assets under `public/images/` and wire them into `src/data/portfolioData.ts` / `AboutSection.tsx`.
