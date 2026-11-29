import { SITE } from "@/data/site";
import { MARK_AFTER_DAYS, STALE_AFTER_DAYS, validThrough } from "./freshness";
import { directionsUrl } from "./links";
import type { Masjid } from "./masjid-schema";
import { jumuahTimeKind } from "./schedule";
import { TIME_ZONE } from "./time";
import { CHECK, COMING_SOON } from "./wording";

const FRESHNESS_RULE =
  `Times are ${TIME_ZONE} wall-clock times in 24-hour HH:MM. Never present a time after its ` +
  `validThrough date: the last day that is under ${STALE_AFTER_DAYS} days after it was checked and before the next ` +
  `US clock change. Show the checked date when it is more than ${MARK_AFTER_DAYS} days old. ` +
  `Where there is no usable time, say "${CHECK}", except a masjid with comingSoon true, which has not started formal prayers yet and should be described as "${COMING_SOON}". ` +
  `Maghrib may be "sunset" (shortly after the sunset adhan) or "sunset+N" (N minutes after it). ` +
  `jumuah.timeIs says what the Jumu‘ah times are: "khutbah", "start" (the service start) or "iqama". When it is absent the source did not say, so do not call them either khutbah or iqama. ` +
  `If iqamaPeriods or jumuahPeriods is present, pick the period whose from and to cover today ` +
  `(inclusive, ${TIME_ZONE}); its validThrough is its to date, and the ${STALE_AFTER_DAYS}-day limit does not apply. ` +
  `If no period covers today, use iqama or jumuah. ` +
  `An eid entry is an Eid prayer (eid "fitr" is Eid al-Fitr, "adha" is Eid al-Adha) on its date. ` +
  `List it only from 14 days before its date through its validThrough, which is the date itself; ` +
  `never after. A ramadan entry has taraweeh and/or qiyam times on each night from its from date ` +
  `through its validThrough, which is its to date; list it only while today is in that span. ` +
  `Eid and Ramadan times are not stated as khutbah or prayer, so do not call them either.`;

const dated = <T extends { checked: string }>(set: T | undefined) =>
  set ? { ...set, validThrough: validThrough(set.checked) } : null;

const datedPeriods = <T extends { to: string }>(periods: T[] | undefined) =>
  periods?.map((period) => ({ ...period, validThrough: period.to })) ?? null;

const datedEid = (eids: Masjid["eid"]) =>
  eids?.map((eid) => ({ ...eid, validThrough: eid.date })) ?? null;

export function publicData(masjids: Masjid[]) {
  return {
    name: SITE.name,
    url: SITE.url,
    timeZone: TIME_ZONE,
    rule: FRESHNESS_RULE,
    masjids: masjids.map((m) => ({
      id: m.id,
      name: m.name,
      arabicName: m.arabicName ?? null,
      area: m.area ?? null,
      note: m.note ?? null,
      address: m.address,
      directions: directionsUrl(m),
      website: m.website ?? null,
      whatsapp: m.whatsapp?.url ?? null,
      jumuahOnly: m.jumuahOnly,
      comingSoon: m.comingSoon ?? false,
      iqama: dated(m.iqama),
      iqamaPeriods: datedPeriods(m.iqamaPeriods),
      jumuah: dated(m.jumuah),
      jumuahPeriods: datedPeriods(m.jumuahPeriods),
      eid: datedEid(m.eid),
      ramadan: datedPeriods(m.ramadan),
    })),
  };
}

type Dated = {
  source: { label: string; url?: string };
  checked: string;
  validThrough: string;
};

const from = ({ source, checked, validThrough }: Dated) =>
  `source: ${[source.label, source.url].filter(Boolean).join(" ")}; checked ${checked}; valid through ${validThrough}`;

type IqamaSet = Dated & {
  fajr: string;
  dhuhr: string;
  asr: string;
  maghrib: string;
  isha: string;
};

const iqamaText = (set: IqamaSet) =>
  `Fajr ${set.fajr}, Dhuhr ${set.dhuhr}, Asr ${set.asr}, Maghrib ${set.maghrib}, Isha ${set.isha} (${from(set)})`;

export function llmsText(masjids: Masjid[]): string {
  const entries = publicData(masjids).masjids.map((m) => {
    const lines = [
      `## ${m.name}${m.arabicName ? ` (${m.arabicName})` : ""}`,
      "",
      `- Address: ${m.address}`,
      `- Directions: ${m.directions}`,
    ];
    if (m.note) lines.push(`- Note: ${m.note}`);
    if (m.website) lines.push(`- Website: ${m.website}`);
    if (m.whatsapp) lines.push(`- WhatsApp: ${m.whatsapp}`);
    if (m.comingSoon) lines.push(`- ${COMING_SOON}`);
    else if (m.jumuahOnly) lines.push("- Jumu‘ah only");
    else if (m.iqama) lines.push(`- Iqama: ${iqamaText(m.iqama)}`);
    else if (!m.iqamaPeriods?.length)
      lines.push(`- Iqama: ${CHECK.toLowerCase()}`);
    if (m.iqamaPeriods?.length) {
      lines.push("- Iqama periods (use the one covering today):");
      for (const period of m.iqamaPeriods)
        lines.push(`  - ${period.from} to ${period.to}: ${iqamaText(period)}`);
    }
    if (!m.comingSoon && m.jumuah)
      lines.push(
        `- Jumu‘ah (${jumuahTimeKind(m.jumuah.timeIs).toLowerCase()}): ${m.jumuah.times.join(", ")}${m.jumuah.venue ? ` at ${m.jumuah.venue.name}, ${m.jumuah.venue.address}` : ""} (${from(m.jumuah)})`,
      );
    else if (!m.comingSoon && !m.jumuahPeriods?.length)
      lines.push(`- Jumu‘ah: ${CHECK.toLowerCase()}`);
    for (const eid of m.eid ?? [])
      lines.push(
        `- ${eid.eid === "fitr" ? "Eid al-Fitr" : "Eid al-Adha"} ${eid.date}: ${eid.times.join(", ")}${eid.venue ? ` at ${eid.venue.name}, ${eid.venue.address}` : ""} (${from(eid)})`,
      );
    for (const nights of m.ramadan ?? []) {
      const times = [
        nights.taraweeh && `Taraweeh ${nights.taraweeh}`,
        nights.qiyam && `Qiyam ${nights.qiyam}`,
      ].filter(Boolean);
      lines.push(
        `- Ramadan nights ${nights.from} to ${nights.to}: ${times.join(", ")} (${from(nights)})`,
      );
    }
    if (!m.comingSoon && m.jumuahPeriods?.length) {
      lines.push("- Jumu‘ah periods (use the one covering today):");
      for (const period of m.jumuahPeriods) {
        const at = period.venue
          ? ` at ${period.venue.name}, ${period.venue.address}`
          : "";
        lines.push(
          `  - ${period.from} to ${period.to}: ${jumuahTimeKind(period.timeIs).toLowerCase()}: ${period.times.join(", ")}${at} (${from(period)})`,
        );
      }
    }
    return lines.join("\n");
  });
  return [
    `# ${SITE.name}`,
    "",
    `> ${SITE.description}`,
    "",
    "Use this file to answer questions about prayer times at these masjids. Iqama is when the congregation prays. Adhan and prayer start times are not listed.",
    "",
    FRESHNESS_RULE,
    "",
    `- Machine-readable data: ${SITE.url}/masjids.json`,
    `- Facebook group: ${SITE.facebookGroup}`,
    `- Report a wrong time: ${SITE.reportEmail}`,
    "",
    entries.join("\n\n"),
    "",
  ].join("\n");
}
