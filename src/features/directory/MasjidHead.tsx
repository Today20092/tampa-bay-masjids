import { ChevronDownIcon } from "lucide-react";
import type { Masjid } from "@/lib/masjid-schema";
import type { Venue } from "@/lib/shown";
import { Directions, PinButton } from "./MasjidDetail";
import { MasjidMark } from "./MasjidMark";

/**
 * The narrow header's classes for each place it appears. Each names its own
 * container query, so enlarged text falls back at its own width: the list below
 * 17rem, a pinned card below 18rem.
 */
export const HEAD = {
  list: {
    row: "flex min-h-11 items-center gap-2 pr-26 @max-[17rem]/directory:flex-wrap @max-[17rem]/directory:pr-0",
    chevron: "group-aria-expanded/row:rotate-180",
    name: "min-w-0 flex-1 @max-[17rem]/directory:min-w-24",
    actions:
      "absolute top-0 right-0 flex gap-1.5 @max-[17rem]/directory:static @max-[17rem]/directory:mt-2",
  },
  card: {
    trigger:
      "group/details flex min-h-11 w-full items-center gap-2 pr-26 text-left @max-[18rem]/head:flex-wrap @max-[18rem]/head:pr-0",
    chevron: "group-aria-expanded/details:rotate-180",
    name: "min-w-0 flex-1 @max-[18rem]/head:min-w-24",
    actions:
      "absolute top-0 right-0 flex gap-1.5 @max-[18rem]/head:static @max-[18rem]/head:mt-2",
  },
} as const;

/** Chevron, masjid mark and name, inside the caller's trigger. */
export function HeadName({
  masjid,
  size,
}: {
  masjid: Masjid;
  size: keyof typeof HEAD;
}) {
  return (
    <>
      <ChevronDownIcon
        aria-hidden="true"
        className={`size-4 shrink-0 ${HEAD[size].chevron}`}
      />
      <MasjidMark masjid={masjid} />
      <span className={HEAD[size].name}>{masjid.name}</span>
    </>
  );
}

/** Directions and Pin beside the name. The caller keeps the relative wrapper and any comment. */
export function HeadActions({
  masjid,
  size,
  venue,
  pinned,
  prominent = false,
  onPin,
}: {
  masjid: Masjid;
  size: keyof typeof HEAD;
  venue?: Venue;
  pinned: boolean;
  prominent?: boolean;
  onPin: () => void;
}) {
  return (
    <div className={HEAD[size].actions}>
      <Directions
        masjid={masjid}
        venue={venue}
        prominent={prominent}
        iconOnly
      />
      <PinButton masjid={masjid} pinned={pinned} onPin={onPin} iconOnly />
    </div>
  );
}
