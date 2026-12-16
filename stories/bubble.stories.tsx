import type { Meta, StoryObj } from "@storybook/react-vite";
import { Bubble } from "../src/components/bubble";

const meta = {
  title: "Componentes/Bubble",
  component: Bubble,
  decorators: [(Story) => <div className="flex max-w-md flex-col"><Story /></div>],
} satisfies Meta<typeof Bubble>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Short: Story = { args: { children: "Oi!" } };
export const Long: Story = {
  args: { children: "Pode revisar o PR e me dizer se falta algum teste? Se faltar, escreve também." },
};
