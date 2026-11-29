import { useEffect, useState } from "react";
import { nowInTampa, type Now } from "@/lib/time";

/** Current Tampa time, updated while the page stays open; null during the static render. */
export function useNow() {
  const [now, setNow] = useState<Now | null>(null);
  useEffect(() => {
    const tick = () => {
      const next = nowInTampa();
      setNow((last) =>
        last?.date === next.date && last.minutes === next.minutes ? last : next,
      );
    };
    tick();
    const timer = setInterval(tick, 5_000);
    // A phone waking from sleep should not wait for the next interval.
    document.addEventListener("visibilitychange", tick);
    return () => {
      clearInterval(timer);
      document.removeEventListener("visibilitychange", tick);
    };
  }, []);
  return now;
}
