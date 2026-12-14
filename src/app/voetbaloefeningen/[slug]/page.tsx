import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Breadcrumbs } from "@/components/molecules/Breadcrumbs";
import { ExerciseCard } from "@/components/molecules/ExerciseCard";
import { ExerciseContent } from "@/components/molecules/ExerciseContent";
import { ExerciseGuide } from "@/components/molecules/ExerciseGuide";
import { FaqList } from "@/components/molecules/FaqList";
import { ExerciseSignupCta } from "@/components/molecules/ExerciseSignupCta";
import { EXERCISE_CATEGORY_LABELS } from "@/lib/constants";
import { themePath, themesForExercise } from "@/lib/exercise-themes";
import { getExerciseGuide } from "@/lib/exercise-guides";
import {
  AGE_GROUPS,
  EXERCISES_BASE_PATH,
  exercisePath,
  exerciseSlug,
  getExerciseBySlug,
  getPublishedExercises,
  relatedExercises,
  shortDescription,
} from "@/lib/public-exercises";

export const revalidate = 86400;

interface ExercisePageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const exercises = await getPublishedExercises();
  return exercises.map((e) => ({ slug: exerciseSlug(e.title) }));
}

export async function generateMetadata({ params }: ExercisePageProps): Promise<Metadata> {
  const { slug } = await params;
  const exercise = await getExerciseBySlug(slug);
  if (!exercise) return {};

  const category = EXERCISE_CATEGORY_LABELS[exercise.category] ?? exercise.category;
  const url = `https://www.myteamplanner.nl${exercisePath(exercise.title)}`;
  const description = getExerciseGuide(slug)?.metaDescription ?? shortDescription(exercise.description);
  // Keep the title within what Google shows (the layout adds " | MyTeamPlanner").
  const long = `${exercise.title} — voetbaloefening ${category.toLowerCase()}`;
  const short = `${exercise.title} — voetbaloefening`;
  return {
    title: long.length <= 48 ? long : short.length <= 48 ? short : exercise.title,
    description,
    alternates: { canonical: url },
    openGraph: {
      title: `${exercise.title} — voetbaloefening`,
      description,
      url,
      type: "article",
      siteName: "MyTeamPlanner",
      images: [{ url: "/api/og", width: 1200, height: 630 }],
    },
  };
}

export default async function PublicExercisePage({ params }: ExercisePageProps) {
  const { slug } = await params;
  const [exercise, exercises] = await Promise.all([getExerciseBySlug(slug), getPublishedExercises()]);
  if (!exercise) notFound();

  const category = EXERCISE_CATEGORY_LABELS[exercise.category] ?? exercise.category;
  const related = relatedExercises(exercises, exercise);
  const guide = getExerciseGuide(slug);
  const ageGroups = AGE_GROUPS.filter((g) => exercise.team_types?.includes(g.teamType));
  const themes = themesForExercise(exercise);

  return (
    <div className="min-h-screen bg-white">
      <main className="px-4 pb-16 pt-10">
        <div className="mx-auto max-w-2xl">
          <Breadcrumbs
            items={[
              { label: "Home", href: "/" },
              { label: "Voetbaloefeningen", href: EXERCISES_BASE_PATH },
              { label: exercise.title },
            ]}
          />

          <div className="mt-4">
            <ExerciseContent exercise={exercise} />
          </div>

          {guide && (
            <>
              <div className="mt-6">
                <ExerciseGuide guide={guide} />
              </div>
              <div className="mt-8">
                <FaqList items={guide.faq} />
              </div>
            </>
          )}

          {ageGroups.length > 0 && (
            <nav aria-label="Oefeningen per leeftijd" className="mt-8">
              <h2 className="text-sm font-semibold text-neutral-700">Meer oefeningen per leeftijd</h2>
              <ul className="mt-2 flex flex-wrap gap-2">
                {ageGroups.map((g) => (
                  <li key={g.slug}>
                    <Link
                      href={`${EXERCISES_BASE_PATH}/leeftijd/${g.slug}`}
                      className="inline-flex min-h-[44px] items-center rounded-full border border-neutral-200 px-4 text-sm font-medium text-neutral-700 hover:border-primary-600 hover:text-primary-700"
                    >
                      {g.label === "senioren" ? "Senioren" : g.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          )}

          {themes.length > 0 && (
            <nav aria-label="Oefeningen per thema" className="mt-6">
              <h2 className="text-sm font-semibold text-neutral-700">Meer oefeningen per thema</h2>
              <ul className="mt-2 flex flex-wrap gap-2">
                {themes.map((t) => (
                  <li key={t.slug}>
                    <Link
                      href={themePath(t.slug)}
                      className="inline-flex min-h-[44px] items-center rounded-full border border-neutral-200 px-4 text-sm font-medium text-neutral-700 hover:border-primary-600 hover:text-primary-700"
                    >
                      {t.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          )}

          <div className="mt-8">
            <ExerciseSignupCta exerciseId={exercise.id} exerciseSlug={slug} />
          </div>

          {related.length > 0 && (
            <section className="mt-10">
              <h2 className="text-lg font-bold text-neutral-900">Meer oefeningen: {category.toLowerCase()}</h2>
              <div className="-mx-3 mt-2 grid sm:grid-cols-2">
                {related.map((e) => (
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
              <Link
                href={`${EXERCISES_BASE_PATH}#${exercise.category}`}
                className="mt-2 inline-flex min-h-[44px] items-center text-sm font-medium text-primary-700 hover:underline"
              >
                Alle oefeningen voor {category.toLowerCase()}
              </Link>
            </section>
          )}
        </div>
      </main>
    </div>
  );
}
