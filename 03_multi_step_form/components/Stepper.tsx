export default function Stepper({ steps, current }: { steps: string[]; current: number }) {
  return (
    <ol className="flex items-center gap-2" aria-label="Progress">
      {steps.map((label, i) => {
        const state = i < current ? "done" : i === current ? "current" : "todo";
        return (
          <li
            key={label}
            className="flex flex-1 items-center gap-2 last:flex-none"
            aria-current={state === "current" ? "step" : undefined}
          >
            <span
              className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-sm font-medium ${
                state === "todo"
                  ? "border border-sky bg-white text-steel"
                  : "bg-steel text-frost"
              }`}
            >
              {state === "done" ? "✓" : i + 1}
            </span>
            <span
              className={`hidden text-sm sm:inline ${
                state === "current" ? "font-medium" : "text-steel"
              }`}
            >
              {label}
            </span>
            {i < steps.length - 1 && (
              <span className={`h-px flex-1 ${i < current ? "bg-steel" : "bg-sky"}`} />
            )}
          </li>
        );
      })}
    </ol>
  );
}