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
2. Set `GEMINI_API_KEY` in your local environment if you want AI features. The server also reads a local `backend/.env` file when present.
3. Run `npm run dev` and open `http://localhost:3000/`.

Keep all `.env` files, API keys, and other secret values out of source control.

Run `npm run lint` to check TypeScript. Run `npm run build` to produce the browser app and server in `dist/`, then `npm run start` to serve that build.
