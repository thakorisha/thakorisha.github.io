# Isha Thakor — Personal Portfolio Website

A modern, responsive personal portfolio website for **Isha Thakor** (B.E. Computer Engineering Student, 6th Semester — IPCOWALA Institute of Engineering and Technology), built with pure **HTML5**, **CSS3**, and **Vanilla JavaScript** with zero framework dependencies and optimized for **GitHub Pages** deployment.

## Design System

- **Theme:** Obsidian Black, Warm Ivory & Champagne Gold
  - Primary Background: `#120A1F`
  - Secondary Background: `#1B1030`
  - Ivory Text: `#F7F4ED`
  - Secondary Text: `#A59F94`
  - Champagne Gold Accent: `#A855F7` / `#C4B5FD`
- **Typography:**
  - Headings: **Space Grotesk**
  - Body & UI: **Manrope**
  - Indices & Labels: **DM Mono**

## Sections Included

1. **Hero / Profile** — Original professional portrait, concise introduction, **View Projects**, **Download Resume**, and **Contact Me** buttons, plus Email, GitHub, and LinkedIn icon links.
2. **About Me** — Academic background, core focus, mindset, career aspiration, and **Languages** (Gujarati, Hindi, English).
3. **Skills & Technologies** — Balanced responsive cards with custom gold SVG icons and animated progress indicators (without invented percentages) for **HTML**, **CSS**, **JavaScript**, **Python**, **SQL**, and **DBMS**.
4. **Projects** — Preview cards and direct GitHub links for:
   - [LuxeGlow](https://github.com/thakorisha/LuxeGlow) — Luxury perfume e-commerce website.
   - [Personal Finance Analysis Dashboard](https://github.com/thakorisha/Personal-Finance-Analysis-Dashboard) — Personal finance data analysis and visualization project.
5. **Internship Experience** — **Web Development with AI Intern** at **InnoBrain Technologies** (`18 June 2026 – 3 July 2026`).
6. **Certifications & Achievements**
   - **C Programming Basics** — Simplilearn SkillUp (`20 July 2025`).
   - College Hackathon Achievements: **1st Rank** and **Runner-up**.
7. **Education** — **B.E. Computer Engineering** (6th Semester) at **IPCOWALA Institute of Engineering and Technology**.
8. **Contact & Footer** — Direct `mailto:` link, one-click **Copy Email** button with live feedback, **GitHub** and **LinkedIn** links, quick footer navigation, dynamic copyright year, and back-to-top controls.

## Folder Structure

```text
portfolio/
├── index.html                    # Semantic HTML5 markup
├── style.css                     # Black, ivory & champagne-gold CSS3 design system
├── script.js                     # Mobile nav, scroll spy, reveal animations & clipboard copy
├── .nojekyll                     # GitHub Pages static-serving configuration
├── assets/
│   └── Isha-Thakor-Resume.pdf    # Single-page downloadable PDF resume
├── images/
│   ├── favicon.svg               # Gold monogram favicon
│   ├── profile.webp              # Original profile photograph
│   └── profile-placeholder.svg   # Automatic fallback SVG if profile image fails to load
└── README.md                     # Documentation & deployment guide
```

## Running Locally

### Option 1: VS Code Live Server
1. Open the `portfolio/` folder in **Visual Studio Code**.
2. Install the **Live Server** extension by Ritwick Dey.
3. Right-click `index.html` and select **Open with Live Server**.

### Option 2: Python Local Server
```bash
cd portfolio
python -m http.server 8000
```
Open `http://localhost:8000` in your browser.

## Deploying to GitHub Pages

All asset paths in this project are **relative**, and `.nojekyll` is already included so GitHub Pages serves everything cleanly under both root (`https://<username>.github.io/`) and project URLs (`https://<username>.github.io/<repo-name>/`).

1. Push the contents of the `portfolio/` folder (with `index.html` at the repository root) to a GitHub repository.
2. Open the repository on GitHub and go to **Settings → Pages**.
3. Under **Build and deployment**, set **Source** to **Deploy from a branch**.
4. Select your branch (e.g., `main`) and folder **`/ (root)`**, then click **Save**.
5. After a minute, your live portfolio will be available at the URL shown in the **Pages** settings.

## Updating Files Later

- **Resume:** Replace `assets/Isha-Thakor-Resume.pdf` with an updated version keeping the same filename (no HTML changes required).
- **Internship Certificate:** When ready, add your certificate image or PDF into `assets/` or `images/` and link it from the `#experience` timeline card in `index.html`.
- **Profile Photo:** Replace `images/profile.webp` to update both the Hero and About portrait frames automatically.

## Contact

- **Email:** [thakorisha466@gmail.com](mailto:thakorisha466@gmail.com)
- **GitHub:** [github.com/thakorisha](https://github.com/thakorisha)
- **LinkedIn:** [linkedin.com/in/isha-thakor-267a43375](https://www.linkedin.com/in/isha-thakor-267a43375)
