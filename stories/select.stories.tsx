import type { Meta, StoryObj } from "@storybook/react-vite";
import { Select } from "../src/components/select";

const options = [
  { value: "claude", label: "Claude" },
  { value: "antigravity", label: "Antigravity" },
  { value: "gemini", label: "Gemini", disabled: true },
];

const meta = {
  title: "Componentes/Select",
  component: Select,
  args: { options, "aria-label": "Provedor" },
  decorators: [(Story) => <div className="h-52 max-w-sm"><Story /></div>],
} satisfies Meta<typeof Select>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = { args: { defaultValue: "claude" } };
export const Placeholder: Story = { args: { placeholder: "Escolha o provedor" } };
export const Disabled: Story = { args: { defaultValue: "claude", disabled: true } };
