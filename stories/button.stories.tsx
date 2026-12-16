import type { Meta, StoryObj } from "@storybook/react-vite";
import { Button } from "../src/components/button";

const meta = {
  title: "Button",
  component: Button,
  args: { children: "Salvar" },
  argTypes: { variant: { control: "inline-radio", options: ["default", "primary"] } },
} satisfies Meta<typeof Button>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const Primary: Story = { args: { variant: "primary" } };
export const Disabled: Story = { args: { disabled: true } };
export const Variants: Story = {
  render: () => (
    <div className="flex">
      <Button>Cancelar</Button>
      <Button variant="primary">Salvar</Button>
      <Button disabled>Indisponível</Button>
    </div>
  ),
};
