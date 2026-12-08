const CHRISTMAS_OFFER_START = Date.parse("2026-12-09T20:00:00Z");
const CHRISTMAS_OFFER_END = Date.parse("2026-12-24T23:00:00Z");

export const isChristmasOfferActive = (now: Date = new Date()) => {
  const timestamp = now.getTime();
  return timestamp >= CHRISTMAS_OFFER_START && timestamp <= CHRISTMAS_OFFER_END;
};
