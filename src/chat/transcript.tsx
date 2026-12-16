import { cn } from "../components/cn";
import { formatTime } from "./audio-player";

export type TranscriptSegment = { start: number; end: number; text: string; speaker?: string };

export type TranscriptProps = {
  segments: TranscriptSegment[];
  /** Segundos do áudio; destaca o trecho que está tocando. */
  currentTime?: number;
  /** Clique num trecho para pular até ele. */
  onSeek?: (seconds: number) => void;
  className?: string;
};

/** Transcrição por trechos, com tempo e quem falou. */
export function Transcript({ segments, currentTime, onSeek, className }: TranscriptProps) {
  return (
    <ol className={cn("flex flex-col gap-1", className)}>
      {segments.map((segment) => {
        const active = currentTime !== undefined && currentTime >= segment.start && currentTime < segment.end;
        return (
          <li key={segment.start}>
            <button
              type="button"
              disabled={!onSeek}
              onClick={() => onSeek?.(segment.start)}
              aria-current={active || undefined}
              className={cn(
                "flex w-full gap-3 px-2 py-1 text-left text-sm enabled:cursor-pointer enabled:hover:bg-bar",
                active && "pixel-raised m-[3px] w-[calc(100%-6px)] bg-key",
              )}
            >
              <span className="pt-0.5 font-mono text-xs text-soft tabular-nums">{formatTime(segment.start)}</span>
              <span className="min-w-0 flex-1">
                {segment.speaker && <span className="mr-1.5 font-semibold">{segment.speaker}:</span>}
                {segment.text}
              </span>
            </button>
          </li>
        );
      })}
    </ol>
  );
}
