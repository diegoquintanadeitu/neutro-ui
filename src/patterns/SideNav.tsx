import { useEffect, useId, useRef, useState } from "react";
import type { ReactElement, ReactNode } from "react";
import { Button } from "../components/Button.js";
import { Tooltip } from "../components/Tooltip.js";
import { useOutsidePress } from "../components/floating.js";
import { ChevronDownIcon, CloseIcon, PanelLeftIcon } from "../icons.js";
import type { NavItem } from "./NavBar.js";

export type SideNavProps = {
  /** Qué lista: “Componentes”, “Mi cuenta”. */
  label: string;
  /** Opciones, en uno o más grupos. El título del grupo es opcional. */
  groups: { title?: ReactNode; items: NavItem[] }[];
  /** Texto del botón que la abre en pantallas chicas. */
  menuText?: string;
  /** En pantallas grandes se puede plegar y deja solo los íconos: cada opción necesita `icon`. */
  collapsible?: boolean;
  defaultCollapsed?: boolean;
  /** Para recordar la elección de la persona. */
  onCollapsedChange?: (collapsed: boolean) => void;
  collapseText?: string;
  expandText?: string;
};

/** La sección que se está leyendo, entre las que enlazan los `#ancla`. */
function useCurrentSection(hrefs: string) {
  const [current, setCurrent] = useState<string>();
  useEffect(() => {
    const anchors = hrefs.split(" ").filter(Boolean);
    if (!anchors.length) return;
    const root = document.documentElement;
    const update = () => {
      const limit = (parseFloat(getComputedStyle(root).scrollPaddingTop) || 0) + 32;
      const sections = anchors.flatMap((href) => document.getElementById(decodeURIComponent(href.slice(1))) ?? []);
      const passed = sections.filter((s) => s.getBoundingClientRect().top <= limit);
      // La última puede ser tan corta que nunca llegue arriba; y antes de la primera se marca la primera.
      const atEnd = root.scrollHeight > root.clientHeight && window.innerHeight + window.scrollY >= root.scrollHeight - 2;
      const section = (atEnd ? sections.at(-1) : passed.at(-1)) ?? sections[0];
      setCurrent(section && `#${section.id}`);
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    // El contenido también puede cambiar de alto sin que nadie mueva el scroll.
    const observer = typeof ResizeObserver === "undefined" ? null : new ResizeObserver(update);
    observer?.observe(document.body);
    return () => {
      window.removeEventListener("scroll", update);
      observer?.disconnect();
    };
  }, [hrefs]);
  return current;
}

/**
 * Navegación lateral. Con enlaces a secciones de la misma página marca sola la que se está leyendo; con enlaces
 * a otras páginas se marca con `current`. En pantallas chicas es una lista desplegable, que se cierra al tocar afuera.
 */
export function SideNav({ label, groups, menuText = label, collapsible, defaultCollapsed = false, onCollapsedChange, collapseText = "Plegar menú", expandText = "Desplegar menú" }: SideNavProps) {
  const [folded, setFolded] = useState(defaultCollapsed);
  const collapsed = !!collapsible && folded;
  const toggleText = collapsed ? expandText : collapseText;
  // Plegada, el nombre de cada opción se ve al pasar el mouse o enfocarla. Se envuelve siempre, y no solo plegada,
  // para que el botón de plegar no se vuelva a montar y pierda el foco; desplegada la esconde el CSS.
  const named = (text: ReactNode, control: ReactElement<object>) => (collapsible ? <Tooltip text={text} side="right" isName>{control}</Tooltip> : control);
  const [open, setOpen] = useState(false);
  const button = useRef<HTMLButtonElement>(null);
  const id = useId();
  const items = groups.flatMap((g) => g.items);
  const fixed = items.some((i) => i.current);
  const section = useCurrentSection(fixed ? "" : items.map((i) => i.href).filter((h) => h.startsWith("#")).join(" "));
  const nav = useRef<HTMLElement>(null);
  useOutsidePress(open, () => setOpen(false), nav);
  // Si la lista es más alta que la pantalla, acompaña a la opción marcada. Mueve solo la lista, no la página.
  useEffect(() => {
    const box = nav.current;
    const link = section ? box?.querySelector("[aria-current]") : null;
    if (!box || !link || box.contains(document.activeElement)) return;
    const b = box.getBoundingClientRect();
    const l = link.getBoundingClientRect();
    if (l.top < b.top) box.scrollTop -= b.top - l.top + l.height;
    else if (l.bottom > b.bottom) box.scrollTop += l.bottom - b.bottom + l.height;
  }, [section]);
  return (
    // Escucha Escape de los enlaces de adentro; el nav en sí no es un control.
    // oxlint-disable-next-line jsx-a11y/no-noninteractive-element-interactions
    <nav
      ref={nav}
      className="nu-side"
      aria-label={label}
      data-collapsible={collapsible ? "" : undefined}
      data-collapsed={collapsed ? "" : undefined}
      onKeyDown={(e) => {
        if (e.key !== "Escape" || !open) return;
        setOpen(false);
        button.current?.focus();
      }}
    >
      <Button ref={button} iconEnd={open ? <CloseIcon /> : <ChevronDownIcon />} aria-expanded={open} aria-controls={id} onClick={() => setOpen(!open)}>
        {menuText}
      </Button>
      <div id={id} data-open={open ? "" : undefined}>
        {groups.map((group, g) => (
          <div key={g}>
            {group.title && (
              <p id={`${id}-${g}`} className="nu-side-title">
                {group.title}
              </p>
            )}
            <ul role="list" aria-labelledby={group.title ? `${id}-${g}` : undefined}>
              {group.items.map((item) => (
                <li key={item.href}>
                  {named(
                    item.label,
                    <a href={item.href} aria-current={item.current ? "page" : item.href === section ? "location" : undefined} onClick={() => setOpen(false)}>
                      {item.icon}
                      <span>{item.label}</span>
                    </a>,
                  )}
                </li>
              ))}
            </ul>
          </div>
        ))}
        {collapsible && (
          <div className="nu-side-toggle">
            {named(
              toggleText,
              <Button
                variant="ghost"
                icon={<PanelLeftIcon />}
                onClick={() => {
                  setFolded(!collapsed);
                  onCollapsedChange?.(!collapsed);
                }}
              >
                <span>{toggleText}</span>
              </Button>,
            )}
          </div>
        )}
      </div>
    </nav>
  );
}
