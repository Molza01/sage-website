# Sage Partners

Sage Partners’ executive search website uses Next.js and React in `apps/web`, a standalone Express and MongoDB service in `apps/api`, and shared Zod validation in `packages/shared`.

## Run locally

Use Node.js 22.19+ and MongoDB. From the root, set up the local environment and run both apps.

```powershell
Copy-Item .env.example .env
npm ci
npm run dev
```

Open [the website](http://localhost:3000/) and [API health](http://127.0.0.1:4000/api/health). The default development proxy connects the Next.js contact form to Express. Local development can save enquiries without an email provider configured, or send via Resend HTTPS API (`EMAIL_PROVIDER=resend` + `RESEND_API_KEY`) or optional local SMTP (`EMAIL_PROVIDER=smtp`). Start each workspace separately with `npm run dev -w @sage/web` or `npm run dev -w @sage/api` when needed.

```text
npm run lint
npm run typecheck
npm run build
```

For a web-only production build, run `npm --workspace @sage/web run build`. This compiles the shared workspace before running Next.js, without building the standalone API.

## Content and delivery

- [Implementation plan and sitemap](docs/IMPLEMENTATION.md)
- [Content approval and media verification](CONTENT_APPROVAL.md)
- [Logo inventory, font licenses and image replacement](docs/ASSETS.md)
- [Deployment, notification handling and data retention](docs/DEPLOYMENT.md)
- [Testing and verification](docs/VERIFICATION.md)

Company copy and image descriptions are in `apps/web/content/site.ts`. The public site uses the supplied Word document as the primary source. The credentials informed the 3C strategy, five-stage methodology and delivery capabilities.
