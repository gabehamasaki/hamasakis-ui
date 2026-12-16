import { cn } from "./cn";

export type BlockMeterProps = {
  /** Quanto resta, de 0 a 100. Qualquer resto acende ao menos um bloco: bloco nenhum aceso significa que acabou. */
  percent: number;
  /** Texto lido por leitores de tela, ex.: "72% livre". */
  label: string;
  blocks?: number;
  /** Abaixo disto os blocos ficam vermelhos. */
  lowAt?: number;
  className?: string;
};

/** Medidor em blocos de pixel, para o que sobra de algo (plano, cota, bateria). */
export function BlockMeter({ percent, label, blocks = 10, lowAt = 20, className }: BlockMeterProps) {
  const clamped = Math.min(100, Math.max(0, percent));
  const lit = Math.ceil((clamped / 100) * blocks);
  return (
    <span role="img" aria-label={label} className={cn("inline-flex gap-[3px]", className)}>
      {Array.from({ length: blocks }, (_, index) => (
        <i
          key={index}
          data-lit={index < lit}
          className={cn(
            "block h-4 w-2.5",
            index < lit ? (clamped <= lowAt ? "bg-danger" : "bg-lamp") : "bg-well outline-2 -outline-offset-2 outline-line",
          )}
        />
      ))}
    </span>
  );
}

export type RingMeterProps = {
  /** De 0 a 1; acima de 1 o anel fica cheio e vermelho (passou do limite). */
  share: number;
  label: string;
  className?: string;
};

const RADIUS = 13;
const CIRCUMFERENCE = 2 * Math.PI * RADIUS;

/** Anel de uso, ex.: da janela de contexto. */
export function RingMeter({ share, label, className }: RingMeterProps) {
  const isOver = share > 1;
  return (
    <svg viewBox="0 0 34 34" role="img" aria-label={label} className={cn("size-10 flex-none", className)}>
      <title>{label}</title>
      <circle cx="17" cy="17" r={RADIUS} fill="none" strokeWidth="5" className="stroke-well" />
      <circle
        cx="17"
        cy="17"
        r={RADIUS}
        fill="none"
        strokeWidth="5"
        className={isOver ? "stroke-danger" : "stroke-lamp"}
        strokeDasharray={`${Math.min(Math.max(share, 0), 1) * CIRCUMFERENCE} ${CIRCUMFERENCE}`}
        transform="rotate(-90 17 17)"
      />
    </svg>
  );
}
