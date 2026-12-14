import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { expect, fn, userEvent, within } from "storybook/test";
import { QuickPlayersForm } from "./QuickPlayersForm";

const meta: Meta<typeof QuickPlayersForm> = {
  title: "Molecules/QuickPlayersForm",
  component: QuickPlayersForm,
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
type Story = StoryObj<typeof QuickPlayersForm>;

/** Empty: the button stays disabled until there is a name. */
export const Default: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByRole("button", { name: "Spelers toevoegen" })).toBeDisabled();
  },
};

/** A list pasted from the team chat: numbering is stripped and the button counts the names. */
export const PasteList: Story = {
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);
    await userEvent.type(canvas.getByLabelText("Namen van je spelers"), "1. Daan{enter}2. Sem{enter}3. Luuk");
    await userEvent.click(canvas.getByRole("button", { name: "3 spelers toevoegen" }));
    await expect(args.onSubmit).toHaveBeenCalledWith(["Daan", "Sem", "Luuk"]);
  },
};

/** Names already on the roster are skipped. */
export const SkipsExisting: Story = {
  args: { existingNames: ["Daan"] },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await userEvent.type(canvas.getByLabelText("Namen van je spelers"), "Daan{enter}Sem");
    await expect(canvas.getByRole("button", { name: "1 speler toevoegen" })).toBeEnabled();
  },
};

/** Saving failed: the names stay in the field and an error shows. */
export const SaveError: Story = {
  args: {
    onSubmit: fn(async () => {
      throw new Error("network");
    }),
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await userEvent.type(canvas.getByLabelText("Namen van je spelers"), "Daan");
    await userEvent.click(canvas.getByRole("button", { name: "1 speler toevoegen" }));
    await expect(await canvas.findByRole("alert")).toHaveTextContent("Opslaan lukte niet");
    await expect(canvas.getByLabelText("Namen van je spelers")).toHaveValue("Daan");
  },
};
