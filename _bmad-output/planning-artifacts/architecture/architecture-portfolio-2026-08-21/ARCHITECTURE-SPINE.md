---
title: "Technical Architecture Spine - Developer Portfolio"
status: final
created: 2026-08-21
updated: 2026-08-21
---

# Technical Architecture Spine: Developer Portfolio (RAHAMADULLA.M)

## 1. Architectural Paradigm
**Component-Driven Single Page Application (SPA)** built with React 18+ and Tailwind CSS v3+. 

The application utilizes a declarative, modular component hierarchy with local and context-based state management, smooth scrolling, intersection observers for active section highlighting and reveal animations, and zero heavy external runtime dependencies.

---

## 2. Invariants & Architecture Decisions (ADs)

### AD-1: Technology Stack & Build Engine
- **Decision:** React.js (Vite build tool) with Vanilla Tailwind CSS.
- **Binds:** Component architecture, CSS utility classes, module bundling.
- **Prevents:** Heavy UI framework bloat (e.g. Bootstrap/Material UI), slow cold-start builds, or unnecessary jQuery/DOM manipulation libraries.
- **Rule:** All styling MUST use standard Tailwind CSS classes or custom HSL design tokens declared in `index.css`. No inline style objects except for dynamic layout calculations.

### AD-2: Layout System & Glassmorphism Aesthetic
- **Decision:** Fixed Header + Vertical Section Stack + Glassmorphism Surface Pattern.
- **Binds:** Layout structure, scroll container, card component styling.
- **Prevents:** Visual inconsistency across cards, layout shifts during scroll.
- **Rule:** Every card element MUST adopt the `.glass-card` utility class (`backdrop-blur-md bg-slate-900/60 border border-slate-800/80 rounded-2xl`).

### AD-3: Navigation & Active Section Detection
- **Decision:** `IntersectionObserver` API for Active Section Highlight & Scroll Reveal.
- **Binds:** Navigation state synchronization with viewport scroll position.
- **Prevents:** Janky scroll event listeners, performance degradation on mobile devices.
- **Rule:** Use a custom React hook `useActiveSection(sectionIds)` powered by `IntersectionObserver` with a `rootMargin: "-20% 0px -70% 0px"` threshold.

### AD-4: Modular Component Directory Hierarchy
- **Decision:** Strict functional separation in `src/`.
- **Binds:** Source directory layout.
- **Prevents:** Monolithic `App.js` files and circular component imports.
- **Rule:** Component files MUST adhere to the following tree structure:
  ```
  src/
  ├── assets/          # SVG icons, avatar illustrations, image media
  ├── components/
  │   ├── common/      # GlassCard, Button, Badge, SectionHeading
  │   ├── layout/      # Navbar, MobileDrawer, Footer
  │   └── sections/    # Hero, About, Skills, Projects, Experience, Education, Contact
  ├── data/            # Static portfolio content (skills.json, projects.json, experience.json)
  ├── hooks/           # useActiveSection, useScrollReveal
  ├── styles/          # index.css with custom design tokens
  └── App.jsx
  ```

### AD-5: Component Data Decoupling
- **Decision:** Portfolio content (skills list, project cards, work history) MUST be stored in structured JSON/JS data files (`src/data/`).
- **Binds:** Separation of content from presentational components.
- **Prevents:** Hardcoded text duplicated inside JSX components.
- **Rule:** Section components (`ProjectsSection.jsx`, `SkillsSection.jsx`) MUST map over imported array data from `src/data/`.

### AD-6: Contact Form Handling & Input State
- **Decision:** Controlled React Form State with validation + toast notification callback.
- **Binds:** Form input state management (`name`, `email`, `subject`, `message`).
- **Prevents:** Uncontrolled inputs, silent form submission failures.
- **Rule:** Form submission triggers validation check. If valid, displays success toast and resets form state without page reload.

---

## 3. Component Tree Architecture

```mermaid
graph TD
    App[App.jsx] --> Navbar[Navbar.jsx]
    App --> Hero[HeroSection.jsx]
    App --> About[AboutSection.jsx]
    App --> Skills[SkillsSection.jsx]
    App --> Projects[ProjectsSection.jsx]
    App --> Experience[ExperienceSection.jsx]
    App --> Education[EducationSection.jsx]
    App --> Contact[ContactSection.jsx]
    App --> Footer[Footer.jsx]

    Navbar --> MobileDrawer[MobileDrawer.jsx]
    Skills --> SkillCard[SkillCard.jsx]
    Projects --> ProjectCard[ProjectCard.jsx]
    Contact --> ContactForm[ContactForm.jsx]
    
    SkillCard -. uses .-> GlassCard[common/GlassCard.jsx]
    ProjectCard -. uses .-> GlassCard
    ContactForm -. uses .-> GlassCard
```

---

## 4. Performance & Accessibility Envelope
- **Bundle Size Target:** Gzipped JS <= 150 KB, CSS <= 25 KB.
- **Lighthouse Targets:** Performance >= 95, Accessibility >= 95, Best Practices >= 95, SEO >= 95.
- **Accessibility Invariants:**
  - All interactive elements (`<button>`, `<a>`, `<input>`) MUST have explicit `aria-label` or visible text.
  - Color contrast ratio MUST meet WCAG 2.1 AA standard (minimum 4.5:1 ratio for body text).

---

## 5. Deferred & Open Technical Items
- **Deferred:** Backend API microservice integration for email dispatching (v1 uses client-side Formspree/EmailJS endpoint or mailto fallback).
- **Deferred:** Internationalization (i18n) translation engine.
