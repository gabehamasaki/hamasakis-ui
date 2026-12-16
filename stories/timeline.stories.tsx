import type { Meta, StoryObj } from "@storybook/react-vite";
import { Timeline, TimelineItem } from "../src/components/timeline";

const meta = {
  title: "Componentes/Timeline",
  component: Timeline,
  decorators: [(Story) => <div className="max-w-xl bg-window p-4"><Story /></div>],
} satisfies Meta<typeof Timeline>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: () => (
    <Timeline>
      <TimelineItem title="Desenvolvedor Pleno" subtitle="Loop Brasil" period="Out 2026 - Atual">
        Soluções digitais para o setor automotivo.
      </TimelineItem>
      <TimelineItem title="Analista de Desenvolvimento" subtitle="Exata Tech" period="Out 2023 - Set 2026">
        Projetos de alto impacto para multinacionais.
      </TimelineItem>
      <TimelineItem title="Só o título" />
    </Timeline>
  ),
};
