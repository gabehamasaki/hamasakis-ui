import type { Meta, StoryObj } from "@storybook/react-vite";
import { useState } from "react";
import { Attachment } from "../../src/chat/attachment";
import { Composer } from "../../src/chat/composer";
import { ContextMeter } from "../../src/chat/context-meter";
import { Suggestions } from "../../src/chat/suggestions";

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
