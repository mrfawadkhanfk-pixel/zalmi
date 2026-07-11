import { cn } from "@/lib/utils";

export interface Feature {
  icon?: string;
  title: string;
  body: string;
}

interface FeatureGridProps {
  items: Feature[];
  columns?: 2 | 3 | 4;
  className?: string;
}

const colClass = {
  2: "sm:grid-cols-2",
  3: "sm:grid-cols-2 lg:grid-cols-3",
  4: "sm:grid-cols-2 lg:grid-cols-4",
} as const;

export default function FeatureGrid({ items, columns = 3, className }: FeatureGridProps) {
  return (
    <div className={cn("grid grid-cols-1 gap-5", colClass[columns], className)}>
      {items.map((item) => (
        <div key={item.title} className="rounded-2xl border border-[#E2D0B0] bg-white p-6">
          {item.icon ? (
            <div aria-hidden="true" className="mb-3 text-2xl">
              {item.icon}
            </div>
          ) : null}
          <h3 className="mb-2 font-serif text-lg font-bold text-[#1B2D1B]">{item.title}</h3>
          <p className="text-sm leading-relaxed text-gray-600">{item.body}</p>
        </div>
      ))}
    </div>
  );
}
