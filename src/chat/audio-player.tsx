import { useRef, useState } from "react";
import { Button } from "../components/button";
import { cn } from "../components/cn";
import { Slider } from "../components/slider";
import { PixelIcon } from "../pixel-icon";

export function formatTime(seconds: number) {
  if (!Number.isFinite(seconds)) return "0:00";
  const whole = Math.floor(seconds);
  return `${Math.floor(whole / 60)}:${String(whole % 60).padStart(2, "0")}`;
}

export type AudioPlayerProps = {
  src: string;
  title?: string;
  /** Avisa a posição atual, ex.: para destacar o trecho no <Transcript />. */
  onTimeUpdate?: (seconds: number) => void;
  className?: string;
};

/** Player para respostas em voz ou áudios enviados: tocar, pausar e arrastar. */
export function AudioPlayer({ src, title, onTimeUpdate, className }: AudioPlayerProps) {
  const audio = useRef<HTMLAudioElement>(null);
  const [playing, setPlaying] = useState(false);
  const [time, setTime] = useState(0);
  const [duration, setDuration] = useState(0);

  function toggle() {
    const el = audio.current;
    if (!el) return;
    if (el.paused) {
      void el.play();
      return;
    }
    el.pause();
  }

  return (
    <div className={cn("pixel-box m-[3px] flex items-center gap-2 bg-window p-1.5 pr-3", className)}>
      <audio
        ref={audio}
        src={src}
        preload="metadata"
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        onLoadedMetadata={(event) => setDuration(event.currentTarget.duration)}
        onTimeUpdate={(event) => {
          setTime(event.currentTarget.currentTime);
          onTimeUpdate?.(event.currentTarget.currentTime);
        }}
      />
      <Button icon variant="primary" onClick={toggle} aria-label={playing ? "Pausar" : "Tocar"}>
        <PixelIcon name={playing ? "pause" : "play"} />
      </Button>
      <div className="flex min-w-0 flex-1 flex-col">
        {title && <span className="truncate text-sm font-semibold">{title}</span>}
        <Slider
          value={time}
          max={duration || 1}
          step={0.1}
          aria-label="Posição do áudio"
          onValueChange={(next) => {
            if (audio.current) audio.current.currentTime = next;
          }}
        />
      </div>
      <span className="text-xs whitespace-nowrap text-soft tabular-nums">
        {formatTime(time)} / {formatTime(duration)}
      </span>
    </div>
  );
}
