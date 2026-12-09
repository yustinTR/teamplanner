import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { expect, fn, userEvent, within } from "storybook/test";
import { QuickMatchesForm } from "./QuickMatchesForm";

const meta: Meta<typeof QuickMatchesForm> = {
  title: "Molecules/QuickMatchesForm",
  component: QuickMatchesForm,
  tags: ["autodocs"],
  args: { onSubmit: fn(async () => {}) },
  decorators: [
    (Story) => (
      <div className="max-w-sm p-4">
        <Story />
      </div>
    ),
  ],
};

export default meta;
type Story = StoryObj<typeof QuickMatchesForm>;

/** Three empty rows to start with. */
export const Default: Story = {};

/** Fill in one match, add another: the new row continues a week later, away. */
export const FillAndAdd: Story = {
  args: { initialRows: 1 },
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);
    await userEvent.type(canvas.getByLabelText("Tegenstander wedstrijd 1"), "VV Oost");
    await userEvent.type(canvas.getByLabelText("Datum wedstrijd 1"), "2027-01-16");
    await userEvent.click(canvas.getByRole("button", { name: "Nog een wedstrijd" }));
    await expect(canvas.getByLabelText("Datum wedstrijd 2")).toHaveValue("2027-01-23");
    await expect(canvas.getAllByRole("button", { name: "Uit" })[1]).toHaveAttribute("aria-pressed", "true");
    await userEvent.type(canvas.getByLabelText("Tegenstander wedstrijd 2"), "FC Vooruit");
    await userEvent.click(canvas.getByRole("button", { name: "2 wedstrijden opslaan" }));
    await expect(args.onSubmit).toHaveBeenCalledWith([
      { date: "2027-01-16", time: "10:00", opponent: "VV Oost", homeAway: "home" },
      { date: "2027-01-23", time: "10:00", opponent: "FC Vooruit", homeAway: "away" },
    ]);
  },
};

/** A half-filled row is flagged; untouched rows are ignored. */
export const MissingDate: Story = {
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);
    await userEvent.type(canvas.getByLabelText("Tegenstander wedstrijd 1"), "VV Oost");
    await userEvent.click(canvas.getByRole("button", { name: /opslaan/ }));
    await expect(canvas.getByText("Kies een datum.")).toBeInTheDocument();
    await expect(args.onSubmit).not.toHaveBeenCalled();
  },
};

/** Saving with nothing filled in asks for at least one match. */
export const NothingFilledIn: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await userEvent.click(canvas.getByRole("button", { name: "Wedstrijden opslaan" }));
    await expect(canvas.getByText("Vul minstens één wedstrijd in.")).toBeInTheDocument();
  },
};

/** The server refused: the rows stay and the form says so. */
export const SaveFails: Story = {
  args: {
    initialRows: 1,
    onSubmit: fn(async () => {
      throw new Error("offline");
    }),
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await userEvent.type(canvas.getByLabelText("Tegenstander wedstrijd 1"), "VV Oost");
    await userEvent.type(canvas.getByLabelText("Datum wedstrijd 1"), "2027-01-16");
    await userEvent.click(canvas.getByRole("button", { name: "1 wedstrijd opslaan" }));
    await expect(await canvas.findByText("Opslaan lukte niet. Probeer het nog een keer.")).toBeInTheDocument();
  },
};
