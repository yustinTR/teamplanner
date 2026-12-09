/**
 * Adding a whole programme at once: a few rows of date, time, opponent and
 * home/away, turned into matches in one go.
 */
import type { HomeAway } from "@/types";

export interface QuickMatchRow {
  /** "YYYY-MM-DD" */
  date: string;
  /** "HH:MM" */
  time: string;
  opponent: string;
  homeAway: HomeAway;
}

export const DEFAULT_KICKOFF = "10:00";

export function emptyRow(time: string = DEFAULT_KICKOFF): QuickMatchRow {
  return { date: "", time, opponent: "", homeAway: "home" };
}

/** A row nobody touched: skipped on save instead of flagged. */
export function isBlankRow(row: QuickMatchRow): boolean {
  return !row.date && !row.opponent.trim();
}

/** What is still missing in a row someone started, or null when it is complete. */
export function rowError(row: QuickMatchRow): string | null {
  if (isBlankRow(row)) return null;
  if (!row.opponent.trim()) return "Vul de tegenstander in.";
  if (!row.date) return "Kies een datum.";
  if (!row.time) return "Kies een tijd.";
  return null;
}

/** "YYYY-MM-DD" one week later, or "" when the date is missing or invalid. */
export function oneWeekLater(date: string): string {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(date);
  if (!match) return "";
  const next = new Date(Date.UTC(Number(match[1]), Number(match[2]) - 1, Number(match[3]) + 7));
  return next.toISOString().slice(0, 10);
}

/**
 * The next row continues the rhythm of the last one: a week later, same
 * time, home and away alternating.
 */
export function nextRow(rows: QuickMatchRow[]): QuickMatchRow {
  const last = [...rows].reverse().find((r) => !isBlankRow(r));
  if (!last) return emptyRow();
  return {
    date: oneWeekLater(last.date),
    time: last.time || DEFAULT_KICKOFF,
    opponent: "",
    homeAway: last.homeAway === "home" ? "away" : "home",
  };
}

export interface QuickMatchInsert {
  team_id: string;
  opponent: string;
  match_date: string;
  home_away: HomeAway;
}

/** Complete rows as match inserts; date and time are read as the device's local time. */
export function toMatchInserts(teamId: string, rows: QuickMatchRow[]): QuickMatchInsert[] {
  return rows
    .filter((row) => !isBlankRow(row) && !rowError(row))
    .map((row) => ({
      team_id: teamId,
      opponent: row.opponent.trim(),
      match_date: new Date(`${row.date}T${row.time}`).toISOString(),
      home_away: row.homeAway,
    }));
}
