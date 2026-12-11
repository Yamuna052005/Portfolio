# Palepogu Yamuna Portfolio

A React, JavaScript, and Vite portfolio with project demos, a résumé PDF, GitHub activity,
and contact links.

## Run locally

Use Node.js 24. From the extracted folder containing package.json, run:

    npm ci
    npm run dev

Create a production build with:

    npm run build

## Deploy to Vercel

1. Extract the ZIP and upload the extracted source to a GitHub repository.
   Keep package.json and vercel.json at the repository root.
2. In Vercel, choose Add New → Project and import that repository.
3. Choose the Vite framework preset and leave the root directory at the
   repository root. Select Node.js 24 if prompted.
4. Deploy. The configuration runs npm run build and publishes dist.
   The project requires no environment variables.

The contact form opens a draft in the visitor's email app. GitHub activity
uses public endpoints and falls back to a bundled snapshot if a request fails.

## Edit content

- src/main.jsx contains your bio, skills, résumé links, and contact details.
- src/projects.js contains project descriptions and links.
- public/media contains your photo, project covers, and downloadable résumé.
