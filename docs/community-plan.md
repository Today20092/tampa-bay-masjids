# Community plan

Agreed with the owner on 2026-11-29. Decisions that are hard to reverse are in [docs/adr](adr/).
The research behind them is in [community-masjid-platform-research.md](community-masjid-platform-research.md).

## Mission

Help people learn Islam, live it, and do it together.

Every tool should lead to something in the real world: someone gets to prayer, shows up, helps
someone or changes a habit. A tool that only gets people to scroll is not a priority.

## Who it serves

Worshippers who need correct times and directions, and the volunteers who keep a masjid's
information up to date. Neither should need to be technical.

## First problem

Times people can trust, and an easy way for a masjid volunteer to fix them. Before building, talk
to about three masjid volunteers and a few worshippers. Ask: "Tell me about the last time masjid
information failed you." If they name a different problem more often, change the plan.

## Pilot

- Tampa Bay only, because the owner can meet people and get them to try it.
- One shared website on Cloudflare ([ADR 3](adr/0003-shared-website.md)).
- Masjid editors approved in person; community votes confirm ([ADR 4](adr/0004-editors-and-votes.md)).
- Passkey accounts ([ADR 2](adr/0002-passkey-accounts.md)).
- No donations until the project has real costs.

## Measuring and feedback

Numbers serve two jobs: learning what to fix, and showing donors and masjids that it helps.

- Count visits, taps on Directions and WhatsApp, and which masjids people view.
- Ask "Did this help?" after someone uses the site, with an optional comment. No pop-ups.
- Collect no personal data.
- Report honest numbers. "120 people said this helped them get to prayer" counts answers, not
  visits.

Success in six months: three masjids updating their own times every week without the owner's help,
and people saying it helped them get to prayer or Jumu'ah.

## Brands

Islam with Ayoub stays the owner's personal voice. Our Jamaah is the community umbrella run by many
people ([ADR 5](adr/0005-two-brands.md)).

## Open source and contributors

- Code AGPL-3.0, masjid data CC0 ([ADR 1](adr/0001-open-licenses.md), [LICENSING.md](../LICENSING.md)).
- Now: a contributing guide and GitHub issue forms. Work is tracked in GitHub Issues.
- When outside contributors arrive: copy T3 Code's rules, scaled down: a vouched-contributor list, a
  limit on open pull requests per person, and proof that each change works.
- When agents work on their own: use the trust ladder to add guardrails before any auto-merge.
- Run the AGENTS.md review before inviting volunteers.

## Waiting on

- A reply from mosques.world, or 2026-12-13, before any voting work.
- Buying ourjamaah.org and ourjamaah.com.
- Conversations with Tampa volunteers and worshippers.

## Later ideas

Events, janazah notices, volunteer requests, reminders and Ramadan tools. A platform for approved
writers, with religious content reviewed by imams. Native apps, peer-to-peer and donations only
when there is a need.
