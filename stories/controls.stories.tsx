import { useState } from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { Checkbox } from "../src/components/checkbox";
import { Label } from "../src/components/label";
import { RadioGroup } from "../src/components/radio-group";
import { Slider } from "../src/components/slider";
import { Switch } from "../src/components/switch";
import { Toggle, ToggleGroup } from "../src/components/toggle";

const meta = { title: "Componentes/Controls", decorators: [(Story) => <div className="max-w-md"><Story /></div>] } satisfies Meta;

export default meta;
type Story = StoryObj;

export const CheckboxStory: Story = {
  name: "Checkbox",
  render: () => (
    <div className="flex flex-col gap-2">
      <Label className="flex items-center gap-2"><Checkbox /> Desmarcado</Label>
      <Label className="flex items-center gap-2"><Checkbox defaultChecked /> Marcado</Label>
      <Label className="flex items-center gap-2"><Checkbox disabled /> Desabilitado</Label>
    </div>
  ),
};

export const SwitchStory: Story = {
  name: "Switch",
  render: () => (
    <div className="flex flex-col gap-2">
      <Label className="flex items-center gap-2"><Switch aria-label="Notificações" /> Desligado</Label>
      <Label className="flex items-center gap-2"><Switch aria-label="Som" defaultChecked /> Ligado</Label>
      <Label className="flex items-center gap-2"><Switch aria-label="Bloqueado" disabled /> Desabilitado</Label>
    </div>
  ),
};

export const RadioGroupStory: Story = {
  name: "RadioGroup",
  render: () => (
    <RadioGroup
      defaultValue="claude"
      options={[
        { value: "claude", label: "Claude" },
        { value: "antigravity", label: "Antigravity" },
        { value: "gemini", label: "Gemini", disabled: true },
      ]}
    />
  ),
};

export const SliderStory: Story = {
  name: "Slider",
  render: () => <Slider defaultValue={40} min={0} max={100} aria-label="Volume" />,
};

export const ToggleStory: Story = {
  name: "Toggle",
  render: () => (
    <div className="flex gap-2">
      <Toggle>Negrito</Toggle>
      <Toggle defaultPressed>Itálico</Toggle>
    </div>
  ),
};

export const ToggleGroupStory: Story = {
  name: "ToggleGroup",
  render: () => {
    const [value, setValue] = useState("list");
    return (
      <ToggleGroup
        value={value}
        onValueChange={setValue}
        options={[
          { value: "list", label: "Lista" },
          { value: "grid", label: "Grade" },
          { value: "tree", label: "Árvore" },
        ]}
      />
    );
  },
};
