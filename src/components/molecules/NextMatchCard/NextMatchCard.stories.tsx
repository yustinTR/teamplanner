import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { expect, within } from "storybook/test";
import { NextMatchCard } from "./NextMatchCard";
import { Button } from "@/components/atoms/Button";

const meta: Meta<typeof NextMatchCard> = {
  title: "Molecules/NextMatchCard",
  component: NextMatchCard,
  tags: ["autodocs"],
  args: {
    matchId: "m1",
    opponent: "VV Oost",
    matchDate: "2026-12-12T09:00:00Z",
    homeAway: "away",
  },
  decorators: [
    (Story) => (
      <div className="max-w-sm bg-neutral-50 p-4">
        <Story />
      </div>
    ),
  ],
};

export default meta;
type Story = StoryObj<typeof NextMatchCard>;

/** Coach view: how many answered, with the action underneath. */
export const WithProgress: Story = {
  args: {
    answered: 6,
    total: 14,
    children: <Button variant="outline" className="w-full">Herinner wie nog niet reageerde (8)</Button>,
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByText("6 van de 14")).toBeInTheDocument();
    await expect(canvas.getByRole("progressbar")).toHaveAttribute("aria-valuenow", "6");
  },
};

export const EveryoneAnswered: Story = {
  args: { answered: 14, total: 14 },
};

export const OneAnswer: Story = {
  args: { answered: 1, total: 14 },
};

/** Without progress, e.g. for a team that has no players yet. */
export const MatchOnly: Story = {
  args: { homeAway: "home" },
};
