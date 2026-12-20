/** Lista de palabras clave. `label` la nombra para lectores de pantalla. */
export function TagList({ items, label }: { items: string[]; label?: string }) {
  return (
    // role="list": Safari deja de anunciar la lista cuando el CSS le saca las viñetas.
    <ul role="list" className="nu-tags" aria-label={label}>
      {items.map((t) => (
        <li key={t}>{t}</li>
      ))}
    </ul>
  );
}
