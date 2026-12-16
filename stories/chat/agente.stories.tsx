import type { Meta, StoryObj } from "@storybook/react-vite";
import { useState } from "react";
import { CodeBlock } from "../../src/chat/code-block";
import { Reasoning } from "../../src/chat/reasoning";
import { TaskList } from "../../src/chat/task-list";
import { DiffView } from "../../src/chat/diff-view";
import { ToolApproval } from "../../src/chat/tool-approval";
import { ToolCall } from "../../src/chat/tool-call";
import { ChainOfThought } from "../../src/chat/chain-of-thought";
import { ClarifyingQuestion } from "../../src/chat/clarifying-question";
import { Plan as PlanCard } from "../../src/chat/plan";
import { Shimmer } from "../../src/chat/shimmer";
import { Button } from "../../src/components/button";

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

export const AprovacaoComOpcoes: Story = {
  name: "ToolApproval com opções",
  render: () => (
    <ToolApproval
      name="Edit src/cart/total.ts"
      description="Rosa quer mudar um arquivo."
      waiting={2}
      options={[
        { id: "allow-once", label: "Permitir uma vez", variant: "primary" },
        { id: "allow-always", label: "Permitir sempre" },
        { id: "reject-once", label: "Negar" },
        { id: "reject-always", label: "Negar sempre" },
      ]}
      onChoose={() => {}}
    >
      <DiffView
        file="src/cart/total.ts"
        oldText={"function total(items) {\n  return items.reduce((a, b) => a + b.price, 0);\n}"}
        newText={"function total(items) {\n  return items.reduce((sum, { price, qty }) => sum + price * qty, 0);\n}"}
      />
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

export const ShimmerStory: Story = {
  name: "Shimmer",
  render: () => <Shimmer className="font-semibold">Pensando na melhor resposta…</Shimmer>,
};

export const CadeiaDePensamento: Story = {
  name: "Cadeia de pensamento",
  render: () => (
    <ChainOfThought
      defaultOpen
      steps={[
        { label: "Buscando como o React 19 trata refs", status: "done", icon: "magnifier", results: [{ title: "react.dev/blog", href: "https://react.dev/blog" }, { title: "Referência do ref", href: "https://react.dev/reference/react/useRef" }] },
        { label: "Lendo o componente Carousel", status: "done", icon: "book" },
        { label: "Comparando com a API do embla", status: "active", icon: "flask" },
        { label: "Escrever a resposta", status: "pending" },
      ]}
    />
  ),
};

export const PlanoCard: Story = {
  name: "Plano (card)",
  render: () => (
    <PlanCard
      title="Migrar o portfolio para o kit"
      description="4 passos, sem mudar o visual das seções."
      steps={[
        { label: "Instalar hamasakis-ui", status: "done" },
        { label: "Trocar o tema", status: "done" },
        { label: "Envolver as seções em Window", status: "running" },
        { label: "Remover componentes antigos", status: "pending" },
      ]}
      actions={<Button size="sm" variant="primary">Executar</Button>}
    />
  ),
};

export const PlanoGerando: Story = {
  name: "Plano (gerando)",
  render: () => <PlanCard streaming title="Montando o plano…" description="Lendo os arquivos do projeto" steps={[]} />,
};

function QuestionDemo() {
  const [answer, setAnswer] = useState<string>();
  return (
    <ClarifyingQuestion
      question="Qual banco de dados o projeto usa?"
      options={["PostgreSQL", "MySQL", "SQLite"]}
      answer={answer}
      onAnswer={setAnswer}
    />
  );
}

export const Pergunta: Story = { name: "Pergunta de esclarecimento", render: () => <QuestionDemo /> };
