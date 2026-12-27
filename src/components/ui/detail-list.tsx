interface DetailListProps {
  items: readonly { title: string; description: string; label?: string }[];
  /** Use "ol" quando a ordem importa. */
  as?: "ul" | "ol";
}

/** Linhas com título à esquerda e explicação à direita. */
export function DetailList({ items, as: List = "ul" }: DetailListProps) {
  return (
    <List className="divide-y divide-line border-y border-line">
      {items.map((item) => (
        <li
          key={item.title}
          className="grid gap-x-8 gap-y-1.5 py-5 sm:grid-cols-[2fr_3fr]"
        >
          <h3 className="text-lg font-medium text-ink">
            {item.title}
            {item.label ? (
              <span className="block text-sm font-normal text-muted">
                {item.label}
              </span>
            ) : null}
          </h3>
          <p className="leading-relaxed">{item.description}</p>
        </li>
      ))}
    </List>
  );
}
