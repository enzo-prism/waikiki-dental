import type { ComparisonTable } from "@/lib/patient-tools";

/**
 * Semantic, scannable HTML table for AEO extraction (Google AI Overviews,
 * ChatGPT Search, Perplexity, Claude) with responsive horizontal scrolling
 * contained inside the card so pages stay overflow-free at 320px.
 */
export function AeoDataTable({ table }: { table: ComparisonTable }) {
  return (
    <div className="min-w-0 max-w-full overflow-hidden rounded-3xl border border-line bg-cream shadow-soft">
      <div className="w-full overflow-x-auto">
        <table className="w-full min-w-[34rem] border-collapse text-left text-sm">
          <caption className="border-b border-line bg-surface-alt px-5 py-3.5 text-left font-serif text-lg font-medium text-ink">
            {table.caption}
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
                      {cell}
                    </th>
                  ) : (
                    <td key={`${row[0]}-${index}`} className="px-5 py-3.5 leading-6 text-ink-muted">
                      {cell}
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
