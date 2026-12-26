# platform-engineering-frontend

Frontend **Next.js** (App Router) pour `platform-engineering`.

## Scripts

```bash
npm ci
npm run dev      # http://localhost:3000
npm run lint
npm test
npm run build
npm run start
```

## Configuration

Copier `.env.example` vers `.env.local` :

- `NEXT_PUBLIC_APP_NAME` : nom affiché
- `NEXT_PUBLIC_API_URL` : URL du backend Express (ex. `http://localhost:4000`)
- `PORT` : port d'écoute (défaut 3000)

## Endpoints

- `/` : page d'accueil
- `/api/health` : healthcheck (JSON `{ status, service, timestamp }`)

## Docker

Image de production multi-stage (`node:20-alpine`, utilisateur non-root `nextjs`, `HEALTHCHECK /api/health`)
basée sur `next build` en mode `standalone` :

```bash
docker build -t <harborHost>/<appName>/<appName>-frontend:1.0.0 .
docker run --rm -p 3000:3000 <harborHost>/<appName>/<appName>-frontend:1.0.0
```
