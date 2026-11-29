import { Badge } from "@/components/ui/badge";
import { directionsUrl } from "@/lib/links";
import type { Masjid } from "@/lib/masjid-schema";
import {
  jumuahTimeKind,
  PRAYERS,
  type Schedule,
  type State,
} from "@/lib/schedule";
import type { Shown } from "@/lib/shown";
import { formatTime } from "@/lib/time";
import { CHECK, COMING_SOON, JUMUAH_ONLY } from "@/lib/wording";
import { cn } from "@/lib/utils";

/** A dash with a spoken explanation, for Friday's Dhuhr. */
export function Replaced() {
  return (
    <>
      <span aria-hidden="true">–</span>
      <span className="sr-only">Jumu‘ah instead</span>
    </>
  );
}

export function Check({
  masjid,
  children = CHECK,
}: {
  masjid?: Pick<Masjid, "comingSoon">;
  children?: React.ReactNode;
}) {
  if (masjid?.comingSoon)
    return (
      <span className="font-semibold text-muted-foreground">{COMING_SOON}</span>
    );
  return (
    <span className="font-semibold text-warning-foreground">{children}</span>
  );
}

export function DailyGrid({
  daily,
  pinned = false,
}: {
  daily: Schedule["daily"];
  pinned?: boolean;
}) {
  return (
    <div className="@container">
      <dl
        className={cn(
          "grid grid-cols-[repeat(auto-fit,minmax(3.15rem,1fr))] gap-1 text-center tabular-nums",
          // A wider Maghrib tile keeps sunset wording on one line; bigger pinned text needs more.
          pinned
            ? "@min-[18rem]:grid-cols-[1fr_1fr_1fr_2fr_1fr]"
            : "@min-[16rem]:grid-cols-[1fr_1fr_1fr_1.7fr_1fr]",
        )}
      >
        {daily.map(({ time, state }, k) => (
          <div
            key={PRAYERS[k]}
            className={cn(
              "rounded-md bg-muted py-1.5 text-xs",
              state === "next" &&
                "bg-primary font-bold text-primary-foreground",
              state === "past" && "text-subtle-foreground",
            )}
          >
            <dt>{PRAYERS[k]}</dt>
            <dd
              className={cn(
                pinned ? "text-base" : "text-sm",
                state !== "past" && "font-bold",
              )}
            >
              {time ? formatTime(time) : <Replaced />}
              {state === "next" && <span className="sr-only"> next</span>}
            </dd>
          </div>
        ))}
      </dl>
    </div>
  );
}

export function JumuahTimes({
  times,
  states,
  venue,
  timeIs,
  caption = true,
}: NonNullable<Masjid["jumuah"]> & { states: State[]; caption?: boolean }) {
  return (
    <>
      <span className="inline-flex flex-wrap justify-center gap-1 text-center tabular-nums">
        {times.map((time, k) => (
          <Badge
            key={time}
            size="time"
            variant={states[k] === "next" ? "default" : "muted"}
            className={cn(
              states[k] === "past"
                ? "font-normal text-subtle-foreground"
                : "font-bold",
            )}
          >
            {formatTime(time)}
            {states[k] === "next" && <span className="sr-only"> next</span>}
          </Badge>
        ))}
      </span>
      {caption && timeIs && (
        <span className="block pt-1 text-xs font-normal text-muted-foreground">
          {jumuahTimeKind(timeIs)}
        </span>
      )}
      {venue && (
        <a
          className="block py-2 text-sm font-normal text-primary underline"
          href={directionsUrl(venue)}
          target="_blank"
          rel="noopener"
        >
          <span className="block font-semibold">At {venue.name}</span>
          {venue.address}
        </a>
      )}
    </>
  );
}

/**
 * The Jumu‘ah times a table cell or list row shows, or the Check notice. `prefixed`
 * leads with the Jumu‘ah-only name where the surface does not already say Jumu‘ah.
 */
export function JumuahOrCheck({
  masjid,
  schedule,
  shown,
  prefixed,
}: {
  masjid: Masjid;
  schedule: Schedule;
  shown: Shown;
  prefixed: boolean;
}) {
  return (
    <>
      {prefixed && JUMUAH_ONLY}
      {shown.times === "jumuah" && schedule.jumuah ? (
        <JumuahTimes {...schedule.jumuah} states={schedule.jumuahStates} />
      ) : (
        <Check masjid={masjid} />
      )}
    </>
  );
}
