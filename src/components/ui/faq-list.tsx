import { ChevronDownIcon } from "@/components/ui/icons";

interface FaqListProps {
  items: readonly { question: string; answer: string }[];
}

export function FaqList({ items }: FaqListProps) {
  return (
    <div className="space-y-2">
      {items.map((item) => (
        <details
          key={item.question}
          className="group rounded-2xl bg-wash transition-colors open:bg-tint hover:bg-tint"
        >
          <summary className="flex cursor-pointer list-none items-center justify-between gap-6 rounded-2xl px-5 py-5 text-lg font-medium text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-600 sm:px-7 [&::-webkit-details-marker]:hidden">
            {item.question}
            <ChevronDownIcon className="h-5 w-5 shrink-0 text-brand-600 transition-transform duration-200 group-open:rotate-180" />
          </summary>
          <p className="max-w-prose px-5 pb-6 leading-relaxed sm:px-7">
            {item.answer}
          </p>
        </details>
      ))}
    </div>
  );
}
