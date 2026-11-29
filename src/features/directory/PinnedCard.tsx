import { FOCUS } from "@/lib/focus";
import { Clock3Icon } from "lucide-react";
import { Card } from "@/components/ui/card";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";
import type { Masjid } from "@/lib/masjid-schema";
import type { Schedule } from "@/lib/schedule";
import { markerFor, shownFor, type View } from "@/lib/shown";
import type { Now } from "@/lib/time";
import {
  ArabicName,
  JumuahLine,
  MasjidNote,
  OtherSchedule,
  PlaceLine,
  SourceAndActions,
} from "./MasjidDetail";
import { HEAD, HeadActions, HeadName } from "./MasjidHead";
import { SpecialTimes } from "./SpecialTimes";
import { Check, DailyGrid } from "./Times";

export function PinnedCard({
  masjid,
  schedule,
  miles,
  now,
  view,
  onPin,
}: {
  masjid: Masjid;
  schedule: Schedule;
  miles?: number;
  now: Now;
  view: View;
  onPin: () => void;
}) {
  const shown = shownFor(masjid, schedule, view);
  const marker = markerFor(now, shown, "both");
  const headingId = `pinned-${masjid.id}`;

  return (
    <Card
      render={<Collapsible render={<section aria-labelledby={headingId} />} />}
      className="group/card grid gap-3 px-3 py-4 md:row-span-2 md:grid-rows-subgrid"
    >
      {/* Laid out like a narrow list row, so each action keeps one spot. */}
      <div className="@container/head">
        <div className="relative">
          <h3 id={headingId} className="text-lg font-bold">
            <CollapsibleTrigger
              data-key={FOCUS.row(masjid.id)}
              className={HEAD.card.trigger}
            >
              <HeadName masjid={masjid} size="card" />
            </CollapsibleTrigger>
          </h3>
          <div className="mt-1 flex flex-col items-start font-bold">
            <PlaceLine
              masjid={masjid}
              shown={shown}
              miles={miles}
              view={view}
              areaClassName="group-has-aria-expanded/card:whitespace-normal"
            />
            <ArabicName masjid={masjid} />
            <MasjidNote masjid={masjid} />
          </div>
          {/* With enlarged text there is no room beside the name. */}
          <HeadActions
            masjid={masjid}
            size="card"
            venue={shown.venue}
            pinned
            prominent
            onPin={onPin}
          />
        </div>
      </div>
      <div className="flex flex-col gap-2">
        {shown.next && (
          <p className="flex items-center gap-2 font-bold text-primary">
            <Clock3Icon aria-hidden="true" className="size-4 shrink-0" />
            {shown.next.line}
          </p>
        )}
        {shown.times === "jumuah" ? (
          <JumuahLine masjid={masjid} schedule={schedule} />
        ) : shown.times === "daily" ? (
          <DailyGrid daily={schedule.daily} pinned />
        ) : (
          <p>
            <Check masjid={masjid} />
          </p>
        )}
        {shown.changes.map((line) => (
          <p key={line} className="text-sm font-semibold">
            {line}
          </p>
        ))}
        <SpecialTimes special={schedule.special} />
        {marker && <p className="text-xs text-warning-foreground">{marker}</p>}
        <CollapsibleContent>
          <div className="mt-1 flex flex-col gap-2 border-t pt-2">
            <OtherSchedule
              masjid={masjid}
              schedule={schedule}
              view={view}
              pinned
            />
            <p className="text-xs text-muted-foreground">{masjid.address}</p>
            <SourceAndActions masjid={masjid} schedule={schedule} />
          </div>
        </CollapsibleContent>
      </div>
    </Card>
  );
}
