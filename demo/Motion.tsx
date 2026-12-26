import { Accordion, LinkButton, Section, Stack } from "../src";
import { ArrowRightIcon } from "../src/icons";
import dialog from "./entries/Dialog";
import drawer from "./entries/Drawer";
import reveal from "./entries/Reveal";
import skeleton from "./entries/Skeleton";
import switches from "./entries/Switch";
import toast from "./entries/ToastProvider";
import type { Entry } from "./entries";
import { ExampleBlock } from "./ExampleBlock";

/** Las animaciones se muestran con los mismos ejemplos de cada ficha. */
function FirstExample({ of }: { of: Entry }) {
  const { Example } = of.examples[0];
  return <Example />;
}

export function Motion() {
  return (
    <Section id="animaciones" title="Animaciones" lead="Vienen incluidas en cada pieza. Son cortas y ayudan a entender qué cambió. Si tu equipo está configurado para mostrar menos movimiento, no se ven: todo funciona igual, pero al instante.">
      <Stack gap={6}>
        <ExampleBlock title="Contenido que aparece" note="Al cargar la página o al bajar, una sola vez.">
          <FirstExample of={reveal} />
        </ExampleBlock>
        <ExampleBlock title="Ventanas" note="La ventana aparece con un fundido y el panel entra desde el costado.">
          <Stack direction="row" gap={3}>
            <FirstExample of={dialog} />
            <FirstExample of={drawer} />
          </Stack>
        </ExampleBlock>
        <ExampleBlock title="Avisos" note="Entran con un fundido y un anillo muestra cuánto falta para que se cierren. Se pausa al pasar el mouse por encima.">
          <FirstExample of={toast} />
        </ExampleBlock>
        <ExampleBlock title="Abrir y cerrar" note="El contenido crece hasta su alto en los navegadores que lo permiten; en los demás, se abre al instante.">
          <Accordion id="animacion-acordeon" title="¿Cómo sigo mi pedido?" level={4}>
            <p>Cuando sale, te mandamos por mail un enlace para ver en qué parte del camino está.</p>
          </Accordion>
        </ExampleBlock>
        <ExampleBlock title="Controles" note="Los botones, las opciones y los menús responden al pulsarlos. El interruptor se desliza.">
          <FirstExample of={switches} />
        </ExampleBlock>
        <ExampleBlock title="Mientras carga">
          <FirstExample of={skeleton} />
        </ExampleBlock>
        <ExampleBlock leaves title="Entre páginas" note="Al pasar a otra página del mismo sitio hay un fundido, en los navegadores que lo permiten.">
          <Stack direction="row">
            <LinkButton href="/ejemplo-web.html" iconEnd={<ArrowRightIcon />}>
              Ir a la web de ejemplo
            </LinkButton>
          </Stack>
        </ExampleBlock>
      </Stack>
    </Section>
  );
}
