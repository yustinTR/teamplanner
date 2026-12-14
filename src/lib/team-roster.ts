/**
 * Turning a pasted list of names (often copied from the team chat or a club
 * spreadsheet) into player names for the roster.
 */

export const MAX_PASTED_PLAYERS = 40;
const MAX_NAME_LENGTH = 40;

/** Strips list markers like "1.", "2)", "-", "•" and a leading shirt number. */
function cleanLine(line: string): string {
  return line
    .replace(/^\s*(?:[-*•·]+|\d{1,2}[.)]|\d{1,2}\s+(?=\p{L}))\s*/u, "")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, MAX_NAME_LENGTH)
    .trim();
}

/**
 * One name per line (commas and semicolons also separate names). Blank lines,
 * duplicates and names already on the roster are dropped, case-insensitively.
 */
export function parsePlayerNames(text: string, existingNames: string[] = []): string[] {
  const seen = new Set(existingNames.map((n) => n.trim().toLowerCase()));
  const names: string[] = [];
  for (const raw of text.split(/[\n,;]/)) {
    const name = cleanLine(raw);
    const key = name.toLowerCase();
    if (!name || !/\p{L}/u.test(name) || seen.has(key)) continue;
    seen.add(key);
    names.push(name);
    if (names.length === MAX_PASTED_PLAYERS) break;
  }
  return names;
}

/** "1 speler toevoegen" / "5 spelers toevoegen" */
export function addPlayersLabel(count: number): string {
  if (count === 0) return "Spelers toevoegen";
  return `${count} ${count === 1 ? "speler" : "spelers"} toevoegen`;
}
