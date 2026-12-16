import type { Meta, StoryObj } from "@storybook/react-vite";
import { useState } from "react";
import { ArtifactPanel } from "../../src/chat/artifact-panel";
import { ChatLauncher } from "../../src/chat/chat-launcher";
import { CodeBlock } from "../../src/chat/code-block";
import { Composer } from "../../src/chat/composer";
import { Message } from "../../src/chat/message";
import { MessageList } from "../../src/chat/message-list";
import { WebPreview } from "../../src/chat/web-preview";
import { Button } from "../../src/components/button";
import { PixelIcon } from "../../src/pixel-icon";

const meta = { title: "Chat/Painéis" } satisfies Meta;

export default meta;
type Story = StoryObj;

export const Artefato: Story = {
  render: () => (
    <ArtifactPanel
      title="useDebounce.ts"
      kind="Código"
      className="h-80 max-w-xl"
      onClose={() => undefined}
      actions={
        <Button icon variant="ghost" aria-label="Baixar" title="Baixar">
          <PixelIcon name="download" />
        </Button>
      }
    >
      <CodeBlock language="ts" code={"export function useDebounce<T>(value: T, ms = 300) {\n  const [debounced, setDebounced] = useState(value);\n  useEffect(() => {\n    const id = setTimeout(() => setDebounced(value), ms);\n    return () => clearTimeout(id);\n  }, [value, ms]);\n  return debounced;\n}"} className="m-3" />
    </ArtifactPanel>
  ),
};

function PreviewDemo() {
  const [url, setUrl] = useState("https://example.com");
  return <WebPreview url={url} onUrlChange={setUrl} className="max-w-2xl" />;
}

export const WebPreviewStory: Story = { name: "Web preview", render: () => <PreviewDemo /> };

function LauncherDemo() {
  const [text, setText] = useState("");
  return (
    <div className="h-[40rem]">
      <p className="text-sm text-soft">O botão fica no canto inferior direito.</p>
      <ChatLauncher title="Assistente do site" defaultOpen>
        <MessageList className="flex-1 p-3">
          <Message role="assistant">Oi! Posso ajudar com alguma coisa?</Message>
        </MessageList>
        <div className="p-2">
          <Composer value={text} onValueChange={setText} onSubmit={() => setText("")} />
        </div>
      </ChatLauncher>
    </div>
  );
}

export const ChatFlutuante: Story = { name: "Chat flutuante", render: () => <LauncherDemo /> };
