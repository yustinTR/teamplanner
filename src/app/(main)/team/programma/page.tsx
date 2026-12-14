"use client";

import { Suspense, useEffect } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { ChevronRight, Download } from "lucide-react";
import { useAuthStore } from "@/stores/auth-store";
import { useCreateMatches } from "@/hooks/use-matches";
import { Spinner } from "@/components/atoms/Spinner";
import { QuickMatchesForm } from "@/components/molecules/QuickMatchesForm";
import { toMatchInserts } from "@/lib/quick-matches";
import { trackEvent } from "@/lib/gtm";

function ProgrammeStep() {
  const router = useRouter();
  const isNewTeam = useSearchParams().get("nieuw") === "1";
  const { currentTeam, isCoach } = useAuthStore();
  const createMatches = useCreateMatches();

  useEffect(() => {
    trackEvent("programme_step_view", { source: isNewTeam ? "new_team" : "app" });
  }, [isNewTeam]);

  // Right after creating a team the layout is still handing the new team to the store.
  if (isNewTeam && !currentTeam) {
    return (
      <div className="flex justify-center p-10" role="status" aria-label="Laden">
        <Spinner />
      </div>
    );
  }

  if (!currentTeam || !isCoach) {
    return (
      <div className="p-4">
        <p className="text-muted-foreground">Alleen coaches kunnen het programma toevoegen.</p>
      </div>
    );
  }

  return (
    <div>
      <div className="bg-gradient-to-r from-primary-800 to-primary-600 px-4 pb-6 pt-5 text-white">
        {isNewTeam && <p className="text-sm font-medium text-white/70">Team aangemaakt · stap 2</p>}
        <h1 className="text-2xl font-bold">Zet je programma erin</h1>
        <p className="mt-1 text-sm text-white/80">
          Met wedstrijden in de app kan je team doorgeven wie erbij is en maak jij de opstelling.
        </p>
      </div>

      <div className="mx-auto max-w-sm space-y-4 px-4 py-4">
        <Link
          href={isNewTeam ? "/team/settings/import?nieuw=1" : "/team/settings/import"}
          onClick={() => trackEvent("programme_import_click")}
          className="flex items-center gap-3 rounded-xl bg-white p-4 shadow-md transition-shadow hover:shadow-lg"
        >
          <div className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-primary-100">
            <Download className="size-5 text-primary-700" aria-hidden />
          </div>
          <div className="min-w-0 flex-1">
            <h2 className="font-semibold text-neutral-900">Ophalen van voetbal.nl</h2>
            <p className="text-sm text-muted-foreground">
              Speel je KNVB-competitie? Haal alle wedstrijden in één keer op.
            </p>
          </div>
          <ChevronRight className="size-5 shrink-0 text-neutral-400" aria-hidden />
        </Link>

        <section aria-labelledby="programme-manual" className="rounded-xl bg-white p-4 shadow-md">
          <h2 id="programme-manual" className="font-semibold text-neutral-900">
            Of vul ze zelf in
          </h2>
          <p className="mb-3 mt-0.5 text-sm text-muted-foreground">
            Plaats en verzameltijd kun je later per wedstrijd aanvullen.
          </p>
          <QuickMatchesForm
            onSubmit={async (rows) => {
              await createMatches.mutateAsync(toMatchInserts(currentTeam.id, rows));
              // A new team goes on to inviting the squad; otherwise back to the overview.
              router.push(isNewTeam ? "/team/delen?nieuw=1" : "/dashboard");
            }}
          />
        </section>

        <Link
          href="/dashboard"
          onClick={() => trackEvent("programme_skip")}
          className="flex min-h-[44px] items-center justify-center text-sm font-medium text-muted-foreground hover:text-neutral-900"
        >
          Later doen
        </Link>
      </div>
    </div>
  );
}

/** Step after creating a team, and the place to add several matches at once. */
export default function ProgrammePage() {
  return (
    <Suspense>
      <ProgrammeStep />
    </Suspense>
  );
}
