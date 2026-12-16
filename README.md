# hamasakis-ui

Kit de UI padrão do Hamasakis, extraído do [AgentHub](https://github.com/gabehamasaki/agenthub). Estilo pixel-art: janelas com cantos escalonados, botões que parecem teclas, tema claro (dia) e escuro (noite).

Sem build: o pacote entrega CSS e TypeScript/TSX direto, e o bundler do projeto (Vite) compila.

## Instalação

```bash
pnpm add github:gabehamasaki/hamasakis-ui#v0.5.0
```

Requisitos: React 19+ e Tailwind CSS v4 (`pnpm add -D tailwindcss @tailwindcss/vite`). As fontes (Pixelify Sans e Atkinson Hyperlegible Next) vêm como dependência do pacote.

## Configuração

No ponto de entrada do app:

```css
/* index.css */
@import "tailwindcss";
@import "hamasakis-ui/tokens.css";
@import "hamasakis-ui/theme.css";
@source "../node_modules/hamasakis-ui/src"; /* para o Tailwind ver as classes dos componentes */
```

```tsx
import { startTheme } from "hamasakis-ui/theme";
import { ThemeProvider } from "hamasakis-ui/theme-provider";

startTheme(); // antes do primeiro render, evita flash de tema
```

O `tokens.css` usa uma fonte base fluida (`clamp(15px, …, 19px)`): tudo em `rem` cresce com a tela, de 15px até ~1024px a 19px em 1920px ou mais.

Projetos antigos sem Tailwind (o AgentHub hoje) usam `hamasakis-ui/base.css` com as classes `.window`, `.button`, `.form` no lugar do `theme.css`.

## O que tem

### `tokens.css`

Variáveis CSS e as fontes. O modo vem de `data-theme="light|dark"` e a paleta de `data-palette` em `<html>` (veja [Paletas](#paletas)).

| Variável | Uso |
| --- | --- |
| `--lamp`, `--lamp-shade`, `--on-lamp` | Cor de destaque da paleta e o texto sobre ela |
| `--line` | Contorno de 3px das peças |
| `--window`, `--bar`, `--well` | Fundo da janela, barra de título, campos |
| `--key`, `--key-shade` | Face e sombra dos botões |
| `--text`, `--soft` | Texto principal e secundário |
| `--danger`, `--danger-text` | Erros |
| `--display` | Fonte pixel dos títulos |

### Componentes (Tailwind)

Estilo shadcn/MUI: props tipadas, `className` para estender, tokens como utilitários (`bg-window`, `text-soft`, `border-line`, `font-display`).

Utilitários pixel (cantos escalonados de 3px; `[--pixel-line:...]` troca a cor do contorno):

| Utilitário | Uso |
| --- | --- |
| `pixel-box` | Só o contorno (janelas, cards, tabelas) |
| `pixel-well` | Afundado: contorno + sombra no topo (inputs, checkbox, progress) |
| `pixel-raised` | Em relevo: contorno + base escura (badge, toggle, kbd, aba ativa) |
| `pixel-float` | Flutuante: contorno + sombra dura deslocada (menus, tooltip, diálogos, toast) |

```tsx
import { Window } from "hamasakis-ui/window";
import { Button } from "hamasakis-ui/button";
import { Form, Field, Input, Textarea } from "hamasakis-ui/form";
import { Select } from "hamasakis-ui/select";

<Window title="Nova sala">
  <Form onSubmit={save}>
    <Field label="Nome" hint="Aparece na porta"><Input name="name" /></Field>
    <Field label="Tipo">
      <Select name="kind" options={[{ value: "claude", label: "Claude" }]} />
    </Field>
    <Button variant="primary" type="submit">Salvar</Button>
    <Button onClick={close}>Cancelar</Button>
  </Form>
</Window>
```

Demais componentes (veja as variantes no Storybook):

| Import | Componente | Variantes |
| --- | --- | --- |
| `hamasakis-ui/button` | `Button` | `variant`: default, primary, danger, ghost; `size`: sm, md; `icon`; `asChild` (estiliza um `<a>`) |
| `hamasakis-ui/form` | `Field` (`hint`, `error`), `Input`/`Textarea` (`invalid`) | |
| `hamasakis-ui/tabs` | `Tabs` | |
| `hamasakis-ui/notice` | `Notice` | `variant`: info, error |
| `hamasakis-ui/bubble` | `Bubble` | |
| `hamasakis-ui/badge` | `Badge` | `variant`: default, lamp, danger |
| `hamasakis-ui/dialog` | `Dialog` (`<dialog>` nativo) | |

Visuais, sem Radix: `Card`, `Alert`, `Skeleton`, `Table`, `Breadcrumb`, `Pagination`, `Kbd`, `Notice`, `Bubble`, `Badge`, `ScrollArea` (rolagem nativa; a barra pixel-art vem do `theme.css`, igual ao AgentHub).

Sobre Radix: `Select`, `Checkbox`, `Switch`, `RadioGroup`, `Slider`, `Toggle`/`ToggleGroup`, `Tabs`, `Accordion`/`Collapsible`, `Dialog`, `Avatar`, `Progress`, `Separator`, `Label`, `AspectRatio`.

`Avatar` aceita `status` (`online`, `away`, `busy`, `offline`) e tamanhos `sm` a `xl`; `AvatarGroup` empilha e mostra "+N" depois de `max`. Cada um em `hamasakis-ui/<nome-em-kebab>`.

Overlays sobre [Radix UI](https://www.radix-ui.com) (foco, teclado e posicionamento prontos): `Tooltip` (envolva o app em `TooltipProvider`), `Popover`, `HoverCard`, `DropdownMenu`, `ContextMenu`, `Sheet`, `AlertDialog` e `Toast` (monte `<Toaster />` uma vez e chame `toast("Salvo")` de qualquer lugar).

Avançados (com as mesmas bibliotecas do shadcn): `Menubar`, `NavigationMenu` (Radix); `Command` e `Combobox` (cmdk); `Calendar` e `DatePicker` (react-day-picker); `Carousel` (embla; `slidesPerView` 1–3, `autoplay` em ms, `dots`, `framed`); `Chart` (recharts, com as cores do tema); `DataTable` (TanStack Table v8, ordenação no cabeçalho); `Resizable` (react-resizable-panels; o grupo precisa de um pai com altura); `InputOTP`; `Drawer` (vaul); `Sidebar` (próprio); `Timeline` + `TimelineItem` (`title`, `subtitle`, `period`); `BlockMeter` e `RingMeter` (`hamasakis-ui/meter`: o que sobra de um plano em blocos, e o uso do contexto em anel); `PanZoom` + `ZoomControls` (`hamasakis-ui/pan-zoom`: área sem bordas, arraste, Ctrl + roda, Ctrl +/−/0 e setas).

### Chat de IA (`hamasakis-ui/chat/*`)

Peças para montar um chat de IA, no mesmo estilo. No Storybook ficam em "Chat/", e "Chat/Exemplo completo" mostra tudo junto. O kit não renderiza Markdown: passe o conteúdo já renderizado (ex.: com react-markdown) como filho do `Message`.

| Categoria | Import | Peças |
| --- | --- | --- |
| Estrutura | `chat/chat-layout`, `chat/message-list`, `chat/chat-welcome`, `chat/conversation-list` | `ChatLayout` (cabeçalho, conversa, compositor), `MessageList` (segue o fim, atalho "Ir para o fim"), `ChatWelcome` (estado vazio), `ConversationList` (lateral + "Novo chat") |
| Mensagens | `chat/message`, `chat/message-actions`, `chat/branch-picker`, `chat/code-block`, `chat/typing-indicator`, `chat/sources`, `chat/inline-citation`, `chat/checkpoint`, `chat/export-conversation`, `chat/selection-toolbar` | `Message` (`role`: user, assistant, system, error), `MessageActions` (copiar, gerar de novo, editar, 👍/👎), `BranchPicker`, `CodeBlock`, `TypingIndicator`, `StreamingCursor`, `Sources`, `Citation`, `InlineCitation` (cartão com as fontes ao passar o mouse), `Checkpoint` ("Restaurar" até aqui), `ExportConversation` (baixa em Markdown), `SelectionToolbar` ("Citar" o texto selecionado) |
| Agente | `chat/reasoning`, `chat/tool-call`, `chat/tool-approval`, `chat/task-list`, `chat/chain-of-thought`, `chat/plan`, `chat/shimmer`, `chat/clarifying-question` | `Reasoning` ("Pensou por 12s"), `ToolCall` (status, entrada e saída), `ToolApproval` (Aprovar/Negar, ou `options` próprias com `onChoose`, `waiting`, `pending` e `error`), `TaskList`, `ChainOfThought` (passos com status e resultados de busca), `Plan` (plano recolhível com progresso), `Shimmer` (texto "pensando" com brilho), `ClarifyingQuestion` (opções ou resposta livre) |
| Entrada | `chat/composer`, `chat/attachment`, `chat/suggestions`, `chat/context-meter`, `chat/context-details`, `chat/model-selector`, `chat/queue` | `Composer` (cresce com o texto, Enter envia, vira "Parar" com `busy`), `Attachment`, `Suggestions`, `ContextMeter` (uso de tokens), `ContextDetails` (% com detalhe de tokens e custo), `ModelSelector` (busca e grupos por provedor), `Queue` (mensagens na fila) |
| Painéis | `chat/artifact-panel`, `chat/web-preview`, `chat/chat-launcher` | `ArtifactPanel` (resultado ao lado da conversa), `WebPreview` (iframe com barra de endereço), `ChatLauncher` (botão flutuante que abre o chat) |
| Voz | `chat/voice-input`, `chat/audio-player`, `chat/transcript` | `VoiceInput` (ditado pela Web Speech API; some sem suporte), `AudioPlayer`, `Transcript` (trechos com tempo, destaca o que toca) |
| Código | `chat/terminal-output`, `chat/file-tree`, `chat/diff-view`, `chat/test-results`, `chat/stack-trace` | `TerminalOutput`, `FileTree` (A/M/D), `DiffView` (diff unificado ou `oldText`/`newText`; recolhe linhas iguais, `onSelectLine` e `annotations` para comentar linhas), `TestResults`, `StackTrace` (lê o formato do V8) |

```tsx
import { ChatLayout } from "hamasakis-ui/chat/chat-layout";
import { MessageList } from "hamasakis-ui/chat/message-list";
import { Message } from "hamasakis-ui/chat/message";
import { Composer } from "hamasakis-ui/chat/composer";

<ChatLayout composer={<Composer value={text} onValueChange={setText} onSubmit={send} busy={streaming} onStop={stop} />}>
  <MessageList>
    {messages.map((m) => <Message key={m.id} role={m.role}>{m.content}</Message>)}
  </MessageList>
</ChatLayout>
```

`Select` usa o do Radix (lista no estilo pixel, não a do sistema); com `name` entra no `FormData`.

`CascadeSelect` (`hamasakis-ui/cascade-select`) escolhe em colunas que se abrem uma após a outra (provedor → modelo → esforço), com `options` em árvore e `value` como caminho (`["claude", "opus-5.5", "medium"]`). Teclado: ↑↓ na coluna, → entra na próxima, ← volta, Enter confirma a folha. `level` em uma opção desenha as barrinhas de intensidade.

`ThemeProvider` + `useThemeContext()` dão o tema atual e `choose(...)` a qualquer componente; `usePaletteContext()` faz o mesmo com a paleta.

### `base.css` (compatibilidade, sem Tailwind)

Reset mínimo, foco visível (`:focus-visible` em `--lamp`) e os primitivos:

```html
<section class="window">
  <h2 class="window-title">Título</h2>
  <form class="form">
    <label>Nome <input /></label>
    <label>Tipo <select>…</select></label>
    <label>Notas <textarea></textarea></label>
    <button class="button primary">Salvar</button>
    <button class="button">Cancelar</button>
  </form>
</section>
```

- `.pixel-box`: só o contorno escalonado, para qualquer elemento.
- `.window` e `.window-title`: janela com barra de título fixa.
- `.button` e `.button.primary`: tecla com sombra inferior; pressionada, afunda.
- `.pixel-icon`: tamanho padrão dos ícones.
- `.form`: campos empilhados com input, select e textarea no mesmo estilo.

### `PixelIcon`

Atalhos para os ícones do [pixelarticons](https://github.com/halfmage/pixelarticons) (24×24, MIT) que o kit usa, na cor do texto (`currentColor`). Para qualquer outro dos 1000+ ícones, importe direto: `import { Heart } from "pixelarticons/react"` e passe `className="pixel-icon"`.

```tsx
import { PixelIcon } from "hamasakis-ui/pixel-icon";

<button className="button"><PixelIcon name="send" /> Enviar</button>
```

Nomes: `speaker`, `fullscreen`, `windowed`, `attach`, `stop`, `microphone`, `send`, `retry`, `expand`, `collapse`, `pencil`, `book`, `magnifier`, `terminal`, `flask`, `globe`, `box`, `note`, `clock`, `eye`, `trash`, `gear`, `copy`, `check`, `thumb-up`, `thumb-down`, `arrow-down`, `plus`, `play`, `pause`, `download`, `close`, `folder`, `file`, `external-link`, `chevron-left`, `chevron-right`, `chevron-down`, `quote`, `bookmark`, `message`, `robot`, `sparkles`, `bug`, `undo`. O `base.css` já fixa 18px (`.pixel-icon`); sobrescreva a classe para outro tamanho.

### Acessibilidade

Os componentes têm nome acessível, foco visível (`--focus`: azul no tema claro, amarelo no escuro) e contraste AA nos dois temas; o Storybook passa no axe em 375px e 1280px. Áreas roláveis (código, diff, lista de mensagens) recebem foco pelo teclado.

O kit segue as preferências do sistema (`prefers-reduced-motion`, `prefers-contrast`) e o app pode forçá-las com atributos no `<html>`:

| Atributo | Efeito |
| --- | --- |
| `data-motion="reduce"` / `"full"` | Desliga animações e o autoplay do `Carousel` / ignora o sistema |
| `data-contrast="more"` / `"normal"` | Texto secundário com a cor do texto, fundos mais puros / ignora o sistema |
| `data-font="readable"` | Troca a fonte pixel dos títulos pela Atkinson Hyperlegible |
| `data-links="underline"` | Sublinha links de texto |
| `style="--font-scale: 1.15"` | Multiplica a escala fluida de fonte (tudo em `rem` acompanha) |

`Select` e `Combobox` aceitam `aria-label` quando não estão dentro de um `<label>`.

### Tema

```tsx
import { useTheme } from "hamasakis-ui/theme";

const [theme, choose] = useTheme();
<button className="button" onClick={() => choose(theme === "dark" ? "light" : "dark")}>Tema</button>
```

Respeita a escolha salva (`localStorage.theme`) e, sem ela, o tema do sistema.

### Paletas

A paleta troca só as cores (contornos, relevos e fontes ficam iguais) e cada uma tem versão clara e escura.

| Paleta | Visual |
| --- | --- |
| `galaxy` (padrão) | Roxo profundo com destaque lilás |
| `office` | Azul-marinho com a lâmpada amarela (a paleta original até a v0.4) |
| `gameboy` | Verdes do Game Boy clássico |
| `sakura` | Rosa e ameixa |
| `ember` | Laranja de forja e madeira |

```tsx
import { PALETTES, usePalette, type Palette } from "hamasakis-ui/theme";

const [palette, choose] = usePalette();
<select value={palette} onChange={(e) => choose(e.target.value as Palette)}>
  {PALETTES.map((p) => <option key={p}>{p}</option>)}
</select>
```

Salva em `localStorage.palette`; `startTheme()` aplica a paleta salva antes do primeiro render. Para criar uma paleta no app, copie um par de blocos de `src/palettes.css` com outro nome em `data-palette` e defina as mesmas variáveis. O alto contraste (`data-contrast="more"`) continua valendo por cima de qualquer paleta.

## Storybook

```bash
pnpm install && pnpm storybook   # http://localhost:6006
```

Stories em `stories/`, com alternância dia/noite na barra. Na Vercel o `vercel.json` publica o Storybook (`pnpm build-storybook` → `storybook-static`). Todo componente novo entra com story das suas variantes e estados.

## Como evoluir

Peça nova entra aqui primeiro, depois os projetos sobem a versão. Versões em tags `vX.Y.Z`; consumidores fixam a tag.

## Licença

Uso próprio, sem licença pública por enquanto.
