# Deployment

## Local
1. Copy `.env.example` to `.env`.
2. Replace all development secrets.
3. Run `docker compose up -d postgres redis`.
4. Run `npm install`.
5. Run `npm run db:generate && npm run db:migrate`.
6. Run `npm run dev`.

## Production topology
- Deploy `apps/web` to Vercel or another Next.js host.
- Deploy `apps/api` to Railway or a managed Node host.
- Use managed PostgreSQL with automated backups and point-in-time recovery.
- Use managed Redis with TLS and authentication.
- Configure exact CORS origins and HTTPS-only URLs.
- Configure secrets in the hosting provider's secret manager.
- Run migrations as a release job, not on every web request.
- Add uptime monitoring, error reporting, centralized logs, alerting and incident response.

## Required production environment
Set `NODE_ENV=production`, strong random `JWT_ACCESS_SECRET`, managed `DATABASE_URL`, `CORS_ORIGINS`, `WEB_URL`, `API_URL`, licensed provider configuration and broker settings only after approval. Never commit `.env`.

## Launch gates
- Legal review of platform activities and marketing claims
- SEBI/exchange/broker role and registration analysis
- Provider licensing and display rights
- Broker production approval and sandbox certification
- Privacy notice, terms, grievance contact and retention schedule
- VAPT/security assessment and remediation
- Backup restore drill and incident response exercise
- MFA, secure cookie/CSRF strategy, account recovery and alerting
