/**
 * When a coach who already played matches has nothing planned, the dashboard
 * asks for the next programme. Around the winter break and the summer that
 * prompt names the moment, because that is when coaches drop off: the old
 * programme ran out and the new one is not in the app yet.
 */

export type RestartMoment = "winter" | "new_season";

export interface RestartCopy {
  title: string;
  text: string;
}

export const RESTART_IMPORT_PATH = "/team/settings/import?herstart=1";
export const RESTART_MANUAL_PATH = "/team/programma";

const COPY: Record<RestartMoment, RestartCopy> = {
  winter: {
    title: "Klaar voor de tweede seizoenshelft?",
    text: "Zet het programma na de winterstop erin. Met de voetbal.nl-import staat het er in een minuut, daarna geeft je team via de reageerlink door wie erbij is.",
  },
  new_season: {
    title: "Klaar voor het nieuwe seizoen?",
    text: "Zet het nieuwe programma erin. Met de voetbal.nl-import staat het er in een minuut, daarna geeft je team via de reageerlink door wie erbij is.",
  },
};

/**
 * The restart moment for a team without an upcoming match, or null when the
 * team never played (it gets the plain "no match planned" prompt) or the
 * month is not around a break.
 */
export function restartMoment(matchDates: string[], now: Date): RestartMoment | null {
  const hasPlayed = matchDates.some((d) => new Date(d) < now);
  if (!hasPlayed) return null;
  const month = now.getMonth();
  if (month === 11 || month === 0 || month === 1) return "winter";
  if (month >= 5 && month <= 8) return "new_season";
  return null;
}

export function restartCopy(moment: RestartMoment): RestartCopy {
  return COPY[moment];
}
