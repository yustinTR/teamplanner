"use client";

import Link from "next/link";
import { BarChart3, Settings } from "lucide-react";
import { useAuthStore } from "@/stores/auth-store";
import { PlayerList } from "@/components/organisms/PlayerList";
import { Button } from "@/components/atoms/Button";
import { AppPageTemplate } from "@/components/templates/AppPageTemplate";

export default function TeamPage() {
  const { currentTeam, isCoach } = useAuthStore();

  return (
    <AppPageTemplate
      title="Team"
      subtitle={currentTeam?.name}
      actions={
        <>
          <Button variant="ghost" size="icon" className="text-white hover:bg-white/10 hover:text-white" asChild>
            <Link href="/team/stats" aria-label="Teamstatistieken">
              <BarChart3 className="size-5" />
            </Link>
          </Button>
          {isCoach && (
            <Button variant="ghost" size="icon" className="text-white hover:bg-white/10 hover:text-white" asChild>
              <Link href="/team/settings" aria-label="Teaminstellingen">
                <Settings className="size-5" />
              </Link>
            </Button>
          )}
        </>
      }
    >
      <PlayerList />
    </AppPageTemplate>
  );
}
