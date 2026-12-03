"use client";

import { useUpdateTeam } from "@/hooks/use-team";
import { useAuthStore } from "@/stores/auth-store";
import { trackEvent } from "@/lib/gtm";

/**
 * Replaces the current team's reply link with a fresh one; the old link stops
 * working. For when the link ended up somewhere it should not be.
 */
export function useReplyLink() {
  const updateTeam = useUpdateTeam();

  async function reset() {
    const team = useAuthStore.getState().currentTeam;
    if (!team) return;
    const reply_token = crypto.randomUUID().replace(/-/g, "");
    await updateTeam.mutateAsync({ id: team.id, reply_token });
    useAuthStore.getState().setCurrentTeam({ ...team, reply_token });
    trackEvent("reply_link_reset");
  }

  return { reset, isPending: updateTeam.isPending };
}
