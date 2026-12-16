import { useState } from "react";
import { Button } from "../components/button";
import { cn } from "../components/cn";
import { HoverCard, HoverCardContent, HoverCardTrigger } from "../components/hover-card";
import { PixelIcon } from "../pixel-icon";
import type { Source } from "./sources";

export type CitationSource = Source & { description?: string; quote?: string };

export type InlineCitationProps = { sources: CitationSource[]; className?: string };

/** Etiqueta no meio do texto ("site.com +2") que mostra as fontes ao passar o mouse ou focar. */
export function InlineCitation({ sources, className }: InlineCitationProps) {
  const [index, setIndex] = useState(0);
  if (sources.length === 0) return null;
  const source = sources[index];
  const first = sources[0];
  const extra = sources.length > 1 ? ` +${sources.length - 1}` : "";

  return (
    <HoverCard openDelay={150}>
      <HoverCardTrigger asChild>
        <a
          href={first.href}
          target="_blank"
          rel="noopener noreferrer"
          className={cn("pixel-raised mx-[3px] inline-block bg-key px-1.5 align-baseline text-xs font-semibold text-text no-underline hover:bg-lamp hover:text-on-lamp", className)}
        >
          {(first.domain ?? first.title) + extra}
        </a>
      </HoverCardTrigger>
      <HoverCardContent className="flex w-80 flex-col gap-2">
        {sources.length > 1 && (
          <div className="flex items-center justify-between">
            <Button icon variant="ghost" onClick={() => setIndex((index - 1 + sources.length) % sources.length)} aria-label="Fonte anterior">
              <PixelIcon name="chevron-left" />
            </Button>
            <span className="text-xs text-soft tabular-nums">
              {index + 1}/{sources.length}
            </span>
            <Button icon variant="ghost" onClick={() => setIndex((index + 1) % sources.length)} aria-label="Próxima fonte">
              <PixelIcon name="chevron-right" />
            </Button>
          </div>
        )}
        <a href={source.href} target="_blank" rel="noopener noreferrer" className="font-semibold hover:underline">
          {source.title}
        </a>
        {source.domain && <span className="text-xs text-soft">{source.domain}</span>}
        {source.description && <p className="text-sm">{source.description}</p>}
        {source.quote && <blockquote className="border-l-[3px] border-lamp pl-2 text-sm text-soft italic">{source.quote}</blockquote>}
      </HoverCardContent>
    </HoverCard>
  );
}
