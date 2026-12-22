import { describe, expect, it } from "vitest";
import { restartCopy, restartMoment } from "../season-restart";

const played = ["2026-11-29T13:00:00Z"];

describe("season restart", () => {
  it("names the winter break from December to February", () => {
    expect(restartMoment(played, new Date("2026-12-22T10:00:00Z"))).toBe("winter");
    expect(restartMoment(played, new Date("2027-01-05T10:00:00Z"))).toBe("winter");
    expect(restartMoment(played, new Date("2027-02-20T10:00:00Z"))).toBe("winter");
  });

  it("names the new season from June to September", () => {
    expect(restartMoment(played, new Date("2027-06-15T10:00:00Z"))).toBe("new_season");
    expect(restartMoment(played, new Date("2027-09-10T10:00:00Z"))).toBe("new_season");
  });

  it("stays quiet in the middle of a season half", () => {
    expect(restartMoment(played, new Date("2027-04-10T10:00:00Z"))).toBeNull();
    expect(restartMoment(played, new Date("2026-10-10T10:00:00Z"))).toBeNull();
  });

  it("needs a match in the past", () => {
    expect(restartMoment([], new Date("2027-01-05T10:00:00Z"))).toBeNull();
    expect(restartMoment(["2027-03-01T13:00:00Z"], new Date("2027-01-05T10:00:00Z"))).toBeNull();
  });

  it("has Dutch copy for both moments", () => {
    expect(restartCopy("winter").title).toBe("Klaar voor de tweede seizoenshelft?");
    expect(restartCopy("new_season").title).toBe("Klaar voor het nieuwe seizoen?");
  });
});
