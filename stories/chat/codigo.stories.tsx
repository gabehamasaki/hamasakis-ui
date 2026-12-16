import type { Meta, StoryObj } from "@storybook/react-vite";
import { useState } from "react";
import { DiffView } from "../../src/chat/diff-view";
import { FileTree } from "../../src/chat/file-tree";
import { StackTrace } from "../../src/chat/stack-trace";
import { TerminalOutput } from "../../src/chat/terminal-output";
import { TestResults } from "../../src/chat/test-results";

const meta = { title: "Chat/Código", decorators: [(Story) => <div className="flex max-w-2xl flex-col gap-4"><Story /></div>] } satisfies Meta;

export default meta;
type Story = StoryObj;

export const Terminal: Story = {
  render: () => (
    <>
      <TerminalOutput command="pnpm build" output={"vite v6.3.5 building for production...\n✓ 1204 modules transformed.\n✓ built in 2.91s"} exitCode={0} />
      <TerminalOutput command="pnpm test" output={"RUN  v3.2.4\n ✓ carousel.test.tsx (4)"} running />
    </>
  ),
};

function TreeDemo() {
  const [selected, setSelected] = useState("src/components/carousel.tsx");
  return (
    <FileTree
      selected={selected}
      onSelect={setSelected}
      className="max-w-xs"
      items={[
        {
          name: "src",
          path: "src",
          children: [
            {
              name: "components",
              path: "src/components",
              children: [
                { name: "carousel.tsx", path: "src/components/carousel.tsx", change: "modified" },
                { name: "timeline.tsx", path: "src/components/timeline.tsx", change: "added" },
                { name: "auto-carousel.tsx", path: "src/components/auto-carousel.tsx", change: "deleted" },
              ],
            },
            { name: "theme.css", path: "src/theme.css" },
          ],
        },
        { name: "README.md", path: "README.md", change: "modified" },
      ]}
    />
  );
}

export const Arvore: Story = { name: "Árvore de arquivos", render: () => <TreeDemo /> };

export const Diff: Story = {
  render: () => (
    <DiffView
      file="src/components/carousel.tsx"
      diff={"--- a/src/components/carousel.tsx\n+++ b/src/components/carousel.tsx\n@@ -12,7 +12,9 @@ export type CarouselProps = {\n   children: ReactNode;\n-  loop?: boolean;\n+  slidesPerView?: 1 | 2 | 3;\n+  autoplay?: number | false;\n+  dots?: boolean;\n   className?: string;\n };"}
    />
  ),
};

const OLD_FILE = Array.from({ length: 20 }, (_, i) => `const line${i + 1} = ${i + 1};`);
const NEW_FILE = OLD_FILE.map((line, i) => (i === 9 ? "const line10 = 100; // mudou" : line));

export const DiffTextoAntigoENovo: Story = {
  name: "Diff com texto antigo e novo",
  render: () => (
    <>
      <DiffView file="src/numbers.ts" oldText={OLD_FILE.join("\n")} newText={NEW_FILE.join("\n")} />
      <DiffView file="src/novo.ts" oldText={null} newText={"export const answer = 42;\n"} />
    </>
  ),
};

export const DiffComentarios: Story = {
  name: "Diff com comentário por linha",
  render: () => (
    <DiffView
      file="src/numbers.ts"
      oldText={OLD_FILE.join("\n")}
      newText={NEW_FILE.join("\n")}
      onSelectLine={() => {}}
      annotations={[{ side: "new", number: 10, content: "Por que 100? Vale um comentário explicando." }]}
    />
  ),
};

export const Testes: Story = {
  render: () => (
    <TestResults
      tests={[
        { name: "Carousel > avança sozinho", status: "passed", durationMs: 42 },
        { name: "Carousel > pausa no hover", status: "passed", durationMs: 18 },
        { name: "Carousel > respeita reduced motion", status: "failed", durationMs: 7, error: "Expected autoplay to be paused\n  at carousel.test.tsx:58:5" },
        { name: "Timeline > item sem período", status: "skipped" },
      ]}
    />
  ),
};

export const PilhaDeErro: Story = {
  name: "Stack trace",
  render: () => (
    <StackTrace
      trace={"TypeError: Cannot read properties of undefined (reading 'map')\n    at ProjectsSection (src/components/ProjectsSection.tsx:41:22)\n    at renderWithHooks (node_modules/react-dom/cjs/react-dom.development.js:15486:18)\n    at App (src/App.tsx:12:5)"}
    />
  ),
};
