import { Fragment, useEffect, useId, useRef, useState } from "react";
import type { KeyboardEvent, ReactNode } from "react";
import { Button } from "../components/Button.js";
import type { ButtonProps } from "../components/Button.js";
import { Divider } from "../components/display.js";
import { useFloating, useOutsidePress } from "../components/floating.js";

export type MenuItem = { label: string; icon?: ReactNode; danger?: boolean; disabled?: boolean } & ({ onSelect: () => void; href?: never } | { href: string; onSelect?: never });

export type MenuProps = Omit<ButtonProps, "onClick" | "children" | "ref"> & {
  /** Texto del botón; con `iconOnly`, pasá el ícono en `icon` y el texto queda para el lector de pantalla. */
  label: string;
  items: MenuItem[];
};

const enabled = (menu: HTMLElement | null) => [...(menu?.querySelectorAll<HTMLElement>("[role=menuitem]:not([aria-disabled])") ?? [])];

/** Botón que abre una lista de acciones. Flechas, Inicio, Fin, una letra o Escape (patrón de WAI-ARIA). */
export function Menu({ label, items, iconOnly, icon, ...button }: MenuProps) {
  const [open, setOpen] = useState<"first" | "last" | false>(false);
  const trigger = useRef<HTMLButtonElement>(null);
  const list = useRef<HTMLDivElement>(null);
  const id = useId();
  // Si el botón queda tapado al desplazarse, se cierra; el foco vuelve a él sin mover la página.
  const away = () => {
    if (list.current?.contains(document.activeElement)) trigger.current?.focus({ preventScroll: true });
    setOpen(false);
  };
  useFloating(!!open, trigger, list, "end", away);
  useOutsidePress(!!open, () => setOpen(false), trigger, list);

  useEffect(() => {
    if (open) enabled(list.current).at(open === "last" ? -1 : 0)?.focus();
  }, [open]);
  const close = () => {
    setOpen(false);
    trigger.current?.focus();
  };
  const onKeyDown = (e: KeyboardEvent) => {
    const all = enabled(list.current);
    const i = all.indexOf(document.activeElement as HTMLElement);
    if (e.key === "Tab") return setOpen(false);
    if (e.key === "Escape") {
      e.preventDefault();
      e.stopPropagation();
      return close();
    }
    const letter = e.key.length === 1 && e.key !== " " ? [...all.slice(i + 1), ...all.slice(0, i + 1)].find((el) => el.textContent!.trim().toLowerCase().startsWith(e.key.toLowerCase())) : undefined;
    const target = { ArrowDown: all[(i + 1) % all.length], ArrowUp: all.at(i - 1), Home: all[0], End: all.at(-1) }[e.key] ?? letter;
    if (!target) return;
    e.preventDefault();
    target.focus();
  };

  return (
    <>
      <Button
        {...button}
        ref={trigger}
        iconOnly={iconOnly}
        icon={iconOnly ? undefined : icon}
        aria-label={iconOnly ? label : undefined}
        aria-haspopup="menu"
        aria-expanded={!!open}
        aria-controls={open ? id : undefined}
        onClick={() => setOpen(open ? false : "first")}
        onKeyDown={(e) => {
          if (e.key !== "ArrowDown" && e.key !== "ArrowUp") return;
          e.preventDefault();
          setOpen(e.key === "ArrowUp" ? "last" : "first");
        }}
      >
        {iconOnly ? icon : label}
      </Button>
      {open && (
        <div ref={list} id={id} role="menu" tabIndex={-1} aria-label={label} popover="manual" className="nu-popup nu-menu" onKeyDown={onKeyDown}>
          {items.map((item, i) => {
            const props = { role: "menuitem", tabIndex: -1, "data-danger": item.danger ? "" : undefined, "aria-disabled": item.disabled || undefined } as const;
            const content = (
              <>
                {item.icon}
                {item.label}
              </>
            );
            const action = item.href ? (
              <a {...props} href={item.disabled ? undefined : item.href} onClick={() => setOpen(false)}>
                {content}
              </a>
            ) : (
              <button
                type="button"
                {...props}
                onClick={() => {
                  if (item.disabled) return;
                  // Primero vuelve el foco al botón: si la acción abre una ventana, al cerrarla vuelve acá.
                  close();
                  item.onSelect?.();
                }}
              >
                {content}
              </button>
            );
            return (
              <Fragment key={item.label}>
                {/* Lo que destruye algo va separado del resto: cuesta más tocarlo sin querer. */}
                {item.danger && i > 0 && !items[i - 1].danger && <Divider />}
                {action}
              </Fragment>
            );
          })}
        </div>
      )}
    </>
  );
}
