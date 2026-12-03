"use client";

import { useState } from "react";
import Link from "next/link";
import { Check, MapPin, UserRound } from "lucide-react";
import { AvailabilityToggle } from "@/components/molecules/AvailabilityToggle";
import { countReplies, replyCountsLabel, replyMatchWhen } from "@/lib/team-reply";
import type { AvailabilityStatus } from "@/types";
import type { ReplyMatch, ReplyPlayer } from "@/types/team-reply";

interface TeamReplyViewProps {
  teamName: string;
  clubName?: string | null;
  players: ReplyPlayer[];
  matches: ReplyMatch[];
  /** Player this device answered as before; skips the name picker. */
  rememberedPlayerId?: string | null;
  /** Called when someone picks a name, or `null` when they switch. */
  onSelectPlayer?: (playerId: string | null) => void;
  /** Saves one answer; resolves to false when it could not be saved. */
  onAnswer: (playerId: string, matchId: string, status: AvailabilityStatus) => Promise<boolean>;
  /** Where "make an account" leads; hidden when absent. */
  joinHref?: string;
  onJoinClick?: () => void;
}

/**
 * Public reply page behind the team's "reageerlink": pick your name, then
 * answer per upcoming match. No account needed.
 */
export function TeamReplyView({
  teamName,
  clubName,
  players,
  matches,
  rememberedPlayerId,
  onSelectPlayer,
  onAnswer,
  joinHref,
  onJoinClick,
}: TeamReplyViewProps) {
  const [pickedId, setPickedId] = useState<string | null | undefined>(undefined);
  /** Answers given on this page, per match: { [matchId]: { [playerId]: status } }. */
  const [answers, setAnswers] = useState<Record<string, Record<string, AvailabilityStatus>>>({});
  const [savingMatchId, setSavingMatchId] = useState<string | null>(null);
  const [failedMatchId, setFailedMatchId] = useState<string | null>(null);

  const activeId = pickedId === undefined ? rememberedPlayerId : pickedId;
  const player = players.find((p) => p.id === activeId) ?? null;

  function selectPlayer(id: string | null) {
    setPickedId(id);
    setFailedMatchId(null);
    onSelectPlayer?.(id);
  }

  async function answer(matchId: string, status: AvailabilityStatus) {
    if (!player) return;
    const previous = answers[matchId]?.[player.id];
    setFailedMatchId(null);
    setSavingMatchId(matchId);
    setAnswers((a) => ({ ...a, [matchId]: { ...a[matchId], [player.id]: status } }));
    const saved = await onAnswer(player.id, matchId, status).catch(() => false);
    if (!saved) {
      setAnswers((a) => {
        const forMatch = { ...a[matchId] };
        if (previous) forMatch[player.id] = previous;
        else delete forMatch[player.id];
        return { ...a, [matchId]: forMatch };
      });
      setFailedMatchId(matchId);
    }
    setSavingMatchId(null);
  }

  return (
    <div className="mx-auto max-w-lg">
      <header className="bg-gradient-to-br from-primary-800 via-primary-700 to-primary-600 px-4 pb-6 pt-8 text-white">
        {clubName && <p className="text-sm text-white/70">{clubName}</p>}
        <h1 className="text-2xl font-bold">{teamName}</h1>
        <p className="mt-1 text-sm text-white/80">Geef door of je erbij bent. Je hebt geen account nodig.</p>
      </header>

      <main className="space-y-4 px-4 py-5">
        {!player ? (
          <section aria-labelledby="reply-who">
            <h2 id="reply-who" className="text-lg font-semibold text-neutral-900">
              Wie ben je?
            </h2>
            <p className="mt-1 text-sm text-muted-foreground">
              Tik op je naam. Reageer je voor je kind, kies dan de naam van je kind.
            </p>
            {players.length === 0 ? (
              <p className="mt-4 rounded-xl bg-white p-4 text-sm text-muted-foreground shadow-sm">
                De coach heeft nog geen spelers toegevoegd.
              </p>
            ) : (
              <ul className="mt-4 grid grid-cols-2 gap-2">
                {players.map((p) => (
                  <li key={p.id}>
                    <button
                      type="button"
                      onClick={() => selectPlayer(p.id)}
                      className="flex min-h-[48px] w-full items-center gap-2 rounded-xl border border-border bg-white px-3 py-2 text-left text-sm font-medium text-neutral-900 shadow-sm transition-colors hover:border-primary-300 hover:bg-primary-50"
                    >
                      <UserRound className="size-4 shrink-0 text-primary-600" aria-hidden />
                      <span className="truncate">{p.name}</span>
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </section>
        ) : (
          <>
            <div className="flex items-center justify-between gap-3 rounded-xl bg-white p-3 shadow-sm">
              <p className="min-w-0 text-sm text-neutral-900">
                Je reageert als <span className="font-semibold">{player.name}</span>
              </p>
              <button
                type="button"
                onClick={() => selectPlayer(null)}
                className="min-h-[44px] shrink-0 rounded-lg px-3 text-sm font-medium text-primary-700 hover:bg-primary-50"
              >
                Niet jij?
              </button>
            </div>

            {matches.length === 0 ? (
              <p className="rounded-xl bg-white p-4 text-sm text-muted-foreground shadow-sm">
                Er staan nu geen wedstrijden gepland. Kom later terug via dezelfde link.
              </p>
            ) : (
              <ul className="space-y-3">
                {matches.map((match) => {
                  const overrides = answers[match.id] ?? {};
                  const mine =
                    overrides[player.id] ??
                    match.responses.find((r) => r.player_id === player.id)?.status ??
                    null;
                  const counts = countReplies(match, players, overrides);
                  return (
                    <li key={match.id} className="rounded-xl bg-white p-4 shadow-sm">
                      <p className="text-sm font-medium capitalize text-primary-700">
                        {replyMatchWhen(match.match_date)}
                      </p>
                      <h2 className="mt-0.5 text-base font-semibold text-neutral-900">
                        {match.home_away === "home" ? "Thuis" : "Uit"} tegen {match.opponent}
                      </h2>
                      {match.location && (
                        <p className="mt-0.5 flex items-center gap-1 text-sm text-muted-foreground">
                          <MapPin className="size-3.5 shrink-0" aria-hidden />
                          <span className="truncate">{match.location}</span>
                        </p>
                      )}
                      <div className="mt-3">
                        <AvailabilityToggle
                          value={mine}
                          onChange={(status) => answer(match.id, status)}
                          disabled={savingMatchId === match.id}
                          showLabels
                        />
                      </div>
                      <div className="mt-2 min-h-5 text-xs" aria-live="polite">
                        {failedMatchId === match.id ? (
                          <p className="text-danger">Opslaan lukte niet. Probeer het nog een keer.</p>
                        ) : mine && savingMatchId !== match.id ? (
                          <p className="flex items-center gap-1 text-success-700">
                            <Check className="size-3.5" aria-hidden />
                            Doorgegeven aan de coach
                          </p>
                        ) : null}
                      </div>
                      <p className="mt-1 text-xs text-muted-foreground">{replyCountsLabel(counts)}</p>
                    </li>
                  );
                })}
              </ul>
            )}

            {joinHref && (
              <div className="rounded-xl border border-primary-200 bg-primary-50 p-4">
                <p className="text-sm font-medium text-primary-900">Ook de opstelling zien?</p>
                <p className="mt-1 text-sm text-primary-800">
                  Met een gratis account zie je de opstelling en krijg je een seintje als er iets verandert.
                </p>
                <Link
                  href={joinHref}
                  onClick={onJoinClick}
                  className="mt-3 inline-flex min-h-[44px] items-center rounded-lg bg-primary-600 px-4 text-sm font-semibold text-white hover:bg-primary-700"
                >
                  Maak een account
                </Link>
              </div>
            )}
          </>
        )}
      </main>
    </div>
  );
}
