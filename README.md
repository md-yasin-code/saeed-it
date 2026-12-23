# SAEED IT — Website

Premium electronics and IT solutions website for SAEED IT, Dohar, Dhaka.

## Live preview

GitHub Pages preview: https://md-yasin-code.github.io/saeed-it/

The preview is automatically built from the `main` branch by GitHub Actions. The Firebase canonical URL remains `https://saeed-it.web.app/`; the Pages address is for review only.

## Website

- Static HTML, CSS and vanilla JavaScript.
- Responsive layout with accessible mobile navigation.
- SEO metadata, canonical URL, robots.txt and XML sitemap.
- Optimized external CSS/JavaScript loading and progressive card reveal.
- Timed NEXT-IT BD promotional panel with pause-on-hold behavior.
- Firebase Hosting configuration included.

## Project files

- `index.html` — website structure and page content.
- `style.css` — responsive styles and visual design.
- `script.js` — navigation, scroll effects and timed promotion.
- `firebase.json` — Firebase Hosting configuration.
- `robots.txt` and `sitemap.xml` — crawler discovery files.

## Firebase deployment

Deployment is intentionally manual to protect the currently running website. Read [FIREBASE_DEPLOY.md](FIREBASE_DEPLOY.md) before connecting Firebase or publishing. Verify the exact existing Firebase project and Hosting site first; do not assume that the repository name is the Firebase project or site ID.

The GitHub Actions workflow requires the `FIREBASE_PROJECT_ID` and `FIREBASE_SERVICE_ACCOUNT` repository secrets and an explicit live-deploy confirmation. It deploys to the project's default Hosting site only. If the existing domain uses a non-default/multi-site Hosting target, configure that target before deployment.
