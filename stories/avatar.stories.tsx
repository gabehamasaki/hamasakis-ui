import type { Meta, StoryObj } from "@storybook/react-vite";
import { Avatar, AvatarGroup } from "../src/components/avatar";

const meta = { title: "Componentes/Avatar", component: Avatar } satisfies Meta<typeof Avatar>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Sizes: Story = {
  name: "Tamanhos",
  args: { fallback: "hg" },
  render: () => (
    <div className="flex items-end gap-2">
      <Avatar fallback="hg" size="sm" />
      <Avatar fallback="hg" />
      <Avatar fallback="hg" size="lg" />
      <Avatar fallback="hg" size="xl" />
    </div>
  ),
};

export const Status: Story = {
  args: { fallback: "hg" },
  render: () => (
    <div className="flex items-center gap-3">
      <Avatar fallback="on" status="online" />
      <Avatar fallback="au" status="away" />
      <Avatar fallback="oc" status="busy" />
      <Avatar fallback="of" status="offline" size="lg" />
    </div>
  ),
};

export const ImageAndFallback: Story = {
  name: "Imagem e fallback",
  args: { fallback: "hg" },
  render: () => (
    <div className="flex items-center gap-3">
      <Avatar fallback="gh" src="https://github.com/github.png" alt="GitHub" size="lg" />
      <Avatar fallback="x" src="/inexistente.png" size="lg" />
    </div>
  ),
};

export const Group: Story = {
  name: "AvatarGroup",
  args: { fallback: "hg" },
  render: () => (
    <AvatarGroup max={3}>
      <Avatar fallback="ana" />
      <Avatar fallback="bia" />
      <Avatar fallback="caio" />
      <Avatar fallback="davi" />
      <Avatar fallback="eva" />
    </AvatarGroup>
  ),
};
