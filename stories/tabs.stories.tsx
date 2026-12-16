import { useState } from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { Tabs } from "../src/components/tabs";

const meta = { title: "Componentes/Tabs", component: Tabs } satisfies Meta<typeof Tabs>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: { options: [], value: "", onValueChange: () => {} },
  render: () => {
    const [value, setValue] = useState("chat");
    return (
      <Tabs
        value={value}
        onValueChange={setValue}
        options={[
          { value: "chat", label: "Conversa" },
          { value: "plan", label: "Plano" },
          { value: "review", label: "Revisão" },
        ]}
      />
    );
  },
};
