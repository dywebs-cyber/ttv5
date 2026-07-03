# Dywebs / DYW Website

Static multi-page website for Cloudflare Pages + GitHub.

## Business email
`designyourweb.official@gmail.com`

## Formspree URL
Contact and support forms submit to:
`https://formspree.io/f/meebvgbj`

Files using the form URL:
- `contact.html`
- `support.html`

## Upload to GitHub
Upload the extracted files, not the ZIP.
Your repository root should contain:

- `index.html`
- `services.html`
- `about.html`
- `portfolio.html`
- `pricing.html`
- `blog.html`
- `contact.html`
- `support.html`
- `security.html`
- `login.html`
- `dashboard.html`
- `privacy.html`
- `terms.html`
- `style.css`
- `script.js`
- `_headers`
- `_redirects`
- `robots.txt`
- `sitemap.xml`

## Cloudflare Pages settings
- Framework preset: None
- Build command: leave empty
- Build output directory: `.`
- Root directory: empty

## Security included
- `_headers` file with security headers
- Content Security Policy restricts scripts, forms, and frames
- Permissions Policy blocks camera, microphone, geolocation, and payment
- Clickjacking protection
- HTTPS/HSTS header for Cloudflare deployments

## Important login note
The login/dashboard included here is only a front-end demo UI using `sessionStorage`.
It is NOT secure for private client data yet.

For real secure client login, use one of these:
1. Cloudflare Access: easiest way to protect `/dashboard.html` with real email login.
2. Clerk: polished customer login and accounts.
3. Supabase Auth: login + database + project portal.
4. Firebase Auth: Google/email login and database.
5. Custom backend: best for advanced portals.

## What you still need before real business launch
- A real domain connected to Cloudflare Pages.
- A verified Formspree email destination.
- Final business pricing and service packages.
- Final Terms and Privacy Policy reviewed for your business.
- A real auth provider before storing client files, invoices, or private messages.
- Optional analytics: Cloudflare Web Analytics, Plausible, or Google Analytics.
