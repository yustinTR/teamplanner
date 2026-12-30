"use client";

import { useRef, useState } from "react";
import { useLineup } from "@/hooks/use-lineup";
import { usePlayers } from "@/hooks/use-players";
import { useMatchPlayers } from "@/hooks/use-match-players";
import { useAvailability } from "@/hooks/use-availability";
import { useAuthStore } from "@/stores/auth-store";
import { matchPlayerToPlayer } from "@/lib/lineup-generator";
import { Spinner } from "@/components/atoms/Spinner";
import { EmptyState } from "@/components/atoms/EmptyState";
import { Button } from "@/components/atoms/Button";
import { PitchPlayer } from "@/components/molecules/PitchPlayer";
import { ShareLineupCard } from "@/components/molecules/ShareLineupCard";
import { ShareSubstitutionPlan } from "@/components/molecules/ShareSubstitutionPlan";
import { LineupSheet } from "@/components/molecules/LineupSheet";
import { useExportPdf } from "@/hooks/use-export-pdf";
import { ArrowRightLeft, Check, ClipboardList, FileDown, MessageSquareText, Share2 } from "lucide-react";
import { FORMATIONS, type PlayerSkills } from "@/lib/constants";
import { ensureEafcFormat, calculateOverallRating, getCardTier, hasEafcSkills } from "@/lib/player-rating";
import { useShareImage } from "@/hooks/use-share-image";
import { buildShareLineupData, lineupAsText, lineupPositions } from "@/lib/share-lineup";
import { trackEvent } from "@/lib/gtm";
import { AndroidAppHint } from "@/components/molecules/AndroidAppHint";
import { FollowLinkPrompt } from "@/components/molecules/FollowLinkPrompt";
import { useFollowLink } from "@/hooks/use-follow-link";
import { dismissHint, isHintDismissed } from "@/lib/onboarding";

const FOLLOW_PROMPT_KEY = "follow_link_after_share";
import { SubstitutionPlan as SubstitutionPlanView } from "@/components/organisms/SubstitutionPlan";
import type { Player } from "@/types";

function getPlayerCardProps(player: Player, positionLabel: string) {
  const rawSkills = (player.skills as PlayerSkills) ?? {};
  if (!hasEafcSkills(rawSkills)) return {};
  const eafcSkills = ensureEafcFormat(rawSkills);
  const overall = calculateOverallRating(eafcSkills, positionLabel);
  return {
    overall,
    cardTier: getCardTier(overall),
    photoUrl: player.photo_url,
  };
}

interface LineupViewProps {
  matchId: string;
  matchOpponent?: string;
  matchDate?: string;
}

export function LineupView({ matchId, matchOpponent, matchDate }: LineupViewProps) {
  const shareRef = useRef<HTMLDivElement>(null);
  const planShareRef = useRef<HTMLDivElement>(null);
  const sheetRef = useRef<HTMLDivElement>(null);
  const { exportPdf, isExporting } = useExportPdf();
  const { share, isGenerating } = useShareImage();
  const [textCopied, setTextCopied] = useState(false);
  const { currentTeam, isCoach } = useAuthStore();
  const followLink = useFollowLink();
  // "off" until a share; "offer" shows the prompt; "on" after enabling here; "closed" when dismissed
  const [followPrompt, setFollowPrompt] = useState<"off" | "offer" | "on" | "closed">("off");

  const [shared, setShared] = useState(false);

  function afterShare() {
    setShared(true);
    if (isCoach && !currentTeam?.share_token && !isHintDismissed(FOLLOW_PROMPT_KEY)) {
      setFollowPrompt("offer");
    }
  }
  const showRatings = currentTeam?.show_ratings ?? true;
  const { data: lineup, isLoading } = useLineup(matchId);
  const { data: players } = usePlayers(currentTeam?.id);
  const { data: matchPlayersData } = useMatchPlayers(matchId);
  const { data: availability } = useAvailability(matchId);

  if (isLoading) {
    return (
      <div className="flex justify-center py-8">
        <Spinner />
      </div>
    );
  }

  if (!lineup || lineupPositions(lineup).length === 0) {
    return (
      <EmptyState
        icon={ClipboardList}
        title="Nog geen opstelling"
        description="De coach heeft nog geen opstelling gemaakt."
      />
    );
  }

  const shareData = buildShareLineupData({
    lineup,
    players,
    matchPlayers: matchPlayersData,
    availability,
    showRatings,
  });
  const positions = lineupPositions(lineup);
  const formation = lineup.formation ?? "4-3-3";
  const formationSlots = FORMATIONS[formation] ?? FORMATIONS["4-3-3"];
  const allPlayers = [...(players ?? []), ...(matchPlayersData ?? []).map(matchPlayerToPlayer)];
  const playerMap = new Map(allPlayers.map((p) => [p.id, p]));
  const substitutionPlan = shareData?.substitutionPlan ?? null;

  async function shareAsText() {
    if (!shareData || !matchOpponent || !matchDate) return;
    const text = lineupAsText(shareData, { opponent: matchOpponent, matchDate });
    if (typeof navigator.share === "function") {
      try {
        await navigator.share({ text });
        trackEvent("share_lineup_text", { method: "native" });
        afterShare();
      } catch {
        // Share sheet closed without sharing.
      }
      return;
    }
    await navigator.clipboard.writeText(text);
    trackEvent("share_lineup_text", { method: "clipboard" });
    afterShare();
    setTextCopied(true);
    setTimeout(() => setTextCopied(false), 2000);
  }

  return (
    <div className="space-y-2">
      <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-2">
        <p className="text-sm text-muted-foreground">Formatie: {formation}</p>
        <div className="flex flex-wrap gap-2">
          <Button
            variant="ghost"
            size="sm"
            className="gap-1.5"
            onClick={() =>
              sheetRef.current && exportPdf(sheetRef.current, `opstelling-${matchId}`, "lineup")
            }
            disabled={isExporting || !matchOpponent}
            aria-label="Opstelling als PDF"
          >
            <FileDown className="size-4" />
            PDF
          </Button>
          <Button
            variant="ghost"
            size="sm"
            className="gap-1.5"
            onClick={shareAsText}
            disabled={!matchOpponent || !shareData}
            aria-label="Opstelling als tekst delen"
          >
            {textCopied ? <Check className="size-4" /> : <MessageSquareText className="size-4" />}
            {textCopied ? "Gekopieerd" : "Tekst"}
          </Button>
          {substitutionPlan && substitutionPlan.substitutionMoments.length > 0 && (
            <Button
              variant="ghost"
              size="sm"
              className="gap-1.5"
              onClick={() =>
                planShareRef.current &&
                share(planShareRef.current, `wisselschema-${matchId}`, "share_substitution_plan")
              }
              disabled={isGenerating || !matchOpponent}
            >
              <ArrowRightLeft className="size-4" />
              Wisselschema
            </Button>
          )}
          <Button
            variant="ghost"
            size="sm"
            className="gap-1.5"
            onClick={async () => {
              if (!shareRef.current) return;
              await share(shareRef.current, `opstelling-${matchId}`);
              afterShare();
            }}
            disabled={isGenerating || !matchOpponent}
          >
            <Share2 className="size-4" />
            {isGenerating ? "Genereren..." : "Delen"}
          </Button>
        </div>
      </div>

      {(followPrompt === "offer" || followPrompt === "on") && (
        <FollowLinkPrompt
          shareToken={followPrompt === "on" ? currentTeam?.share_token ?? null : null}
          pending={followLink.isPending}
          onEnable={async () => {
            await followLink.setEnabled(true, "after_share");
            setFollowPrompt("on");
          }}
          onDismiss={() => {
            dismissHint(FOLLOW_PROMPT_KEY);
            setFollowPrompt("closed");
          }}
        />
      )}

      {/* One request at a time: only when the follow link has nothing to ask */}
      {shared && followPrompt === "off" && <AndroidAppHint placement="after_share" />}

      <div className="relative aspect-[68/105] w-full overflow-hidden rounded-lg bg-green-600">
        {/* Field markings */}
        <div className="absolute inset-2 rounded-md border-2 border-white/40" />
        <div className="absolute inset-x-2 top-1/2 h-px -translate-y-1/2 bg-white/40" />
        <div className="absolute left-1/2 top-1/2 size-20 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-white/40" />
        <div className="absolute inset-x-[20%] top-2 h-[18%] border-2 border-t-0 border-white/40" />
        <div className="absolute inset-x-[20%] bottom-2 h-[18%] border-2 border-b-0 border-white/40" />

        {/* Players on positions */}
        {formationSlots.map((slot, index) => {
          const pos = positions.find(
            (p) => p.x === slot.x && p.y === slot.y
          );
          const player = pos ? playerMap.get(pos.player_id) : null;

          return player ? (
            <PitchPlayer
              key={index}
              id={`view-${player.id}`}
              name={player.name}
              jerseyNumber={player.jersey_number}
              positionLabel={slot.position_label}
              x={slot.x}
              y={slot.y}
              {...(showRatings ? getPlayerCardProps(player, slot.position_label) : {})}
            />
          ) : (
            <div
              key={index}
              className="absolute flex -translate-x-1/2 -translate-y-1/2 flex-col items-center"
              style={{ left: `${slot.x}%`, top: `${slot.y}%` }}
            >
              <div className="flex size-10 items-center justify-center rounded-full border-2 border-dashed border-white/60 bg-white/10 text-xs text-white/80">
                {slot.position_label}
              </div>
            </div>
          );
        })}
      </div>

      {substitutionPlan && <SubstitutionPlanView plan={substitutionPlan} />}

      {/* Hidden share cards for html2canvas */}
      {matchOpponent && matchDate && shareData && (
        <div className="fixed -left-[9999px] top-0">
          <div ref={shareRef}>
            <ShareLineupCard
              teamName={currentTeam?.name ?? "Team"}
              opponent={matchOpponent}
              matchDate={matchDate}
              formation={shareData.formation}
              players={shareData.players}
              benchNames={shareData.benchNames}
            />
          </div>
          {substitutionPlan && (
            <div ref={planShareRef}>
              <ShareSubstitutionPlan
                teamName={currentTeam?.name ?? "Team"}
                opponent={matchOpponent}
                matchDate={matchDate}
                plan={substitutionPlan}
              />
            </div>
          )}
          <div ref={sheetRef}>
            <LineupSheet
              teamName={currentTeam?.name ?? "Team"}
              opponent={matchOpponent}
              matchDate={matchDate}
              formation={shareData.formation}
              players={shareData.players}
              benchNames={shareData.benchNames}
              plan={substitutionPlan}
            />
          </div>
        </div>
      )}
    </div>
  );
}
