import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { expect, fn, userEvent, within } from "storybook/test";
import { SeasonRestartCard } from "./SeasonRestartCard";

const meta: Meta<typeof SeasonRestartCard> = {
  title: "Molecules/SeasonRestartCard",
  component: SeasonRestartCard,
  tags: ["autodocs"],
  args: { moment: "winter", onAction: fn() },
  decorators: [
    (Story) => (
      <div className="max-w-sm bg-neutral-50 p-4">
        <Story />
      </div>
    ),
  ],
};

export default meta;
type Story = StoryObj<typeof SeasonRestartCard>;

/** After the winter break: second half of the season. */
export const Winter: Story = {
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByRole("heading", { name: "Klaar voor de tweede seizoenshelft?" })).toBeInTheDocument();
    const importLink = canvas.getByRole("link", { name: "Programma importeren" });
    await expect(importLink).toHaveAttribute("href", "/team/settings/import?herstart=1");
    importLink.addEventListener("click", (e) => e.preventDefault());
    await userEvent.click(importLink);
    await expect(args.onAction).toHaveBeenCalledWith("import");
  },
};

/** Summer: the new season's programme. */
export const NewSeason: Story = {
  args: { moment: "new_season" },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByRole("heading", { name: "Klaar voor het nieuwe seizoen?" })).toBeInTheDocument();
    await expect(canvas.getByRole("link", { name: "Zelf wedstrijden toevoegen" })).toHaveAttribute("href", "/team/programma");
  },
};
