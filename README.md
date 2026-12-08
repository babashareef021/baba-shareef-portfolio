# Baba Shareef — Cinematic 3D Portfolio

A responsive single-page portfolio website built with HTML, CSS, JavaScript, and Three.js.

## Run locally
1. Extract the ZIP.
2. Open a terminal in the project folder.
3. Run a local server, for example:
   - `python3 -m http.server 8000`
4. Visit `http://localhost:8000`.

A local server is recommended because the 3D scene uses JavaScript modules.

## Deploy
Upload the contents of this folder to any static hosting provider (Netlify, Vercel static hosting, GitHub Pages, or a standard web host). Keep the `assets` folder alongside `index.html`.

## Included
- Cinematic hero with animated Three.js 3D geometry and particles
- Responsive navigation and mobile layout
- Profile photo
- About, expertise, experience, education, and contact sections
- Resume PDF download
- Email, phone, and WhatsApp contact links

## Before publishing
Review the resume and all dates/details. Add LinkedIn or other professional profile links if desired. The site currently uses the contact details present in the supplied resume.


## Deploy to Vercel
This is a static site; no build command or framework preset is required.
1. Push this project folder to a GitHub repository.
2. In Vercel, choose **Add New → Project** and import that repository.
3. Set **Framework Preset: Other**.
4. Set **Root Directory** to the folder containing `index.html` (the project root).
5. Leave **Build Command** empty and **Output Directory** as `.`.
6. Deploy. Vercel serves `index.html` and the `assets/` folder directly.
The included `vercel.json` configures clean URLs for the static site.


## Responsive layout
The layout includes desktop, tablet, and mobile breakpoints, with additional narrow-screen handling and reduced-motion support. The portfolio intentionally contains no LinkedIn link or LinkedIn mention.
