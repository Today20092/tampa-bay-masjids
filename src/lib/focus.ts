/**
 * The `data-key` of each element that focus can be sent to. MasjidDetail,
 * MasjidTable and PinnedCard write the pin and row keys out by hand.
 */
export const FOCUS = {
  pin: (id: string) => `pin-${id}`,
  row: (id: string) => `row-${id}`,
  searchInput: "directory-search-input",
  openSearch: "open-search",
  nearest: "nearest",
} as const;

/** The list and the table can both render a key; only one of them is on screen. */
export const firstVisible = <T extends Pick<Element, "getClientRects">>(
  targets: ArrayLike<T>,
) => Array.from(targets).find((target) => target.getClientRects().length);
