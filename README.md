# Nikki Chaurasia — Developer Portfolio

Personal portfolio website for **Nikki Chaurasia** (**Full-Stack AI Engineer | MERN Stack Developer**), built with React, Vite, Tailwind CSS, and Framer Motion.

- **Live Portfolio:** https://portfolio-website-nikki.netlify.app/
- **GitHub:** https://github.com/nikkich422
- **LinkedIn:** https://www.linkedin.com/in/nikki-chaurasia/
- **Email:** nikkichaurasia422@gmail.com

---

## Overview & Highlights

- **Editorial Light Theme:** Warm paper palette (`#FAF9F6`, `#F3F0EA`, `#FFFFFF`), charcoal ink (`#18181B`), hairline dividers (`#E4E0D8`), and a burnt-terracotta accent (`#9A3412` / `#B45309`).
- **Typography:** Pairs **Newsreader** (editorial serif headings) with **Inter** (body copy) and **JetBrains Mono** (section indices, dates, and technical tags).
- **Accessible Motion:** Subtle page-load staggers, once-only scroll reveals, animated navigation underline (`layoutId`), smooth-scrolling links, and `prefers-reduced-motion` support via `<MotionConfig reducedMotion="user">` and CSS media rules.
- **Resilient Media Handling:** All portraits, logos, and project screenshots use `SafeImage` with explicit dimensions, fixed aspect-ratio frames, lazy loading for below-the-fold assets, and error fallbacks.

---

## Portfolio Sections

1. **Hero (`#home`)** — Editorial masthead, headline (*"Building Scalable Web Applications & Intelligent AI-Powered Products."*), profile portrait, introduction, focus note, and key highlights (`2+ Years`, `350+ DSA`, `20% · 30%` optimizations).
2. **About & Education (`#about`)** — Engineering perspective alongside academic qualifications:
   - **Master of Computer Applications (MCA)** — Lakshmi Narain College of Technology, Bhopal (Aug 2022 – Jun 2024 · `CGPA: 8.74`)
   - **Bachelor of Science (Computer Science)** — Govt. Maharaja Chhatrashal College, Chhatarpur, MP (2019 – 2022 · `Percentage: 70.6%`)
3. **Experience (`#experience`)** — **MERN Stack Developer at OSWAL** (July 2024 – Present · Indore, MP), highlighting REST API design, JWT/RBAC authentication, `20%` API response optimization via MongoDB indexing, and `30%` frontend load-time improvement.
4. **Technical Skills (`#expertise`)** — Full-Stack MERN specification matrix (Languages, Frontend, Backend & Auth, Databases, Tools & Hosting) paired with verified AI Engineering capabilities (OpenRouter `gpt-4o-mini`, prompt engineering, `pdfjs-dist` resume parsing, Web Speech API STT/TTS, automated evaluation, and `jsPDF` reporting).
5. **Selected Projects (`#projects`)**:
   - **AI InterviewIQ** *(Flagship)* — AI-powered mock interview platform ([Live Demo](https://ai-interview-agent-1-4xaq.onrender.com/) · [GitHub](https://github.com/nikkich422/AI-Interview-Agent))
   - **Brain Store** — Full-stack MERN e-commerce platform ([Live Demo](https://brain-store-ecommerce-app.netlify.app/) · [GitHub](https://github.com/nikkich422/Brain-Store))
   - **Foody Zone** — API-integrated food ordering app ([Live Demo](https://food-ordering-react-app-by-nikki422.netlify.app/) · [GitHub](https://github.com/nikkich422/food-Ordering-reactapp))
   - **Additional Web Applications** — **Streamify**, **NetflixGPT**, **News Portal**, and **Crypto Converter**.
6. **Achievements (`#achievements`)** — DSA milestones (`350+` problems solved, GeeksforGeeks Top 10 institute rank), performance gains, and profile links for GitHub, LeetCode, and GeeksforGeeks.
7. **Contact (`#contact`)** — Minimal contact directory with one-click email copy, LinkedIn, GitHub, phone, and location.

---

## Tech Stack

- **Framework & Build:** React `^18.2.0`, Vite `^5.2.0`
- **Routing:** React Router DOM `^6.23.1`
- **Styling:** Tailwind CSS `^3.4.3`, PostCSS, Autoprefixer
- **Animations & Icons:** Framer Motion `^11.2.4`, React Icons `^5.2.1`
- **Linting:** ESLint `^8.57.0` with `eslint-plugin-react`, `eslint-plugin-react-hooks`, `eslint-plugin-react-refresh`

---

## Project Structure

```text
vite-project/
├── index.html
├── package.json
├── tailwind.config.js
├── vite.config.js
├── public/
│   ├── favicon.svg
│   ├── favicon.ico
│   └── Images/                 # Profile photo, project screenshots, and logos
└── src/
    ├── App.jsx                 # Router setup and root layout
    ├── App.css                 # Tailwind directives, editorial link & reduced-motion styles
    ├── Components/
    │   ├── NavBar.jsx          # Sticky header with active-section indicator
    │   ├── DrawerNav.jsx       # Portal-mounted accessible mobile drawer
    │   ├── Home.jsx            # Single-page section composition
    │   ├── Hero.jsx            # Editorial hero with profile portrait
    │   ├── About.jsx           # Background narrative & Education transcript
    │   ├── Experience.jsx      # Work experience section
    │   ├── ExperienceCard.jsx  # Role breakdown & metrics
    │   ├── Expertise.jsx       # Full-Stack & AI Engineering skills
    │   ├── Projects.jsx        # Flagship AI InterviewIQ + other project spreads
    │   ├── Achievements.jsx    # Milestones & coding profiles
    │   ├── AchievementCard.jsx # Coding profile row
    │   ├── Contact.jsx         # Minimal contact directory
    │   ├── Education.jsx       # Standalone /education route view
    │   ├── EducationCard.jsx   # Standalone education card
    │   ├── Footer.jsx          # Site footer
    │   ├── BackToTop.jsx       # Floating scroll-to-top button
    │   ├── MotionPrimitives.jsx# Reveal, StaggerGroup, StaggerItem helpers
    │   ├── SafeImage.jsx       # Image component with error fallback
    │   ├── SectionHeader.jsx   # Numbered editorial section headings
    │   └── Error.jsx           # 404 fallback route
    └── Utils/
        ├── homepage.js         # Profile identity, navigation & skill data
        ├── Project.js          # Flagship, featured & archive project data
        ├── ExperienceData.js   # Work experience data
        ├── EducationData.js    # MCA & B.Sc. education details
        ├── AchievementData.js  # Highlights & coding profile links
        └── motionConfig.js     # Shared animation easing curve
```

---

## Getting Started

Run commands from the `vite-project` directory:

```bash
# Install dependencies
npm install

# Start local development server
npm run dev

# Run ESLint (zero warnings enforced)
npm run lint

# Build production bundle
npm run build

# Preview production build locally
npm run preview
```
