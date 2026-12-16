import type { Meta, StoryObj } from "@storybook/react-vite";
import { CodeBlock } from "../../src/chat/code-block";
import { Reasoning } from "../../src/chat/reasoning";
import { TaskList } from "../../src/chat/task-list";
import { ToolApproval } from "../../src/chat/tool-approval";
import { ToolCall } from "../../src/chat/tool-call";

const meta = { title: "Chat/Agente", decorators: [(Story) => <div className="flex max-w-xl flex-col gap-4"><Story /></div>] } satisfies Meta;

export default meta;
type Story = StoryObj;

export const Raciocinio: Story = {
  name: "Reasoning",
  render: () => (
    <>
      <Reasoning streaming>Lendo os arquivos do projeto…</Reasoning>
      <Reasoning duration="12s" defaultOpen>
        O usuário quer saber por que o build falha. O erro aponta para um import sem extensão, então vou checar o tsconfig.
      </Reasoning>
    </>
  ),
};

export const Ferramentas: Story = {
  name: "ToolCall",
  render: () => (
    <>
      <ToolCall name="read_file" status="running" input={`{ "path": "src/app.tsx" }`} />
      <ToolCall name="run_tests" status="done" defaultOpen input={`{ "filter": "carousel" }`} output="12 passed, 0 failed" />
      <ToolCall name="deploy" status="error" output="Error: token expired" />
    </>
  ),
};

export const Aprovacao: Story = {
  name: "ToolApproval",
  render: () => (
    <ToolApproval name="bash" description="O agente quer rodar um comando no seu terminal." onApprove={() => {}} onDeny={() => {}}>
      <CodeBlock language="sh" code="pnpm install && pnpm build" />
    </ToolApproval>
  ),
};

export const Plano: Story = {
  name: "TaskList",
  render: () => (
    <TaskList
      items={[
        { label: "Ler o código do carrossel", status: "done" },
        { label: "Adicionar autoplay", status: "running" },
        { label: "Escrever a story", status: "pending" },
        { label: "Publicar o preview", status: "error" },
      ]}
    />
  ),
};
