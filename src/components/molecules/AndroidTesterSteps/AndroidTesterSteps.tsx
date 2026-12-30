"use client";

import { ExternalLink } from "lucide-react";
import { trackEvent } from "@/lib/gtm";
import { PLAY_STORE_URL, TESTER_GROUP_URL, TESTER_OPT_IN_URL } from "@/lib/android-testing";

const steps = [
  {
    key: "group",
    title: "Word lid van de testgroep",
    body: "Log in met het Google-account van je telefoon en klik op “Lid worden van groep”. De groep stuurt geen e-mails.",
    href: TESTER_GROUP_URL,
    label: "Naar de Google-groep",
  },
  {
    key: "opt_in",
    title: "Meld je aan als tester",
    body: "Open de testpagina met hetzelfde Google-account en klik op “Tester worden”.",
    href: TESTER_OPT_IN_URL,
    label: "Naar de testpagina",
  },
  {
    key: "install",
    title: "Installeer de app en log in",
    body: "Installeer MyTeamPlanner op je telefoon, open de app en log in met je account van myteamplanner.nl. Nog geen account? Dat maak je gratis in de app. Laat de app daarna gewoon staan.",
    href: PLAY_STORE_URL,
    label: "Naar de Play Store",
  },
];

/**
 * The Play closed-test steps, ending with a login in the app itself. Each click pushes `android_tester_step`
 * so GTM shows how far visitors get.
 */
export function AndroidTesterSteps() {
  return (
    <ol className="space-y-6">
      {steps.map((step, index) => (
        <li key={step.key} className="rounded-xl border bg-white p-5 shadow-sm">
          <div className="flex items-start gap-4">
            <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-primary-700 text-sm font-semibold text-white">
              {index + 1}
            </span>
            <div className="min-w-0 flex-1">
              <h2 className="font-semibold text-neutral-900">{step.title}</h2>
              <p className="mt-1 text-sm text-muted-foreground">{step.body}</p>
              <a
                href={step.href}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackEvent("android_tester_step", { step: step.key })}
                className="mt-3 inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-primary-700 px-4 text-sm font-semibold text-white hover:bg-primary-800"
              >
                {step.label}
                <ExternalLink className="size-4" />
              </a>
            </div>
          </div>
        </li>
      ))}
    </ol>
  );
}
