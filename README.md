# Thesis Defense Website - Netlify + Gemini

This version is ready for Netlify deployment. The static website lives in `public/` and the Gemini backend runs through Netlify Functions in `netlify/functions/`.

## Required Netlify environment variables

In Netlify, go to:

Site configuration > Environment variables

Add:

```env
GEMINI_API_KEY=your_gemini_api_key_here
GEMINI_MODEL=gemini-2.5-flash
```

## Deploy option A: GitHub + Netlify

1. Upload this folder to a GitHub repository.
2. In Netlify, choose Add new site > Import an existing project.
3. Select the repository.
4. Build command: `npm run build`
5. Publish directory: `public`
6. Functions directory: `netlify/functions`
7. Add the environment variables above.
8. Deploy.

## Deploy option B: Netlify CLI

```bash
npm install
npx netlify login
npx netlify init
npx netlify deploy --build
npx netlify deploy --prod --build
```

## Local test

```bash
npm install
cp .env.example .env
# edit .env and add your GEMINI_API_KEY
npx netlify dev
```

Then open the local URL shown by Netlify CLI, usually `http://localhost:8888`.
