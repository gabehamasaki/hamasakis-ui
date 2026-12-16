import { cn } from "../components/cn";
import { PixelIcon } from "../pixel-icon";

export type TaskStatus = "pending" | "running" | "done" | "error";

export type Task = { label: string; status: TaskStatus };

const markers: Record<TaskStatus, string> = {
  pending: "pixel-well bg-well",
  running: "pixel-box bg-lamp animate-pixel-blink motion-reduce:animate-none",
  done: "pixel-box bg-lamp text-on-lamp",
  error: "pixel-box bg-danger text-white",
};

const statusText: Record<TaskStatus, string> = { pending: "a fazer", running: "em andamento", done: "feito", error: "falhou" };

/** O plano do agente, passo a passo. */
export function TaskList({ items, className }: { items: Task[]; className?: string }) {
  return (
    <ol className={cn("flex flex-col gap-2", className)}>
      {items.map((task, index) => (
        <li key={index} className="flex items-center gap-2.5">
          <span className={cn("m-[3px] grid size-4 flex-none place-items-center [&_svg]:size-3", markers[task.status])}>
            {task.status === "done" && <PixelIcon name="check" />}
          </span>
          <span className={cn(task.status === "done" && "text-soft", task.status === "error" && "text-danger-text")}>
            {task.label}
            <span className="sr-only"> ({statusText[task.status]})</span>
          </span>
        </li>
      ))}
    </ol>
  );
}
