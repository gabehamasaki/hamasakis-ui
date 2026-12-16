import type { Meta, StoryObj } from "@storybook/react-vite";
import { Badge } from "../src/components/badge";
import { BlockMeter, RingMeter } from "../src/components/meter";
import { PanZoom } from "../src/components/pan-zoom";

const meta = { title: "Componentes/Medidores e PanZoom" } satisfies Meta;

export default meta;
type Story = StoryObj;

export const Medidores: Story = {
  render: () => (
    <div className="flex flex-col gap-4">
      <div className="flex items-center gap-3"><BlockMeter percent={72} label="72% livre" /> 72% do plano livre</div>
      <div className="flex items-center gap-3"><BlockMeter percent={8} label="8% livre" /> 8%: acende ao menos 1 bloco</div>
      <div className="flex items-center gap-3"><BlockMeter percent={0} label="Sem limite livre" /> 0%: nenhum bloco</div>
      <div className="flex items-center gap-4">
        <RingMeter share={0.48} label="Contexto: 48%" />
        <RingMeter share={0.95} label="Contexto: 95%" />
        <RingMeter share={1.2} label="Passou do limite" />
      </div>
    </div>
  ),
};

export const ArrastarEZoom: Story = {
  name: "PanZoom",
  render: () => (
    <div className="h-80 max-w-2xl">
      <PanZoom label="Organograma">
        <div className="flex flex-col items-center gap-6">
          <Badge variant="lamp">Boss (CEO)</Badge>
          <div className="flex gap-6">{["Jake", "Rosa", "Amy"].map((name) => <Badge key={name}>{name}</Badge>)}</div>
        </div>
      </PanZoom>
    </div>
  ),
};
