import { describe, expect, it } from "vitest";
import { firstVisible, FOCUS } from "./focus";

const element = (id: string, rects: number) => ({
  id,
  getClientRects: () => ({ length: rects }) as DOMRectList,
});

describe("focus", () => {
  it("picks the copy of a target that is on screen", () => {
    const targets = [element("hidden", 0), element("shown", 1)];
    expect(firstVisible(targets)?.id).toBe("shown");
    expect(firstVisible([element("hidden", 0)])).toBe(undefined);
    expect(firstVisible([])).toBe(undefined);
  });

  it("keeps the keys that other components write out by hand", () => {
    expect(FOCUS.pin("a")).toBe("pin-a");
    expect(FOCUS.row("a")).toBe("row-a");
  });
});
