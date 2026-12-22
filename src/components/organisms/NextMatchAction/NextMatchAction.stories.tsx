import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { expect, within } from "storybook/test";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { NextMatchAction } from "./NextMatchAction";
import { useAuthStore } from "@/stores/auth-store";
import {
  MOCK_TEAM,
  MOCK_PLAYERS,
  MOCK_MATCHES,
  MOCK_AVAILABILITY,
  createMockUser,
} from "@/lib/test/mock-data";

/** Just before the first mock match, so that one is "next". */
const NOW = "2026-03-10T10:00:00Z";
const NEXT = MOCK_MATCHES[0];

/** Pre-filled client so the block has data without a backend. */
function seededClient() {
  const client = new QueryClient({
    defaultOptions: { queries: { retry: false, staleTime: Infinity } },
  });
  client.setQueryData(["matches", MOCK_TEAM.id], MOCK_MATCHES);
  client.setQueryData(["players", MOCK_TEAM.id], MOCK_PLAYERS);
  client.setQueryData(["availability", NEXT.id], MOCK_AVAILABILITY);
  return client;
}

const queryClient = seededClient();

function withRole(isCoach: boolean, playerIndex = 0) {
  return function Decorator(Story: () => React.ReactElement) {
    useAuthStore.setState({
      user: createMockUser(),
      currentTeam: MOCK_TEAM,
      currentPlayer: MOCK_PLAYERS[playerIndex],
      isCoach,
    });
    return (
      <QueryClientProvider client={queryClient}>
        <div className="max-w-sm bg-neutral-50 p-4">
          <Story />
        </div>
      </QueryClientProvider>
    );
  };
}

const meta: Meta<typeof NextMatchAction> = {
  title: "Organisms/NextMatchAction",
  component: NextMatchAction,
  tags: ["autodocs"],
  args: { now: NOW },
};

export default meta;
type Story = StoryObj<typeof NextMatchAction>;

/** Coach: four of the five players answered, with the reminder for the last one. */
export const Coach: Story = {
  decorators: [withRole(true)],
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(await canvas.findByText("4 van de 5")).toBeInTheDocument();
    await expect(canvas.getByRole("button", { name: "Herinner wie nog niet reageerde (1)" })).toBeInTheDocument();
  },
};

/** Player who already answered sees their own answer and can change it. */
export const PlayerAnswered: Story = {
  decorators: [withRole(false, 0)],
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(await canvas.findByText("Jouw reactie")).toBeInTheDocument();
    await expect(canvas.getByRole("button", { name: "Beschikbaar" })).toHaveAttribute("aria-pressed", "true");
  },
};

/** Player who has not answered yet is asked straight on the dashboard. */
export const PlayerNotAnswered: Story = {
  decorators: [withRole(false, 4)],
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(await canvas.findByText("Ben je erbij?")).toBeInTheDocument();
  },
};

/** Coach who played before, nothing planned, during the winter break: the restart prompt. */
export const CoachWinterBreak: Story = {
  args: { now: "2027-01-01T10:00:00Z" },
  decorators: [withRole(true)],
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(await canvas.findByRole("heading", { name: "Klaar voor de tweede seizoenshelft?" })).toBeInTheDocument();
    await expect(canvas.getByRole("link", { name: "Programma importeren" })).toHaveAttribute(
      "href",
      "/team/settings/import?herstart=1"
    );
  },
};

/** Coach who played before, nothing planned, mid-season: the plain programme prompt. */
export const CoachNoUpcomingMatch: Story = {
  args: { now: "2027-04-01T10:00:00Z" },
  decorators: [withRole(true)],
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(await canvas.findByRole("link", { name: "Programma toevoegen" })).toHaveAttribute("href", "/team/programma");
  },
};

/** A player with nothing planned sees nothing. */
export const PlayerNoUpcomingMatch: Story = {
  args: { now: "2027-01-01T10:00:00Z" },
  decorators: [withRole(false)],
};
