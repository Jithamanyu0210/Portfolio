# Siripurapu Jithamanyu — Interactive 3D Developer Portfolio

Personal software engineering portfolio built with React, TypeScript, Vite, Tailwind CSS v4, Three.js, Motion (`motion/react`), and Lucide React.

## Section Architecture (Distinct Layout & Dimensional Visual per Section)

- **Home (`Hero` + `ThreeDBackground`)**: Three.js floating spheres, metallic silver torus rings, violet cubes, and octahedrons with mouse parallax and SVG/CSS reduced-motion fallback.
- **About Me (`About` + `About3DPortrait`)**: Editorial profile with interactive tabs and a lazy-loaded Three.js crystalline glass icosahedron & lattice sculpture.
- **Skills (`Skills` + `SkillsUniverse`)**: Interactive 3D orbiting technology universe with pause/inspect controls plus an accessible matrix view.
- **Projects (`Projects`, `ProjectShowcase`, `MobilePreview`, `ProjectDetailsModal`)**: Large alternating domain-tailored animated web screens across CreditLens, Food Delivery Time Prediction, PlacementIQ, FarmFlow, and TruthLens AI, plus a rotating 3D mobile device showcase.
- **Experience (`Experience`, `InternshipProjects`, `Cloud3DVisual`)**: Future Interns expandable 3-task repository showcase and AWS Academy connected cloud architecture diagram with verified Credly & PDF certificates.
- **Education (`Education`)**: Interactive 3D tilting academic crest and stepped milestone path (`2024`–`2028`, PVPSIT, CGPA `9.31/10`).
- **Achievements (`Achievements`)**: Interactive 3D trophy pedestal stage paired with an 8-item honor shelf.
- **Certifications (`Certifications`)**: Layered 3D pointer-tilt certificate gallery with category filters and PDF/Credly verification links.
- **Coding Profiles (`CodingProfiles`)**: Orbiting profile constellation paired with accessible profile links (LeetCode, HackerRank, CodeChef, Codeforces).
- **Contact (`Contact`)**: Split 3D animated envelope & network node stage with validated EmailJS / `mailto:` fallback form.

## Environment Variables (Optional EmailJS)

Copy `.env.example` to `.env` and populate your public EmailJS keys to enable direct form submission:

- `VITE_EMAILJS_SERVICE_ID`
- `VITE_EMAILJS_TEMPLATE_ID`
- `VITE_EMAILJS_PUBLIC_KEY`

Without these variables, submitting the contact form automatically opens the visitor's email client via a prefilled `mailto:` fallback.

## Local Development & Build

```bash
npm install
npm run dev
npm run lint
npm run build
```
