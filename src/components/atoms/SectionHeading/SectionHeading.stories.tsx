import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { UserPlus } from "lucide-react";
import { Button } from "@/components/atoms/Button";
import { SectionHeading } from "./SectionHeading";

const meta: Meta<typeof SectionHeading> = {
  title: "Atoms/SectionHeading",
  component: SectionHeading,
  decorators: [
    (Story) => (
      <div className="max-w-sm rounded-xl bg-white p-5 shadow-md">
        <Story />
        <div className="rounded-lg bg-neutral-50 p-3 text-sm text-muted-foreground">Inhoud van de sectie</div>
      </div>
    ),
  ],
};

export default meta;
type Story = StoryObj<typeof SectionHeading>;

export const Default: Story = {
  args: { title: "Beschikbaarheid" },
};

export const WithDescription: Story = {
  args: {
    title: "Uitnodigingslink",
    description: "Voor wie een eigen account wil: die ziet ook de opstelling en krijgt meldingen.",
  },
};

export const WithAction: Story = {
  args: {
    title: "Leen-spelers",
    action: (
      <Button variant="ghost" size="sm" className="gap-1">
        <UserPlus className="size-4" />
        Toevoegen
      </Button>
    ),
  },
};

export const AsH3: Story = {
  args: { title: "Recente wijzigingen", as: "h3" },
};
