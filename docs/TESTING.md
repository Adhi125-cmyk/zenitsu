# Testing checklist

## Automated
Run `npm test` and `npm run build`.

## Manual acceptance
- Register with valid/invalid data; duplicate email is rejected.
- Login with valid/invalid credentials; expired token is rejected.
- Confirm non-admin cannot access admin routes.
- Confirm market status is disconnected with no provider configured.
- Confirm indices endpoint returns an empty array, never invented quotes.
- Confirm paper order is labelled simulated and stored with mode PAPER.
- Confirm broker order endpoint returns 503 while disabled.
- Confirm duplicate idempotency key cannot create a second paper order.
- Confirm support ticket requires authentication and validates subject/message.
- Confirm user can only see their own support tickets and orders.
- Confirm production deployment has HTTPS, secrets, backups, monitoring and MFA.
