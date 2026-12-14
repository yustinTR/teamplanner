"use client";

import { use } from "react";
import { ExerciseDetail } from "@/components/organisms/ExerciseDetail";
import { AppPageTemplate } from "@/components/templates/AppPageTemplate";

export default function ExerciseDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = use(params);

  return (
    <AppPageTemplate title="Oefening" back={{ href: "/trainingen/oefeningen", label: "Oefeningen" }}>
      <ExerciseDetail exerciseId={id} />
    </AppPageTemplate>
  );
}
