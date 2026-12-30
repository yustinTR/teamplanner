import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { expect, userEvent, within } from "storybook/test";
import { isHintDismissed } from "@/lib/onboarding";
import { AndroidAppHint, ANDROID_APP_HINT_KEY } from "./AndroidAppHint";

const meta: Meta<typeof AndroidAppHint> = {
  title: "Molecules/AndroidAppHint",
  component: AndroidAppHint,
  tags: ["autodocs"],
  args: { placement: "dashboard" },
  decorators: [
    (Story) => (
      <div className="max-w-md p-4">
        <Story />
      </div>
    ),
  ],
  beforeEach: () => {
    localStorage.clear();
  },
};

export default meta;
type Story = StoryObj<typeof AndroidAppHint>;

/** Platform detection bypassed so the hint renders in every browser. */
export const Default: Story = {
  args: { forceVisible: true },
};

/** Closing the request hides it and remembers that for every placement. */
export const Dismissed: Story = {
  args: { forceVisible: true, placement: "tool" },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await userEvent.click(canvas.getByRole("button", { name: "Sluiten" }));
    await expect(canvas.queryByText(/testers nodig/)).toBeNull();
    await expect(isHintDismissed(ANDROID_APP_HINT_KEY)).toBe(true);
  },
};

/** Public pages: nothing on a desktop browser, only on Android. */
export const AndroidOnlyOnDesktop: Story = {
  args: { placement: "blog", androidOnly: true },
  play: async ({ canvasElement }) => {
    if (/Android/.test(navigator.userAgent)) return;
    await expect(within(canvasElement).queryByText(/testers nodig/)).toBeNull();
  },
};
