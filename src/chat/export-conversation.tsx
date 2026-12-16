import { Button } from "../components/button";
import { PixelIcon } from "../pixel-icon";

export type ExportableMessage = { role: "user" | "assistant" | "system"; content: string };

const roleTitle = { user: "Você", assistant: "Assistente", system: "Sistema" };

export function conversationToMarkdown(messages: ExportableMessage[], title = "Conversa") {
  const body = messages.map((message) => `## ${roleTitle[message.role]}\n\n${message.content}`).join("\n\n");
  return `# ${title}\n\n${body}\n`;
}

export type ExportConversationProps = {
  messages: ExportableMessage[];
  title?: string;
  filename?: string;
  className?: string;
};

/** Baixa a conversa como um arquivo Markdown. */
export function ExportConversation({ messages, title, filename = "conversa.md", className }: ExportConversationProps) {
  function download() {
    const blob = new Blob([conversationToMarkdown(messages, title)], { type: "text/markdown" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = filename;
    link.click();
    URL.revokeObjectURL(url);
  }

  return (
    <Button icon variant="ghost" onClick={download} disabled={messages.length === 0} aria-label="Baixar conversa" title="Baixar conversa" className={className}>
      <PixelIcon name="download" />
    </Button>
  );
}
