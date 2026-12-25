# Express Santé Frontend

## Production deployment

The production image is a two-stage Docker build:

1. `npm run build` creates the optimized React bundle.
2. Nginx serves the bundle and proxies `/auth` and `/express` to the backend.

Copy `.env.example` to `.env`, set every required value, and deploy:

```bash
cp .env.example .env
docker compose build frontend
docker compose up -d
```

The backend source directory configured by `BACKEND_PATH` must contain a Maven
project. The backend is packaged as a JAR and started with `java -jar`; it does
not use Spring Boot's development runner.

The frontend is available on `FRONTEND_PORT` (port 80 by default). API requests
remain same-origin, so no browser-visible backend URL is needed.

### Required environment variables

- `REACT_APP_STRIPE_PUBLISHABLE_KEY`: Stripe publishable key used by the browser.
- `BACKEND_PATH`: absolute path to the backend Maven project on the Docker host.
- `MYSQL_USER`, `MYSQL_PASSWORD`, `MYSQL_ROOT_PASSWORD`: MySQL credentials.
- `JWT_SECRET`: at least 32 characters.

`REACT_APP_MAPBOX_ACCESS_TOKEN` and `REACT_APP_GOOGLE_MAPBOX_API_KEY` are optional
map configuration. `REACT_APP_STRIPE_CURRENCY` defaults to `usd`.

For a public deployment, terminate TLS with a reverse proxy or load balancer
and set `AUTH_COOKIE_SECURE=true`. The Compose frontend currently publishes HTTP
on `FRONTEND_PORT`; HTTPS certificates are not embedded in this repository.

The GitHub deployment workflow expects these repository secrets:

- `EC2_HOST`, `EC2_USER`, `EC2_SSH_KEY`
- `BACKEND_PATH`, `MYSQL_USER`, `MYSQL_PASSWORD`, `MYSQL_ROOT_PASSWORD`
- `JWT_SECRET`
- `STRIPE_PUBLISHABLE_KEY`
- `MAPBOX_ACCESS_TOKEN` (optional)
- `STRIPE_CURRENCY`, `FRONTEND_PORT`, `AUTH_COOKIE_SECURE` (optional)
- `ADMIN_EMAIL`, `ADMIN_PASSWORD` (optional)

## Local verification

```bash
npm ci
npm run build
npx --yes serve@14 -s build -l 3000
```
