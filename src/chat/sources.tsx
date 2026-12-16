import { cn } from "../components/cn";

export type Source = { title: string; href: string; domain?: string };

/** Marcador inline [n] que leva à fonte. */
export function Citation({ index, href, className }: { index: number; href?: string; className?: string }) {
  const classes = cn("pixel-raised mx-[3px] inline-block bg-key px-1 align-super text-[0.7em]/4 font-semibold text-text no-underline", className);
  if (!href) return <span className={classes}>{index}</span>;
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className={cn(classes, "hover:bg-lamp hover:text-on-lamp")} aria-label={`Fonte ${index}`}>
      {index}
    </a>
  );
}

export type SourcesProps = { items: Source[]; className?: string };

/** Lista numerada das fontes usadas na resposta. */
export function Sources({ items, className }: SourcesProps) {
  if (items.length === 0) return null;
  return (
    <div className={cn("flex flex-col gap-1.5", className)}>
      <p className="text-sm font-semibold text-soft">Fontes</p>
      <ol className="flex flex-wrap gap-2">
        {items.map((source, index) => (
          <li key={source.href}>
            <a
              href={source.href}
              target="_blank"
              rel="noopener noreferrer"
              className="pixel-raised m-[3px] flex max-w-64 items-center gap-2 bg-key px-2 pb-1 pt-0.5 text-sm hover:brightness-105"
            >
              <span className="font-display font-semibold">{index + 1}</span>
              <span className="truncate">{source.title}</span>
              {source.domain && <span className="truncate text-xs text-soft">{source.domain}</span>}
            </a>
          </li>
        ))}
      </ol>
    </div>
  );
}
