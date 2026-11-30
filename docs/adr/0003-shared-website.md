# 3. One shared website on Cloudflare, no app stores or peer-to-peer

Date: 2026-11-29. Status: accepted.

## Context

We considered native apps and the Pear peer-to-peer stack.

## Decision

- One shared site that the whole community uses, with an open feed and data export for each masjid.
  Running your own copy is allowed but not supported.
- The backend stays on Cloudflare, starting on the free tier.
- The site is an installable website. App stores wait until people need something a website cannot
  do, such as home-screen widgets or reliable alarms.
- No peer-to-peer for now. It still needs an always-on computer, has no browser support, and gives
  admins no way to recover a lost key.

## Consequences

This replaces "No database or accounts" in [decisions.md](../decisions.md) once the editor is built.
Research: [community-masjid-platform-research.md](../community-masjid-platform-research.md).
