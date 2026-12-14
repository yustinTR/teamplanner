"use client";

import { use } from "react";
import { TrainingPlanDetail } from "@/components/organisms/TrainingPlanDetail";
import { AppPageTemplate } from "@/components/templates/AppPageTemplate";

export default function TrainingPlanDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = use(params);

  return (
    <AppPageTemplate title="Trainingsplan" back={{ href: "/trainingen", label: "Trainingen" }}>
      <TrainingPlanDetail planId={id} />
    </AppPageTemplate>
  );
}
