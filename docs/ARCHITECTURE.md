# Architecture

## System boundaries
- Next.js is the presentation layer. It does not hold provider secrets.
- Express is the API boundary for identity, learning, watchlists, support and trading requests.
- PostgreSQL stores user, curriculum, progress, broker reference and audit metadata.
- Redis is provisioned for future ephemeral cache/session/queue workloads; do not treat it as a source of financial truth.
- Licensed market-data adapter publishes normalized quotes only when the provider contract permits the intended use.
- Broker adapter delegates identity, funds, orders and fills to the broker. The broker remains authoritative.

## Trading separation
`PAPER` orders are internal educational simulations. `BROKER` orders must only be created through an approved broker adapter. Never reuse paper order IDs, balances or fills as broker records. Use idempotency keys and reconcile order states with broker callbacks/polling. Log every state transition.

## Roles
USER, MENTOR, SUPPORT_ADMIN, ADMIN, SUPER_ADMIN. Enforce permissions on the server for every operation. UI visibility is not authorization.

## Scaling
Use stateless API instances, managed PostgreSQL with PITR, Redis for ephemeral workloads, object storage/CDN for video, background workers for provider sync, queues for notifications, centralized structured logs and metrics.
