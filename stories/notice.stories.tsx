import type { Meta, StoryObj } from "@storybook/react-vite";
import { Notice } from "../src/components/notice";

const meta = { title: "Componentes/Notice", component: Notice, args: { children: "A sessão foi retomada." } } satisfies Meta<typeof Notice>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Info: Story = {};
export const WithTitle: Story = { args: { title: "Limite de uso", children: "Retomamos quando o limite renovar." } };
export const Error: Story = { args: { variant: "error", title: "Falhou", children: "Não foi possível conectar." } };
