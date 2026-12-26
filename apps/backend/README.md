# platform-engineering-backend

Backend **Express** pour `platform-engineering`.

## Scripts

```bash
npm ci
npm run dev      # http://localhost:4000 (reload --watch)
npm run lint     # syntax check (node --check)
npm test
npm run start
```

## Configuration

Copier `.env.example` vers `.env` :

- `PORT` : port d'écoute (défaut 4000)
- `SERVICE_NAME` : nom exposé par les endpoints de santé
- `CORS_ORIGIN` : origine frontend autorisée (ex. `http://localhost:3000`)

## Endpoints

- `GET /health` : liveness/healthcheck JSON (`status`, `service`, `uptime`, `timestamp`)
- `GET /ready` : readiness JSON (à enrichir avec les dépendances réelles)
- `GET /` : métadonnées de service

## Docker

Image de production multi-stage (`node:20-alpine`, `npm ci --omit=dev`, utilisateur non-root `express`,
`HEALTHCHECK /health`) :

```bash
docker build -t <harborHost>/<appName>/<appName>-backend:1.0.0 .
docker run --rm -p 4000:4000 <harborHost>/<appName>/<appName>-backend:1.0.0
```
