# hamasakis-ui

Kit de UI padrão do Hamasakis, extraído do [AgentHub](https://github.com/gabehamasaki/agenthub). Estilo pixel-art: janelas com cantos escalonados, botões que parecem teclas, tema claro (dia) e escuro (noite).

Sem build: o pacote entrega CSS e TypeScript/TSX direto, e o bundler do projeto (Vite) compila.

## Instalação

```bash
pnpm add github:gabehamasaki/hamasakis-ui#v0.1.0
```

Requisitos: React 19+. As fontes (Pixelify Sans e Atkinson Hyperlegible Next) vêm como dependência do pacote.

## Configuração

No ponto de entrada do app:

```ts
import "hamasakis-ui/tokens.css";
import "hamasakis-ui/base.css";
import { startTheme } from "hamasakis-ui/theme";

startTheme(); // antes do primeiro render, evita flash de tema
```

## O que tem

### `tokens.css`

Variáveis CSS e as fontes. O tema vem de `data-theme="light|dark"` em `<html>`.

| Variável | Uso |
| --- | --- |
| `--lamp`, `--lamp-shade`, `--on-lamp` | Destaque amarelo e o texto sobre ele |
| `--line` | Contorno de 3px das peças |
| `--window`, `--bar`, `--well` | Fundo da janela, barra de título, campos |
| `--key`, `--key-shade` | Face e sombra dos botões |
| `--text`, `--soft` | Texto principal e secundário |
| `--danger`, `--danger-text` | Erros |
| `--display` | Fonte pixel dos títulos |

### `base.css`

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

Ícones 12x12 desenhados em pixels, na cor do texto (`currentColor`).

```tsx
import { PixelIcon } from "hamasakis-ui/pixel-icon";

<button className="button"><PixelIcon name="send" /> Enviar</button>
```

Nomes: `speaker`, `fullscreen`, `windowed`, `attach`, `stop`, `microphone`, `send`, `retry`, `expand`, `collapse`, `pencil`, `book`, `magnifier`, `terminal`, `flask`, `globe`, `box`, `note`, `clock`, `eye`, `trash`, `gear`. O `base.css` já fixa 18px (`.pixel-icon`); sobrescreva a classe para outro tamanho.

### Tema

```tsx
import { useTheme } from "hamasakis-ui/theme";

const [theme, choose] = useTheme();
<button className="button" onClick={() => choose(theme === "dark" ? "light" : "dark")}>Tema</button>
```

Respeita a escolha salva (`localStorage.theme`) e, sem ela, o tema do sistema.

## Como evoluir

Peça nova entra aqui primeiro, depois os projetos sobem a versão. Versões em tags `vX.Y.Z`; consumidores fixam a tag.

## Licença

Uso próprio, sem licença pública por enquanto.
