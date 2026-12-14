"use client";

import { Suspense, useEffect, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useAuthStore } from "@/stores/auth-store";
import { useCreatePlayers, usePlayers } from "@/hooks/use-players";
import { Spinner } from "@/components/atoms/Spinner";
import { QuickPlayersForm } from "@/components/molecules/QuickPlayersForm";
import { ReplyLinkShare } from "@/components/molecules/ReplyLinkShare";
import { trackEvent } from "@/lib/gtm";

const SHOWN_NAMES = 8;

function ShareStep() {
  const isNewTeam = useSearchParams().get("nieuw") === "1";
  const { currentTeam, isCoach, user } = useAuthStore();
  const { data: players, isLoading } = usePlayers(currentTeam?.id);
  const createPlayers = useCreatePlayers();
  const [showForm, setShowForm] = useState(false);
  const [shared, setShared] = useState(false);

  useEffect(() => {
    trackEvent("share_step_view", { source: isNewTeam ? "new_team" : "app" });
  }, [isNewTeam]);

  if (!currentTeam || isLoading) {
    return (
      <div className="flex justify-center p-10" role="status" aria-label="Laden">
        <Spinner />
      </div>
    );
  }

  if (!isCoach) {
    return (
      <div className="p-4">
        <p className="text-muted-foreground">Alleen coaches kunnen het team uitnodigen.</p>
      </div>
    );
  }

  // The coach's own player record does not need to answer through the link.
  const teammates = (players ?? []).filter((p) => p.user_id !== user?.id);
  const hasTeammates = teammates.length > 0;

  return (
    <div>
      <div className="bg-gradient-to-r from-primary-800 to-primary-600 px-4 pb-6 pt-5 text-white">
        {isNewTeam && <p className="text-sm font-medium text-white/70">Team aangemaakt · stap 3</p>}
        <h1 className="text-2xl font-bold">Nodig je team uit</h1>
        <p className="mt-1 text-sm text-white/80">
          Met één link in de groepsapp geeft iedereen door of hij erbij is. Spelers en ouders hebben geen account
          nodig.
        </p>
      </div>

      <div className="mx-auto max-w-sm space-y-4 px-4 py-5">
        <section aria-labelledby="share-roster" className="rounded-xl bg-white p-4 shadow-md">
          <h2 id="share-roster" className="font-semibold text-neutral-900">
            1. Wie zitten er in je team?
          </h2>
          {hasTeammates ? (
            <>
              <p className="mt-1 text-sm text-muted-foreground">
                {teammates.length} {teammates.length === 1 ? "speler" : "spelers"} in je team
              </p>
              <ul className="mt-3 flex flex-wrap gap-1.5" aria-label="Spelers">
                {teammates.slice(0, SHOWN_NAMES).map((p) => (
                  <li key={p.id} className="rounded-full bg-neutral-100 px-3 py-1 text-sm text-neutral-700">
                    {p.name}
                  </li>
                ))}
                {teammates.length > SHOWN_NAMES && (
                  <li className="rounded-full px-2 py-1 text-sm text-muted-foreground">
                    +{teammates.length - SHOWN_NAMES}
                  </li>
                )}
              </ul>
              {showForm ? (
                <div className="mt-4">
                  <QuickPlayersForm
                    existingNames={(players ?? []).map((p) => p.name)}
                    onSubmit={async (names) => {
                      await createPlayers.mutateAsync({ teamId: currentTeam.id, names });
                      setShowForm(false);
                    }}
                  />
                </div>
              ) : (
                <button
                  type="button"
                  onClick={() => setShowForm(true)}
                  className="mt-2 min-h-[44px] text-sm font-medium text-primary-700 hover:underline"
                >
                  Meer spelers toevoegen
                </button>
              )}
            </>
          ) : (
            <>
              <p className="mb-3 mt-1 text-sm text-muted-foreground">
                In de link kiest iedereen zijn eigen naam, dus zet eerst je spelers erin. Rugnummers en posities kun
                je later aanvullen.
              </p>
              <QuickPlayersForm
                existingNames={(players ?? []).map((p) => p.name)}
                onSubmit={async (names) => {
                  await createPlayers.mutateAsync({ teamId: currentTeam.id, names });
                }}
              />
            </>
          )}
        </section>

        <section aria-labelledby="share-link" className="rounded-xl bg-white p-4 shadow-md">
          <h2 id="share-link" className="font-semibold text-neutral-900">
            2. Deel de link in de groepsapp
          </h2>
          {hasTeammates ? (
            <div className="mt-3">
              <ReplyLinkShare
                teamName={currentTeam.name}
                replyToken={currentTeam.reply_token}
                source="share_step"
                onShared={() => setShared(true)}
              />
            </div>
          ) : (
            <p className="mt-1 text-sm text-muted-foreground">
              Zodra je spelers erin staan, verschijnt hier het bericht voor je groepsapp.
            </p>
          )}
        </section>

        {shared ? (
          <Link
            href="/dashboard"
            className="flex min-h-[44px] items-center justify-center rounded-md bg-primary-700 px-4 text-sm font-medium text-white hover:bg-primary-800"
          >
            Naar je dashboard
          </Link>
        ) : (
          <Link
            href="/dashboard"
            onClick={() => trackEvent("share_step_skip", { players: String(teammates.length) })}
            className="flex min-h-[44px] items-center justify-center text-sm font-medium text-muted-foreground hover:text-neutral-900"
          >
            Later doen
          </Link>
        )}
      </div>
    </div>
  );
}

/** Step after the programme: get the squad in and the reply link into the team chat. */
export default function SharePage() {
  return (
    <Suspense>
      <ShareStep />
    </Suspense>
  );
}
