import type { ReactNode } from "react";
import { VisuallyHidden } from "../components/VisuallyHidden.js";
import { CheckIcon } from "../icons.js";

/** Avance en un proceso de varios pasos, como una compra. `current` es el paso actual, contando desde 0. */
export function Stepper({ steps, current, label = "Pasos", doneText = "completado" }: { steps: ReactNode[]; current: number; label?: string; doneText?: string }) {
  return (
    <ol role="list" className="nu-stepper" aria-label={label}>
      {steps.map((step, i) => (
        <li key={i} data-state={i < current ? "done" : i === current ? "current" : undefined} aria-current={i === current ? "step" : undefined}>
          <span className="nu-step-mark" aria-hidden="true">
            {i < current ? <CheckIcon /> : i + 1}
          </span>
          <span>
            {step}
            {i < current && <VisuallyHidden> ({doneText})</VisuallyHidden>}
          </span>
        </li>
      ))}
    </ol>
  );
}
