# Cambios

Cada versión publicada en npm, de la más nueva a la más vieja. Lo que todavía no se publicó va en "Sin publicar".
Sigue [versionado semántico](https://semver.org/lang/es/): mientras la versión empiece con 0, un cambio que rompe
algo sube el segundo número (0.1 → 0.2).

## Sin publicar

- `Footer`: en el celular va en una sola columna y sus botones con texto ocupan el ancho.
- `Card` dentro de `Reveal`: en una grilla, todas miden lo mismo.
- Catálogo: sección "Animaciones" con todas juntas, y los ejemplos de `Reveal` se pueden volver a ver con un botón.
- Catálogo: el pie dice quién lo creó, con enlace a su página.

## 0.1.2 · 2026-12-26

Movimiento al navegar. Como todo lo que se mueve, solo corre si la persona no pidió menos movimiento.

- `Reveal`: su contenido entra la primera vez que se lo ve, al cargar o al bajar por la página.
- Los enlaces a una sección de la misma página se deslizan hasta ella.
- Entre páginas del mismo sitio hay un fundido, en los navegadores que lo soportan. Se saca con
  `@view-transition { navigation: none; }`.
- Tokens nuevos: `--nu-duration-slow` y `--nu-stagger`.

## 0.1.1 · 2026-12-23

Los componentes no cambian.

- Logo de neutro-ui, favicon e ícono para la pantalla de inicio del celular, en el catálogo y en el README.
- El catálogo está publicado en https://neutro-ui.diegoquintana.ar/, que pasa a ser la página del paquete.
- El catálogo se puede encontrar en los buscadores.

## 0.1.0 · 2026-12-20

Primera versión: 62 componentes y 33 íconos, con estilos neutros en claro y oscuro, probados con teclado y en los
motores de Chrome, Safari y Firefox. Falta la prueba con un lector de pantalla real.
