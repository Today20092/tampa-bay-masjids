import { useEffect, useRef, useState } from "react";
import { firstVisible, FOCUS } from "@/lib/focus";

const visibleTarget = (key: string) =>
  firstVisible(document.querySelectorAll<HTMLElement>(`[data-key="${key}"]`));

/**
 * Where focus goes as the page changes, and what screen readers hear.
 * `placed` is true once the time has put every row where it belongs.
 */
export function useFocusStatus(placed: boolean) {
  const [status, setStatus] = useState("");
  const [linked, setLinked] = useState<string | null>(null);
  const pending = useRef<string | null>(null);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);

  // A linked masjid is scrolled to once the pins and the time have placed it.
  useEffect(() => {
    if (!linked || !placed) return;
    const target = visibleTarget(FOCUS.row(linked));
    target?.focus({ preventScroll: true });
    target?.closest("li, tr, section")?.scrollIntoView();
    setLinked(null);
  }, [linked, placed]);

  // Runs after every render: the target may not exist until this one.
  useEffect(() => {
    if (!pending.current) return;
    visibleTarget(pending.current)?.focus();
    pending.current = null;
  });

  return {
    status,
    /** Speak now, dropping any announcement still waiting. */
    say(text: string) {
      clearTimeout(timer.current);
      setStatus(text);
    },
    /** Speak after a pause, so typing does not announce every letter. */
    sayLater(text: string) {
      clearTimeout(timer.current);
      timer.current = setTimeout(() => setStatus(text), 500);
    },
    focusNow(key: string) {
      visibleTarget(key)?.focus();
    },
    /** Focus once the next render is on screen; null leaves focus alone. */
    focusNext(key: string | null) {
      if (key) pending.current = key;
    },
    /** Scroll to and focus a linked masjid's row. */
    arriveAt: setLinked,
  };
}
