"use client";

import { EventList } from "@/components/organisms/EventList";
import { AppPageTemplate } from "@/components/templates/AppPageTemplate";

export default function EventsPage() {
  return (
    <AppPageTemplate title="Evenementen">
      <EventList />
    </AppPageTemplate>
  );
}
