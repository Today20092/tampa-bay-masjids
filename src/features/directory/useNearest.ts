import { useEffect, useRef, useState } from "react";
import type { Point } from "@/lib/distance";
import { readHere, writeHere } from "@/lib/here";

const BLOCKED =
  "Location is blocked. Allow it for this site in your browser, then tap Nearest again.";
const NOT_FOUND = "Your location could not be found. Tap Nearest to try again.";

type State =
  | { step: "off" }
  // `last` keeps the list sorted while a newer position is found.
  | { step: "finding"; last?: Point }
  | { step: "failed"; message: string }
  // `old` marks a position from an earlier visit that has not been refreshed.
  | { step: "on"; here: Point; old?: boolean };

async function permission() {
  try {
    return (await navigator.permissions.query({ name: "geolocation" })).state;
  } catch {
    return "prompt";
  }
}

/**
 * The visitor's location, first asked for on a tap, then kept in this browser
 * until they turn it off or block it.
 */
export function useNearest() {
  const [state, setState] = useState<State>({ step: "off" });
  // A newer tap makes an older answer irrelevant.
  const request = useRef(0);

  function locate(last?: Point) {
    const current = ++request.current;
    if (!("geolocation" in navigator))
      return setState({ step: "failed", message: NOT_FOUND });
    setState({ step: "finding", last });
    navigator.geolocation.getCurrentPosition(
      ({ coords }) => {
        if (current !== request.current) return;
        const here = { lat: coords.latitude, lng: coords.longitude };
        writeHere(here);
        setState({ step: "on", here });
      },
      (error) => {
        if (current !== request.current) return;
        const denied = error.code === error.PERMISSION_DENIED;
        if (denied) writeHere(null);
        else if (last) return setState({ step: "on", here: last, old: true });
        setState({ step: "failed", message: denied ? BLOCKED : NOT_FOUND });
      },
      { timeout: 10_000, maximumAge: 60_000 },
    );
  }

  useEffect(() => {
    const last = readHere();
    if (!last) return;
    setState({ step: "on", here: last });
    const current = request.current;
    void permission().then((answer) => {
      if (current !== request.current) return;
      // Only a standing grant is refreshed: asking would prompt on every visit.
      if (answer === "granted") return locate(last);
      if (answer === "denied") {
        writeHere(null);
        return setState({ step: "off" });
      }
      setState({ step: "on", here: last, old: true });
    });
    // Runs once, when the page opens.
  }, []);

  const here =
    state.step === "on"
      ? state.here
      : state.step === "finding"
        ? (state.last ?? null)
        : null;

  function toggle() {
    // Tapping while finding cancels: a dismissed prompt may never answer.
    if (state.step === "on" || state.step === "finding") {
      request.current++;
      writeHere(null);
      return setState({ step: "off" });
    }
    locate();
  }

  const old = state.step === "on" && state.old === true;

  const message = {
    off: "",
    finding: "Finding your location… Tap Nearest to cancel.",
    failed: state.step === "failed" ? state.message : "",
    on: old
      ? "Nearest to your last location."
      : "Nearest first, in straight-line miles.",
  }[state.step];

  return {
    toggle,
    /** Find the position again, or for the first time. */
    locate: () => locate(here ?? undefined),
    message,
    on: here !== null,
    finding: state.step === "finding",
    failed: state.step === "failed",
    old,
    here,
  };
}
