# Keerthika J — Portfolio

A responsive personal portfolio built with the existing React application.

## Run locally

```bash
npm install
npm start
```

Create a production build with `npm run build` and run the test suite with
`npm test`.

## Resume

The resume is stored at `public/Keerthika_J_Resume.pdf`; the “Download Resume”
links use that file.

## Portfolio content

The navigation opens separate React Router pages: Home (`/`), About (`/about`),
Skills (`/skills`), Experience (`/experience`), Projects (`/project`),
Achievements (`/achievements`), Education (`/education`), and Contact
(`/contact`). The Certifications page (`/certifications`) is linked from the
Achievements page.

Page components are in `src/components/`; the original template styling is in
`src/style.css`.

## GitHub Pages deployment

The GitHub Actions workflow builds and deploys the app when changes are pushed
to `main`. In the repository settings, open **Settings → Pages** and set
**Build and deployment → Source** to **GitHub Actions**. The production build
uses the `/KeerthikaJportfolio/` base path and includes a fallback for page
refreshes on the separate routes.
