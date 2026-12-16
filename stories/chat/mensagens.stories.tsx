import type { Meta, StoryObj } from "@storybook/react-vite";
import { useState } from "react";
import { Avatar } from "../../src/components/avatar";
import { BranchPicker } from "../../src/chat/branch-picker";
import { CodeBlock } from "../../src/chat/code-block";
import { Message } from "../../src/chat/message";
import { MessageActions, type Feedback } from "../../src/chat/message-actions";
import { Citation, Sources } from "../../src/chat/sources";
import { StreamingCursor, TypingIndicator } from "../../src/chat/typing-indicator";

const meta = { title: "Chat/Mensagens", decorators: [(Story) => <div className="flex max-w-2xl flex-col gap-4"><Story /></div>] } satisfies Meta;

export default meta;
type Story = StoryObj;

export const Papeis: Story = {
  name: "Message (papéis)",
  render: () => (
    <>
      <Message role="system">Conversa iniciada às 14:02</Message>
      <Message role="user" author="Você" time="14:02" avatar={<Avatar fallback="GH" size="sm" />}>Qual a diferença entre useMemo e useCallback?</Message>
      <Message author="Assistente" time="14:02" avatar={<Avatar fallback="AI" size="sm" />}>
        O useMemo guarda um valor calculado. O useCallback guarda a própria função.
      </Message>
      <Message role="error" onRetry={() => {}}>Não foi possível gerar a resposta. A conexão caiu.</Message>
    </>
  ),
};

export const Acoes: Story = {
  name: "MessageActions + BranchPicker",
  render: () => {
    const [feedback, setFeedback] = useState<Feedback>(null);
    const [branch, setBranch] = useState(1);
    return (
      <Message
        actions={
          <MessageActions copyText="Resposta" onRetry={() => {}} onEdit={() => {}} feedback={feedback} onFeedback={setFeedback}>
            <BranchPicker index={branch} total={3} onPrev={() => setBranch(branch - 1)} onNext={() => setBranch(branch + 1)} />
          </MessageActions>
        }
      >
        Versão {branch + 1} da resposta.
      </Message>
    );
  },
};

export const Codigo: Story = {
  name: "CodeBlock",
  render: () => (
    <CodeBlock
      language="tsx"
      code={`export function Hello({ name }: { name: string }) {\n  return <p>Olá, {name}!</p>;\n}`}
    />
  ),
};

export const Digitando: Story = {
  name: "TypingIndicator + StreamingCursor",
  render: () => (
    <>
      <Message><TypingIndicator /></Message>
      <Message><p>A resposta está chegando<StreamingCursor /></p></Message>
    </>
  ),
};

export const Fontes: Story = {
  name: "Sources + Citation",
  render: () => (
    <Message>
      <p>
        O React 19 trouxe Actions<Citation index={1} href="https://react.dev/blog" /> e o novo hook use<Citation index={2} href="https://react.dev/reference/react/use" />.
      </p>
      <Sources
        items={[
          { title: "React 19 — anúncio", href: "https://react.dev/blog", domain: "react.dev" },
          { title: "Referência do use", href: "https://react.dev/reference/react/use", domain: "react.dev" },
        ]}
      />
    </Message>
  ),
};
