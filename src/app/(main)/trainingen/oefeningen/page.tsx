"use client";

import { ExerciseList } from "@/components/organisms/ExerciseList";
import { AppPageTemplate } from "@/components/templates/AppPageTemplate";

export default function OefeningenPage() {
  return (
    <AppPageTemplate title="Oefeningen" back={{ href: "/trainingen", label: "Terug" }}>
      <ExerciseList />
    </AppPageTemplate>
  );
}
