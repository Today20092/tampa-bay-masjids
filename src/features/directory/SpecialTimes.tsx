import { textLinkVariants } from "@/components/ui/text-link";
import { directionsUrl } from "@/lib/links";
import type { SpecialPrayers } from "@/lib/special-prayers";
import { formatDate, formatTime, formatWeekdayDate } from "@/lib/time";

/** Where a listed time came from and when it was checked. */
function Source({
  source,
  checked,
}: {
  source: { label: string; url?: string };
  checked: string;
}) {
  return (
    <p className="text-xs text-muted-foreground">
      Source:{" "}
      {source.url ? (
        <a
          className={textLinkVariants()}
          href={source.url}
          target="_blank"
          rel="noopener"
        >
          {source.label}
        </a>
      ) : (
        source.label
      )}{" "}
      · Checked {formatDate(checked)}
    </p>
  );
}

/** Eid and Ramadan night times listed today; renders nothing when there are none. */
export function SpecialTimes({ special }: { special: SpecialPrayers }) {
  if (!special.eid.length && !special.ramadan.length) return null;
  return (
    <div className="flex flex-col gap-2">
      {special.eid.map((eid) => (
        <div
          key={eid.date}
          className="flex flex-col gap-1 rounded-lg bg-muted p-3 text-sm"
        >
          <p className="font-bold">
            {eid.eid === "fitr" ? "Eid al-Fitr" : "Eid al-Adha"} ·{" "}
            {formatWeekdayDate(eid.date)}
          </p>
          <p className="tabular-nums">
            {eid.times.map((time) => formatTime(time)).join(", ")}
          </p>
          {eid.venue && (
            <a
              className="text-primary underline"
              href={directionsUrl(eid.venue)}
              target="_blank"
              rel="noopener"
            >
              <span className="block font-semibold">At {eid.venue.name}</span>
              {eid.venue.address}
            </a>
          )}
          <Source source={eid.source} checked={eid.checked} />
        </div>
      ))}
      {special.ramadan.map((nights) => (
        <div
          key={nights.from}
          className="flex flex-col gap-1 rounded-lg bg-muted p-3 text-sm"
        >
          <p className="font-bold">
            Ramadan nights · {formatDate(nights.from)} to{" "}
            {formatDate(nights.to)}
          </p>
          <p className="tabular-nums">
            {[
              nights.taraweeh && `Taraweeh ${formatTime(nights.taraweeh)}`,
              nights.qiyam && `Qiyam ${formatTime(nights.qiyam)}`,
            ]
              .filter(Boolean)
              .join(", ")}
          </p>
          <Source source={nights.source} checked={nights.checked} />
        </div>
      ))}
    </div>
  );
}
