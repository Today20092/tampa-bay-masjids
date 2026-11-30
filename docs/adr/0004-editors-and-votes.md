# 4. Masjid editors publish; community votes confirm

Date: 2026-11-29. Status: accepted, not built.

## Context

Nobody clearly runs masjid information; volunteers do. The owner wants a vouching system where many
people confirm a time and trusted people count for more. The masjid sets its own times, so a
majority could repeat an old one.

## Decision

- The owner approves the first editors in person, at least two per masjid. The imam or board can
  remove any of them.
- During the pilot the owner reviews editors' changes. Afterwards, an approved editor's change goes
  live at once, with automatic checks, visible history and undo.
- Anyone can tap "correct" or "wrong" without an account. Those taps are signals only.
- Signed-in voters build a private reputation. Trusted votes confirm or flag an editor's time, and
  can change the time only where a masjid has no editor.
- No voting work before 2026-12-13, while we wait to hear whether mosques.world wants to work
  together. If not, build here and reuse its AGPL trust engine.

## Consequences

This changes the current rule that a person reviews every data change and that times come only from
the masjid's own public channel. Update [AGENTS.md](../../AGENTS.md) when the editor ships.
