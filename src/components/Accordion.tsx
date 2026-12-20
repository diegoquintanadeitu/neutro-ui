import { useEffect, useId, useState } from "react";
import type { ReactNode } from "react";
import { cx } from "./cx.js";
import { ChevronDownIcon } from "../icons.js";
import type { HeadingLevel } from "./types.js";

export type AccordionProps = {
  /** Ancla: si la dirección termina en `#id`, el acordeón se abre solo. */
  id?: string;
  title: ReactNode;
  /** Nivel del título que contiene al botón, según el lugar de la página. */
  level?: HeadingLevel;
  defaultOpen?: boolean;
  /** Para controlarlo desde afuera, junto con `onOpenChange`. */
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
  className?: string;
  children: ReactNode;
};

/** Acordeón según el patrón de WAI-ARIA: un botón dentro de un título que muestra u oculta su panel. */
export function Accordion({ id, title, level = 3, defaultOpen = false, open: controlled, onOpenChange, className, children }: AccordionProps) {
  const [local, setLocal] = useState(defaultOpen);
  const [fromHash, setFromHash] = useState(false);
  const panelId = useId();
  const open = controlled ?? (local || fromHash);
  const H = `h${level}` as const;

  useEffect(() => {
    if (!id) return;
    const openFromHash = () => {
      if (window.location.hash !== `#${encodeURIComponent(id)}` && window.location.hash !== `#${id}`) return;
      setFromHash(true);
      requestAnimationFrame(() => document.getElementById(id)?.scrollIntoView({ block: "start" }));
    };
    openFromHash();
    window.addEventListener("hashchange", openFromHash);
    return () => window.removeEventListener("hashchange", openFromHash);
  }, [id]);

  const toggle = () => {
    setFromHash(false);
    setLocal(!open);
    onOpenChange?.(!open);
  };

  return (
    <div id={id} className={cx("nu-acc", className)}>
      <H className="nu-heading">
        <button type="button" className="nu-acc-button" aria-expanded={open} aria-controls={panelId} onClick={toggle}>
          <span>{title}</span>
          <ChevronDownIcon />
        </button>
      </H>
      <div id={panelId} className="nu-acc-panel" hidden={!open}>
        {children}
      </div>
    </div>
  );
}
