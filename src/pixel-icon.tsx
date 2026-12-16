import {
  ArrowDown,
  Attachment,
  BookOpen,
  Bookmark,
  Bug,
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Clock,
  Close,
  Collapse,
  Copy,
  Download,
  Expand,
  ExternalLink,
  Eye,
  File,
  Folder,
  Gear,
  Globe,
  Message,
  Mic,
  Note,
  Package,
  Pause,
  Pencil,
  Play,
  Plus,
  QuoteTextInline,
  Reload,
  Robot,
  Scale,
  Search,
  Send,
  Sparkles,
  StopSolid,
  Terminal,
  TestTube,
  ThumbsDown,
  ThumbsUp,
  Trash,
  Undo,
  Volume3,
} from "pixelarticons/react";
import type { SVGProps } from "react";

/* pixelarticons não tem a seta "para dentro" que volta da tela cheia; desenhada no mesmo grid 24×24. */
function Windowed(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
      <path d="M19 3h2v2h-2zM17 5h2v2h-2zM15 7h2v2h-2zM13 3h2v8h-2zM15 9h6v2h-6zM3 19h2v2H3zM5 17h2v2H5zM7 15h2v2H7zM9 13h2v8H9zM3 13h6v2H3z" />
    </svg>
  );
}

/** Nomes curtos para os ícones que o kit usa. Para qualquer outro, importe direto de `pixelarticons/react`. */
const ICONS = {
  speaker: Volume3,
  fullscreen: Scale,
  windowed: Windowed,
  attach: Attachment,
  stop: StopSolid,
  microphone: Mic,
  send: Send,
  retry: Reload,
  expand: Expand,
  collapse: Collapse,
  pencil: Pencil,
  book: BookOpen,
  magnifier: Search,
  terminal: Terminal,
  flask: TestTube,
  globe: Globe,
  box: Package,
  note: Note,
  clock: Clock,
  eye: Eye,
  trash: Trash,
  gear: Gear,
  copy: Copy,
  check: Check,
  "thumb-up": ThumbsUp,
  "thumb-down": ThumbsDown,
  "arrow-down": ArrowDown,
  plus: Plus,
  play: Play,
  pause: Pause,
  download: Download,
  close: Close,
  folder: Folder,
  file: File,
  "external-link": ExternalLink,
  "chevron-left": ChevronLeft,
  "chevron-right": ChevronRight,
  "chevron-down": ChevronDown,
  quote: QuoteTextInline,
  bookmark: Bookmark,
  message: Message,
  robot: Robot,
  sparkles: Sparkles,
  bug: Bug,
  undo: Undo,
};

export type PixelIconName = keyof typeof ICONS;

export function PixelIcon({ name }: { name: PixelIconName }) {
  const Icon = ICONS[name];
  return <Icon className="pixel-icon block size-[1.25rem] flex-none" width={undefined} height={undefined} shapeRendering="crispEdges" aria-hidden="true" />;
}
