"use client";

import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { TrainingPlanList } from "@/components/organisms/TrainingPlanList";
import { EventList } from "@/components/organisms/EventList";
import { AppPageTemplate } from "@/components/templates/AppPageTemplate";

export default function TrainingenPage() {
  return (
    <AppPageTemplate title="Training">
      <Tabs defaultValue="trainingen" className="w-full">
        <TabsList className="mb-4 w-full">
          <TabsTrigger value="trainingen" className="flex-1">
            Trainingen
          </TabsTrigger>
          <TabsTrigger value="evenementen" className="flex-1">
            Evenementen
          </TabsTrigger>
        </TabsList>
        <TabsContent value="trainingen">
          <TrainingPlanList />
        </TabsContent>
        <TabsContent value="evenementen">
          <EventList />
        </TabsContent>
      </Tabs>
    </AppPageTemplate>
  );
}
