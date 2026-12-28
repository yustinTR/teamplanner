import { describe, expect, it } from "vitest";
import {
  EXERCISE_THEMES,
  exercisesForTheme,
  getExerciseTheme,
  themePath,
  themesForExercise,
} from "../exercise-themes";
import type { Exercise } from "@/types";

function exercise(overrides: Partial<Exercise>): Exercise {
  return {
    id: overrides.title ?? "id",
    title: "Oefening",
    category: "passing",
    difficulty: "basis",
    description: "Beschrijving.",
    setup_instructions: null,
    variations: null,
    duration_minutes: 10,
    min_players: null,
    max_players: null,
    team_types: null,
    video_url: null,
    is_published: true,
    created_at: "2026-02-26T00:00:00Z",
    updated_at: "2026-02-26T00:00:00Z",
    ...overrides,
  };
}

const library = [
  exercise({ title: "Passvorm vierkant", category: "passing" }),
  exercise({ title: "Kleurenpositiespel", category: "positiespel" }),
  exercise({ title: "Rondo 4 tegen 2", category: "warming_up" }),
  exercise({ title: "Muur-pass oefening", category: "passing" }),
  exercise({ title: "Penalty training", category: "afwerken" }),
  exercise({ title: "Ladder oefening (speed ladder)", category: "conditie" }),
  exercise({ title: "Reactie-sprint warming-up", category: "warming_up" }),
  exercise({ title: "Box-to-box duurloop", category: "conditie" }),
  exercise({ title: "Sprint-herstel training", category: "conditie" }),
  exercise({ title: "Rondo 6 tegen 3", category: "warming_up" }),
];

describe("exercise themes", () => {
  it("has unique slugs, short titles and enough FAQ", () => {
    const slugs = EXERCISE_THEMES.map((t) => t.slug);
    expect(new Set(slugs).size).toBe(slugs.length);
    for (const t of EXERCISE_THEMES) {
      expect(t.title.length).toBeLessThanOrEqual(48);
      expect(t.metaDescription.length).toBeLessThanOrEqual(160);
      expect(t.faq.length).toBeGreaterThanOrEqual(3);
    }
  });

  it("builds theme paths under the exercise hub", () => {
    expect(themePath("thuis")).toBe("/voetbaloefeningen/thema/thuis");
    expect(getExerciseTheme("positiespel")?.h1).toBe("Positiespel oefeningen");
    expect(getExerciseTheme("onbekend")).toBeUndefined();
  });

  it("puts named exercises first, then whole categories", () => {
    const positiespel = getExerciseTheme("positiespel")!;
    expect(exercisesForTheme(library, positiespel).map((e) => e.title)).toEqual([
      "Rondo 4 tegen 2",
      "Kleurenpositiespel",
    ]);
    const thuis = getExerciseTheme("thuis")!;
    expect(exercisesForTheme(library, thuis).map((e) => e.title)).toEqual([
      "Muur-pass oefening",
      "Penalty training",
      "Ladder oefening (speed ladder)",
    ]);
  });

  it("finds the themes an exercise belongs to", () => {
    expect(themesForExercise(library[1]).map((t) => t.slug)).toEqual(["positiespel"]);
    expect(themesForExercise(library[3]).map((t) => t.slug)).toEqual(["thuis"]);
    expect(themesForExercise(library[0])).toEqual([]);
    expect(themesForExercise(library[5]).map((t) => t.slug)).toEqual(["thuis", "coordinatie", "conditie"]);
  });

  it("lists the coordination exercises in the order given", () => {
    const coordinatie = getExerciseTheme("coordinatie")!;
    expect(exercisesForTheme(library, coordinatie).map((e) => e.title)).toEqual([
      "Ladder oefening (speed ladder)",
      "Reactie-sprint warming-up",
    ]);
  });

  it("puts the intensive conditioning forms before the rest of the category", () => {
    const conditie = getExerciseTheme("conditie")!;
    expect(exercisesForTheme(library, conditie).map((e) => e.title)).toEqual([
      "Sprint-herstel training",
      "Rondo 6 tegen 3",
      "Ladder oefening (speed ladder)",
      "Box-to-box duurloop",
    ]);
  });
});
