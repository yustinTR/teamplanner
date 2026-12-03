import type { ReactNode } from "react";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { replyMatchWhen } from "@/lib/team-reply";

interface NextMatchCardProps {
  matchId: string;
  opponent: string;
  matchDate: string;
  homeAway: "home" | "away";
  /** How many players answered, out of how many; hidden when omitted. */
  answered?: number;
  total?: number;
  /** The action that fits now: a reminder, a share button or the player's own answer. */
  children?: ReactNode;
}

/** Dashboard card for the next match: what is coming and what still needs doing. */
export function NextMatchCard({ matchId, opponent, matchDate, homeAway, answered, total, children }: NextMatchCardProps) {
  const showProgress = typeof answered === "number" && typeof total === "number" && total > 0;
  const percent = showProgress ? Math.round((answered / total) * 100) : 0;

  return (
    <section aria-label="Volgende wedstrijd" className="rounded-xl bg-white p-4 shadow-md">
      <Link href={`/matches/${matchId}`} className="flex items-center gap-3">
        <div className="min-w-0 flex-1">
          <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">Volgende wedstrijd</p>
          <h2 className="mt-0.5 truncate text-base font-semibold text-neutral-900">
            {homeAway === "home" ? "Thuis" : "Uit"} tegen {opponent}
          </h2>
          <p className="text-sm capitalize text-primary-700">{replyMatchWhen(matchDate)}</p>
        </div>
        <ChevronRight className="size-5 shrink-0 text-neutral-400" aria-hidden />
      </Link>

      {showProgress && (
        <div className="mt-3">
          <p className="text-sm text-neutral-700">
            <span className="font-semibold">
              {answered} van de {total}
            </span>{" "}
            {answered === 1 ? "heeft" : "hebben"} gereageerd
          </p>
          <div
            className="mt-1.5 h-2 overflow-hidden rounded-full bg-neutral-100"
            role="progressbar"
            aria-label="Reacties"
            aria-valuemin={0}
            aria-valuemax={total}
            aria-valuenow={answered}
          >
            <div className="h-full rounded-full bg-primary-600" style={{ width: `${percent}%` }} />
          </div>
        </div>
      )}

      {children && <div className="mt-3">{children}</div>}
    </section>
  );
}
