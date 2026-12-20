import { useEffect, useId, useRef } from "react";
import type { ReactNode } from "react";
import { CloseIcon } from "../icons.js";
import { Button } from "./Button.js";
import { Heading } from "./Heading.js";

export type DialogProps = {
  open: boolean;
  /** Se pidió cerrar: con Escape, el botón de cerrar o un clic afuera. */
  onClose: () => void;
  title: ReactNode;
  children?: ReactNode;
  /** Botones del pie; la acción principal va última. */
  actions?: ReactNode;
  size?: "md" | "lg";
  closeLabel?: string;
  /** Pegada al costado, de alto completo: ver Drawer. */
  side?: boolean;
  /** `alertdialog` cuando interrumpe para pedir una decisión: ver ConfirmDialog. */
  role?: "dialog" | "alertdialog";
};

/**
 * Ventana modal sobre `<dialog>`: el navegador encierra el foco, desactiva el resto de la página y al cerrar
 * devuelve el foco a donde estaba. Al abrir, el foco va a `data-autofocus`, al primer campo o al título.
 */
export function Dialog({ open, onClose, title, children, actions, size = "md", closeLabel = "Cerrar", side, role = "dialog" }: DialogProps) {
  const ref = useRef<HTMLDialogElement>(null);
  const titleId = useId();

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog || open === dialog.open) return;
    if (!open) return dialog.close();
    dialog.showModal();
    const target = dialog.querySelector<HTMLElement>("[data-autofocus]") ?? dialog.querySelector<HTMLElement>("input:not([type=hidden], [readonly]), select, textarea") ?? document.getElementById(titleId);
    target?.focus();
  }, [open, titleId]);

  return (
    // El clic afuera es un atajo: con teclado se cierra con Escape o con el botón.
    // oxlint-disable-next-line jsx-a11y/no-noninteractive-element-interactions
    <dialog
      ref={ref}
      role={role}
      className="nu-dialog"
      data-size={size === "lg" ? size : undefined}
      data-side={side ? "" : undefined}
      aria-labelledby={titleId}
      onCancel={(e) => {
        // `cancel` también sube desde un <input type="file"> de adentro: ese no cierra nada.
        if (e.target !== ref.current) return;
        e.preventDefault();
        onClose();
      }}
      // El navegador puede cerrarlo igual (segundo Escape seguido): se avisa para que el estado no quede abierto.
      onClose={(e) => e.target === ref.current && open && onClose()}
      onMouseDown={(e) => e.target === ref.current && onClose()}
    >
      {/* Montado solo abierto: los formularios de adentro empiezan de cero cada vez. */}
      {open && (
        <div className="nu-dialog-body">
          <header>
            <Heading id={titleId} level={2} size="md" tabIndex={-1}>
              {title}
            </Heading>
            <Button variant="ghost" iconOnly aria-label={closeLabel} onClick={onClose}>
              <CloseIcon />
            </Button>
          </header>
          {children}
          {actions && <footer>{actions}</footer>}
        </div>
      )}
    </dialog>
  );
}
