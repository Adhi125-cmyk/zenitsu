# Integration guide and readiness checklist

## Market data (NSE/BSE/NIFTY/SENSEX)
1. Select a provider that can legally supply the required exchange instruments, indices, historical candles, market depth and redistribution/display rights for your use case.
2. Obtain written licensing and commercial terms, permitted user counts, latency classification and display attribution requirements.
3. Store credentials in a managed secret store; never expose them to the browser.
4. Implement `MarketDataProvider` with provider authentication, symbol mapping, timestamps, exchange timezone, stale-feed detection, reconnect/backoff, entitlement checks and rate-limit handling.
5. The current API intentionally returns disconnected/empty values until a provider is integrated.

## Broker
1. Select a SEBI-registered broker and execute the required API agreement.
2. Confirm permitted client onboarding, OAuth flow, redirect URLs, scopes, order types, rate limits, sandbox availability, webhooks and production certification.
3. Broker-hosted KYC/onboarding must remain broker controlled. Never collect broker passwords or OTPs.
4. Implement token encryption using KMS/envelope encryption and rotation. The `encryptedToken` database field is only a placeholder for ciphertext; do not store plaintext.
5. Test order idempotency, rejects, partial fills, cancels, market holidays, circuit limits, outages and reconciliation.
6. Real order endpoint currently returns HTTP 503 by design. Do not remove this gate until compliance and broker approvals are documented.

## Video hosting
Use private object storage, signed playback URLs, access control, captions, transcoding, content moderation, resume tracking and CDN delivery. Do not store large video blobs in PostgreSQL.

## AI support
Use an approved model provider with data minimization and retention controls. Restrict answers to platform help and general education. Escalate account, complaint, broker and investment-advice matters to qualified human teams.
