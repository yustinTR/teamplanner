import { beforeEach, describe, expect, it, vi } from "vitest";
import {
  countReplies,
  rememberReplyPlayer,
  rememberedReplyPlayer,
  replyCountsLabel,
  replyInviteText,
  replyMatchWhen,
} from "../team-reply";

const players = [
  { id: "p1", name: "Daan" },
  { id: "p2", name: "Sem" },
  { id: "p3", name: "Tom" },
];

describe("countReplies", () => {
  const match = {
    responses: [
      { player_id: "p1", status: "available" as const },
      { player_id: "p2", status: "maybe" as const },
      // Left the team: must not count.
      { player_id: "gone", status: "available" as const },
    ],
  };

  it("counts per status and who is still silent", () => {
    expect(countReplies(match, players)).toEqual({ available: 1, unavailable: 0, maybe: 1, none: 1 });
  });

  it("lets an answer given on the page win over the stored one", () => {
    expect(countReplies(match, players, { p2: "unavailable", p3: "available" })).toEqual({
      available: 2,
      unavailable: 1,
      maybe: 0,
      none: 0,
    });
  });
});

describe("replyCountsLabel", () => {
  it("leaves out empty groups", () => {
    expect(replyCountsLabel({ available: 8, unavailable: 0, maybe: 0, none: 0 })).toBe("8 erbij");
    expect(replyCountsLabel({ available: 8, unavailable: 2, maybe: 1, none: 3 })).toBe(
      "8 erbij · 2 afwezig · 1 misschien · 3 nog niet gereageerd"
    );
  });
});

describe("replyMatchWhen", () => {
  it("shows Dutch local time", () => {
    expect(replyMatchWhen("2026-11-14T09:00:00Z")).toBe("zaterdag 14 november · 10:00");
  });
});

describe("replyInviteText", () => {
  it("names the team, carries the link and says no account is needed", () => {
    const text = replyInviteText("JO11-1", "https://www.myteamplanner.nl/reageer/abc");
    expect(text).toContain("JO11-1");
    expect(text.split("\n")[1]).toBe("https://www.myteamplanner.nl/reageer/abc");
    expect(text).toContain("geen account");
  });
});

describe("remembered player", () => {
  beforeEach(() => {
    // The unit project runs in Node: give it a window with storage.
    const store = new Map<string, string>();
    vi.stubGlobal("window", {
      localStorage: {
        getItem: (key: string) => store.get(key) ?? null,
        setItem: (key: string, value: string) => void store.set(key, value),
        removeItem: (key: string) => void store.delete(key),
      },
    });
  });

  it("remembers per link and forgets on switch", () => {
    expect(rememberedReplyPlayer("tok")).toBeNull();
    rememberReplyPlayer("tok", "p1");
    expect(rememberedReplyPlayer("tok")).toBe("p1");
    expect(rememberedReplyPlayer("other")).toBeNull();
    rememberReplyPlayer("tok", null);
    expect(rememberedReplyPlayer("tok")).toBeNull();
  });
});
