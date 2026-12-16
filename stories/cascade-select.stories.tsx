import type { Meta, StoryObj } from "@storybook/react-vite";
import { useState } from "react";
import { CascadeSelect, type CascadeOption } from "../src/components/cascade-select";
import { PixelIcon } from "../src/pixel-icon";

const efforts = (withDefault: boolean): CascadeOption[] => [
  ...(withDefault ? [{ value: "default", label: "Esforço padrão", description: "Usa o que o modelo recomenda." }] : []),
  { value: "low", label: "Baixo", level: 1, description: "Rápido e barato, para tarefas simples." },
  { value: "medium", label: "Médio", level: 2, description: "Equilíbrio entre velocidade e qualidade." },
  { value: "high", label: "Alto", level: 3, description: "Pensa mais antes de responder." },
  { value: "xhigh", label: "Muito alto", level: 4, description: "Para problemas difíceis; gasta mais do plano." },
  { value: "max", label: "Máximo", level: 5, description: "Pensa o máximo possível. Lento e caro." },
];

const options: CascadeOption[] = [
  {
    value: "claude",
    label: "Claude",
    icon: <PixelIcon name="sparkles" />,
    children: [
      { value: "cli-default", label: "Padrão da CLI", children: efforts(true).slice(0, 1) },
      { value: "opus-5.5", label: "Opus 5.5", children: efforts(true) },
      { value: "fable-5.2", label: "Fable 5.2", children: efforts(true) },
      { value: "sonnet-5.5", label: "Sonnet 5.5", children: efforts(true) },
      { value: "haiku-5.5", label: "Haiku 5.5", children: efforts(true).slice(0, 4) },
      { value: "haiku-4.5", label: "Haiku 4.5", disabled: true },
    ],
  },
  {
    value: "antigravity",
    label: "Antigravity",
    icon: <PixelIcon name="robot" />,
    children: [
      { value: "gemini-pro", label: "Gemini Pro", children: efforts(false).slice(0, 3) },
      { value: "gemini-flash", label: "Gemini Flash", children: efforts(false).slice(0, 2) },
    ],
  },
];

const meta = {
  title: "Componentes/CascadeSelect",
  component: CascadeSelect,
  decorators: [(Story) => <div className="h-80 max-w-md"><Story /></div>],
} satisfies Meta<typeof CascadeSelect>;

export default meta;
type Story = StoryObj<typeof meta>;

function Demo() {
  const [value, setValue] = useState(["claude", "opus-5.5", "medium"]);
  return (
    <CascadeSelect
      aria-label="Executado por"
      columns={[{ label: "Provedor", iconOnly: true }, { label: "Modelo" }, { label: "Esforço" }]}
      options={options}
      value={value}
      onValueChange={setValue}
      formatValue={([, model, effort]) => `${model.label}, esforço ${effort.label.toLowerCase()}`}
    />
  );
}

export const ModeloEEsforco: Story = { name: "Modelo e esforço", args: {} as never, render: () => <Demo /> };
