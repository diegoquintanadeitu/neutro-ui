import { useId, useRef, useState } from "react";
import type { ReactNode } from "react";
import { Button } from "../components/Button.js";
import { useOutsidePress } from "../components/floating.js";
import { CloseIcon, MenuIcon } from "../icons.js";

export type NavItem = { href: string; label: ReactNode; current?: boolean; icon?: ReactNode };

export type NavBarProps = {
  brand: ReactNode;
  brandHref?: string;
  items?: NavItem[];
  label?: string;
  menuText?: string;
  /** A la derecha de todo: ingresar, tema, carrito. */
  actions?: ReactNode;
  /** Queda fija arriba. Los saltos a un ancla y SideNav se corren solos para no quedar tapados. */
  sticky?: boolean;
  /** `full` llega a los bordes de la pantalla, para una aplicación con menú lateral. */
  width?: "page" | "full";
};

/**
 * Barra de navegación. En pantallas chicas las opciones van en un menú que se cierra al elegir una o con
 * Escape, y devuelve el foco al botón. Tocar afuera también lo cierra.
 */
export function NavBar({ brand, brandHref = "/", items = [], label = "Principal", menuText = "Menú", actions, sticky, width }: NavBarProps) {
  const [open, setOpen] = useState(false);
  const button = useRef<HTMLButtonElement>(null);
  const listId = useId();
  const nav = useRef<HTMLElement>(null);
  useOutsidePress(open, () => setOpen(false), nav);
  return (
    <header className="nu-nav" data-sticky={sticky ? "" : undefined} data-width={width === "full" ? width : undefined}>
      <a className="nu-nav-brand" href={brandHref}>
        {brand}
      </a>
      {items.length > 0 && (
        // Escucha Escape de los enlaces de adentro; el nav en sí no es un control.
        // oxlint-disable-next-line jsx-a11y/no-noninteractive-element-interactions
        <nav
          ref={nav}
          aria-label={label}
          onKeyDown={(e) => {
            if (e.key !== "Escape" || !open) return;
            setOpen(false);
            button.current?.focus();
          }}
        >
          <Button ref={button} icon={open ? <CloseIcon /> : <MenuIcon />} aria-expanded={open} aria-controls={listId} onClick={() => setOpen(!open)}>
            {menuText}
          </Button>
          <ul role="list" id={listId} data-open={open ? "" : undefined}>
            {items.map((item) => (
              <li key={item.href}>
                <a href={item.href} aria-current={item.current ? "page" : undefined} onClick={() => setOpen(false)}>
                  {item.icon}
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      )}
      {actions}
    </header>
  );
}
