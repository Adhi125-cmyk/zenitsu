# TRADESTEP
**Learn. Practice. Trade. Grow.**

A fresh, full-stack Indian stock-market learning platform foundation. The repository includes a Next.js web application, Express API, PostgreSQL/Prisma data model, Redis-ready infrastructure, paper-trading ledger, learning progression, support workflows, admin/mentor role foundations, and adapter contracts for licensed market-data and regulated broker services.

## Important deployment boundary
This project does **not** include exchange market-data rights, broker credentials, broker approval, SEBI registration, or legal authorization. Real-money order placement is deliberately disabled until a compliant broker adapter is configured and approved. Market prices are never fabricated: without a configured provider the market API returns `connected: false` and an empty instrument list. Paper trading is explicitly simulated and isolated from broker accounts.

## Stack
- Web: Next.js App Router, React, TypeScript, Tailwind CSS
- API: Node.js, Express, TypeScript, Zod, Prisma
- Data: PostgreSQL; Redis service included for future cache/session use
- Tests: Vitest
- Deployment: Docker Compose for local development; deploy web/API to your selected hosts

## Quick start
Requirements: Node.js 20+, npm, Docker Desktop.

1. Copy `.env.example` to `.env` and set strong secrets.
2. Start infrastructure: `docker compose up -d postgres redis`.
3. Install packages: `npm install`.
4. Generate Prisma client and migrate:
   `npm run db:generate`
   `npm run db:migrate`
5. Start web and API in development:
   `npm run dev`

Web: http://localhost:3000  
API: http://localhost:4000  
Health: http://localhost:4000/health

## Workspace commands
- `npm run dev` — web and API concurrently
- `npm run build` — build both applications
- `npm run test` — run API tests
- `npm run lint` — lint web and API
- `npm run db:studio` — Prisma Studio
- `npm run db:migrate` — apply migrations in development

## First administrator
There is intentionally no hard-coded administrator account. Create a normal account using `/api/auth/register`, then promote the account using a controlled database operation after verifying the operator's identity:
```sql
UPDATE "User" SET role = 'SUPER_ADMIN' WHERE email = 'verified-admin@example.com';
```
Do not expose this operation in a public endpoint.

## External integrations checklist
See `docs/INTEGRATIONS.md` and `docs/DEPLOYMENT.md`. Configure:
- Licensed NSE/BSE/index market-data provider and permitted display/redistribution rights
- Broker API agreement, sandbox credentials, production approval and OAuth/callback configuration
- Transactional email provider
- AI support provider (optional)
- Object storage/CDN for lesson video files
- Monitoring, backups, incident response and security review

## Security notes
- Passwords are hashed with bcrypt.
- API endpoints are rate-limited and use Helmet, CORS allow-list, input validation and role checks.
- JWT access tokens are short-lived. For production, prefer secure HttpOnly cookie sessions with CSRF protection or a vetted OIDC provider; do not store long-lived tokens in browser local storage.
- Never collect broker passwords or OTPs. Broker authentication must redirect to the broker's authorized flow.
- Do not enable real-money trading until legal/compliance review and broker authorization are complete.
- The sample paper-trading ledger is not a broker ledger and must never be shown as actual holdings or P&L.

This is a production-oriented codebase foundation, not a certification of regulatory compliance or security. Complete the launch checklist before accepting users or money.
