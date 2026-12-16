import { useState } from "react";
import { Button } from "../components/button";
import { cn } from "../components/cn";
import { Input } from "../components/form";
import { PixelIcon } from "../pixel-icon";

export type ClarifyingQuestionProps = {
  question: string;
  options: string[];
  /** Mostra um campo para responder com as próprias palavras. */
  allowCustom?: boolean;
  onAnswer: (answer: string) => void;
  /** Depois de respondida, mostra só a escolha. */
  answer?: string;
  className?: string;
};

/** A IA pede um esclarecimento antes de seguir: opções prontas ou resposta livre. */
export function ClarifyingQuestion({ question, options, allowCustom = true, onAnswer, answer, className }: ClarifyingQuestionProps) {
  const [custom, setCustom] = useState("");
  const answered = answer !== undefined;

  return (
    <div className={cn("pixel-box m-[3px] flex flex-col gap-3 bg-window p-3", className)}>
      <p className="font-semibold">{question}</p>
      <div className="flex flex-wrap gap-1.5">
        {options.map((option) => (
          <Button
            key={option}
            size="sm"
            variant={answer === option ? "primary" : "default"}
            disabled={answered && answer !== option}
            onClick={() => onAnswer(option)}
          >
            {option}
          </Button>
        ))}
      </div>
      {allowCustom && !answered && (
        <form
          className="flex items-center gap-2"
          onSubmit={(event) => {
            event.preventDefault();
            if (custom.trim()) onAnswer(custom.trim());
          }}
        >
          <Input
            value={custom}
            onChange={(event) => setCustom(event.target.value)}
            placeholder="Ou responda com suas palavras…"
            aria-label="Resposta livre"
            className="min-w-0 flex-1"
          />
          <Button icon variant="primary" type="submit" disabled={!custom.trim()} aria-label="Responder" title="Responder">
            <PixelIcon name="send" />
          </Button>
        </form>
      )}
      {answered && !options.includes(answer) && <p className="text-sm text-soft">Você respondeu: {answer}</p>}
    </div>
  );
}
