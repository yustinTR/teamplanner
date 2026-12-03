import type { Metadata } from "next";
import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import type { TeamReplyData } from "@/types/team-reply";
import { ReplyClient } from "./client";

interface ReplyPageProps {
  params: Promise<{ token: string }>;
}

export const dynamic = "force-dynamic";

async function getView(token: string): Promise<TeamReplyData> {
  const supabase = await createClient();
  const { data } = await supabase.rpc("get_team_reply_view", { reply_token_input: token });
  return (data as unknown as TeamReplyData) ?? { found: false };
}

export async function generateMetadata({ params }: ReplyPageProps): Promise<Metadata> {
  const { token } = await params;
  const view = await getView(token);
  const title = view.found ? `${view.team_name} · ben je erbij?` : "Reageerlink";
  return {
    title,
    description: "Geef met één tik door of je erbij bent. Zonder account.",
    openGraph: { title, description: "Geef met één tik door of je erbij bent. Zonder account." },
    robots: { index: false, follow: false },
  };
}

/** Public page behind the team's "reageerlink": answer availability without an account. */
export default async function ReplyPage({ params }: ReplyPageProps) {
  const { token } = await params;
  const view = await getView(token);

  if (!view.found) {
    return (
      <div className="mx-auto flex min-h-screen max-w-lg flex-col items-center justify-center gap-3 p-6 text-center">
        <h1 className="text-xl font-semibold">Deze link werkt niet meer</h1>
        <p className="text-sm text-muted-foreground">
          De coach heeft een nieuwe link gemaakt of de link klopt niet. Vraag de coach om de nieuwe link.
        </p>
        <Link href="/" className="text-sm font-medium text-primary-600">
          Naar myteamplanner.nl
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-neutral-50">
      <ReplyClient token={token} view={view} />
      <footer className="pb-8 text-center text-xs text-muted-foreground">
        Gemaakt met{" "}
        <Link href="/" className="font-medium text-primary-600">
          MyTeamPlanner
        </Link>{" "}
        · gratis voor je team
      </footer>
    </div>
  );
}
