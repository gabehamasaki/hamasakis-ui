import type { Meta, StoryObj } from "@storybook/react-vite";
import { Badge } from "../src/components/badge";

const meta = { title: "Componentes/Badge", component: Badge, args: { children: "novo" } } satisfies Meta<typeof Badge>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const All: Story = {
  render: () => (
    <div className="flex gap-2">
      <Badge>padrão</Badge>
      <Badge variant="lamp">destaque</Badge>
      <Badge variant="danger">erro</Badge>
    </div>
  ),
};
