# 1. AGPL-3.0 for code, CC0 for masjid data

Date: 2026-11-29. Status: accepted.

## Context

The project should stay free and open, and nobody should be able to take it, close it and sell
premium features. The repository had no license, so nobody could legally reuse it.

## Decision

- Code is AGPL-3.0-or-later, so hosted copies must share their changes. It also lets us reuse code
  from AGPL projects such as mosques.world and OpenMasjid.
- A section 7 permission allows app store distribution. Only copyright holders can grant it, so it
  was added while the owner was the only author.
- Masjid records are CC0, excluding logos and Google place IDs.
- "No paid tier" is a project rule in [LICENSING.md](../../LICENSING.md). No license can enforce it.

## Consequences

Contributors must agree that their work carries the app store permission. MIT was rejected because
it allows closed, paid copies. GPL-3.0 was rejected because it does not cover hosted websites.

Research: [community-masjid-platform-research.md](../community-masjid-platform-research.md#5-licensing).
