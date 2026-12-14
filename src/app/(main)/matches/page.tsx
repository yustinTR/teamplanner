"use client";

import Link from "next/link";
import { CalendarPlus } from "lucide-react";
import { MatchList } from "@/components/organisms/MatchList";
import { AppPageTemplate } from "@/components/templates/AppPageTemplate";
import { useAuthStore } from "@/stores/auth-store";

export default function MatchesPage() {
  const isCoach = useAuthStore((state) => state.isCoach);
  return (
    <AppPageTemplate title="Wedstrijden">
      {isCoach && (
        <Link
          href="/team/programma"
          className="mb-4 flex min-h-[44px] items-center justify-center gap-2 rounded-lg border border-primary-200 bg-primary-50 px-4 text-sm font-medium text-primary-800 hover:bg-primary-100"
        >
          <CalendarPlus className="size-4" aria-hidden />
          Meerdere wedstrijden in één keer toevoegen
        </Link>
      )}
      <MatchList />
    </AppPageTemplate>
  );
}
