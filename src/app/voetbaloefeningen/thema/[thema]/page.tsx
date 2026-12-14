import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Breadcrumbs } from "@/components/molecules/Breadcrumbs";
import { ExerciseCard } from "@/components/molecules/ExerciseCard";
import { FaqList } from "@/components/molecules/FaqList";
import { EXERCISE_THEMES, exercisesForTheme, getExerciseTheme, themePath } from "@/lib/exercise-themes";
import {
  AGE_GROUPS,
  EXERCISES_BASE_PATH,
  exercisePath,
  getPublishedExercises,
} from "@/lib/public-exercises";

export const revalidate = 86400;
export const dynamicParams = false;

interface ThemePageProps {
  params: Promise<{ thema: string }>;
}

export function generateStaticParams() {
  return EXERCISE_THEMES.map((t) => ({ thema: t.slug }));
}

export async function generateMetadata({ params }: ThemePageProps): Promise<Metadata> {
  const { thema } = await params;
  const theme = getExerciseTheme(thema);
  if (!theme) return {};
  const url = `https://www.myteamplanner.nl${themePath(theme.slug)}`;
  return {
    title: theme.title,
    description: theme.metaDescription,
    alternates: { canonical: url },
    openGraph: {
      title: theme.h1,
      description: theme.metaDescription,
      url,
      type: "website",
      siteName: "MyTeamPlanner",
      images: [{ url: "/api/og", width: 1200, height: 630 }],
    },
  };
}

export default async function ExerciseThemePage({ params }: ThemePageProps) {
  const { thema } = await params;
  const theme = getExerciseTheme(thema);
  if (!theme) notFound();

  const exercises = exercisesForTheme(await getPublishedExercises(), theme);
  const otherThemes = EXERCISE_THEMES.filter((t) => t.slug !== theme.slug);

  return (
    <div className="min-h-screen bg-white">
      <main className="px-4 pb-16 pt-10">
        <div className="mx-auto max-w-4xl">
          <Breadcrumbs
            items={[
              { label: "Home", href: "/" },
              { label: "Voetbaloefeningen", href: EXERCISES_BASE_PATH },
              { label: theme.label },
            ]}
          />

          <h1 className="mt-4 text-3xl font-bold text-neutral-900">{theme.h1}</h1>
          <p className="mt-3 max-w-2xl text-neutral-600">{theme.intro}</p>

          {theme.sections.map((section) => (
            <section key={section.heading} className="mt-8 max-w-2xl">
              <h2 className="text-xl font-bold text-neutral-900">{section.heading}</h2>
              {section.paragraphs?.map((p) => (
                <p key={p} className="mt-2 text-sm leading-relaxed text-neutral-600">
                  {p}
                </p>
              ))}
              {section.items && (
                <ol className="mt-3 space-y-2 text-sm leading-relaxed text-neutral-600">
                  {section.items.map((item) => (
                    <li key={item.name}>
                      <span className="font-semibold text-neutral-800">{item.name}</span>
                      {item.text.charAt(0) === item.text.charAt(0).toLowerCase() ? ": " : ". "}
                      {item.text}
                    </li>
                  ))}
                </ol>
              )}
            </section>
          ))}

          {exercises.length > 0 && (
            <section className="mt-10">
              <h2 className="text-xl font-bold text-neutral-900">{theme.listHeading}</h2>
              <p className="mt-2 max-w-2xl text-sm text-neutral-600">{theme.listIntro}</p>
              <div className="-mx-3 mt-2 grid sm:grid-cols-2 lg:grid-cols-3">
                {exercises.map((e) => (
                  <ExerciseCard
                    key={e.id}
                    id={e.id}
                    href={exercisePath(e.title)}
                    title={e.title}
                    category={e.category}
                    duration={e.duration_minutes}
                    minPlayers={e.min_players}
                    maxPlayers={e.max_players}
                    difficulty={e.difficulty}
                  />
                ))}
              </div>
            </section>
          )}

          <div className="mt-12 max-w-2xl">
            <FaqList items={theme.faq} />
          </div>

          <nav aria-label="Meer oefeningen" className="mt-12 rounded-2xl bg-neutral-50 p-5">
            <h2 className="font-semibold text-neutral-900">Meer voetbaloefeningen</h2>
            <ul className="mt-3 flex flex-wrap gap-2">
              {otherThemes.map((t) => (
                <li key={t.slug}>
                  <Link
                    href={themePath(t.slug)}
                    className="inline-flex min-h-[44px] items-center rounded-full bg-white px-4 text-sm font-medium text-neutral-700 hover:text-primary-700"
                  >
                    {t.label}
                  </Link>
                </li>
              ))}
              {AGE_GROUPS.map((g) => (
                <li key={g.slug}>
                  <Link
                    href={`${EXERCISES_BASE_PATH}/leeftijd/${g.slug}`}
                    className="inline-flex min-h-[44px] items-center rounded-full bg-white px-4 text-sm font-medium text-neutral-700 hover:text-primary-700"
                  >
                    {g.label === "senioren" ? "Senioren" : g.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href={EXERCISES_BASE_PATH}
                  className="inline-flex min-h-[44px] items-center rounded-full bg-white px-4 text-sm font-medium text-primary-700 hover:underline"
                >
                  Alle oefeningen
                </Link>
              </li>
            </ul>
          </nav>
        </div>
      </main>
    </div>
  );
}
