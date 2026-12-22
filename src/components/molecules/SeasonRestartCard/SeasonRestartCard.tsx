import Link from "next/link";
import { CalendarSync } from "lucide-react";
import {
  RESTART_IMPORT_PATH,
  RESTART_MANUAL_PATH,
  restartCopy,
  type RestartMoment,
} from "@/lib/season-restart";

export type RestartTarget = "import" | "manual";

interface SeasonRestartCardProps {
  moment: RestartMoment;
  onAction?: (target: RestartTarget) => void;
}

/** Dashboard prompt to put the programme after a break in the app. */
export function SeasonRestartCard({ moment, onAction }: SeasonRestartCardProps) {
  const copy = restartCopy(moment);
  return (
    <section aria-label={copy.title} className="rounded-xl bg-white p-4 shadow-md">
      <div className="flex items-start gap-3">
        <div className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-primary-100">
          <CalendarSync className="size-5 text-primary-700" aria-hidden />
        </div>
        <div className="min-w-0">
          <h2 className="text-base font-semibold text-neutral-900">{copy.title}</h2>
          <p className="mt-0.5 text-sm text-muted-foreground">{copy.text}</p>
        </div>
      </div>
      <Link
        href={RESTART_IMPORT_PATH}
        onClick={() => onAction?.("import")}
        className="mt-3 flex min-h-[44px] items-center justify-center rounded-lg bg-primary-600 px-4 text-sm font-semibold text-white hover:bg-primary-700"
      >
        Programma importeren
      </Link>
      <Link
        href={RESTART_MANUAL_PATH}
        onClick={() => onAction?.("manual")}
        className="mt-2 flex min-h-[44px] items-center justify-center rounded-lg px-4 text-sm font-medium text-primary-700 hover:bg-primary-50"
      >
        Zelf wedstrijden toevoegen
      </Link>
    </section>
  );
}
