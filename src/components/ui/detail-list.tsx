interface DetailListProps {
  items: readonly { title: string; description: string; label?: string }[];
  /** Use "ol" quando a ordem importa. */
  as?: "ul" | "ol";
  columns?: 2 | 3 | 4;
}

const columnClasses = {
  2: "",
  3: "lg:grid-cols-3",
  4: "lg:grid-cols-4",
};

/** Tópicos com título e explicação, em duas colunas e sem divisórias. */
export function DetailList({ items, as: List = "ul", columns = 2 }: DetailListProps) {
  return (
    <List className={`grid gap-x-12 gap-y-10 sm:grid-cols-2 ${columnClasses[columns]}`}>
      {items.map((item) => (
        <li key={item.title}>
          {item.label ? (
            <p className="mb-1 text-sm text-brand-600">{item.label}</p>
          ) : null}
          <h3 className="text-xl font-medium tracking-tight text-ink">
            {item.title}
          </h3>
          <p className="mt-2 leading-relaxed">{item.description}</p>
        </li>
      ))}
    </List>
  );
}
