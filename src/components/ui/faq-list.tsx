import { ChevronDownIcon } from "@/components/ui/icons";

interface FaqListProps {
  items: readonly { question: string; answer: string }[];
}

export function FaqList({ items }: FaqListProps) {
  return (
    <div className="divide-y divide-line border-y border-line">
      {items.map((item) => (
        <details key={item.question} className="group">
          <summary className="flex cursor-pointer list-none items-start justify-between gap-6 py-5 text-lg font-medium text-ink hover:text-brand-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-600 [&::-webkit-details-marker]:hidden">
            {item.question}
            <ChevronDownIcon className="mt-1.5 h-4 w-4 shrink-0 text-muted transition-transform duration-150 group-open:rotate-180" />
          </summary>
          <p className="max-w-prose pb-6 leading-relaxed">{item.answer}</p>
        </details>
      ))}
    </div>
  );
}
