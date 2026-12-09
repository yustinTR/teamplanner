"use client";

import Link from "next/link";
import { CalendarPlus } from "lucide-react";
import { MatchList } from "@/components/organisms/MatchList";
import { useAuthStore } from "@/stores/auth-store";

export default function MatchesPage() {
  const isCoach = useAuthStore((state) => state.isCoach);
  return (
    <div>
      <div className="bg-gradient-to-r from-primary-800 to-primary-600 px-4 pb-6 pt-5">
        <h1 className="text-2xl font-bold text-white">Wedstrijden</h1>
      </div>
      <div className="px-4 pb-4">
        {isCoach && (
          <Link
            href="/team/programma"
            className="mt-3 flex min-h-[44px] items-center justify-center gap-2 rounded-lg border border-primary-200 bg-primary-50 px-4 text-sm font-medium text-primary-800 hover:bg-primary-100"
          >
            <CalendarPlus className="size-4" aria-hidden />
            Meerdere wedstrijden in één keer toevoegen
          </Link>
        )}
        <MatchList />
      </div>
    </div>
  );
}
