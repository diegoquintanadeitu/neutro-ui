import type { ReactNode } from "react";
import { Button } from "../components/Button.js";
import { Dialog } from "../components/Dialog.js";

export type ConfirmDialogProps = {
  open: boolean;
  title: ReactNode;
  /** Qué va a pasar y si se puede deshacer. */
  children: ReactNode;
  /** Un verbo concreto: “Eliminar web”, no “Aceptar”. */
  confirmLabel: ReactNode;
  cancelLabel?: ReactNode;
  danger?: boolean;
  loading?: boolean;
  onConfirm: () => void;
  onCancel: () => void;
};

/** Pide confirmar una acción. En las peligrosas el foco arranca en cancelar: un Enter apurado no borra nada (WCAG 3.3.4). */
export function ConfirmDialog({ open, title, children, confirmLabel, cancelLabel = "Cancelar", danger = false, loading, onConfirm, onCancel }: ConfirmDialogProps) {
  return (
    <Dialog
      role="alertdialog"
      open={open}
      onClose={onCancel}
      title={title}
      actions={
        <>
          <Button onClick={onCancel} data-autofocus={danger ? "" : undefined}>
            {cancelLabel}
          </Button>
          <Button variant={danger ? "danger" : "primary"} loading={loading} onClick={onConfirm} data-autofocus={danger ? undefined : ""}>
            {confirmLabel}
          </Button>
        </>
      }
    >
      <div>{children}</div>
    </Dialog>
  );
}
