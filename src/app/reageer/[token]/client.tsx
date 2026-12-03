"use client";

import { useEffect, useSyncExternalStore } from "react";
import { createClient } from "@/lib/supabase/client";
import { TeamReplyView } from "@/components/organisms/TeamReplyView";
import { rememberReplyPlayer, rememberedReplyPlayer } from "@/lib/team-reply";
import { trackEvent } from "@/lib/gtm";
import type { AvailabilityStatus } from "@/types";
import type { TeamReplyData } from "@/types/team-reply";

interface ReplyClientProps {
  token: string;
  view: TeamReplyData;
}

const subscribe = () => () => {};

/** Wires the reply page to Supabase, this device's memory and measurement. */
export function ReplyClient({ token, view }: ReplyClientProps) {
  const remembered = useSyncExternalStore(
    subscribe,
    () => rememberedReplyPlayer(token),
    () => null
  );

  useEffect(() => {
    trackEvent("reply_page_view", { returning: rememberedReplyPlayer(token) ? "yes" : "no" });
  }, [token]);

  async function handleAnswer(playerId: string, matchId: string, status: AvailabilityStatus) {
    const supabase = createClient();
    const { data, error } = await supabase.rpc("set_availability_by_reply_token", {
      reply_token_input: token,
      player_id_input: playerId,
      match_id_input: matchId,
      status_input: status,
    });
    const saved = !error && (data as { success?: boolean } | null)?.success === true;
    trackEvent("reply_answer", { status, result: saved ? "saved" : "failed" });
    return saved;
  }

  function handleSelect(playerId: string | null) {
    rememberReplyPlayer(token, playerId);
    trackEvent(playerId ? "reply_select_player" : "reply_switch_player");
  }

  return (
    <TeamReplyView
      teamName={view.team_name ?? "Team"}
      clubName={view.club_name}
      players={view.players ?? []}
      matches={view.matches ?? []}
      rememberedPlayerId={remembered}
      onSelectPlayer={handleSelect}
      onAnswer={handleAnswer}
      joinHref={view.invite_code ? `/join/${view.invite_code}` : undefined}
      onJoinClick={() => trackEvent("reply_join_click")}
    />
  );
}
