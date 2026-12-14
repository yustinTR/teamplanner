import { describe, expect, it } from "vitest";
import { MAX_PASTED_PLAYERS, addPlayersLabel, parsePlayerNames } from "../team-roster";

describe("parsePlayerNames", () => {
  it("reads one name per line and trims whitespace", () => {
    expect(parsePlayerNames("Daan\n  Sem de Vries \n\nLuuk")).toEqual(["Daan", "Sem de Vries", "Luuk"]);
  });

  it("strips list markers and shirt numbers copied from a chat or list", () => {
    expect(parsePlayerNames("1. Daan\n2) Sem\n- Luuk\n• Milan\n7 Noah")).toEqual([
      "Daan",
      "Sem",
      "Luuk",
      "Milan",
      "Noah",
    ]);
  });

  it("also splits on commas and semicolons", () => {
    expect(parsePlayerNames("Daan, Sem; Luuk")).toEqual(["Daan", "Sem", "Luuk"]);
  });

  it("drops duplicates and names already on the roster, ignoring case", () => {
    expect(parsePlayerNames("Daan\ndaan\nSem\nLuuk", ["sem"])).toEqual(["Daan", "Luuk"]);
  });

  it("ignores lines without letters", () => {
    expect(parsePlayerNames("12\n---\nDaan")).toEqual(["Daan"]);
  });

  it("caps the list", () => {
    const text = Array.from({ length: 50 }, (_, i) => `Speler ${String.fromCharCode(65 + (i % 26))}${i}`).join("\n");
    expect(parsePlayerNames(text)).toHaveLength(MAX_PASTED_PLAYERS);
  });
});

describe("addPlayersLabel", () => {
  it("counts the names", () => {
    expect(addPlayersLabel(0)).toBe("Spelers toevoegen");
    expect(addPlayersLabel(1)).toBe("1 speler toevoegen");
    expect(addPlayersLabel(5)).toBe("5 spelers toevoegen");
  });
});
