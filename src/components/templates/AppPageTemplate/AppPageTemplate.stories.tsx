import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { BarChart3, Settings } from "lucide-react";
import { Button } from "@/components/atoms/Button";
import { AppPageTemplate } from "./AppPageTemplate";

const meta: Meta<typeof AppPageTemplate> = {
  title: "Templates/AppPageTemplate",
  component: AppPageTemplate,
  parameters: { layout: "fullscreen" },
  decorators: [(Story) => <div className="min-h-screen bg-neutral-50"><Story /></div>],
};

export default meta;
type Story = StoryObj<typeof AppPageTemplate>;

const content = (
  <div className="space-y-4">
    <div className="rounded-xl bg-white p-5 shadow-md text-sm text-muted-foreground">Eerste kaart</div>
    <div className="rounded-xl bg-white p-5 shadow-md text-sm text-muted-foreground">Tweede kaart</div>
  </div>
);

export const Default: Story = {
  args: { title: "Wedstrijden", children: content },
};

export const WithBackLink: Story = {
  args: {
    title: "Oefening",
    back: { href: "/trainingen/oefeningen", label: "Oefeningen" },
    children: content,
  },
};

export const WithSubtitleAndActions: Story = {
  args: {
    title: "Team",
    subtitle: "JO11-1",
    actions: (
      <>
        <Button variant="ghost" size="icon" className="text-white hover:bg-white/10 hover:text-white" aria-label="Teamstatistieken">
          <BarChart3 className="size-5" />
        </Button>
        <Button variant="ghost" size="icon" className="text-white hover:bg-white/10 hover:text-white" aria-label="Teaminstellingen">
          <Settings className="size-5" />
        </Button>
      </>
    ),
    children: content,
  },
};

export const WithEyebrow: Story = {
  args: {
    eyebrow: "Team aangemaakt · stap 2",
    title: "Zet je programma erin",
    subtitle: "Met wedstrijden in de app kan je team doorgeven wie erbij is en maak jij de opstelling.",
    contentClassName: "mx-auto max-w-sm",
    children: content,
  },
};
