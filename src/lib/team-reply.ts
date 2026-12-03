/**
 * Helpers for the team's "reageerlink": the public page where players and
 * parents answer availability without an account.
 */
import type { AvailabilityStatus } from "@/types";
import type { ReplyMatch, ReplyPlayer } from "@/types/team-reply";

const STORAGE_PREFIX = "reply_player_";
const TIME_ZONE = "Europe/Amsterdam";

export interface ReplyCounts {
  available: number;
  unavailable: number;
  maybe: number;
  none: number;
}

/** Counts answers per status, ignoring answers from players no longer listed. */
export function countReplies(
  match: Pick<ReplyMatch, "responses">,
  players: ReplyPlayer[],
  overrides: Record<string, AvailabilityStatus> = {}
): ReplyCounts {
  const counts: ReplyCounts = { available: 0, unavailable: 0, maybe: 0, none: 0 };
  for (const player of players) {
    const status =
      overrides[player.id] ?? match.responses.find((r) => r.player_id === player.id)?.status;
    if (status) counts[status] += 1;
    else counts.none += 1;
  }
  return counts;
}

/** "8 erbij · 2 afwezig · 4 nog niet gereageerd" */
export function replyCountsLabel(counts: ReplyCounts): string {
  const parts = [`${counts.available} erbij`];
  if (counts.unavailable) parts.push(`${counts.unavailable} afwezig`);
  if (counts.maybe) parts.push(`${counts.maybe} misschien`);
  if (counts.none) parts.push(`${counts.none} nog niet gereageerd`);
  return parts.join(" · ");
}

/** "zaterdag 14 november · 10:00" in Dutch local time. */
export function replyMatchWhen(matchDate: string): string {
  const date = new Date(matchDate);
  const day = date.toLocaleDateString("nl-NL", { weekday: "long", day: "numeric", month: "long", timeZone: TIME_ZONE });
  const time = date.toLocaleTimeString("nl-NL", { hour: "2-digit", minute: "2-digit", timeZone: TIME_ZONE });
  return `${day} · ${time}`;
}

/** Ready-made message for the team chat that introduces the reply link. */
export function replyInviteText(teamName: string, replyUrl: string): string {
  return [
    `Hoi allemaal! Voor ${teamName} geef je vanaf nu via deze link door of je erbij bent:`,
    replyUrl,
    "",
    "Tik op je naam (of die van je kind) en kies. Je hebt geen account of app nodig.",
  ].join("\n");
}

/** Which player this device answered as last time, per reply link. */
export function rememberedReplyPlayer(token: string): string | null {
  if (typeof window === "undefined") return null;
  try {
    return window.localStorage.getItem(`${STORAGE_PREFIX}${token}`);
  } catch {
    return null;
  }
}

export function rememberReplyPlayer(token: string, playerId: string | null): void {
  if (typeof window === "undefined") return;
  try {
    if (playerId) window.localStorage.setItem(`${STORAGE_PREFIX}${token}`, playerId);
    else window.localStorage.removeItem(`${STORAGE_PREFIX}${token}`);
  } catch {
    // Private mode or blocked storage: the page still works, it just asks again.
  }
}
