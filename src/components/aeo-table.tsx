import { KeepTogether } from "@/components/keep-together";
import type { ComparisonTable } from "@/lib/patient-tools";

/**
 * Semantic, scannable HTML table for AEO extraction (Google AI Overviews,
 * ChatGPT Search, Perplexity, Claude) with responsive horizontal scrolling
 * contained inside the card so pages stay overflow-free at 320px.
 */
export function AeoDataTable({ table }: { table: ComparisonTable }) {
  return (
    <div className="min-w-0 max-w-full overflow-hidden rounded-3xl border border-line bg-cream shadow-soft @container">
      <div
        role="region"
        aria-label={table.caption}
        // Keyboard visitors scroll the table with the arrow keys on small screens.
        tabIndex={0}
        className="w-full overflow-x-auto rounded-3xl focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-ocean-600"
      >
        <table className="w-full min-w-[34rem] border-collapse text-left text-sm">
          <caption className="border-b border-line bg-surface-alt text-left font-serif text-lg font-medium text-ink">
            {/* Sized to the card, not the wider table, so it wraps and stays put. */}
            <span className="sticky left-0 block w-[100cqw] px-5 py-3.5">
              {table.caption}
              <span
                aria-hidden="true"
                className="mt-1 block font-sans text-xs font-normal text-ink-muted @min-[34rem]:hidden"
              >
                Swipe sideways to see the full table
              </span>
            </span>
          </caption>
          <thead>
            <tr className="border-b border-line bg-ocean-50/60">
              {table.headers.map((header) => (
                <th
                  key={header}
                  scope="col"
                  className="px-5 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-ocean-800"
                >
                  {header}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-line">
            {table.rows.map((row) => (
              <tr key={row[0]} className="align-top transition hover:bg-background/60">
                {row.map((cell, index) =>
                  index === 0 ? (
                    <th
                      key={cell}
                      scope="row"
                      className="px-5 py-3.5 font-semibold text-ink"
                    >
                      <KeepTogether>{cell}</KeepTogether>
                    </th>
                  ) : (
                    <td key={`${row[0]}-${index}`} className="px-5 py-3.5 leading-6 text-ink-muted">
                      <KeepTogether>{cell}</KeepTogether>
                    </td>
                  ),
                )}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
