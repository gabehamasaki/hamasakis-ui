import type { Meta, StoryObj } from "@storybook/react-vite";
import { useState } from "react";
import { ChatLayout } from "../../src/chat/chat-layout";
import { ChatWelcome } from "../../src/chat/chat-welcome";
import { Composer } from "../../src/chat/composer";
import { ConversationList } from "../../src/chat/conversation-list";
import { Message } from "../../src/chat/message";
import { MessageList } from "../../src/chat/message-list";
import { Suggestions } from "../../src/chat/suggestions";

const meta = { title: "Chat/Estrutura" } satisfies Meta;

export default meta;
type Story = StoryObj;

export const Layout: Story = {
  render: () => (
    <div className="h-[28rem] max-w-2xl">
      <ChatLayout header={<span className="font-display font-semibold">Assistente</span>} composer={<Composer value="" onValueChange={() => {}} onSubmit={() => {}} />}>
        <MessageList>
          <Message role="user">Oi!</Message>
          <Message>Olá! Em que posso ajudar?</Message>
        </MessageList>
      </ChatLayout>
    </div>
  ),
};

export const ListaComRolagem: Story = {
  name: "MessageList (rolagem)",
  render: () => (
    <div className="flex h-72 max-w-xl flex-col bg-window">
      <MessageList>
        {Array.from({ length: 12 }, (_, index) => (
          <Message key={index} role={index % 2 ? "assistant" : "user"}>Mensagem {index + 1}. Suba a lista para ver o atalho “Ir para o fim”.</Message>
        ))}
      </MessageList>
    </div>
  ),
};

export const Boasvindas: Story = {
  name: "ChatWelcome",
  render: () => (
    <ChatWelcome
      title="Como posso ajudar?"
      description="Pergunte qualquer coisa ou comece por uma sugestão."
      suggestions={<Suggestions items={["Resuma este PR", "Explique o erro do build", "Escreva testes"]} onSelect={() => {}} />}
    />
  ),
};

export const Conversas: Story = {
  name: "ConversationList",
  render: () => {
    const [active, setActive] = useState("2");
    return (
      <div className="w-64 bg-window p-2">
        <ConversationList
          activeId={active}
          onSelect={setActive}
          onNew={() => {}}
          items={[
            { id: "1", title: "Refatorar o carrossel", subtitle: "ontem" },
            { id: "2", title: "Bug no deploy da Vercel", subtitle: "há 2 h" },
            { id: "3", title: "Ideias para o portfolio", subtitle: "12/12" },
          ]}
        />
      </div>
    );
  },
};

export const ConversasVazia: Story = {
  name: "ConversationList (vazia)",
  render: () => (
    <div className="w-64 bg-window p-2">
      <ConversationList items={[]} onSelect={() => {}} onNew={() => {}} />
    </div>
  ),
};
