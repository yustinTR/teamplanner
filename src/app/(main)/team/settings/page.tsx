"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { Download } from "lucide-react";
import { useAuthStore } from "@/stores/auth-store";
import { useUpdateTeam } from "@/hooks/use-team";
import { Button } from "@/components/atoms/Button";
import { TeamForm } from "@/components/molecules/TeamForm";
import { InviteLink } from "@/components/molecules/InviteLink";
import { FollowLinkSettings } from "@/components/molecules/FollowLinkSettings";
import { useFollowLink } from "@/hooks/use-follow-link";
import { ReplyLinkShare } from "@/components/molecules/ReplyLinkShare";
import { useReplyLink } from "@/hooks/use-reply-link";
import { AutoSyncSettings } from "@/components/molecules/AutoSyncSettings";
import { SyncLogList } from "@/components/molecules/SyncLogList";
import { useSyncLog } from "@/hooks/use-sync-log";

export default function TeamSettingsPage() {
  const router = useRouter();
  const { currentTeam, isCoach } = useAuthStore();
  const updateTeam = useUpdateTeam();
  const followLink = useFollowLink();
  const replyLink = useReplyLink();
  const syncLog = useSyncLog(
    isCoach && currentTeam?.import_club_abbrev ? currentTeam.id : undefined
  );

  if (!currentTeam) {
    return (
      <div className="p-4">
        <p className="text-muted-foreground">Geen team gevonden.</p>
      </div>
    );
  }

  if (!isCoach) {
    return (
      <div>
        <div className="bg-gradient-to-r from-primary-800 to-primary-600 px-4 pb-6 pt-5">
          <h1 className="text-2xl font-bold text-white">Teaminstellingen</h1>
        </div>
        <div className="px-4 pb-4">
          <div className="rounded-xl bg-white p-5 shadow-md">
            <h2 className="mb-2 text-lg font-medium">Uitnodigingslink</h2>
            <InviteLink inviteCode={currentTeam.invite_code} />
          </div>
        </div>
      </div>
    );
  }

  return (
    <div>
      <div className="bg-gradient-to-r from-primary-800 to-primary-600 px-4 pb-6 pt-5">
        <h1 className="text-2xl font-bold text-white">Teaminstellingen</h1>
      </div>

      <div className="px-4 pb-4">
        <div className="mx-auto max-w-sm space-y-4">
          <div className="rounded-xl bg-white p-5 shadow-md">
            <TeamForm
              defaultValues={{
                name: currentTeam.name,
                club_name: currentTeam.club_name ?? "",
                team_type: currentTeam.team_type,
                default_gathering_minutes: currentTeam.default_gathering_minutes,
                home_address: currentTeam.home_address,
                show_ratings: currentTeam.show_ratings,
              }}
              onSubmit={async (data) => {
                await updateTeam.mutateAsync({ id: currentTeam.id, ...data });
                router.refresh();
              }}
            />
          </div>

          {currentTeam.reply_token && (
            <div id="reageerlink" className="scroll-mt-4 rounded-xl bg-white p-5 shadow-md">
              <h2 className="mb-2 text-lg font-medium">Reageerlink voor het team</h2>
              <p className="mb-3 text-sm text-muted-foreground">
                Eén link voor in de groepsapp. Spelers en ouders tikken op hun naam en geven door of ze
                erbij zijn, zonder account. Iedereen met de link kan reageren en ziet de namen van de spelers.
              </p>
              <ReplyLinkShare
                teamName={currentTeam.name}
                replyToken={currentTeam.reply_token}
                source="settings"
                onReset={replyLink.reset}
                resetting={replyLink.isPending}
              />
            </div>
          )}

          <div className="rounded-xl bg-white p-5 shadow-md">
            <h2 className="mb-2 text-lg font-medium">Uitnodigingslink</h2>
            <p className="mb-3 text-sm text-muted-foreground">
              Voor wie een eigen account wil: die ziet ook de opstelling en krijgt meldingen.
            </p>
            <InviteLink inviteCode={currentTeam.invite_code} />
          </div>

          <div className="rounded-xl bg-white p-5 shadow-md">
            <FollowLinkSettings
              shareToken={currentTeam.share_token}
              disabled={followLink.isPending}
              onToggle={(enabled) => followLink.setEnabled(enabled, "settings")}
            />
          </div>

          <div className="rounded-xl bg-white p-5 shadow-md">
            <h2 className="mb-2 text-lg font-medium">Data importeren</h2>
            <p className="mb-3 text-sm text-muted-foreground">
              Importeer wedstrijden en spelers vanuit je clubwebsite.
            </p>
            <Button variant="outline" className="w-full gap-2" asChild>
              <Link href="/team/settings/import">
                <Download className="size-4" />
                Import van clubwebsite
              </Link>
            </Button>

            {currentTeam.import_club_abbrev && (
              <div className="mt-4 border-t pt-4">
                <AutoSyncSettings
                  enabled={currentTeam.auto_sync_enabled}
                  lastSyncedAt={currentTeam.last_synced_at}
                  disabled={updateTeam.isPending}
                  onToggle={async (enabled) => {
                    await updateTeam.mutateAsync({
                      id: currentTeam.id,
                      auto_sync_enabled: enabled,
                    });
                    useAuthStore.getState().setCurrentTeam({
                      ...currentTeam,
                      auto_sync_enabled: enabled,
                    });
                  }}
                />
                <div className="mt-4 border-t pt-4">
                  <h3 className="mb-2 text-sm font-medium">
                    Recente wijzigingen
                  </h3>
                  <SyncLogList entries={syncLog.data ?? []} />
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
