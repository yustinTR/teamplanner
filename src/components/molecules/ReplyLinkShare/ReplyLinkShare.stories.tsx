import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { expect, fn, userEvent, within } from "storybook/test";
import { ReplyLinkShare } from "./ReplyLinkShare";

const meta: Meta<typeof ReplyLinkShare> = {
  title: "Molecules/ReplyLinkShare",
  component: ReplyLinkShare,
  tags: ["autodocs"],
  args: {
    teamName: "JO11-1",
    replyToken: "0123456789abcdef0123456789abcdef",
    source: "storybook",
  },
  decorators: [
    (Story) => (
      <div className="max-w-sm p-4">
        <Story />
      </div>
    ),
  ],
};

export default meta;
type Story = StoryObj<typeof ReplyLinkShare>;

/** Message preview plus share and copy. */
export const Default: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByText(/Voor JO11-1 geef je vanaf nu via deze link door/)).toBeInTheDocument();
    await expect(canvas.getByRole("button", { name: "Deel in de groepsapp" })).toBeInTheDocument();
  },
};

/** Without the preview, for cards with little room. */
export const Compact: Story = {
  args: { compact: true },
};

/** In settings the coach can replace the link; that asks for confirmation first. */
export const WithReset: Story = {
  args: { onReset: fn() },
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);
    await userEvent.click(canvas.getByRole("button", { name: "Nieuwe link maken" }));
    await expect(canvas.getByText(/De oude link werkt dan niet meer/)).toBeInTheDocument();
    await userEvent.click(canvas.getByRole("button", { name: "Ja, nieuwe link" }));
    await expect(args.onReset).toHaveBeenCalled();
  },
};
