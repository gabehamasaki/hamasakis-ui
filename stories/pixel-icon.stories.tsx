import type { Meta, StoryObj } from "@storybook/react-vite";
import { PixelIcon, type PixelIconName } from "../src/pixel-icon";

const names: PixelIconName[] = [
  "speaker", "fullscreen", "windowed", "attach", "stop", "microphone", "send", "retry", "expand", "collapse",
  "pencil", "book", "magnifier", "terminal", "flask", "globe", "box", "note", "clock", "eye", "trash", "gear",
  "copy", "check", "thumb-up", "thumb-down", "arrow-down", "plus",
];

const meta = { title: "Base/PixelIcon", component: PixelIcon } satisfies Meta<typeof PixelIcon>;

export default meta;
type Story = StoryObj<typeof meta>;

export const All: Story = {
  args: { name: "gear" },
  render: () => (
    <ul className="grid grid-cols-[repeat(auto-fill,minmax(110px,1fr))] gap-4">
      {names.map((name) => (
        <li key={name} className="flex items-center gap-2">
          <PixelIcon name={name} />
          <code className="text-xs text-soft">{name}</code>
        </li>
      ))}
    </ul>
  ),
};
