import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { expect, fn, userEvent, within } from "storybook/test";
import { TeamReplyView } from "./TeamReplyView";
import type { ReplyMatch, ReplyPlayer } from "@/types/team-reply";

const players: ReplyPlayer[] = [
  { id: "p1", name: "Daan" },
  { id: "p2", name: "Sem" },
  { id: "p3", name: "Tom" },
  { id: "p4", name: "Noah van den Heuvel" },
  { id: "p5", name: "Finn" },
];

const matches: ReplyMatch[] = [
  {
    id: "m1", opponent: "VV Oost", match_date: "2026-12-12T09:00:00Z", home_away: "away",
    location: "Sportpark Het Zuiden", gathering_time: null,
    responses: [
      { player_id: "p2", status: "available" },
      { player_id: "p4", status: "unavailable" },
    ],
  },
  {
    id: "m2", opponent: "FC Vooruit", match_date: "2026-12-19T10:30:00Z", home_away: "home",
    location: null, gathering_time: null, responses: [],
  },
];

const meta: Meta<typeof TeamReplyView> = {
  title: "Organisms/TeamReplyView",
  component: TeamReplyView,
  tags: ["autodocs"],
  parameters: { layout: "fullscreen" },
  args: {
    teamName: "JO11-1",
    clubName: "VV De Toekomst",
    players,
    matches,
    onAnswer: fn(async () => true),
    onSelectPlayer: fn(),
    joinHref: "/join/abc12345",
  },
  decorators: [
    (Story) => (
      <div className="min-h-screen bg-neutral-50">
        <Story />
      </div>
    ),
  ],
};

export default meta;
type Story = StoryObj<typeof TeamReplyView>;

/** First visit: pick your name. */
export const PickName: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByRole("heading", { name: "Wie ben je?" })).toBeInTheDocument();
    await expect(canvas.getByRole("button", { name: "Daan" })).toBeInTheDocument();
  },
};

/** Pick a name and answer: the answer is saved and the count moves. */
export const AnswerFlow: Story = {
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);
    await userEvent.click(canvas.getByRole("button", { name: "Tom" }));
    await expect(args.onSelectPlayer).toHaveBeenCalledWith("p3");
    await expect(canvas.getByText("1 erbij · 1 afwezig · 3 nog niet gereageerd")).toBeInTheDocument();
    await userEvent.click(canvas.getAllByRole("button", { name: "Beschikbaar" })[0]);
    await expect(args.onAnswer).toHaveBeenCalledWith("p3", "m1", "available");
    await expect(await canvas.findByText("Doorgegeven aan de coach")).toBeInTheDocument();
    await expect(canvas.getByText("2 erbij · 1 afwezig · 2 nog niet gereageerd")).toBeInTheDocument();
  },
};

/** Returning visitor: the device remembers who you are and what you answered. */
export const Remembered: Story = {
  args: { rememberedPlayerId: "p2" },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByText("Sem")).toBeInTheDocument();
    await expect(canvas.getAllByRole("button", { name: "Beschikbaar" })[0]).toHaveAttribute("aria-pressed", "true");
  },
};

/** Saving failed: the answer is rolled back and the page says so. */
export const SaveFails: Story = {
  args: { rememberedPlayerId: "p3", onAnswer: fn(async () => false) },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await userEvent.click(canvas.getAllByRole("button", { name: "Afwezig" })[0]);
    await expect(await canvas.findByText("Opslaan lukte niet. Probeer het nog een keer.")).toBeInTheDocument();
  },
};

export const NoMatches: Story = {
  args: { rememberedPlayerId: "p1", matches: [] },
};

export const NoPlayers: Story = {
  args: { players: [] },
};

export const WithoutAccountPrompt: Story = {
  args: { rememberedPlayerId: "p1", joinHref: undefined },
};
