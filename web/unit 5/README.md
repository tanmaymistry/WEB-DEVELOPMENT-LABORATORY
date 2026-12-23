# Tanmay Mistry — Personal Portfolio Website

A responsive, accessible personal portfolio website built with **HTML5**, **CSS3**, **JavaScript (ES6+)**, and **JSON**, ready for deployment on **GitHub Pages**.

## Project Structure

```text
.
├── index.html          # Semantic HTML5 markup (About Me, Education, Skills, Contact)
├── script.js           # Safe JSON loader, theme toggle, mobile nav, form validation
├── student.json        # Portfolio content (profile, education, skills)
├── css/
│   └── style.css       # Responsive light/dark stylesheet with WCAG AA+ contrast
├── assets/
│   ├── avatar.svg      # Monogram avatar SVG
│   └── favicon.svg     # Site favicon SVG
├── .nojekyll           # Serves static files directly on GitHub Pages
└── .gitignore
```

## Features

- **Sections**: About Me, Education, Skills & Projects, and Contact.
- **Accessibility**: Skip-to-main-content link, semantic landmarks (`header`, `nav`, `main`, `section`, `footer`), keyboard focus outlines, accessible mobile menu (`aria-expanded`, Escape to close), inline form validation (`aria-invalid`, `aria-describedby`, `aria-live`), `prefers-reduced-motion`, and high-contrast light/dark mode toggle.
- **Security**: Renders JSON content strictly via DOM APIs (`textContent`) and URL protocol validation instead of unsafe `innerHTML`.
- **Fallback**: Static fallback content inside HTML ensures readable content even without JavaScript.

## Run Locally

Because the site uses `fetch("student.json")`, serve it over HTTP rather than opening `index.html` directly via `file://`:

```powershell
python -m http.server 8000
```

Then open `http://localhost:8000`.

## Deploy to GitHub Pages

1. Update placeholder `email` and `github` values in `student.json` (and the fallback links in `index.html`).
2. Create a new public GitHub repository (e.g., `portfolio`).
3. Push this folder:
   ```powershell
   git remote add origin https://github.com/<your-username>/<repo-name>.git
   git branch -M main
   git push -u origin main
   ```
4. In GitHub: **Settings → Pages → Build and deployment → Source: Deploy from a branch → Branch: `main` / `/ (root)` → Save**.
5. Access the live site at `https://<your-username>.github.io/<repo-name>/`.
