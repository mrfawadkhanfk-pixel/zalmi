import { cn } from "@/lib/utils";

interface ComparisonTableProps {
  columns: string[];
  rows: string[][];
  /** Highlight a data column (0-based over the non-header columns). */
  highlightColumn?: number;
  caption?: string;
}

/** Reusable comparison / spec table matching the storefront table styling. */
export default function ComparisonTable({
  columns,
  rows,
  highlightColumn,
  caption,
}: ComparisonTableProps) {
  return (
    <div className="overflow-x-auto rounded-xl shadow-sm">
      <table className="w-full min-w-[560px] text-sm">
        {caption ? <caption className="sr-only">{caption}</caption> : null}
        <thead>
          <tr className="bg-[#1B2D1B] text-white">
            {columns.map((c, i) => (
              <th
                key={c}
                scope="col"
                className={cn(
                  "px-5 py-4 text-left text-xs font-semibold uppercase tracking-widest",
                  highlightColumn !== undefined && i === highlightColumn + 1 && "text-[#C4963B]",
                )}
              >
                {c}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, ri) => (
            <tr key={ri} className={ri % 2 === 0 ? "bg-white" : "bg-[#F9F5EC]"}>
              {row.map((cell, ci) => (
                <td
                  key={ci}
                  className={cn(
                    "px-5 py-4 align-top",
                    ci === 0 ? "font-semibold text-[#1B2D1B]" : "text-gray-600",
                    highlightColumn !== undefined &&
                      ci === highlightColumn + 1 &&
                      "bg-[#C4963B]/10 font-medium text-[#1B2D1B]",
                  )}
                >
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
