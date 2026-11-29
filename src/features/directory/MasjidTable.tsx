import { ChevronDownIcon } from "lucide-react";
import { Fragment } from "react";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import type { Masjid } from "@/lib/masjid-schema";
import { PRAYERS, type Schedule } from "@/lib/schedule";
import { checkedMarker, shownFor, type Shown, type View } from "@/lib/shown";
import { formatDateWithYear, formatTime, type Now } from "@/lib/time";
import { validThrough } from "@/lib/freshness";
import { cn } from "@/lib/utils";
import {
  ArabicName,
  Directions,
  MasjidNote,
  OtherSchedule,
  PinButton,
  PlaceLine,
  SourceAndActions,
} from "./MasjidDetail";
import { MasjidMark } from "./MasjidMark";
import { SpecialTimes } from "./SpecialTimes";
import { Check, DailyGrid, JumuahTimes, Replaced } from "./Times";

export interface Row {
  masjid: Masjid;
  schedule: Schedule;
  /** Straight-line miles from the visitor, only while sorted by distance */
  miles?: number;
}

/** Printed on paper: the checked date and the last date the shown times may be trusted. */
function PrintDates({ schedule, shown }: { schedule: Schedule; shown: Shown }) {
  if (!shown.checked) return null;
  const span =
    shown.times === "daily" ? schedule.iqamaSpan : schedule.jumuahSpan;
  const through = span?.to ?? validThrough(shown.checked);
  return (
    <span className="hidden font-normal print:block">
      Checked {formatDateWithYear(shown.checked)}
      <br />
      Valid through {formatDateWithYear(through)}
    </span>
  );
}

function Cells({
  masjid,
  schedule,
  view,
  shown,
}: Row & { view: View; shown: Shown }) {
  const wide = "h-12 px-1 text-center whitespace-normal sm:h-14 sm:text-sm";
  if (shown.times === "daily")
    return schedule.daily.map(({ time, state }, k) => (
      <TableCell
        key={PRAYERS[k]}
        className={cn(
          "h-12 px-1 text-center text-xs tabular-nums sm:h-14 sm:text-sm",
          state === "past" && "text-past",
        )}
      >
        <Badge
          size="pill"
          variant={state === "next" ? "default" : "plain"}
          className={cn(
            state === "next" && "font-bold",
            "print:font-semibold", // paper shows no next or past emphasis
          )}
        >
          {time ? formatTime(time) : <Replaced />}
          {state === "next" && <span className="sr-only"> next</span>}
        </Badge>
      </TableCell>
    ));
  const times =
    shown.times === "jumuah" && schedule.jumuah ? (
      <JumuahTimes {...schedule.jumuah} states={schedule.jumuahStates} />
    ) : (
      <Check masjid={masjid} />
    );
  if (view === "jumuah") return <TableCell className={wide}>{times}</TableCell>;
  return (
    <TableCell colSpan={PRAYERS.length} className={wide}>
      {masjid.jumuahOnly && "Jumu‘ah only · "}
      {times}
    </TableCell>
  );
}

function RowDetail({ masjid, schedule, view }: Row & { view: View }) {
  return (
    <div className="flex flex-col gap-2 text-sm">
      <SpecialTimes special={schedule.special} />
      <OtherSchedule masjid={masjid} schedule={schedule} view={view} />
      <div>
        {masjid.arabicName && (
          <p>
            <ArabicName masjid={masjid} />
          </p>
        )}
        <p className="text-muted-foreground">{masjid.address}</p>
      </div>
      <SourceAndActions masjid={masjid} schedule={schedule} />
    </div>
  );
}

export function MasjidTable({
  rows,
  searching,
  view,
  now,
  openId,
  pins,
  onToggle,
  onPin,
}: {
  /** Every masjid to print; on screen, pinned ones are left to the cards. */
  rows: Row[];
  searching: boolean;
  view: View;
  now: Now | null;
  openId: string | null;
  pins: string[];
  onToggle: (id: string) => void;
  onPin: (id: string) => void;
}) {
  const columns = view === "daily" ? [...PRAYERS] : ["Jumu‘ah"];
  const caption = view === "daily" ? "Daily iqama times" : "Jumu‘ah times";
  const sticky = "sticky left-0 z-10";
  const hiddenOnScreen = (id: string) => !searching && pins.includes(id);
  const onScreen = rows.filter((row) => !hiddenOnScreen(row.masjid.id));

  return (
    <div className="@container/directory">
      <Card
        render={<ul aria-label={caption} />}
        className="divide-y @min-[42rem]/directory:hidden print:hidden"
      >
        {onScreen.map((row) => {
          const { masjid, schedule } = row;
          const open = openId === masjid.id;
          const shown = shownFor(masjid, schedule, view);
          const marker = now
            ? checkedMarker(now.date, shown, shown.checked)
            : null;
          const pinned = pins.includes(masjid.id);
          return (
            <Collapsible
              key={masjid.id}
              open={open}
              onOpenChange={() => onToggle(masjid.id)}
              render={<li />}
              className="flex flex-col gap-2 px-3 py-3"
            >
              {/* The icons overlay the button's first line, so the location keeps the full width. */}
              <div className="relative">
                <CollapsibleTrigger
                  className="group/row flex w-full flex-col items-stretch gap-1 text-left font-semibold"
                  data-key={`row-${masjid.id}`}
                >
                  <span className="flex min-h-11 items-center gap-2 pr-26 @max-[17rem]/directory:flex-wrap @max-[17rem]/directory:pr-0">
                    <ChevronDownIcon
                      aria-hidden="true"
                      className="size-4 shrink-0 group-aria-expanded/row:rotate-180"
                    />
                    <MasjidMark masjid={masjid} />
                    <span className="min-w-0 flex-1 @max-[17rem]/directory:min-w-24">
                      {masjid.name}
                    </span>
                  </span>
                  <PlaceLine
                    {...row}
                    view={view}
                    areaClassName="group-aria-expanded/row:whitespace-normal"
                  />
                  <MasjidNote masjid={masjid} />
                </CollapsibleTrigger>
                {/* With enlarged text there is no room beside the name. */}
                <div className="absolute top-0 right-0 flex gap-1.5 @max-[17rem]/directory:static @max-[17rem]/directory:mt-2">
                  <Directions {...row} view={view} iconOnly />
                  <PinButton
                    masjid={masjid}
                    pinned={pinned}
                    onPin={() => onPin(masjid.id)}
                    iconOnly
                  />
                </div>
              </div>
              {shown.times === "daily" ? (
                <DailyGrid daily={schedule.daily} />
              ) : (
                <p className="text-sm">
                  {view === "daily" && masjid.jumuahOnly && "Jumu‘ah only · "}
                  {shown.times === "jumuah" && schedule.jumuah ? (
                    <JumuahTimes
                      {...schedule.jumuah}
                      states={schedule.jumuahStates}
                    />
                  ) : (
                    <Check masjid={masjid} />
                  )}
                </p>
              )}
              {shown.change && (
                <p className="text-sm font-semibold">{shown.change}</p>
              )}
              {marker && <p className="text-xs text-attention">{marker}</p>}
              <CollapsibleContent>
                <div className="rounded-lg bg-detail p-3">
                  <RowDetail {...row} view={view} />
                </div>
              </CollapsibleContent>
            </Collapsible>
          );
        })}
      </Card>
      <Table
        className="text-xs"
        containerProps={{
          role: "region",
          "aria-label": `${caption} table`,
          tabIndex: 0,
          className:
            "hidden rounded-xl border bg-card shadow-lift [container-type:inline-size] @min-[42rem]/directory:block print:block! print:overflow-visible print:border-0 print:shadow-none",
        }}
      >
        <TableCaption className="sr-only">{caption}</TableCaption>
        <TableHeader className="bg-muted">
          <TableRow className="border-row hover:bg-muted">
            <TableHead
              scope="col"
              className={cn(
                sticky,
                "h-10 bg-muted pr-1 pl-3 font-semibold sm:h-11 sm:pl-5",
              )}
            >
              Masjid
            </TableHead>
            {columns.map((name) => (
              <TableHead
                key={name}
                scope="col"
                className={cn(
                  "h-10 px-1 text-center font-semibold sm:h-11",
                  view === "daily" && "w-12 sm:w-[12%]",
                )}
              >
                {name}
              </TableHead>
            ))}
            <TableHead scope="col" className="pr-3 text-right print:hidden">
              <span className="sr-only">Actions</span>
            </TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {rows.map((row) => {
            const { masjid } = row;
            const open = openId === masjid.id;
            const shown = shownFor(masjid, row.schedule, view);
            const marker = now
              ? checkedMarker(now.date, shown, shown.checked)
              : null;
            const pinned = pins.includes(masjid.id);
            return (
              <Fragment key={masjid.id}>
                <TableRow
                  className={cn(
                    "border-row hover:bg-transparent has-aria-expanded:bg-transparent",
                    hiddenOnScreen(masjid.id) && "hidden print:table-row",
                  )}
                >
                  <TableHead
                    scope="row"
                    className={cn(sticky, "bg-card p-0 whitespace-normal")}
                  >
                    <button
                      type="button"
                      className="group/row flex min-h-12 w-full min-w-22 cursor-pointer items-center gap-1 py-1.5 pr-2 pl-2 text-left text-xs font-semibold hover:bg-muted aria-expanded:bg-muted sm:min-h-14 sm:gap-2 sm:pl-4 sm:text-sm -outline-offset-3!"
                      aria-expanded={open}
                      data-key={`row-${masjid.id}`}
                      aria-controls={open ? `detail-${masjid.id}` : undefined}
                      onClick={() => onToggle(masjid.id)}
                    >
                      <ChevronDownIcon
                        aria-hidden="true"
                        className="size-4 shrink-0 group-aria-expanded/row:rotate-180 print:hidden"
                      />
                      <MasjidMark masjid={masjid} />
                      <span>
                        {masjid.name}
                        <PlaceLine
                          {...row}
                          view={view}
                          className="block sm:text-sm"
                          areaClassName="whitespace-normal"
                        />
                        {marker && (
                          <span className="block font-normal text-attention print:hidden">
                            {marker}
                          </span>
                        )}
                        <PrintDates schedule={row.schedule} shown={shown} />
                        {[masjid.note, shown.change].map(
                          (line) =>
                            line && (
                              <span
                                key={line}
                                className="hidden font-normal print:block"
                              >
                                {line}
                              </span>
                            ),
                        )}
                      </span>
                    </button>
                  </TableHead>
                  <Cells {...row} view={view} shown={shown} />
                  <TableCell className="pr-3 text-right print:hidden">
                    <div className="flex justify-end">
                      <Directions {...row} view={view} />
                      <PinButton
                        masjid={masjid}
                        pinned={pinned}
                        onPin={() => onPin(masjid.id)}
                        compact
                      />
                    </div>
                  </TableCell>
                </TableRow>
                {open && !hiddenOnScreen(masjid.id) && (
                  <TableRow
                    id={`detail-${masjid.id}`}
                    className="border-row hover:bg-transparent print:hidden"
                  >
                    <TableCell
                      colSpan={columns.length + 2}
                      className="bg-detail p-0 whitespace-normal"
                    >
                      <div className="sticky left-0 w-[100cqw] p-5">
                        <MasjidNote masjid={masjid} />
                        {shown.change && (
                          <p className="mb-2 text-sm font-semibold">
                            {shown.change}
                          </p>
                        )}
                        <RowDetail {...row} view={view} />
                      </div>
                    </TableCell>
                  </TableRow>
                )}
              </Fragment>
            );
          })}
        </TableBody>
      </Table>
    </div>
  );
}
