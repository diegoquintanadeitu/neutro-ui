import { createContext, useCallback, useContext, useEffect, useRef, useState } from "react";
import type { CSSProperties, ReactNode } from "react";
import { Button } from "../components/Button.js";
import type { Tone } from "../components/types.js";
import { CloseIcon } from "../icons.js";

export type ToastOptions = {
  message: ReactNode;
  tone?: Tone;
  /** Una acción, como deshacer. Con acción el aviso no se va solo. */
  action?: { label: string; onClick: () => void };
  /** Milisegundos. Por defecto 6000; los errores quedan hasta que se cierran. `null` para que nunca se vaya solo. */
  duration?: number | null;
};
type ToastItem = ToastOptions & { id: number };

const ToastContext = createContext<((toast: ToastOptions) => void) | null>(null);

/** Muestra un aviso breve desde cualquier lugar: `toast({ message: "Pedido archivado" })`. */
export function useToast() {
  const toast = useContext(ToastContext);
  if (!toast) throw new Error("useToast necesita un <ToastProvider> que envuelva la aplicación");
  return toast;
}

function Toast({ toast, onClose, closeLabel }: { toast: ToastItem; onClose: (id: number) => void; closeLabel: string }) {
  const { id, message, tone = "neutral", action } = toast;
  const duration = toast.duration !== undefined ? toast.duration : action || tone === "bad" ? null : 6000;
  const [paused, setPaused] = useState(false);
  // Lo que falta: al pausar se guarda y al seguir no vuelve a empezar, igual que el anillo que lo muestra.
  const left = useRef(duration ?? 0);
  useEffect(() => {
    if (duration === null || paused) return;
    const started = Date.now();
    const timer = setTimeout(() => onClose(id), left.current);
    return () => {
      clearTimeout(timer);
      left.current -= Date.now() - started;
    };
  }, [duration, paused, id, onClose]);
  return (
    // Mientras se lee con el mouse o el foco encima no se va (WCAG 2.2.1).
    // oxlint-disable-next-line jsx-a11y/no-noninteractive-element-interactions
    <li
      className="nu-toast"
      data-tone={tone}
      data-paused={paused ? "" : undefined}
      style={duration === null ? undefined : ({ "--toast-time": `${duration}ms` } as CSSProperties)}
      onPointerEnter={() => setPaused(true)} onPointerLeave={() => setPaused(false)} 
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <span>{message}</span>
      {action && (
        <Button
          size="sm"
          onClick={() => {
            action.onClick();
            onClose(id);
          }}
        >
          {action.label}
        </Button>
      )}
      {/* Si se va solo, un anillo alrededor de la cruz descuenta el tiempo que le queda. */}
      <Button size="sm" variant="ghost" iconOnly aria-label={closeLabel} className="nu-toast-close" onClick={() => onClose(id)}>
        <CloseIcon />
      </Button>
    </li>
  );
}

/** Va una vez, envolviendo la aplicación. Los avisos se piden con `useToast`. */
export function ToastProvider({ children, label = "Avisos", closeLabel = "Cerrar aviso" }: { children: ReactNode; label?: string; closeLabel?: string }) {
  const [toasts, setToasts] = useState<ToastItem[]>([]);
  const next = useRef(0);
  const add = useCallback((toast: ToastOptions) => {
    const id = next.current++;
    setToasts((all) => [...all, { ...toast, id }]);
  }, []);
  const remove = useCallback((id: number) => setToasts((all) => all.filter((t) => t.id !== id)), []);
  const errors = toasts.filter((t) => t.tone === "bad");
  const rest = toasts.filter((t) => t.tone !== "bad");
  return (
    <ToastContext value={add}>
      {children}
      {/* Las listas existen desde el principio: los lectores solo anuncian cambios en regiones que ya estaban. */}
      <section className="nu-toasts" aria-label={label}>
        <ul role="list" aria-live="assertive" aria-relevant="additions">
          {errors.map((t) => (
            <Toast key={t.id} toast={t} onClose={remove} closeLabel={closeLabel} />
          ))}
        </ul>
        <ul role="list" aria-live="polite" aria-relevant="additions">
          {rest.map((t) => (
            <Toast key={t.id} toast={t} onClose={remove} closeLabel={closeLabel} />
          ))}
        </ul>
      </section>
    </ToastContext>
  );
}
