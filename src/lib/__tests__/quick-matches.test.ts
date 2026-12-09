import { describe, expect, it } from "vitest";
import { emptyRow, isBlankRow, nextRow, oneWeekLater, rowError, toMatchInserts } from "../quick-matches";

describe("rowError", () => {
  it("ignores an untouched row", () => {
    expect(isBlankRow(emptyRow())).toBe(true);
    expect(rowError(emptyRow())).toBeNull();
  });

  it("says what is missing in a started row", () => {
    expect(rowError({ date: "2027-01-16", time: "10:00", opponent: " ", homeAway: "home" })).toBe("Vul de tegenstander in.");
    expect(rowError({ date: "", time: "10:00", opponent: "VV Oost", homeAway: "home" })).toBe("Kies een datum.");
    expect(rowError({ date: "2027-01-16", time: "", opponent: "VV Oost", homeAway: "home" })).toBe("Kies een tijd.");
    expect(rowError({ date: "2027-01-16", time: "10:00", opponent: "VV Oost", homeAway: "home" })).toBeNull();
  });
});

describe("oneWeekLater", () => {
  it("crosses month and year ends", () => {
    expect(oneWeekLater("2027-01-16")).toBe("2027-01-23");
    expect(oneWeekLater("2026-12-28")).toBe("2027-01-04");
    expect(oneWeekLater("")).toBe("");
  });
});

describe("nextRow", () => {
  it("starts empty when nothing is filled in", () => {
    expect(nextRow([emptyRow()])).toEqual(emptyRow());
  });

  it("continues a week later at the same time, switching home and away", () => {
    const rows = [{ date: "2027-01-16", time: "09:30", opponent: "VV Oost", homeAway: "home" as const }, emptyRow()];
    expect(nextRow(rows)).toEqual({ date: "2027-01-23", time: "09:30", opponent: "", homeAway: "away" });
  });
});

describe("toMatchInserts", () => {
  it("keeps complete rows only and trims the opponent", () => {
    const inserts = toMatchInserts("team-1", [
      { date: "2027-01-16", time: "10:00", opponent: " VV Oost ", homeAway: "away" },
      emptyRow(),
      { date: "", time: "10:00", opponent: "Half ingevuld", homeAway: "home" },
    ]);
    expect(inserts).toHaveLength(1);
    expect(inserts[0]).toMatchObject({ team_id: "team-1", opponent: "VV Oost", home_away: "away" });
    expect(inserts[0].match_date).toBe(new Date("2027-01-16T10:00").toISOString());
  });
});
