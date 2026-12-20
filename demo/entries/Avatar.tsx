import { Avatar, Stack } from "../../src";
import type { Entry } from "../entries";

function Example1() {
  return (
    <Stack direction="row" gap={4}>
      <Avatar name="Ana Pérez" size="sm" />
      <Avatar name="Ana Pérez" />
      <Avatar name="Ana Pérez" size="lg" />
    </Stack>
  );
}

function Example2() {
  return (
    <Stack direction="row" gap={4}>
      <Avatar name="Bruno Díaz" decorative />
      <Stack gap={1}>
        <strong>Bruno Díaz</strong>
        <span>Administra el equipo</span>
      </Stack>
    </Stack>
  );
}

export default {
  name: "Avatar",
  description: "Foto de una persona o marca. Sin foto, o si no carga, muestra las iniciales. Con decorative no repite un nombre que ya está escrito al lado.",
  code: `<Avatar name="Ana Pérez" src={user.photo} />`,
  examples: [
    { title: "Tamaños", Example: Example1 },
    { title: "Equipo", Example: Example2 },
  ],
} satisfies Entry;
