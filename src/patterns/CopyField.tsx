import { useId, useRef, useState } from "react";
import type { ReactNode } from "react";
import { Button } from "../components/Button.js";

const COPY_TEXT = { copy: "Copiar", copied: "Copiado", failed: "Seleccionado: copialo con el teclado" };

/** Dato para copiar (una clave, un enlace). Si el navegador no deja copiar, queda seleccionado. */
export function CopyField({ label, value, text = COPY_TEXT }: { label: ReactNode; value: string; text?: typeof COPY_TEXT }) {
  const id = useId();
  const input = useRef<HTMLInputElement>(null);
  const [status, setStatus] = useState<"copied" | "failed">();
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(value);
      setStatus("copied");
    } catch {
      input.current?.select();
      setStatus("failed");
    }
  };
  return (
    <div className="nu-field">
      <label className="nu-label" htmlFor={id}>
        {label}
      </label>
      <div className="nu-copy">
        <input ref={input} id={id} className="nu-input" readOnly value={value} onFocus={(e) => e.target.select()} onBlur={() => setStatus(undefined)} />
        <Button onClick={copy}>{text.copy}</Button>
      </div>
      <span role="status" className="nu-hint">
        {status && text[status]}
      </span>
    </div>
  );
}
