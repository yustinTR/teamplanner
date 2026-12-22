"use client";

import { useEffect } from "react";
import Link from "next/link";
import { CalendarPlus } from "lucide-react";
import { useAuthStore } from "@/stores/auth-store";
import { useMatches } from "@/hooks/use-matches";
import { usePlayers } from "@/hooks/use-players";
import { useAvailability, useSetAvailability } from "@/hooks/use-availability";
import { NextMatchCard } from "@/components/molecules/NextMatchCard";
import { AvailabilityReminder } from "@/components/molecules/AvailabilityReminder";
import { AvailabilityToggle } from "@/components/molecules/AvailabilityToggle";
import { ReplyLinkShare } from "@/components/molecules/ReplyLinkShare";
import { SeasonRestartCard } from "@/components/molecules/SeasonRestartCard";
import { restartMoment } from "@/lib/season-restart";
import { trackEvent } from "@/lib/gtm";

interface NextMatchActionProps {
  /** ISO time to treat as "now"; defaults to the current time. */
  now?: string;
}

/**
 * Dashboard block that says what needs doing for the next match. The coach
 * sees how many players answered, with the reminder (or the reply link when
 * nobody answered yet). A player gets their own answer buttons.
 */
export function NextMatchAction({ now }: NextMatchActionProps) {
  const { currentTeam, currentPlayer, isCoach } = useAuthStore();
  const { data: matches } = useMatches(currentTeam?.id);
  const { data: players } = usePlayers(currentTeam?.id);
  const setAvailability = useSetAvailability();

  const reference = now ? new Date(now) : new Date();
  const next = matches?.find((m) => m.status === "upcoming" && new Date(m.match_date) > reference);
  const { data: availability } = useAvailability(next?.id);

  // A coach who played before and has nothing planned around a break gets the restart prompt.
  const restart =
    currentTeam && isCoach && matches && !next
      ? restartMoment(
          matches.map((m) => m.match_date),
          reference
        )
      : null;

  useEffect(() => {
    if (restart) trackEvent("restart_block_view", { type: restart });
  }, [restart]);

  if (!currentTeam) return null;

  if (!next) {
    // Without a next match there is nothing to answer: ask the coach for the programme.
    if (!isCoach || !matches) return null;
    if (restart) {
      return (
        <SeasonRestartCard
          moment={restart}
          onAction={(target) => trackEvent("restart_block_click", { type: restart, target })}
        />
      );
    }
    return (
      <section aria-label="Geen wedstrijd gepland" className="rounded-xl bg-white p-4 shadow-md">
        <div className="flex items-start gap-3">
          <div className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-primary-100">
            <CalendarPlus className="size-5 text-primary-700" aria-hidden />
          </div>
          <div className="min-w-0">
            <h2 className="text-base font-semibold text-neutral-900">Er staat geen wedstrijd gepland</h2>
            <p className="mt-0.5 text-sm text-muted-foreground">
              Zet je programma erin, dan kan je team doorgeven wie erbij is.
            </p>
          </div>
        </div>
        <Link
          href="/team/programma"
          className="mt-3 flex min-h-[44px] items-center justify-center rounded-lg bg-primary-600 px-4 text-sm font-semibold text-white hover:bg-primary-700"
        >
          Programma toevoegen
        </Link>
      </section>
    );
  }

  const squad = (players ?? []).filter((p) => p.role !== "staff");
  const answeredIds = new Set((availability ?? []).map((a) => a.player_id));
  const waiting = squad.filter((p) => !answeredIds.has(p.id));
  const answered = squad.length - waiting.length;
  const ready = !!players && !!availability;

  const card = {
    matchId: next.id,
    opponent: next.opponent,
    matchDate: next.match_date,
    homeAway: next.home_away,
  };

  if (isCoach) {
    return (
      <NextMatchCard {...card} answered={ready ? answered : undefined} total={ready ? squad.length : undefined}>
        {ready && squad.length > 0 && answered === 0 && currentTeam.reply_token ? (
          <div className="space-y-3">
            <p className="text-sm text-muted-foreground">
              Nog niemand heeft gereageerd. Zet de reageerlink in de groepsapp: reageren kan zonder account.
            </p>
            <ReplyLinkShare
              teamName={currentTeam.name}
              replyToken={currentTeam.reply_token}
              source="dashboard"
              compact
            />
          </div>
        ) : ready && waiting.length > 0 ? (
          <AvailabilityReminder
            names={waiting.map((p) => p.name)}
            opponent={next.opponent}
            matchDate={next.match_date}
            homeAway={next.home_away}
            matchPath={`/matches/${next.id}`}
            replyToken={currentTeam.reply_token}
          />
        ) : null}
      </NextMatchCard>
    );
  }

  if (!currentPlayer) return <NextMatchCard {...card} />;

  const mine = availability?.find((a) => a.player_id === currentPlayer.id)?.status ?? null;

  return (
    <NextMatchCard {...card}>
      <div className="space-y-3">
        <p className="text-sm text-neutral-700">{mine ? "Jouw reactie" : "Ben je erbij?"}</p>
        <AvailabilityToggle
          value={mine}
          onChange={(status) => setAvailability.mutate({ playerId: currentPlayer.id, matchId: next.id, status })}
          showLabels
        />
      </div>
    </NextMatchCard>
  );
}
