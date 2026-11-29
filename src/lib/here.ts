import type { Point } from "./distance";

const KEY = "here";

type Store = Pick<Storage, "getItem" | "setItem" | "removeItem">;
const browserStore = (): Store => localStorage;

/** The visitor's last shared location. Stored text is untrusted. */
export function readHere(store = browserStore): Point | null {
  try {
    const value = JSON.parse(store().getItem(KEY) ?? "null") as Point | null;
    return Number.isFinite(value?.lat) && Number.isFinite(value?.lng)
      ? { lat: value!.lat, lng: value!.lng }
      : null;
  } catch {
    return null;
  }
}

/** `null` forgets it. Three decimals (about 100 m) are enough to sort by. */
export function writeHere(here: Point | null, store = browserStore): void {
  const round = (degrees: number) => Math.round(degrees * 1000) / 1000;
  try {
    if (!here) return store().removeItem(KEY);
    store().setItem(
      KEY,
      JSON.stringify({ lat: round(here.lat), lng: round(here.lng) }),
    );
  } catch {
    // Storage may be blocked or full; the location then lasts until the page closes.
  }
}
