# hamasakis-ui

Kit de UI padrão do Hamasakis, extraído do AgentHub: pixel-art, janelas com cantos escalonados, botões "teclas", tema claro/escuro.

## Uso

```bash
pnpm add github:gabehamasaki/hamasakis-ui#v0.1.0
```

```ts
import "hamasakis-ui/tokens.css"; // variáveis, fontes e temas
import "hamasakis-ui/base.css";   // reset + .window .button .form .pixel-box
import { PixelIcon } from "hamasakis-ui/pixel-icon";
import { startTheme, useTheme } from "hamasakis-ui/theme";
```

Chame `startTheme()` antes do primeiro render (evita flash). O tema usa `data-theme="light|dark"` em `<html>`.

## O que tem

- `tokens.css`: paleta (`--lamp`, `--window`, `--key`, `--line`...), fontes Pixelify Sans (títulos) e Atkinson Hyperlegible (texto).
- `base.css`: `.pixel-box`, `.window`, `.window-title`, `.button` (`.primary`), `.form`.
- `PixelIcon`: ícones 12x12 em `currentColor`.
- `useTheme` / `startTheme`.

## Evolução

Componentes novos entram aqui primeiro; app e sites sobem a tag. Versione com tags `vX.Y.Z`.
