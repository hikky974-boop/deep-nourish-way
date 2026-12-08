import { describe, expect, it } from "vitest";
import { isChristmasOfferActive } from "./christmasOffer";

describe("Christmas offer visibility", () => {
  it("is hidden one millisecond before 2026-12-09T20:00:00Z", () => {
    expect(isChristmasOfferActive(new Date("2026-12-09T19:59:59.999Z"))).toBe(false);
  });

  it("is visible at 2026-12-09T20:00:00Z", () => {
    expect(isChristmasOfferActive(new Date("2026-12-09T20:00:00.000Z"))).toBe(true);
  });

  it("is visible during the offer", () => {
    expect(isChristmasOfferActive(new Date("2026-12-15T12:00:00.000Z"))).toBe(true);
  });

  it("is visible at 2026-12-24T23:00:00Z", () => {
    expect(isChristmasOfferActive(new Date("2026-12-24T23:00:00.000Z"))).toBe(true);
  });

  it("is hidden one millisecond after 2026-12-24T23:00:00Z", () => {
    expect(isChristmasOfferActive(new Date("2026-12-24T23:00:00.001Z"))).toBe(false);
  });
});
