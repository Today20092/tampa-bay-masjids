import { Clock3Icon } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Collapsible, CollapsibleContent } from "@/components/ui/collapsible";
import type { Masjid } from "@/lib/masjid-schema";
import type { Schedule } from "@/lib/schedule";
import { checkedMarker, shownFor, type View } from "@/lib/shown";
import type { Now } from "@/lib/time";
import {
  ArabicName,
  JumuahLine,
  OtherSchedule,
  PlaceLine,
  SourceAndActions,
} from "./MasjidDetail";
import { MasjidHead, MasjidHeadTrigger } from "./MasjidHead";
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
  const marker = checkedMarker(
    now.date,
    shown,
    shown.checked,
    shown.next?.checked,
  );
  const headingId = `pinned-${masjid.id}`;

  return (
    <Card
      render={<Collapsible render={<section aria-labelledby={headingId} />} />}
      className="group/card grid gap-3 px-3 py-4 md:row-span-2 md:grid-rows-subgrid"
    >
      <MasjidHead
        masjid={masjid}
        schedule={schedule}
        view={view}
        pinned
        prominent
        onPin={onPin}
      >
        <h3 id={headingId} className="text-lg font-bold">
          <MasjidHeadTrigger masjid={masjid} />
        </h3>
        <div className="mt-1 flex flex-col items-start font-bold">
          <PlaceLine
            masjid={masjid}
            schedule={schedule}
            miles={miles}
            view={view}
            areaClassName="group-has-aria-expanded/card:whitespace-normal"
          />
          <ArabicName masjid={masjid} />
        </div>
      </MasjidHead>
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
        {marker && <p className="text-xs text-attention">{marker}</p>}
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
