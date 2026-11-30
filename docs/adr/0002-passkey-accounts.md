# 2. Passkey sign-in, with a public key behind each account

Date: 2026-11-29. Status: accepted, not built.

## Context

Editors and voters need accounts. Volunteers are not technical. Passwords get forgotten, reused and
phished. A key the person holds would let other servers, or a later peer-to-peer version, check
their edits without trusting ours.

## Decision

- Sign in with passkeys only, run ourselves with Better Auth on Cloudflare. No paid service such as
  Clerk, and no required name or email.
- Each account has a random ID. Roles, reputation and history attach to the ID, so sign-in methods
  can be added or changed later.
- Each account also has its own public key, created in the browser and unlocked by the passkey.
- A recovery phrase is optional for voters and offered to editors, with a test that asks them to
  type it back.
- After the pilot, editors sign their changes with that key.
- An editor who loses everything gets a new invite after the owner checks them again, and the old
  key is revoked.

## Consequences

Passkeys are tied to one domain, so the project domain must be final before anyone signs up (see
[ADR 5](0005-two-brands.md)). Better Auth normally expects an email; passkey-only use must be tested
on real iPhones and Android phones first.
