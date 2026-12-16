import type { Meta, StoryObj } from "@storybook/react-vite";
import { useEffect, useState } from "react";
import { Avatar } from "../../src/components/avatar";
import { Select } from "../../src/components/select";
import { ChatLayout } from "../../src/chat/chat-layout";
import { ChatWelcome } from "../../src/chat/chat-welcome";
import { CodeBlock } from "../../src/chat/code-block";
import { Composer } from "../../src/chat/composer";
import { ContextMeter } from "../../src/chat/context-meter";
import { ConversationList } from "../../src/chat/conversation-list";
import { Message } from "../../src/chat/message";
import { MessageActions, type Feedback } from "../../src/chat/message-actions";
import { MessageList } from "../../src/chat/message-list";
import { Reasoning } from "../../src/chat/reasoning";
import { Suggestions } from "../../src/chat/suggestions";
import { TaskList } from "../../src/chat/task-list";
import { ToolCall } from "../../src/chat/tool-call";
import { StreamingCursor } from "../../src/chat/typing-indicator";

const meta = { title: "Chat/Exemplo completo", parameters: { layout: "fullscreen" } } satisfies Meta;

export default meta;
type Story = StoryObj;

const ANSWER = "Achei o problema: o import do carrossel não tinha extensão. Corrigi e os testes passaram.";

type Turn = { id: number; question: string; answer: string; done: boolean };

function Demo() {
  const [value, setValue] = useState("");
  const [turns, setTurns] = useState<Turn[]>([]);
  const [feedback, setFeedback] = useState<Feedback>(null);
  const busy = turns.some((turn) => !turn.done);

  useEffect(() => {
    if (!busy) return;
    const timer = setInterval(() => {
      setTurns((all) =>
        all.map((turn) => {
          if (turn.done) return turn;
          const answer = ANSWER.slice(0, turn.answer.length + 3);
          return { ...turn, answer, done: answer.length >= ANSWER.length };
        }),
      );
    }, 40);
    return () => clearInterval(timer);
  }, [busy]);

  function send(text: string) {
    setTurns((all) => [...all, { id: all.length, question: text, answer: "", done: false }]);
    setValue("");
  }

  function stop() {
    setTurns((all) => all.map((turn) => ({ ...turn, done: true })));
  }

  return (
    <div className="flex h-[calc(100vh-3rem)] min-w-0 gap-3">
      <aside className="hidden w-64 flex-none md:block">
        <ConversationList
          activeId="1"
          onSelect={() => {}}
          onNew={() => setTurns([])}
          items={[
            { id: "1", title: "Build quebrado", subtitle: "agora" },
            { id: "2", title: "Ideias para o portfolio", subtitle: "ontem" },
          ]}
        />
      </aside>
      <ChatLayout
        className="flex-1"
        header={
          <>
            <Avatar fallback="AI" size="sm" />
            <span className="flex-1 font-display font-semibold">Assistente</span>
          </>
        }
        composer={
          <Composer
            value={value}
            onValueChange={setValue}
            onSubmit={() => send(value)}
            busy={busy}
            onStop={stop}
            onAttach={() => {}}
            footer={
              <>
                <div className="w-32 flex-none">
                  <Select aria-label="Modelo" name="model" defaultValue="rapido" options={[{ value: "rapido", label: "Rápido" }, { value: "pensador", label: "Pensador" }]} />
                </div>
                <ContextMeter used={24_000 + turns.length * 8_000} limit={200_000} className="hidden flex-1 sm:flex" />
              </>
            }
          />
        }
      >
        {turns.length === 0 ? (
          <ChatWelcome
            title="Como posso ajudar?"
            description="Pergunte qualquer coisa ou comece por uma sugestão."
            suggestions={<Suggestions items={["Por que o build quebrou?", "Escreva testes para o carrossel"]} onSelect={send} />}
          />
        ) : (
          <MessageList>
            {turns.map((turn) => (
              <div key={turn.id} className="flex flex-col gap-4">
                <Message role="user">{turn.question}</Message>
                <Message
                  avatar={<Avatar fallback="AI" size="sm" />}
                  actions={turn.done && <MessageActions copyText={turn.answer} onRetry={() => {}} feedback={feedback} onFeedback={setFeedback} />}
                >
                  <Reasoning duration="4s">Vou rodar o build, ler o erro e corrigir o import.</Reasoning>
                  <TaskList
                    items={[
                      { label: "Rodar o build", status: "done" },
                      { label: "Corrigir o import", status: turn.done ? "done" : "running" },
                    ]}
                  />
                  <ToolCall name="run_build" status="done" output="error TS2307: Cannot find module './carousel'" />
                  <p>
                    {turn.answer}
                    {!turn.done && <StreamingCursor />}
                  </p>
                  {turn.done && <CodeBlock language="ts" code={`import { Carousel } from "./carousel.tsx";`} />}
                </Message>
              </div>
            ))}
          </MessageList>
        )}
      </ChatLayout>
    </div>
  );
}

export const Completo: Story = { render: () => <Demo /> };
