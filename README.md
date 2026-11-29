# @demo/web-client

Downstream consumer web application for Myco Cross-Repository Regression Detection demonstration.
Consumes `@demo/core-lib` to perform session validation, user login, and administrative gatekeeping.

## Dependency Architecture

- Provider: `param20h/core-lib` (`@demo/core-lib`)
- Direct call sites:
  1. `src/services/authService.ts` — `AuthService.validateSessionToken`
  2. `src/pages/login.ts` — `handleLoginSubmission`
  3. `src/pages/admin.ts` — `verifyAdminAccess`
