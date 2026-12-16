import type { Meta, StoryObj } from "@storybook/react-vite";
import { useState } from "react";
import { Attachment } from "../../src/chat/attachment";
import { Composer } from "../../src/chat/composer";
import { ContextMeter } from "../../src/chat/context-meter";
import { Suggestions } from "../../src/chat/suggestions";
import { ContextDetails } from "../../src/chat/context-details";
import { ModelSelector } from "../../src/chat/model-selector";
import { Queue } from "../../src/chat/queue";
import { VoiceInput } from "../../src/chat/voice-input";

const meta = { title: "Chat/Entrada", decorators: [(Story) => <div className="flex max-w-xl flex-col gap-4"><Story /></div>] } satisfies Meta;

export default meta;
type Story = StoryObj;

export const Compositor: Story = {
  name: "Composer",
  render: () => {
    const [value, setValue] = useState("");
    const [busy, setBusy] = useState(false);
    return (
      <Composer
        value={value}
        onValueChange={setValue}
        onSubmit={() => {
          setValue("");
          setBusy(true);
        }}
        busy={busy}
        onStop={() => setBusy(false)}
        onAttach={() => {}}
        attachments={<Attachment name="relatorio.pdf" size="1,2 MB" onRemove={() => {}} />}
        footer={<ContextMeter used={48_000} limit={200_000} />}
      />
    );
  },
};

export const Anexos: Story = {
  name: "Attachment",
  render: () => (
    <div className="flex flex-wrap">
      <Attachment name="relatorio-final.pdf" size="1,2 MB" onRemove={() => {}} />
      <Attachment
        name="print.png"
        size="320 KB"
        previewUrl="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 2 2'%3E%3Crect width='1' height='1' fill='%23ffc94a'/%3E%3Crect x='1' y='1' width='1' height='1' fill='%23ffc94a'/%3E%3C/svg%3E"
        onRemove={() => {}}
      />
    </div>
  ),
};

export const Sugestoes: Story = {
  name: "Suggestions",
  render: () => <Suggestions items={["Resuma este PR", "Explique o erro do build", "Escreva testes"]} onSelect={() => {}} />,
};

export const Contexto: Story = {
  name: "ContextMeter",
  render: () => (
    <>
      <ContextMeter used={12_400} limit={200_000} />
      <ContextMeter used={190_000} limit={200_000} />
    </>
  ),
};

const models = [
  { id: "opus", name: "Claude Opus 5.5", provider: "Anthropic", description: "O mais capaz" },
  { id: "sonnet", name: "Claude Sonnet 5.5", provider: "Anthropic", description: "Equilíbrio entre custo e qualidade" },
  { id: "haiku", name: "Claude Haiku 5.5", provider: "Anthropic", description: "Rápido e barato" },
  { id: "local-8b", name: "Llama 8B", provider: "Local", description: "Roda na sua máquina" },
];

function ModelDemo() {
  const [model, setModel] = useState("sonnet");
  return <ModelSelector models={models} value={model} onValueChange={setModel} />;
}

export const Modelo: Story = { name: "Seletor de modelo", render: () => <ModelDemo /> };

export const ContextoDetalhado: Story = {
  name: "Contexto detalhado",
  render: () => (
    <div className="flex items-center gap-3 text-sm">
      Passe o mouse:
      <ContextDetails used={84_000} limit={200_000} usage={{ input: 61_000, output: 12_500, reasoning: 8_000, cached: 2_500 }} cost={0.4172} />
      <ContextDetails used={191_000} limit={200_000} usage={{ input: 170_000, output: 21_000 }} />
    </div>
  ),
};

function QueueDemo() {
  const [items, setItems] = useState([
    { id: "1", text: "E também adiciona testes pro carrossel" },
    { id: "2", text: "Depois atualiza o README com o novo prop" },
  ]);
  return <Queue items={items} onRemove={(id) => setItems(items.filter((item) => item.id !== id))} onSendNow={() => undefined} />;
}

export const Fila: Story = { render: () => <QueueDemo /> };

function VoiceDemo() {
  const [text, setText] = useState("");
  return (
    <Composer
      value={text}
      onValueChange={setText}
      onSubmit={() => setText("")}
      footer={<VoiceInput onTranscript={(chunk) => setText((current) => `${current} ${chunk}`.trim())} />}
      placeholder="Clique no microfone e fale (Chrome/Edge)…"
    />
  );
}

export const Ditado: Story = { render: () => <VoiceDemo /> };

function MenuDemo() {
  const [text, setText] = useState("/");
  return (
    <Composer
      value={text}
      onValueChange={setText}
      onSubmit={() => setText("")}
      menu={<ul role="listbox" aria-label="Skills" className="pixel-box absolute bottom-full left-0 mb-1 bg-window p-1 text-sm"><li role="option" aria-selected>/revisar</li></ul>}
      textareaProps={{ "aria-label": "Tarefa", onKeyDown: (event) => event.key === "Escape" && setText("") }}
      submitDisabled={text === ""}
    />
  );
}

export const MenuEAcoes: Story = { name: "Composer com menu e props do campo", render: () => <MenuDemo /> };
