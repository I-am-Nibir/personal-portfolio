# Personal Portfolio Website — Arifur Rahaman

A responsive, interactive personal portfolio built with **React.js** (Vite) for the
Ostad Full Stack Web Development course (Batch 10), Module 27.

It introduces Arifur Rahaman, a Full Stack Web Developer (Python, Django, React, AI),
showcases real skills and real projects with links to GitHub (and a live demo where
deployed), and includes a validated contact form.

## Features

- **Navbar** — logo/name, Home / About / Skills / Projects / Contact links, mobile
  hamburger menu, active-section highlighting while scrolling, dark/light toggle.
- **Hero** — name, professional title, introduction, initials avatar, and
  View Projects / Contact Me / Download CV buttons. Download CV generates a CV
  text file from the same data shown on the page and downloads it in the browser.
- **About** — bio, training (Ostad Batch 10), career goals and profile information.
  No invented email, phone, address or education history is shown.
- **Skills** — 12 skills in Frontend / Backend / Tools & Database categories, each
  with an icon, progress bar and percentage badge, rendered from data arrays.
- **Projects** — 5 real projects stored in an array and rendered with `.map()`:
  Restaurant Management System (live demo + GitHub), Blood Donate & Request System,
  Pet Adoption & Rescue Platform, Mini E-commerce REST API and Student Task Manager.
  Cards show a genuine screenshot, description, technologies, Live Demo and GitHub
  buttons, and can be filtered by technology. Projects that are not deployed yet
  show a disabled "Live Demo — not deployed" button instead of a fake link.
- **Contact** — name, email, subject and message with React state, `onSubmit`
  handling, required-field and email-format validation, inline errors and a success
  message. This is a demo form with no mail server: a valid message is saved in the
  visitor's browser (`localStorage`) and the success message says so.
- **Footer** — name, GitHub/social links and copyright.
- **Extra features (all 5):** dark/light mode (persisted), project filtering,
  mobile/tablet/desktop responsive layout, scroll-to-top button, and a dynamic
  navbar that highlights the active section.

## Project structure

```
personal-portfolio/
├── index.html
├── package.json
├── public/projects/        # genuine screenshots of the listed projects
└── src/
    ├── main.jsx
    ├── App.jsx
    ├── styles.css
    ├── data/portfolio.js   # profile, skills, projects data arrays
    ├── utils/cv.js         # CV generation + download
    └── components/
        ├── Navbar.jsx
        ├── Hero.jsx
        ├── About.jsx
        ├── Skills.jsx
        ├── Projects.jsx
        ├── Contact.jsx
        ├── Footer.jsx
        └── ScrollToTop.jsx
```

## Run locally

```bash
npm install
npm run dev
```

Then open the URL Vite prints (usually http://localhost:5173).

## Build

```bash
npm run build
npm run preview
```

## Deployment

The production build in `dist/` can be deployed to Vercel or Netlify
(framework preset: Vite, build command `npm run build`, output directory `dist`).
**Live site:** https://personal-portfolio-woad-sigma.vercel.app/

**GitHub:** https://github.com/I-am-Nibir/personal-portfolio

## Screenshots

Screenshots of this portfolio are in the `screenshots/` folder of the submission ZIP.
