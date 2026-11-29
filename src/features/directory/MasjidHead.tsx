import { ChevronDownIcon } from "lucide-react";
import type { ReactNode } from "react";
import { CollapsibleTrigger } from "@/components/ui/collapsible";
import type { Masjid } from "@/lib/masjid-schema";
import type { Schedule } from "@/lib/schedule";
import type { View } from "@/lib/shown";
import { cn } from "@/lib/utils";
import { Directions, PinButton } from "./MasjidDetail";
import { MasjidMark } from "./MasjidMark";

/**
 * The top of a narrow list row and of a pinned card, so each action keeps one
 * spot. `children` is a MasjidHeadTrigger and any lines after it.
 *
 * With enlarged text there is no room beside the name, so under 18rem the
 * buttons move below those lines (a long name in a card heading needs that much).
 * MasjidHeadTrigger uses the same width.
 */
export function MasjidHead({
  masjid,
  schedule,
  view,
  pinned,
  prominent,
  onPin,
  children,
}: {
  masjid: Masjid;
  schedule: Schedule;
  view: View;
  pinned: boolean;
  /** Fills the Directions button */
  prominent?: boolean;
  onPin: () => void;
  children: ReactNode;
}) {
  return (
    <div className="@container/head">
      {/* The buttons overlay the first line, so later lines keep the full width. */}
      <div className="relative">
        {children}
        <div className="absolute top-0 right-0 flex gap-1.5 @max-[18rem]/head:static @max-[18rem]/head:mt-2">
          <Directions
            masjid={masjid}
            schedule={schedule}
            view={view}
            prominent={prominent}
            iconOnly
          />
          <PinButton masjid={masjid} pinned={pinned} onPin={onPin} iconOnly />
        </div>
      </div>
    </div>
  );
}

/** Arrow, mark and name, which open the details. `children` also toggles them. */
export function MasjidHeadTrigger({
  masjid,
  className,
  children,
}: {
  masjid: Masjid;
  className?: string;
  children?: ReactNode;
}) {
  return (
    <CollapsibleTrigger
      className={cn(
        "group/trigger flex w-full flex-col items-stretch gap-1 text-left",
        className,
      )}
      data-key={`row-${masjid.id}`}
    >
      <span className="flex min-h-11 items-center gap-2 pr-26 @max-[18rem]/head:flex-wrap @max-[18rem]/head:pr-0">
        <ChevronDownIcon
          aria-hidden="true"
          className="size-4 shrink-0 group-aria-expanded/trigger:rotate-180"
        />
        <MasjidMark masjid={masjid} />
        <span className="min-w-0 flex-1 @max-[18rem]/head:min-w-24">
          {masjid.name}
        </span>
      </span>
      {children}
    </CollapsibleTrigger>
  );
}
