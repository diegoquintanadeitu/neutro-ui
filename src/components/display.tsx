import { useId, useState } from "react";
import type { ReactNode } from "react";

export type AvatarProps = {
  name: string;
  src?: string;
  size?: "sm" | "md" | "lg";
  /** El nombre ya está escrito al lado: no se lee dos veces. */
  decorative?: boolean;
};

/** Foto de una persona o marca. Sin foto, o si no carga, muestra las iniciales. */
export function Avatar({ name, src, size = "md", decorative }: AvatarProps) {
  const [failed, setFailed] = useState(false);
  const initials = name
    .split(/\s+/)
    .filter(Boolean)
    .map((w) => w[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();
  return (
    <span className="nu-avatar" data-size={size === "md" ? undefined : size} {...(decorative ? { "aria-hidden": true } : { role: "img", "aria-label": name })}>
      {src && !failed ? <img src={src} alt="" onError={() => setFailed(true)} /> : initials}
    </span>
  );
}

/** Un número importante y qué mide. `detail` le da contexto: contra qué se compara o de cuándo es. */
export function Stat({ label, value, detail }: { label: ReactNode; value: ReactNode; detail?: ReactNode }) {
  return (
    <div className="nu-stat">
      <span>{label}</span>
      <strong>{value}</strong>
      {detail && <small>{detail}</small>}
    </div>
  );
}

/** Separa grupos de contenido. Con texto sirve para “o” entre dos formas de ingresar. */
export function Divider({ children }: { children?: ReactNode }) {
  return children ? <div className="nu-divider">{children}</div> : <hr className="nu-divider" />;
}

/** Cuánto falta. Sin `value` indica que está en marcha pero no se sabe cuánto queda. */
export function Progress({ label, value, max = 100, detail }: { label: ReactNode; value?: number; max?: number; detail?: ReactNode }) {
  const id = useId();
  return (
    <div className="nu-field">
      <span className="nu-progress-head">
        <label className="nu-label" htmlFor={id}>
          {label}
        </label>
        <span className="nu-hint">{detail ?? (value === undefined ? null : `${Math.round((value / max) * 100)}%`)}</span>
      </span>
      <progress id={id} className="nu-progress" value={value} max={max} />
    </div>
  );
}

/** Lugar que va a ocupar un contenido que está cargando. Es solo visual: acompañalo con `Loading` o un aviso. */
export function Skeleton({ lines = 3 }: { lines?: number }) {
  return (
    <span className="nu-skeleton" aria-hidden="true">
      {Array.from({ length: lines }, (_, i) => (
        <span key={i} />
      ))}
    </span>
  );
}
