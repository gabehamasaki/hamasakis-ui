import { useEffect, useRef, useState } from "react";
import { Button } from "../components/button";
import { cn } from "../components/cn";
import { PixelIcon } from "../pixel-icon";

/* A Web Speech API ainda não está nos tipos do TypeScript; só o que usamos. */
type Recognition = {
  lang: string;
  interimResults: boolean;
  continuous: boolean;
  start: () => void;
  stop: () => void;
  onresult: ((event: { resultIndex: number; results: ArrayLike<{ isFinal: boolean; 0: { transcript: string } }> }) => void) | null;
  onend: (() => void) | null;
  onerror: (() => void) | null;
};

type RecognitionConstructor = new () => Recognition;

function getRecognition(): RecognitionConstructor | undefined {
  if (typeof window === "undefined") return undefined;
  const scope = window as unknown as { SpeechRecognition?: RecognitionConstructor; webkitSpeechRecognition?: RecognitionConstructor };
  return scope.SpeechRecognition ?? scope.webkitSpeechRecognition;
}

export type VoiceInputProps = {
  /** Recebe cada trecho final reconhecido; junte ao texto do composer. */
  onTranscript: (text: string) => void;
  lang?: string;
  className?: string;
};

/** Botão de ditado do composer (Web Speech API). Não aparece em navegadores sem suporte. */
export function VoiceInput({ onTranscript, lang = "pt-BR", className }: VoiceInputProps) {
  const [listening, setListening] = useState(false);
  const recognition = useRef<Recognition | null>(null);
  const Recognition = getRecognition();

  useEffect(() => () => recognition.current?.stop(), []);

  if (!Recognition) return null;

  function toggle() {
    if (listening) {
      recognition.current?.stop();
      return;
    }
    const instance = new Recognition!();
    instance.lang = lang;
    instance.continuous = true;
    instance.interimResults = false;
    instance.onresult = (event) => {
      for (let i = event.resultIndex; i < event.results.length; i++) {
        if (event.results[i].isFinal) onTranscript(event.results[i][0].transcript.trim());
      }
    };
    instance.onend = () => setListening(false);
    instance.onerror = () => setListening(false);
    recognition.current = instance;
    instance.start();
    setListening(true);
  }

  const label = listening ? "Parar ditado" : "Ditar mensagem";
  return (
    <Button
      icon
      variant={listening ? "danger" : "ghost"}
      onClick={toggle}
      aria-label={label}
      aria-pressed={listening}
      title={label}
      className={cn(listening && "[&_svg]:animate-pixel-blink motion-reduce:[&_svg]:animate-none", className)}
    >
      <PixelIcon name="microphone" />
    </Button>
  );
}
