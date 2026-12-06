# TheSpeakEnglish

The app has two source folders:

```text
frontend/
  index.html          Browser entry page
  public/             Static assets
  src/                React pages, components, styles, data, and images
  vite.config.ts      Frontend build configuration
backend/
  server.ts           Express API and local app server
```

The project root contains the shared `package.json`, lockfile, and TypeScript settings. Generated `dist/` and installed `node_modules/` stay at the root.

## Run locally

1. Install Node.js and run `npm install` in the project root.
2. Copy `backend/.env.example` to `backend/.env` and set `GEMINI_API_KEY` if you want AI features.
3. Run `npm run dev` and open `http://localhost:3000/`.

Only `backend/.env.example` belongs in source control. Never commit `backend/.env`, API keys, or other secret values to GitHub.

Run `npm run lint` to check TypeScript. Run `npm run build` to produce the browser app and server in `dist/`, then `npm run start` to serve that build.
