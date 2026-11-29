import { Clock3Icon } from "lucide-react";
import type { Masjid } from "@/lib/masjid-schema";
import { scheduleFor } from "@/lib/schedule";
import { changeLines, checkedMarker, shownFor, type View } from "@/lib/shown";
import { Check, DailyGrid } from "./Times";
import {
  JumuahLine,
  MasjidNote,
  OtherSchedule,
  TimesFootnote,
} from "./MasjidDetail";
import { SpecialTimes } from "./SpecialTimes";
import { useNow } from "./useNow";

/** One masjid's times for today, on its own page. Nothing renders until the browser knows the date. */
export default function MasjidTimes({ masjid }: { masjid: Masjid }) {
  const now = useNow();
  if (!now) return null;
  const schedule = scheduleFor(masjid, now);
  // The same default as the directory: Jumu‘ah on Friday, daily otherwise.
  const view: View = now.friday ? "jumuah" : "daily";
  const shown = shownFor(masjid, schedule, view);
  const marker = checkedMarker(
    now.date,
    shown,
    shown.checked,
    shown.next?.checked,
  );
  const jumuah = masjid.jumuahOnly || view === "jumuah";

  return (
    <section aria-labelledby="today-heading" className="space-y-3">
      <h2 id="today-heading" className="text-lg font-semibold tracking-tight">
        {jumuah ? "Jumu‘ah times" : "Today’s iqama times"}
      </h2>
      <MasjidNote masjid={masjid} />
      {shown.next && (
        <p className="flex items-center gap-2 font-bold text-primary">
          <Clock3Icon aria-hidden="true" className="size-4 shrink-0" />
          {shown.next.line}
        </p>
      )}
      {shown.times === "jumuah" ? (
        <JumuahLine masjid={masjid} schedule={schedule} />
      ) : shown.times === "daily" ? (
        <DailyGrid daily={schedule.daily} />
      ) : (
        <p>
          <Check masjid={masjid} />
        </p>
      )}
      {changeLines(schedule).map((line) => (
        <p key={line} className="text-sm font-semibold">
          {line}
        </p>
      ))}
      {marker && <p className="text-xs text-attention">{marker}</p>}
      <OtherSchedule masjid={masjid} schedule={schedule} view={view} />
      <SpecialTimes special={schedule.special} />
      <TimesFootnote masjid={masjid} schedule={schedule} />
    </section>
  );
}
