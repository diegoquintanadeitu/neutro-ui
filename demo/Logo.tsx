import mark from "../public/logo.svg?raw";

/**
 * Logo de neutro-ui para el catálogo: toma el color del texto. La librería no lo exporta, no lleva marca.
 * `spaced` lo separa del texto donde el contenedor no pone espacio entre las piezas (un título).
 */
export function Logo({ size = 24, spaced }: { size?: number; spaced?: boolean }) {
  return (
    <span
      aria-hidden="true"
      style={{ display: "inline-flex", width: size, height: size, verticalAlign: "-0.2em", marginInlineEnd: spaced ? "0.5em" : undefined }}
      dangerouslySetInnerHTML={{ __html: mark }}
    />
  );
}
