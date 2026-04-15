# MediPackages Portfolio

Production-ready React + Vite site for PMJAY/MAA package discovery and contact workflows.

## Tech Stack

- React 19 + TypeScript
- Vite 6
- Tailwind CSS 4
- Motion (Framer Motion runtime)

## Local Development

Prerequisite: Node.js 20+

1. Install dependencies:
   `npm install`
2. Create local environment file:
   `cp .env.example .env`
3. Fill EmailJS values in `.env`:
   - `VITE_EMAILJS_PUBLIC_KEY`
   - `VITE_EMAILJS_SERVICE_ID`
   - `VITE_EMAILJS_TEMPLATE_ID`
   - `VITE_EMAILJS_BETA_TEMPLATE_ID` (optional, for Android/iOS beta forms)
   - `VITE_BETA_GOOGLE_SCRIPT_URL` (optional, Google Sheet writer endpoint)
4. Start dev server:
   `npm run dev`

## Build and Verify

- Type check: `npm run lint`
- Production build: `npm run build`
- Preview build: `npm run preview`

## GitHub Secrets and Deployment

This project deploys via GitHub Actions using `.github/workflows/deploy.yml`.

Add these repository secrets in GitHub:

- `VITE_EMAILJS_PUBLIC_KEY`
- `VITE_EMAILJS_SERVICE_ID`
- `VITE_EMAILJS_TEMPLATE_ID`
- `VITE_EMAILJS_BETA_TEMPLATE_ID` (optional)
- `VITE_BETA_GOOGLE_SCRIPT_URL` (optional)

The workflow builds from `main` and publishes `dist` to GitHub Pages.

## Security Notes

- `VITE_*` variables are exposed in browser bundles. Treat them as public config.
- Do not place private API keys (Gemini/OpenAI/DB secrets) in frontend env vars.
- For truly private secrets, create a backend or serverless API and keep secrets there.
