# example-nestjs

A simple JSON counter API built with [NestJS](https://nestjs.com/), ready to deploy on [Trapiche](https://trapiche.cloud).

## Endpoints

| Method | Path | Description |
|--------|------|-------------|
| `GET` | `/` | App info |
| `GET` | `/counter` | Get current count |
| `POST` | `/counter/increment` | Increment counter |
| `POST` | `/counter/decrement` | Decrement counter |

## Deploy on Trapiche

1. Push this repo to your GitHub account
2. Go to [trapiche.cloud](https://trapiche.cloud) and create a new deployment
3. Select this repository — Trapiche detects NestJS automatically
4. Done. No Dockerfile needed.

## Detection

Trapiche detects this as a **NestJS** app via `"@nestjs/core"` in `package.json`.
- Deploy mode: **SSR / Docker**
- Build step: `npm run build` (TypeScript compilation via `nest build`)
- Start command: `npm start` → `node dist/main`

## Local development

```bash
npm install
npm run build
npm start
# GET http://localhost:3000/counter
```
