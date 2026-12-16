import { cn } from "../components/cn";

export type TestStatus = "passed" | "failed" | "skipped";

export type TestResult = { name: string; status: TestStatus; durationMs?: number; error?: string };

const statusMark: Record<TestStatus, { label: string; box: string }> = {
  passed: { label: "passou", box: "pixel-box bg-(--code-value)" },
  failed: { label: "falhou", box: "pixel-box bg-danger" },
  skipped: { label: "pulado", box: "pixel-well bg-well" },
};

export type TestResultsProps = { tests: TestResult[]; className?: string };

/** Resultado de testes que o agente rodou: resumo, barra e falhas abertas. */
export function TestResults({ tests, className }: TestResultsProps) {
  const count = (status: TestStatus) => tests.filter((test) => test.status === status).length;
  const passed = count("passed");
  const failed = count("failed");
  const skipped = count("skipped");

  return (
    <section aria-label="Resultado dos testes" className={cn("pixel-box m-[3px] flex flex-col gap-2 bg-window p-3", className)}>
      <p className="flex flex-wrap gap-x-3 text-sm font-semibold">
        <span className="text-(--code-value)">{passed} {passed === 1 ? "passou" : "passaram"}</span>
        {failed > 0 && <span className="text-danger-text">{failed} {failed === 1 ? "falhou" : "falharam"}</span>}
        {skipped > 0 && <span className="text-soft">{skipped} {skipped === 1 ? "pulado" : "pulados"}</span>}
      </p>
      <div aria-hidden="true" className="pixel-well mx-[3px] flex h-2.5 bg-well">
        <span className="bg-(--code-value)" style={{ flexGrow: passed }} />
        <span className="bg-danger" style={{ flexGrow: failed }} />
        <span style={{ flexGrow: skipped }} />
      </div>
      <ul className="flex flex-col gap-1 text-sm">
        {tests.map((test) => (
          <TestRow key={test.name} test={test} />
        ))}
      </ul>
    </section>
  );
}

function TestRow({ test }: { test: TestResult }) {
  return (
    <li className="relative flex flex-col gap-1">
      <div className="flex items-center gap-2">
        <span className={cn("m-[3px] size-2.5 flex-none", statusMark[test.status].box)} />
        <span className={cn("min-w-0 flex-1 truncate font-mono", test.status === "skipped" && "text-soft")}>
          {test.name}
          <span className="sr-only"> ({statusMark[test.status].label})</span>
        </span>
        {test.durationMs !== undefined && <span className="text-xs text-soft tabular-nums">{test.durationMs}ms</span>}
      </div>
      {test.error && (
        <pre className="ml-6 overflow-x-auto border-l-[3px] border-danger pl-2 font-mono text-xs whitespace-pre-wrap text-danger-text">{test.error}</pre>
      )}
    </li>
  );
}
