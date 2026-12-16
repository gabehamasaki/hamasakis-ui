import type { Meta, StoryObj } from "@storybook/react-vite";
import { Window } from "../src/components/window";

const meta = {
  title: "Componentes/Window",
  component: Window,
  decorators: [(Story) => <div className="max-w-md"><Story /></div>],
} satisfies Meta<typeof Window>;

export default meta;
type Story = StoryObj<typeof meta>;

export const WithTitle: Story = {
  args: { title: "Nova sala", children: <p>Conteúdo da janela.</p> },
};
export const WithoutTitle: Story = {
  args: { children: <p>Janela sem barra de título.</p> },
};
