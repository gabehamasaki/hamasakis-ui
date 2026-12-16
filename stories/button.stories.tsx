import type { Meta, StoryObj } from "@storybook/react-vite";
import { Button } from "../src/components/button";
import { PixelIcon } from "../src/pixel-icon";

const meta = {
  title: "Componentes/Button",
  component: Button,
  args: { children: "Salvar" },
  argTypes: {
    variant: { control: "inline-radio", options: ["default", "primary", "danger", "ghost"] },
    size: { control: "inline-radio", options: ["sm", "md"] },
  },
} satisfies Meta<typeof Button>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const Primary: Story = { args: { variant: "primary" } };
export const Danger: Story = { args: { variant: "danger", children: "Excluir" } };
export const Ghost: Story = { args: { variant: "ghost" } };
export const Disabled: Story = { args: { disabled: true } };
export const Variants: Story = {
  render: () => (
    <div className="flex flex-wrap items-center">
      <Button>Cancelar</Button>
      <Button variant="primary">Salvar</Button>
      <Button variant="danger">Excluir</Button>
      <Button variant="ghost">Voltar</Button>
      <Button disabled>Indisponível</Button>
    </div>
  ),
};
export const Sizes: Story = {
  render: () => (
    <div className="flex items-center">
      <Button size="sm" variant="primary">Pequeno</Button>
      <Button variant="primary">Médio</Button>
    </div>
  ),
};
export const IconOnly: Story = {
  render: () => (
    <div className="flex items-center">
      <Button icon aria-label="Enviar" variant="primary"><PixelIcon name="send" /></Button>
      <Button icon aria-label="Configurações"><PixelIcon name="gear" /></Button>
      <Button icon aria-label="Excluir" variant="danger"><PixelIcon name="trash" /></Button>
      <Button icon aria-label="Editar" variant="ghost"><PixelIcon name="pencil" /></Button>
    </div>
  ),
};
export const AsLink: Story = {
  render: () => (
    <div className="flex items-center">
      <Button asChild variant="primary"><a href="https://github.com/gabehamasaki">GitHub</a></Button>
      <Button asChild><a href="mailto:contato@hamasakis.dev">E-mail</a></Button>
    </div>
  ),
};
