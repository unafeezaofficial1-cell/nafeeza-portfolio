# Nafeeza U — Premium Cinematic Data Analyst Portfolio

An editorial personal portfolio website engineered with **React, Vite, Tailwind CSS, and Framer Motion**, inspired by the visual atmosphere and motion dynamics of the reference Instagram Reel featuring realistic suspended identity cards and 3D rotating horizontal card galleries.

---

## ✦ Candidate Profile

- **Name**: Nafeeza U
- **Role**: Data Analyst
- **Current Organization**: Tata Consultancy Services (TCS), Chennai, India (Sep 2024 – Present)
- **Focus**: Data analysis, business intelligence, enterprise reporting, and technical exploration
- **Core Stack**: SQL, Python, Tableau, Power BI, AxiomSL ControllerView, AWS (EC2 & RDS), Azure DevOps
- **Availability**: Open to international technical opportunities
- **Email**: [alnafeeza7@gmail.com](mailto:alnafeeza7@gmail.com)
- **Phone**: +91 9940419978

---

## ✦ Key Highlights & Advanced Motion Architecture

### 1. 3D Rotating Horizontal Project Gallery (Priority 1)
- **Kinetic 3D Transforms**:
  - Container perspective (`perspective: 1400px`, `transformStyle: preserve-3d`).
  - Active center card faces viewer directly (`rotateY: 0°`, `translateZ: 50px`, `scale: 1`, `opacity: 1`, `zIndex: 30`).
  - Neighboring cards angle inward around the Y-axis ($\pm 24^\circ$) and recede in 3D space (`translateZ: -110px`, `scale: 0.88`), revealing their dimensional side perspective.
- **Continuous Interaction**:
  - Smooth drag-to-scroll on desktop & touch swipe on mobile.
  - Previous / Next buttons with arrow indicator animations.
  - Keyboard navigation with Left & Right arrow keys.
  - Interactive pagination indicators.
  - Subtle idle auto-drift that automatically pauses on hover, drag, or reduced motion.
  - Clicking an inactive neighbor card rotates it directly into center focus.
  - Clicking the center card opens a deep-dive Case Study Modal.

### 2. Suspended Personal Portfolio Card
- Features Nafeeza's real portrait photograph in her olive-green hijab and cat-eye glasses.
- Overhead ceiling anchor, descending braided lanyard cord, and metallic clip clamping into the card's top slot cutout.
- Realistic spring physics rotating strictly around `transform-origin: top center` (cord and clip stay attached).
- Continuous gentle idle sway ($\pm 2.2^\circ$) and 3D pointer-following reaction on desktop.
- The card is a personal portfolio design and is not an official employer-issued ID.

### 3. Recreated Ending Contact Hanging Card
- Centered, serene closing composition with generous negative space.
- Hanging vertical contact badge suspended from the top of the section.
- **Exact Vertical Card Layout**:
  1. `CONTACT` (upper-left label)
  2. `SAY HELLO` (upper-right label)
  3. `NAFEEZA U`
  4. `DATA ANALYST`
  5. Thin hairline divider
  6. `alnafeeza7@gmail.com` (with one-click copy toast)
  7. `+91 9940419978`
  8. LinkedIn & GitHub links
  9. `DOWNLOAD RESUME` button (downloads the supplied `public/resume/Nafeeza_Kuwait_CV.pdf`)
  10. Real vector QR code linked to portfolio URL
- **Centered Closing Finale**:
  - Headline: **“Let's Build Something Beautiful.”**
  - Supporting copy: **“I'm always open to meaningful collaborations, ambitious ideas, and creative partnerships.”**
  - Micro-label: **“LET'S CREATE SOMETHING PEOPLE REMEMBER.”**

### 4. Upgraded Navigation Header
- Personal wordmark: `NAFEEZA U`, subtitle: `DATA ANALYST`.
- Links: *Home*, *About*, *Projects*, *Skills*, *Experience*, *Certificates*, *Interests*, *Contact*.
- Smooth active-link indicator (`layoutId="navbarActiveIndicator"`) gliding seamlessly between links.
- International opportunities status badge & `LET'S TALK` magnetic action button.
- Responsive mobile drawer menu with staggered item animations.

### 6. Certificates & Recognition
- The certificate gallery uses individual, category-specific illustrations in `public/images/certifications/previews/`. Each illustration is visibly marked as preview artwork and is not an issued certificate.
- Original certificate PDFs belong in `public/images/certifications/originals/`. Update each entry's `file` path in `src/data/portfolioData.js` to preview its original document. Use `originalImage` for an uploaded certificate image.
- The GitHub Copilot Certification entry is issued by Microsoft and categorized as AI-Assisted Development. Add its original PDF to the originals folder and set its `file` path in `src/data/portfolioData.js` when available; the gallery will otherwise show that the original certificate will be added soon.
- Add project screenshots to `public/images/project-evidence/` and list their paths in each project's `evidenceImages` array in `src/data/portfolioData.js` to enable the proof-of-concept carousel.

### Resume asset
- The resume links to the supplied CV at `public/resume/Nafeeza_Kuwait_CV.pdf`.
- Replace this file with an updated CV at the same path to update the download.

---

## ✦ Quick Start

```bash
# 1. Start development server
npm run dev
```
Open **`http://localhost:5173`** in your browser.

```bash
# 2. Production build & preview
npm run build
npm run preview
```
